import fs from "node:fs";
import { loadModel, diffusion, unloadModel, MOSS_IMAGE_SFT_5B_BF16, MOSS_IMAGE_SFT_TOKENIZER, MOSS_IMAGE_VAE, QWEN3_5_9B_MULTIMODAL_Q4_K_M } from "@qvac/sdk";

async function main() {
  // 1: load MOSS-Image

  const layout = {
    summary: { meta: ["poster"], canvas: "single", caption: "A minimalist travel poster of a snowy mountain at sunrise, flat illustration style." },
    items: [
      { label: "text", caption: "Bold white sans-serif title across the top of the poster.", text: "SUMMIT", bbox: [-336, -264, -240, 264] },
      { label: "object", caption: "A snowy mountain peak lit by an orange sunrise.", bbox: [-168, -240, 288, 240] },
    ],
    bbox_coord_space: "abs_centralized",
    bbox_format: "yxyx",
  };

  // 2: generate the poster and save it

  await unloadModel({ modelId });
}

main().catch(console.error);
