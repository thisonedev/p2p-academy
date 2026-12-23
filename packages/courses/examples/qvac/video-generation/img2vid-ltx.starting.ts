import fs from "node:fs";
import { loadModel, video, unloadModel, LTX_2_3_22B_Q2_K, GEMMA_3_12B_Q4_K_XL, LTX_2_3_VIDEO_VAE, LTX_2_3_AUDIO_VAE, LTX_2_3_22B_DISTILLED_EMBEDDINGS_CONNECTORS } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({
    modelSrc: LTX_2_3_22B_Q2_K,
    modelType: "sdcpp-generation",
    modelConfig: {
      mode: "video",
      llmModelSrc: GEMMA_3_12B_Q4_K_XL,
      vaeModelSrc: LTX_2_3_VIDEO_VAE,
      audioVaeModelSrc: LTX_2_3_AUDIO_VAE,
      embeddingsConnectorsModelSrc: LTX_2_3_22B_DISTILLED_EMBEDDINGS_CONNECTORS,
      diffusionFlashAttention: true,
      vaeTiling: true,
    },
  });

  // 1: animate the portrait and save it

  await unloadModel({ modelId });
}

main().catch(console.error);
