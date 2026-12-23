import { assessModelFit, SD_V2_1_1B_Q8_0, REALESRGAN_X4PLUS_ANIME_6B } from "@qvac/sdk";

const toGib = (pools: { usedBytes: number }[]) => pools.reduce((sum, p) => sum + p.usedBytes, 0) / 1024 ** 3;

async function main() {
  // 1: assess a small and a large tile
}

main().catch(console.error);
