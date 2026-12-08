/**
 * Inferencia del clasificador de DEMOSTRACIÓN del CV.
 *
 * Modelo: MLP diminuto entrenado SÓLO con tickets sintéticos
 * (`scripts/demo/train_demo_model.py`) y exportado a `public/demo/`.
 * Aquí no hay nada del modelo de producción ni de los tickets del hospital.
 *
 * El preprocesamiento replica paso por paso el de Python: si el orden cambia,
 * las probabilidades dejan de coincidir (`scripts/demo/verify_parity.py`).
 */

const SECRET_PATTERN = /(?:contrase[nñ]a|password|clave)\s*(?:temporal|nueva)?\s*[:=]\s*\S+/gi;
const URL_OR_EMAIL = /https?:\/\/\S+|\b[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}\b/g;
const IPV4 = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
const HTML_TAG = /<[^>]+>/g;
const COMBINING = /\p{M}/gu;
const WIFI = /\bwi[\s-]+fi\b/g;
const DIGITS = /\d+/g;
const TOKENS = /[a-z]+/g;

/** Limpieza idéntica a `clean_text()` de Python. */
export function cleanText(input) {
  let text = String(input).replace(SECRET_PATTERN, ' credencial omitida ');
  text = text.replace(URL_OR_EMAIL, ' ');
  text = text.replace(IPV4, ' ');
  text = text.replace(HTML_TAG, ' ');
  text = text.toLowerCase().normalize('NFKD').replace(COMBINING, '');
  text = text.replace(WIFI, 'wifi');
  text = text.replace(DIGITS, ' ');
  return (text.match(TOKENS) ?? []).join(' ');
}

/** FNV-1a de 32 bits sobre bytes UTF-8 (el mismo hash que usa el entrenamiento). */
export function fnv1a(token) {
  let value = 2166136261;
  for (let index = 0; index < token.length; index += 1) {
    value ^= token.charCodeAt(index) & 0xff;
    value = Math.imul(value, 16777619) >>> 0;
  }
  return value;
}

/** Cuenta unigramas, bigramas y n-gramas de carácter en índices hasheados. */
export function featureCounts(text, feature) {
  const words = cleanText(text).split(' ').filter(Boolean);
  const counts = new Map();
  const add = (token, offset, dimension) => {
    const index = offset + (fnv1a(token) % dimension);
    counts.set(index, (counts.get(index) ?? 0) + 1);
  };

  for (const word of words) add(`w:${word}`, 0, feature.word_dim);
  for (let index = 0; index + 1 < words.length; index += 1) {
    add(`b:${words[index]} ${words[index + 1]}`, 0, feature.word_dim);
  }
  const n = feature.char_n;
  for (const word of words) {
    const bounded = ` ${word} `;
    for (let i = 0; i + n <= bounded.length; i += 1) {
      add(`c:${bounded.slice(i, i + n)}`, feature.word_dim, feature.char_dim);
    }
  }
  return counts;
}

/** TF-IDF con las mismas ponderaciones por bloque que Python. */
export function vectorize(text, feature, idf) {
  const dimension = feature.word_dim + feature.char_dim;
  const vector = new Float32Array(dimension);
  const counts = featureCounts(text, feature);
  if (counts.size === 0) return vector;

  for (const [index, count] of counts) {
    vector[index] = (1 + Math.log(count)) * idf[index];
  }

  for (const [start, end, weight] of [
    [0, feature.word_dim, feature.word_weight],
    [feature.word_dim, dimension, feature.char_weight],
  ]) {
    let sum = 0;
    for (let index = start; index < end; index += 1) sum += vector[index] * vector[index];
    const norm = Math.sqrt(sum);
    if (norm > 0) {
      for (let index = start; index < end; index += 1) vector[index] = (vector[index] * weight) / norm;
    }
  }
  return vector;
}

function decodeBase64(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

function decodeFloat32(value) {
  const bytes = decodeBase64(value);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const out = new Float32Array(bytes.length / 4);
  for (let index = 0; index < out.length; index += 1) out[index] = view.getFloat32(index * 4, true);
  return out;
}

function decodeInt8(value) {
  const bytes = decodeBase64(value);
  return new Int8Array(bytes.buffer, bytes.byteOffset, bytes.length);
}

/** Decodifica el JSON publicado en `public/demo/` a matrices listas para usar. */
export function decodeModel(raw) {
  const w1 = decodeInt8(raw.w1.data);
  const w2 = decodeInt8(raw.w2.data);
  const scale1 = raw.w1.scale / 127;
  const scale2 = raw.w2.scale / 127;
  return {
    feature: raw.feature,
    hidden: raw.hidden,
    labels: raw.labels,
    metrics: raw.metrics,
    idf: decodeFloat32(raw.idf.data),
    weights1: Float32Array.from(w1, (value) => value * scale1),
    weights2: Float32Array.from(w2, (value) => value * scale2),
    bias1: decodeFloat32(raw.b1.data),
    bias2: decodeFloat32(raw.b2.data),
  };
}

function softmax(logits) {
  const max = Math.max(...logits);
  const exps = logits.map((value) => Math.exp(value - max));
  const total = exps.reduce((sum, value) => sum + value, 0);
  return exps.map((value) => value / total);
}

/**
 * Forward pass completo. Devuelve `null` cuando el texto no aporta ninguna
 * señal (sólo números o signos): ahí la demo pide más descripción en lugar de
 * inventar una categoría.
 */
export function classify(model, text) {
  const started = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const vector = vectorize(text, model.feature, model.idf);
  let hasSignal = false;
  for (let index = 0; index < vector.length; index += 1) {
    if (vector[index] !== 0) {
      hasSignal = true;
      break;
    }
  }

  if (!hasSignal) {
    const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - started;
    return { probabilities: null, milliseconds: elapsed };
  }

  const { hidden, weights1, bias1, weights2, bias2, labels } = model;
  const dimension = model.feature.word_dim + model.feature.char_dim;
  const activation = new Float64Array(hidden);

  for (let unit = 0; unit < hidden; unit += 1) activation[unit] = bias1[unit];
  for (let index = 0; index < dimension; index += 1) {
    const value = vector[index];
    if (value === 0) continue;
    const row = index * hidden;
    for (let unit = 0; unit < hidden; unit += 1) activation[unit] += value * weights1[row + unit];
  }

  const logits = new Array(labels.length).fill(0);
  for (let unit = 0; unit < hidden; unit += 1) {
    const value = activation[unit] > 0 ? activation[unit] : 0;
    if (value === 0) continue;
    const row = unit * labels.length;
    for (let label = 0; label < labels.length; label += 1) {
      logits[label] += value * weights2[row + label];
    }
  }
  for (let label = 0; label < labels.length; label += 1) logits[label] += bias2[label];

  const probabilities = softmax(logits);
  const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - started;
  return { probabilities, milliseconds: elapsed };
}
