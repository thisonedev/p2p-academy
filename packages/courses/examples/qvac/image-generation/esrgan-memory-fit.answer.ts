import { assessModelFit, SD_V2_1_1B_Q8_0, REALESRGAN_X4PLUS_ANIME_6B } from "@qvac/sdk";

const toGib = (pools: { usedBytes: number }[]) => pools.reduce((sum, p) => sum + p.usedBytes, 0) / 1024 ** 3;

async function main() {
  for (const tileSize of [128, 512]) {
    const result = await assessModelFit({
      models: [{
        modelSrc: SD_V2_1_1B_Q8_0,
        modelConfig: {
          prediction: "v",
          upscaler: { type: "esrgan", modelSrc: REALESRGAN_X4PLUS_ANIME_6B, tileSize },
        },
      }],
    });
    const gib = toGib(result.pools);
    console.log(`▸ tile ${tileSize}: ${result.verdict}, ${gib.toFixed(2)} GiB`);
  }
}

main().catch(console.error);
