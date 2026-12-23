import fs from "node:fs";
import { loadModel, embedBatch, unloadModel, ModelType, MEGALOC_F16 } from "@qvac/sdk";

const dot = (a: number[], b: number[]) => a.reduce((sum, v, i) => sum + v * b[i]!, 0);

async function main() {
  // 1: load MegaLoc

  // 2: embed the three photos and compare them

  await unloadModel({ modelId });
}

main().catch(console.error);
