'use strict';

// Image and video generation, both through the SDK's sdcpp-generation engine.
// Each entry in IMAGE_MODELS/VIDEO_MODELS is one selectable option in the
// playground's "Model" field.

const { createLazyModel } = require('./media-models.cjs');

const IMAGE_MODELS = {
  'sd2.1': {
    label: 'Stable Diffusion 2.1 (2.3GB, fast)',
    registryKeys: ['SD_V2_1_1B_Q8_0'],
    buildLoadArgs: (sdk) => ({
      modelSrc: sdk.SD_V2_1_1B_Q8_0,
      modelType: 'sdcpp-generation',
      modelConfig: { prediction: 'v' },
    }),
  },
  'flux2-klein': {
    label: 'FLUX.2 [klein] (higher quality, slower)',
    // Shares QWEN3_4B_INST_Q4_K_M with the AI bot's chat preset rather than
    // its own copy, so the two features don't cache the same model twice.
    registryKeys: ['FLUX_2_KLEIN_4B_Q4_0', 'QWEN3_4B_INST_Q4_K_M', 'FLUX_2_KLEIN_4B_VAE'],
    buildLoadArgs: (sdk) => ({
      modelSrc: sdk.FLUX_2_KLEIN_4B_Q4_0,
      modelType: 'sdcpp-generation',
      modelConfig: { llmModelSrc: sdk.QWEN3_4B_INST_Q4_K_M, vaeModelSrc: sdk.FLUX_2_KLEIN_4B_VAE },
    }),
    // FLUX's guidance-distilled sampling needs its own cfgScale/guidance
    // pair; SD 2.1's classifier-free defaults would wash the image out.
    genArgs: { guidance: 3.5, cfgScale: 1 },
  },
};

const VIDEO_MODELS = {
  'wan2.1-1.3b': {
    label: 'Wan 2.1 T2V 1.3B (14.5GB, slow: minutes per clip)',
    registryKeys: ['WAN2_1_T2V_1_3B_FP16', 'UMT5_XXL_FP16', 'WAN_2_1_COMFYUI_REPACKAGED_VAE'],
    buildLoadArgs: (sdk) => ({
      modelSrc: sdk.WAN2_1_T2V_1_3B_FP16,
      modelType: 'sdcpp-generation',
      modelConfig: {
        mode: 'video',
        device: 'gpu',
        t5XxlModelSrc: sdk.UMT5_XXL_FP16,
        vaeModelSrc: sdk.WAN_2_1_COMFYUI_REPACKAGED_VAE,
        diffusionFlashAttention: true,
        offloadToCpu: true,
        vae_on_cpu: true,
        vaeTiling: true,
      },
    }),
  },
};

const imageLazyByKey = new Map();
const videoLazyByKey = new Map();

function lazyFor(registry, byKeyMap, key, label) {
  const entry = registry[key];
  if (!entry) throw new Error(`unknown model "${key}"`);
  if (!byKeyMap.has(key)) {
    byKeyMap.set(
      key,
      createLazyModel({
        label: `${label}:${key}`,
        // The picker's own label minus its trailing size/speed note, e.g.
        // "Stable Diffusion 2.1 (2.3GB, fast)" -> "Stable Diffusion 2.1".
        modelName: entry.label.replace(/\s*\([^)]*\)\s*$/, ''),
        modelKind: label,
        registryKeys: entry.registryKeys,
        buildLoadArgs: entry.buildLoadArgs,
      }),
    );
  }
  return byKeyMap.get(key);
}

function listImageModels() {
  return Object.entries(IMAGE_MODELS).map(([key, v]) => ({ key, label: v.label }));
}

function listVideoModels() {
  return Object.entries(VIDEO_MODELS).map(([key, v]) => ({ key, label: v.label }));
}

// diffusion() exposes no requestId, so a stop cancels by the model it runs on.
let currentImageModelId = null;
let imageCancelled = false;

