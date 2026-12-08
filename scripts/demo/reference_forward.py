#!/usr/bin/env python3
"""Referencia en Python del forward pass del modelo de DEMO exportado a JSON.

Se usa sólo para verificar que `src/scripts/ticket-classifier.js` produce las
mismas probabilidades. Lee exclusivamente el JSON sintético publicado.

Uso: reference_forward.py <frases.json> [modelo.json]
"""

from __future__ import annotations

import base64
import importlib.util
import json
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
MODEL_PATH = ROOT / "public" / "demo" / "ticket-classifier.json"

_spec = importlib.util.spec_from_file_location("train_demo_model", Path(__file__).with_name("train_demo_model.py"))
trainer = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(trainer)


def _f32(value: str) -> np.ndarray:
    return np.frombuffer(base64.b64decode(value), dtype="<f4")


def _i8(value: str) -> np.ndarray:
    return np.frombuffer(base64.b64decode(value), dtype=np.int8)


def load(model_path: Path = MODEL_PATH):
    model = json.loads(model_path.read_text())
    hidden = model["hidden"]
    labels = len(model["labels"])
    w1 = _i8(model["w1"]["data"]).reshape(-1, hidden) * (model["w1"]["scale"] / 127)
    w2 = _i8(model["w2"]["data"]).reshape(hidden, labels) * (model["w2"]["scale"] / 127)
    return {
        "feature": model["feature"],
        "idf": _f32(model["idf"]["data"]),
        "w1": w1.astype(np.float64),
        "b1": _f32(model["b1"]["data"]).astype(np.float64),
        "w2": w2.astype(np.float64),
        "b2": _f32(model["b2"]["data"]).astype(np.float64),
        "labels": model["labels"],
    }


def forward(model, text: str) -> list[float] | None:
    idf = model["idf"].astype(np.float32)
    vector = trainer.transform([text], idf)[0]
    if not vector.any():
        return None
    hidden = np.maximum(vector.astype(np.float64) @ model["w1"] + model["b1"], 0)
    logits = hidden @ model["w2"] + model["b2"]
    logits -= logits.max()
    exps = np.exp(logits)
    return (exps / exps.sum()).tolist()


def main() -> None:
    phrases_path = Path(sys.argv[1])
    model_path = Path(sys.argv[2]) if len(sys.argv) > 2 else MODEL_PATH
    model = load(model_path)
    phrases = json.loads(phrases_path.read_text())
    print(json.dumps([forward(model, text) for text in phrases]))


if __name__ == "__main__":
    main()
