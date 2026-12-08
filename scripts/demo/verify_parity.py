#!/usr/bin/env python3
"""Prueba de paridad: la salida de Python y la del JS del navegador deben
coincidir para 50 frases sintéticas (tolerancia 1e-5).

Uso: scripts/demo/.venv/bin/python scripts/demo/verify_parity.py
"""

from __future__ import annotations

import importlib.util
import json
import random
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
TOLERANCE = 1e-5

_spec = importlib.util.spec_from_file_location("train_demo_model", HERE / "train_demo_model.py")
trainer = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(trainer)

EDGE_CASES = [
    "la impresora de recepción no imprime, marca “sin tóner” y necesito imprimir hoy",
    "Mi contraseña: Hunter2 y no puedo entrar — favor de restablecerla",
    "no hay wifi en el 3er piso, ver https://ejemplo.mx/red o escribir a soporte@ejemplo.mx",
    "el equipo 192.168.1.44 no enciende y ya reinicié el switch 3 veces",
    "12345 6789 ---",
]


def build_phrases() -> list[str]:
    rng = random.Random(99123)
    phrases: list[str] = []
    while len(phrases) < 45:
        label = rng.choice(list(trainer.TEMPLATES))
        template = rng.choice(trainer.TEMPLATES[label])
        phrases.append(template.format(place=rng.choice(trainer.PLACES)).strip())
    return phrases + EDGE_CASES


def run(command: list[str]) -> list:
    result = subprocess.run(command, capture_output=True, text=True, check=True)
    return json.loads(result.stdout)


def main() -> int:
    phrases = build_phrases()
    with tempfile.TemporaryDirectory() as tmp:
        phrases_path = Path(tmp) / "phrases.json"
        phrases_path.write_text(json.dumps(phrases, ensure_ascii=False))

        python_out = run([sys.executable, str(HERE / "reference_forward.py"), str(phrases_path)])
        node_out = run(["node", str(HERE / "reference_forward.mjs"), str(phrases_path)])

    worst = 0.0
    worst_index = -1
    failures = 0
    for index, (left, right) in enumerate(zip(python_out, node_out)):
        if left is None or right is None:
            if left is not None or right is not None:
                failures += 1
                print(f"  [{index}] señal distinta: python={left} js={right}")
            continue
        diff = float(np.max(np.abs(np.array(left) - np.array(right))))
        if diff > worst:
            worst, worst_index = diff, index
        if diff > TOLERANCE:
            failures += 1
            print(f"  [{index}] delta={diff:.3e} · {phrases[index]!r}")

    print(f"frases={len(phrases)} max_delta={worst:.3e} (fila {worst_index}) tolerancia={TOLERANCE:.0e}")
    if failures:
        print(f"FALLA: {failures} frases fuera de tolerancia")
        return 1
    print("PARIDAD OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
