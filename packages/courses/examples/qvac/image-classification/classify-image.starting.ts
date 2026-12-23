import { loadModel, classify, unloadModel, MOBILENETV3_3CLASS_V3_FP16 } from "@qvac/sdk";
import fs from "node:fs";

async function main() {
  const modelId = await loadModel({
    modelSrc: MOBILENETV3_3CLASS_V3_FP16,
    modelType: "ggml-classification",
  });

  // 1: read the image with fs.readFileSync

  // 2: call classify({ modelId, image }) and log each label and confidence

  await unloadModel({ modelId });
}

main().catch(console.error);