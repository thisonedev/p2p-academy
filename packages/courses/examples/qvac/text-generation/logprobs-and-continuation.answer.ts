import { loadModel, completion, unloadModel, LLAMA_3_2_1B_INST_Q4_0 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: LLAMA_3_2_1B_INST_Q4_0 });

  const run = completion({
    modelId,
    history: [
      { role: "user", content: "What is the capital of France?" },
      { role: "assistant", content: "The capital of France is" },
    ],
    stream: true,
    generationParams: { continueFinalMessage: true, topLogprobs: 3, predict: 1, temperature: 0 },
  });

  for await (const event of run.events) {
    if (event.type !== "contentDelta" || !event.logprobs) continue;
    for (const token of event.logprobs) {
      for (const choice of token.topLogprobs) {
        console.log(`▸ ${JSON.stringify(choice.text)} ${Math.exp(choice.logprob).toFixed(3)}`);
      }
    }
  }

  await unloadModel({ modelId });
}

main().catch(console.error);
