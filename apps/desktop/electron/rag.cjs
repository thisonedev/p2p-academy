'use strict';

// Chunks the documents, embeds them and ranks the chunks against the query.
// Vectors live in memory for the one call.

const { ensureModels, checkDiskSpace } = require('../shared/model-fetch.cjs');
const { checkMemoryFit } = require('../shared/model-memory-fit.cjs');

const EMBED_PRESET_KEY = 'GTE_LARGE_FP16';
const { IDLE_UNLOAD_MS } = require('./model-idle.cjs');
// Generous margin under the embedder's 512-token window (roughly 4 chars/token
// for English), sized in characters so it doesn't depend on any tokenizer.
const MAX_CHUNK_CHARS = 1200;
const EMBED_BATCH = 32;

function splitIntoSentences(text) {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

// Sized in characters: a chunker that counts words or sentences let one chunk
// run to 25000+ tokens on a real document.
function chunkDocument(text) {
  const chunks = [];
  let current = '';
  const flush = () => {
    if (current) {
      chunks.push(current);
      current = '';
    }
  };
  for (const sentence of splitIntoSentences(text)) {
    if (sentence.length > MAX_CHUNK_CHARS) {
      flush();
      for (let i = 0; i < sentence.length; i += MAX_CHUNK_CHARS) chunks.push(sentence.slice(i, i + MAX_CHUNK_CHARS));
      continue;
    }
    if (current && current.length + sentence.length + 1 > MAX_CHUNK_CHARS) flush();
    current = current ? `${current} ${sentence}` : sentence;
  }
  flush();
  return chunks;
}

let current = { modelId: null };
let idleTimer = null;

function clearIdleTimer() {
  if (!idleTimer) return;
  clearTimeout(idleTimer);
  idleTimer = null;
}

function touchIdleTimer() {
  clearIdleTimer();
  idleTimer = setTimeout(() => {
    unloadEmbedModel().catch((err) => console.warn('[rag] idle unload failed', err && err.message));
  }, IDLE_UNLOAD_MS);
  if (typeof idleTimer.unref === 'function') idleTimer.unref();
}

async function unloadEmbedModel() {
  clearIdleTimer();
  if (!current.modelId) return;
  const modelId = current.modelId;
  const sdk = require('@qvac/sdk');
  if (typeof sdk.unloadModel === 'function') {
    try {
      await sdk.unloadModel({ modelId });
    } catch (err) {
      console.warn('[rag] unload failed', err && err.message);
    }
  }
  current = { modelId: null };
}

async function ensureEmbedModel() {
  if (current.modelId) {
    touchIdleTimer();
    return current.modelId;
  }
  const sdk = require('@qvac/sdk');
  if (typeof sdk.loadModel !== 'function') {
    throw new Error('@qvac/sdk does not export loadModel in this build');
  }
  const modelSrc = sdk[EMBED_PRESET_KEY];
  if (!modelSrc) {
    throw new Error(`@qvac/sdk does not export ${EMBED_PRESET_KEY} in this build`);
  }
  const spaceCheck = await checkDiskSpace([EMBED_PRESET_KEY]);
  if (!spaceCheck.ok) throw new Error(spaceCheck.message);
  // 512: the embedder's real context window, same figure MAX_CHUNK_CHARS is margined under.
  const memoryCheck = await checkMemoryFit([{ modelSrc, modelConfig: { ctxSize: 512 } }]);
  if (!memoryCheck.ok) throw new Error(memoryCheck.message);
  await ensureModels([EMBED_PRESET_KEY], {}).catch(() => {});
  const { withFallbackSrc } = require('./models.cjs');
  const modelId = await sdk.loadModel(withFallbackSrc({ modelSrc }));
  current = { modelId };
  touchIdleTimer();
  return modelId;
}

function cosine(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return normA && normB ? dot / Math.sqrt(normA * normB) : 0;
}

/** Embeds the chunks of `documents` and `query`, and returns the `topK` closest
 *  chunks as `{ id, content, score }`, best first. */
async function searchDocuments(documents, query, topK) {
  const sdk = require('@qvac/sdk');
  if (typeof sdk.embedBatch !== 'function') {
    throw new Error('@qvac/sdk does not export embedBatch in this build');
  }
  const chunks = documents.flatMap(chunkDocument);
  if (chunks.length === 0) return [];
  const modelId = await ensureEmbedModel();
  const texts = [query, ...chunks];
  const vectors = [];
  for (let i = 0; i < texts.length; i += EMBED_BATCH) {
    const { embedding } = await sdk.embedBatch({ modelId, inputs: texts.slice(i, i + EMBED_BATCH) });
    vectors.push(...embedding);
  }
  const [queryVector, ...chunkVectors] = vectors;
  return chunks
    .map((content, i) => ({ id: String(i), content, score: cosine(queryVector, chunkVectors[i]) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK || 5);
}

module.exports = { searchDocuments, unloadEmbedModel };
