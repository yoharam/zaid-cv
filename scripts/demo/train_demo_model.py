#!/usr/bin/env python3
"""
Entrena el MLP de DEMOSTRACIÓN del CV y lo exporta a JSON cuantizado int8.

REGLA DE PRIVACIDAD (brief 3, sección 0):
  Este script NO lee, importa ni copia nada del modelo real, de sus pesos, de su
  IDF ni de los tickets del hospital. Todos los textos vienen de las plantillas
  sintéticas de abajo, escritas para esta demo. El JSON que produce es lo único
  que se publica en `public/demo/`.

La representación de texto imita la del clasificador de producción (TF-IDF con
hashing de unigramas + bigramas + n-gramas de carácter, normalización NFKD sin
acentos, sólo [a-z]), pero con dimensiones reducidas para que el modelo quepa en
un JSON de demo. No se guarda vocabulario: el hashing no almacena términos.

Uso:
  scripts/demo/.venv/bin/python scripts/demo/train_demo_model.py
"""

from __future__ import annotations

import base64
import json
import random
import re
import unicodedata
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
OUT_PATH = ROOT / "public" / "demo" / "ticket-classifier.json"

# --- Representación de texto (espejo reducido de `text_features.py`) --------
WORD_DIM = 2048
CHAR_DIM = 1024
CHAR_N = 4
DIMENSION = WORD_DIM + CHAR_DIM
WORD_WEIGHT = 0.8
CHAR_WEIGHT = 0.6
HIDDEN = 40

SECRET_PATTERN = re.compile(
    r"(?:contrase[nñ]a|password|clave)\s*(?:temporal|nueva)?\s*[:=]\s*\S+", re.I
)

LABELS = [
    # id, nombre es, nombre en
    ("hardware", "hardware", "hardware"),
    ("redes", "redes", "network"),
    ("software", "software", "software"),
    ("cuentas_acceso", "cuentas y acceso", "accounts & access"),
    ("informacion_insuficiente", "información insuficiente", "insufficient information"),
]


def clean_text(text: str) -> str:
    text = SECRET_PATTERN.sub(" credencial omitida ", text)
    text = re.sub(r"https?://\S+|\b[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}\b", " ", text)
    text = re.sub(r"\b(?:\d{1,3}\.){3}\d{1,3}\b", " ", text)
    text = re.sub(r"<[^>]+>", " ", text)
    text = "".join(
        c for c in unicodedata.normalize("NFKD", text.lower()) if not unicodedata.combining(c)
    )
    text = re.sub(r"\bwi[\s-]+fi\b", "wifi", text)
    text = re.sub(r"\d+", " ", text)
    return " ".join(re.findall(r"[a-z]+", text))


def fnv1a(token: str) -> int:
    value = 2166136261
    for byte in token.encode("utf-8"):
        value = ((value ^ byte) * 16777619) & 0xFFFFFFFF
    return value


def feature_counts(text: str) -> dict[int, float]:
    words = clean_text(text).split()
    counts: dict[int, float] = {}

    def put(token: str, offset: int, dimension: int) -> None:
        index = offset + fnv1a(token) % dimension
        counts[index] = counts.get(index, 0.0) + 1.0

    for word in words:
        put("w:" + word, 0, WORD_DIM)
    for a, b in zip(words, words[1:]):
        put("b:" + a + " " + b, 0, WORD_DIM)
    for word in words:
        bounded = " " + word + " "
        for i in range(len(bounded) - CHAR_N + 1):
            put("c:" + bounded[i : i + CHAR_N], WORD_DIM, CHAR_DIM)
    return counts


def fit_idf(texts: list[str]) -> np.ndarray:
    frequency = np.zeros(DIMENSION, dtype=np.float32)
    for text in texts:
        ids = list(feature_counts(text))
        frequency[ids] += 1
    return (np.log((1 + len(texts)) / (1 + frequency)) + 1).astype(np.float32)


