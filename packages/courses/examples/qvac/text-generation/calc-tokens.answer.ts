import { loadModel, calcTokens, unloadModel, QWEN3_600M_INST_Q4 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: QWEN3_600M_INST_Q4, modelConfig: { ctxSize: 4096 } });

  const question = "Summarize this conversation.";
  const raw = await calcTokens({ modelId, text: question });
  console.log(`▸ Text alone: ${raw}`);

  const rendered = await calcTokens({
    modelId,
    history: [{ role: "system", content: "You are a helpful assistant." }],
    text: question,
  });
  console.log(`▸ Conversation: ${rendered}`);
  console.log(`▸ Fits: ${rendered + 256 <= 4096}`);

  await unloadModel({ modelId });
}

main().catch(console.error);
