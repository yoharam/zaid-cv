/**
 * Forward pass en JS puro, ejecutado con Node, para la prueba de paridad contra
 * Python. Importa el MISMO módulo que usa el navegador.
 *
 * Uso: node scripts/demo/reference_forward.mjs <frases.json> [modelo.json]
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { classify, decodeModel } from '../../src/scripts/ticket-classifier.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');

const phrasesPath = process.argv[2];
const modelPath = process.argv[3] ?? path.join(root, 'public/demo/ticket-classifier.json');

const model = decodeModel(JSON.parse(readFileSync(modelPath, 'utf8')));
const phrases = JSON.parse(readFileSync(phrasesPath, 'utf8'));

console.log(JSON.stringify(phrases.map((text) => classify(model, text).probabilities)));