def transform(texts: list[str], idf: np.ndarray) -> np.ndarray:
    out = np.zeros((len(texts), DIMENSION), dtype=np.float32)
    for row, text in enumerate(texts):
        counts = feature_counts(text)
        if counts:
            ids = np.fromiter(counts.keys(), dtype=np.int64)
            values = np.fromiter(counts.values(), dtype=np.float32)
            out[row, ids] = (1 + np.log(values)) * idf[ids]
        for start, end, weight in ((0, WORD_DIM, WORD_WEIGHT), (WORD_DIM, DIMENSION, CHAR_WEIGHT)):
            part = out[row, start:end]
            norm = float(np.sqrt(np.sum(part * part)))
            if norm > 0:
                part *= weight / norm
    return out


# --- Datos 100 % sintéticos ------------------------------------------------
# Síntomas genéricos de mesa de ayuda de oficina. Ninguno proviene de un ticket
# real ni menciona áreas, personas, equipos o folios del hospital.

PLACES = [
    "en recepción",
    "en el segundo piso",
    "en la oficina de al lado",
    "en la sala de juntas",
    "en el escritorio de guardia",
    "en el área de archivo",
    "en la ventanilla",
    "en el módulo de atención",
]

TEMPLATES: dict[str, list[str]] = {
    "hardware": [
        "la impresora {place} no imprime y marca que no tiene toner",
        "la impresora saca las hojas en blanco desde ayer {place}",
        "el equipo {place} no enciende, solo parpadea la luz",
        "el monitor {place} se ve con lineas y se apaga solo cada rato",
        "el teclado {place} no responde y algunas teclas se quedan pegadas",
        "el raton {place} no da clic y el cursor salta",
        "el proyector {place} no da imagen aunque ya esta conectado",
        "el escaner {place} no jala las hojas y se atora",
        "la computadora {place} hace mucho ruido y se calienta",
        "el disco del equipo {place} esta lleno y no deja guardar archivos",
        "el cargador de la laptop {place} no carga la bateria",
        "la impresora se atora con el papel {place} cada vez que imprimo",
        "el disco duro del equipo {place} no aparece y no puedo guardar archivos",
        "la pantalla {place} se ve con lineas de colores",
        "el equipo de escritorio {place} se reinicia solo y pierde lo abierto",
        "no hay tinta en la impresora {place} y necesito imprimir hoy",
    ],
    "redes": [
        "no hay internet {place} desde la manana",
        "el wifi {place} no conecta y pide la contrasena otra vez",
        "la red se cae cada veinte minutos {place}",
        "no puedo entrar a los sistemas de la red {place}",
        "el cable de red {place} esta desconectado y no hay senal",
        "la conexion va muy lenta {place} y no carga nada",
        "el switch {place} tiene la luz en rojo y nadie tiene red",
        "no aparece la red wifi en la lista de redes disponibles {place}",
        "el equipo {place} dice que no hay conexion a la red",
        "desde ayer el internet solo funciona en una parte del area",
        "se cayo la red de toda el ala {place} y no hay servicio",
        "la laptop no se conecta a la red por cable {place}",
        "el telefono de la oficina {place} no tiene tono ni red",
        "la red wifi se conecta pero no navega {place}",
        "no puedo acceder a la carpeta compartida de la red {place}",
    ],
    "software": [
        "necesito instalar el paquete de oficina {place}",
        "el programa de nominas {place} se cierra solo al guardar",
        "la aplicacion marca un error al abrir el reporte {place}",
        "quiero actualizar el sistema operativo del equipo {place}",
        "el lector de pdf no abre los archivos {place}",
        "el sistema {place} esta muy lento desde la actualizacion",
        "necesito la licencia del programa de diseno {place}",
        "la hoja de calculo borra los datos al exportar {place}",
        "el programa de correo no envia adjuntos {place}",
        "sale un mensaje de error al generar el documento {place}",
        "el reporte del sistema sale con las columnas revueltas {place}",
        "el sistema no calcula bien los totales {place}",
        "la pantalla de captura no me deja escribir en los campos {place}",
        "el instalador del programa se queda cargando {place}",
        "la aplicacion pide una version nueva que no tengo {place}",
    ],
    "cuentas_acceso": [
        "olvide mi contrasena y no puedo entrar {place}",
        "mi usuario esta bloqueado desde ayer {place}",
        "el sistema dice acceso denegado con mi cuenta {place}",
        "necesito restablecer la contrasena del correo {place}",
        "no puedo iniciar sesion aunque escribo bien la clave {place}",
        "mi usuario no tiene permiso para ver ese modulo {place}",
        "me aparece sesion expirada cada cinco minutos {place}",
        "necesito que me den de alta un usuario nuevo {place}",
        "quiero cambiar el usuario porque tiene mi nombre mal {place}",
        "la cuenta se bloquea despues de tres intentos {place}",
        "perdi el acceso al correo institucional {place}",
        "no recuerdo la pregunta de seguridad de mi cuenta {place}",
        "necesito permisos de administrador en mi cuenta {place}",
        "el token de acceso no me llega al telefono {place}",
        "quiero dar de baja la cuenta de un companero que ya no esta",
    ],
    "informacion_insuficiente": [
        "no funciona",
        "ayuda",
        "urgente",
        "hay un problema {place}",
        "sigue igual que ayer",
        "no me deja",
        "ya intente de todo y nada",
        "necesito apoyo {place}",
        "esto no sirve",
        "favor de revisar {place}",
        "tengo una falla",
        "no se que pasa pero no trabaja",
        "me urge que lo vean",
        "otra vez lo mismo",
        "lo de siempre {place}",
    ],
}


