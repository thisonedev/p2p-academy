'use strict';

// 3-class MobileNetV3 classifier from the model registry: food / report / other.

const { createLazyModel } = require('./media-models.cjs');

const lazy = createLazyModel({
  label: 'classify',
  registryKeys: ['MOBILENETV3_3CLASS_V3_FP16'],
  buildLoadArgs: (sdk) => ({ modelSrc: sdk.MOBILENETV3_3CLASS_V3_FP16, modelType: 'ggml-classification' }),
});

function bufferFromDataUrl(dataUrl) {
  const comma = dataUrl.indexOf(',');
  const base64 = comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl;
  return Buffer.from(base64, 'base64');
}

async function classifyImage(imageDataUrl) {
  const sdk = require('@qvac/sdk');
  const modelId = await lazy.ensureLoaded();
  const results = await sdk.classify({ modelId, image: bufferFromDataUrl(imageDataUrl) });
  return results.map(({ label, confidence }) => `${label}: ${(confidence * 100).toFixed(1)}%`).join('\n');
}

module.exports = { classifyImage, unload: lazy.unload, cancelLoad: lazy.cancelLoad };
