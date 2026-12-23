import fs from "node:fs";
import { loadModel, diffusion, unloadModel, MOSS_IMAGE_SFT_5B_BF16, MOSS_IMAGE_SFT_TOKENIZER, MOSS_IMAGE_VAE, QWEN3_5_9B_MULTIMODAL_Q4_K_M } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({
    modelSrc: MOSS_IMAGE_SFT_5B_BF16,
    modelType: "sdcpp-generation",
    modelConfig: {
      llmModelSrc: QWEN3_5_9B_MULTIMODAL_Q4_K_M,
      vaeModelSrc: MOSS_IMAGE_VAE,
      tokenizerSrc: MOSS_IMAGE_SFT_TOKENIZER,
      flashAttention: true,
    },
  });

  const layout = {
    summary: { meta: ["poster"], canvas: "single", caption: "A minimalist travel poster of a snowy mountain at sunrise, flat illustration style." },
    items: [
      { label: "text", caption: "Bold white sans-serif title across the top of the poster.", text: "SUMMIT", bbox: [-336, -264, -240, 264] },
      { label: "object", caption: "A snowy mountain peak lit by an orange sunrise.", bbox: [-168, -240, 288, 240] },
    ],
    bbox_coord_space: "abs_centralized",
    bbox_format: "yxyx",
  };

  const { progressStream, outputs } = diffusion({
    modelId,
    prompt: JSON.stringify(layout),
    width: 768,
    height: 768,
    steps: 20,
    cfgScale: 3,
    samplingMethod: "euler",
    scheduler: "discrete",
    seed: 42,
  });
  for await (const { step, totalSteps } of progressStream) console.log(`▸ step ${step}/${totalSteps}`);
  const [poster] = await outputs;
  fs.writeFileSync("output/image-generation/poster.png", poster!);
  console.log("▸ Saved poster.png");

  await unloadModel({ modelId });
}

main().catch(console.error);
