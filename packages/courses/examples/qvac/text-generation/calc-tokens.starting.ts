import { loadModel, calcTokens, unloadModel, QWEN3_600M_INST_Q4 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: QWEN3_600M_INST_Q4, modelConfig: { ctxSize: 4096 } });

  // 1: count the question on its own

  // 2: count the conversation and check it leaves room for a reply

  await unloadModel({ modelId });
}

main().catch(console.error);
