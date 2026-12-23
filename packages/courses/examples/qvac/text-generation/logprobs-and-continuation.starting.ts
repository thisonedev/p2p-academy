import { loadModel, completion, unloadModel, LLAMA_3_2_1B_INST_Q4_0 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: LLAMA_3_2_1B_INST_Q4_0 });

  // 1: continue the unfinished answer and ask for three candidates

  // 2: log each candidate with its probability

  await unloadModel({ modelId });
}

main().catch(console.error);
