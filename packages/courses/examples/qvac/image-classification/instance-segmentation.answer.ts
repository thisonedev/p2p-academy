import fs from "node:fs";
import { loadModel, segmentImage, unloadModel, RTMDET_INS_M_COCO_F16 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: RTMDET_INS_M_COCO_F16 });

  const { width, height, instances } = await segmentImage({
    modelId,
    image: fs.readFileSync("./examples/qvac/multimodal/input/cat.png"),
    scoreThreshold: 0.5,
    maxInstances: 10,
  });
  console.log(`▸ Size: ${width}x${height}`);
  for (const { classId, score, mask } of instances) {
    console.log(`▸ class ${classId} score ${score.toFixed(2)} mask ${mask.byteLength} bytes`);
  }

  await unloadModel({ modelId });
}

main().catch(console.error);
