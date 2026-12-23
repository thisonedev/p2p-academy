import fs from "node:fs";
import { loadModel, classify, unloadModel, MOBILENETV3_3CLASS_V3_FP16 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({
    modelSrc: MOBILENETV3_3CLASS_V3_FP16,
    modelType: "ggml-classification",
  });

  const image = fs.readFileSync("./examples/qvac/image-classification/input/basic_test.jpg");
  const results = await classify({ modelId, image });

  console.log("Classification results:");
  for (const { label, confidence } of results) {
    console.log(`  ${label}: ${(confidence * 100).toFixed(1)}%`);
  }

  await unloadModel({ modelId });
}

main().catch(console.error);
