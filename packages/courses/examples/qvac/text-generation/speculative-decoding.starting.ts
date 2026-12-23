import { loadModel, completion, unloadModel, QWEN3_5_0_8B_MTP_Q4_K_M } from "@qvac/sdk";

async function main() {
  // 1: load Qwen3.5 0.8B with MTP drafting

  // 2: run a completion and log both draft counts

  await unloadModel({ modelId });
}

main().catch(console.error);
