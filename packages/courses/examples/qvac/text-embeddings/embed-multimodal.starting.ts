import path from "node:path";
import { loadModel, embedBatch, unloadModel, EMBEDDINGGEMMA_2_Q8_0, MMPROJ_EMBEDDINGGEMMA_2_Q8_0 } from "@qvac/sdk";

const dot = (a: number[], b: number[]) => a.reduce((sum, v, i) => sum + v * b[i]!, 0);

async function main() {
  // 1: load EmbeddingGemma 2 with its projector

  // 2: embed the three inputs and compare them

  await unloadModel({ modelId });
}

main().catch(console.error);
