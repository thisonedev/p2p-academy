import { loadModel, getReadiness, unloadModel, QWEN3_600M_INST_Q4 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: QWEN3_600M_INST_Q4 });

  // 1: read and log the readiness

  await unloadModel({ modelId });
}

main().catch(console.error);
