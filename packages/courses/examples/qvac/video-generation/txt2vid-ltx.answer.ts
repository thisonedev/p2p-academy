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

  const { progressStream, outputs } = video({
    modelId,
    mode: "txt2vid",
    prompt: "rain falling on a quiet street at night, distant thunder",
    width: 512,
    height: 320,
    videoFrames: 49,
    fps: 24,
    steps: 10,
    cfgScale: 1,
    seed: 42,
    temporalTiling: true,
  });
  for await (const { step, totalSteps } of progressStream) console.log(`▸ step ${step}/${totalSteps}`);
  const [clip] = await outputs;
  fs.writeFileSync("output/video-generation/ltx.avi", clip!);
  console.log("▸ Saved ltx.avi");

  await unloadModel({ modelId });
}

main().catch(console.error);
