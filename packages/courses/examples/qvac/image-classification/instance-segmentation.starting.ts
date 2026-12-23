import fs from "node:fs";
import { loadModel, segmentImage, unloadModel, RTMDET_INS_M_COCO_F16 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: RTMDET_INS_M_COCO_F16 });

  // 1: segment the photo and log each object

  await unloadModel({ modelId });
}

main().catch(console.error);
