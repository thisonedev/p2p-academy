import { loadModel, completion, unloadModel, DeadlineExceededError, QWEN3_600M_INST_Q4 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: QWEN3_600M_INST_Q4 });

  try {
    await completion({
      modelId,
      history: [{ role: "user", content: "Write a long essay about the history of Rome." }],
      stream: false,
      rpcOptions: { deadline: { runMs: 1000 } },
    }).final;
    console.log("▸ Finished in time");
  } catch (error) {
    if (!(error instanceof DeadlineExceededError)) throw error;
    console.log(`▸ Stopped: ${error.boundary} limit of ${error.timeoutMs} ms`);
  }

  await unloadModel({ modelId });
}

main().catch(console.error);
