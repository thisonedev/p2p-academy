import fs from "node:fs";
import { loadModel, video, unloadModel, LTX_2_3_22B_Q2_K, GEMMA_3_12B_Q4_K_XL, LTX_2_3_VIDEO_VAE, LTX_2_3_AUDIO_VAE, LTX_2_3_22B_DISTILLED_EMBEDDINGS_CONNECTORS } from "@qvac/sdk";

async function main() {
  // 1: load LTX with its four companion files

  // 2: generate the clip and save it

  await unloadModel({ modelId });
}

main().catch(console.error);