async function generateImage(prompt, modelKey, opts = {}) {
  const key = modelKey && IMAGE_MODELS[modelKey] ? modelKey : Object.keys(IMAGE_MODELS)[0];
  const sdk = require('@qvac/sdk');
  imageCancelled = false;
  const modelId = await lazyFor(IMAGE_MODELS, imageLazyByKey, key, 'image').ensureLoaded();
  if (imageCancelled) throw new Error('Image generation stopped.');
  // Only what the caller pinned is sent, so the plain Generate image node keeps the engine defaults.
  const pinned = Object.fromEntries(
    ['width', 'height', 'seed', 'steps'].filter((k) => Number.isInteger(opts[k])).map((k) => [k, opts[k]]),
  );
  const { outputs } = sdk.diffusion({ modelId, prompt, ...IMAGE_MODELS[key].genArgs, ...pinned });
  currentImageModelId = modelId;
  try {
    const buffers = await outputs;
    if (imageCancelled) throw new Error('Image generation stopped.');
    return `data:image/png;base64,${Buffer.from(buffers[0]).toString('base64')}`;
  } finally {
    currentImageModelId = null;
  }
}

/** Stops the image generation in flight, including one still loading its model. Safe with nothing running. */
async function cancelImage() {
  imageCancelled = true;
  for (const lazy of imageLazyByKey.values()) await lazy.cancelLoad();
  if (!currentImageModelId) return;
  const sdk = require('@qvac/sdk');
  await sdk.cancel({ modelId: currentImageModelId }).catch(() => {});
}

let currentVideoRequestId = null;

/** Runs a short (17-frame) clip and returns its bytes; the SDK's own docs say
 *  this engine typically writes AVI. Callers should expect this to take
 *  minutes, not seconds. See `cancelVideo` for stopping one mid-generation. */
async function generateVideo(prompt, modelKey, frames, steps) {
  const key = modelKey && VIDEO_MODELS[modelKey] ? modelKey : Object.keys(VIDEO_MODELS)[0];
  const sdk = require('@qvac/sdk');
  const modelId = await lazyFor(VIDEO_MODELS, videoLazyByKey, key, 'video').ensureLoaded();
  const { requestId, outputs } = sdk.video({
    modelId,
    mode: 'txt2vid',
    prompt,
    negativePrompt: 'blurry, low quality, static, jittery, watermark',
    width: 480,
    height: 832,
    videoFrames: frames || 17,
    fps: 16,
    steps: steps || 30,
    cfgScale: 6.0,
    flowShift: 3.0,
    seed: 42,
    vaeTiling: true,
  });
  currentVideoRequestId = requestId;
  try {
    const buffers = await outputs;
    const video = buffers[0];
    return `data:video/avi;base64,${Buffer.from(video).toString('base64')}`;
  } finally {
    currentVideoRequestId = null;
  }
}

/** Cancels whatever video generation is in flight. The playground's Stop
 *  button calls this unconditionally, so a no-op (nothing running) must be safe. */
async function cancelVideo() {
  for (const lazy of videoLazyByKey.values()) await lazy.cancelLoad();
  if (!currentVideoRequestId) return;
  const sdk = require('@qvac/sdk');
  await sdk.cancel({ requestId: currentVideoRequestId }).catch(() => {});
}

async function unloadAll() {
  for (const lazy of imageLazyByKey.values()) await lazy.unload();
  for (const lazy of videoLazyByKey.values()) await lazy.unload();
}

/** Stops any image or video model that is still loading or downloading. */
async function cancelLoad() {
  for (const lazy of [...imageLazyByKey.values(), ...videoLazyByKey.values()]) await lazy.cancelLoad();
}

module.exports = {
  cancelLoad,
  listImageModels,
  listVideoModels,
  generateImage,
  cancelImage,
  generateVideo,
  cancelVideo,
  unload: unloadAll,
};