def build_dataset(seed: int) -> tuple[list[tuple[str, str]], list[tuple[str, str]]]:
    """Separa por PLANTILLA, no por fila: el test mide generalización a
    redacciones que el modelo nunca vio, no memorización de las de entrenamiento."""
    rng = random.Random(seed)
    train_rows: list[tuple[str, str]] = []
    test_rows: list[tuple[str, str]] = []
    for label, templates in TEMPLATES.items():
        split = max(1, len(templates) * 2 // 3)
        for _ in range(120):
            template = rng.choice(templates[:split])
            train_rows.append((template.format(place=rng.choice(PLACES)).strip(), label))
        seen: set[str] = set()
        for template in templates[split:]:
            for _ in range(4):
                text = template.format(place=rng.choice(PLACES)).strip()
                if text in seen:
                    continue
                seen.add(text)
                test_rows.append((text, label))
    rng.shuffle(train_rows)
    rng.shuffle(test_rows)
    return train_rows, test_rows


def one_hot(labels: list[str]) -> np.ndarray:
    index = {label: i for i, (label, _, _) in enumerate(LABELS)}
    out = np.zeros((len(labels), len(LABELS)), dtype=np.float32)
    for row, label in enumerate(labels):
        out[row, index[label]] = 1.0
    return out


def train(x: np.ndarray, y: np.ndarray, seed: int = 7) -> tuple[np.ndarray, ...]:
    rng = np.random.default_rng(seed)
    w1 = (rng.standard_normal((DIMENSION, HIDDEN)) * np.sqrt(2 / DIMENSION)).astype(np.float32)
    b1 = np.zeros(HIDDEN, dtype=np.float32)
    w2 = (rng.standard_normal((HIDDEN, len(LABELS))) * np.sqrt(2 / HIDDEN)).astype(np.float32)
    b2 = np.zeros(len(LABELS), dtype=np.float32)
    params = [w1, b1, w2, b2]
    moment1 = [np.zeros_like(p) for p in params]
    moment2 = [np.zeros_like(p) for p in params]
    lr, beta1, beta2, eps, l2 = 0.02, 0.9, 0.999, 1e-8, 1e-4

    for step in range(700):
        hidden = np.maximum(x @ w1 + b1, 0)
        logits = hidden @ w2 + b2
        logits -= logits.max(axis=1, keepdims=True)
        probs = np.exp(logits)
        probs /= probs.sum(axis=1, keepdims=True)
        grad_logits = (probs - y) / len(x)
        grad_w2 = hidden.T @ grad_logits + l2 * w2
        grad_b2 = grad_logits.sum(axis=0)
        grad_hidden = grad_logits @ w2.T
        grad_hidden[hidden <= 0] = 0
        grad_w1 = x.T @ grad_hidden + l2 * w1
        grad_b1 = grad_hidden.sum(axis=0)
        grads = [grad_w1, grad_b1, grad_w2, grad_b2]
        for i, (param, grad) in enumerate(zip(params, grads)):
            moment1[i] = beta1 * moment1[i] + (1 - beta1) * grad
            moment2[i] = beta2 * moment2[i] + (1 - beta2) * grad * grad
            m1 = moment1[i] / (1 - beta1 ** (step + 1))
            m2 = moment2[i] / (1 - beta2 ** (step + 1))
            param -= lr * m1 / (np.sqrt(m2) + eps)
    return w1, b1, w2, b2


def predict(x: np.ndarray, w1, b1, w2, b2) -> np.ndarray:
    hidden = np.maximum(x @ w1 + b1, 0)
    logits = hidden @ w2 + b2
    logits -= logits.max(axis=1, keepdims=True)
    probs = np.exp(logits)
    return probs / probs.sum(axis=1, keepdims=True)


def quantize(matrix: np.ndarray) -> tuple[np.ndarray, float]:
    scale = float(np.abs(matrix).max()) or 1.0
    quantized = np.clip(np.round(matrix / scale * 127), -127, 127).astype(np.int8)
    return quantized, scale


def b64(array: np.ndarray) -> str:
    return base64.b64encode(np.ascontiguousarray(array).tobytes()).decode("ascii")


def main() -> None:
    train_rows, test_rows = build_dataset(20261205)
    texts = [text for text, _ in train_rows]
    idf = fit_idf(texts)
    x_train = transform(texts, idf)
    y_train = one_hot([label for _, label in train_rows])
    w1, b1, w2, b2 = train(x_train, y_train)

    x_test = transform([text for text, _ in test_rows], idf)
    y_test = one_hot([label for _, label in test_rows])
    accuracy = float((predict(x_test, w1, b1, w2, b2).argmax(axis=1) == y_test.argmax(axis=1)).mean())

    # La demo publica el modelo cuantizado: se mide también para saber cuánto
    # se pierde al pasar de float32 a int8.
    w1q, w1s = quantize(w1)
    w2q, w2s = quantize(w2)
    accuracy_q = float(
        (
            predict(x_test, w1q.astype(np.float32) * (w1s / 127), b1, w2q.astype(np.float32) * (w2s / 127), b2).argmax(axis=1)
            == y_test.argmax(axis=1)
        ).mean()
    )

    model = {
        "schema": "zaid-cv-ticket-classifier-demo/1",
        "description": (
            "Clasificador de demostración entrenado únicamente con tickets sintéticos. "
            "No contiene datos, pesos ni vocabulario del modelo de producción."
        ),
        "synthetic_only": True,
        "feature": {
            "version": "hash-tfidf-word-char-v1",
            "word_dim": WORD_DIM,
            "char_dim": CHAR_DIM,
            "char_n": CHAR_N,
            "word_weight": WORD_WEIGHT,
            "char_weight": CHAR_WEIGHT,
        },
        "hidden": HIDDEN,
        "labels": [{"id": i, "es": es, "en": en} for i, es, en in LABELS],
        "metrics": {
            "test_rows": len(test_rows),
            "train_rows": len(train_rows),
            "accuracy_float": round(accuracy, 4),
            "accuracy_int8": round(accuracy_q, 4),
            "note": "Métrica del modelo sintético de la demo; no es la del CV (92.7 %).",
        },
        "idf": {"dtype": "float32", "data": b64(idf)},
        "w1": {"dtype": "int8", "shape": [DIMENSION, HIDDEN], "scale": w1s, "data": b64(w1q)},
        "b1": {"dtype": "float32", "data": b64(b1.astype(np.float32))},
        "w2": {"dtype": "int8", "shape": [HIDDEN, len(LABELS)], "scale": w2s, "data": b64(w2q)},
        "b2": {"dtype": "float32", "data": b64(b2.astype(np.float32))},
    }

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(model, ensure_ascii=False, separators=(",", ":")) + "\n")

    print(f"train={len(train_rows)} test={len(test_rows)}")
    print(f"accuracy float32 = {accuracy:.4f}  int8 = {accuracy_q:.4f}")
    predicted = predict(x_test, w1, b1, w2, b2).argmax(axis=1)
    truth = y_test.argmax(axis=1)
    for index, (label, _, _) in enumerate(LABELS):
        mask = truth == index
        print(f"  {label:<26} {int((predicted[mask] == index).sum()):>3}/{int(mask.sum()):<3}")
    print(f"escrito {OUT_PATH.relative_to(ROOT)} · {OUT_PATH.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
