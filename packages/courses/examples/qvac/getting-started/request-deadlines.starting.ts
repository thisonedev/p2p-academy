import { loadModel, completion, unloadModel, DeadlineExceededError, QWEN3_600M_INST_Q4 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: QWEN3_600M_INST_Q4 });

  // 1: run the essay with a one second limit

  await unloadModel({ modelId });
}

main().catch(console.error);
