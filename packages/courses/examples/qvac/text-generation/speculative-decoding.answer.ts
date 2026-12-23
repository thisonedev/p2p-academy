import { loadModel, completion, unloadModel, QWEN3_5_0_8B_MTP_Q4_K_M } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({
    modelSrc: QWEN3_5_0_8B_MTP_Q4_K_M,
    modelConfig: { ctxSize: 4096, specType: "draft-mtp", specDraftNMax: 3 },
  });

  const final = await completion({
    modelId,
    history: [{ role: "user", content: "Count from one to twenty in words." }],
    stream: false,
    generationParams: { temperature: 0, seed: 42, predict: 128 },
  }).final;

  console.log(`▸ Drafted: ${final.stats?.draftTokens}`);
  console.log(`▸ Accepted: ${final.stats?.draftAcceptedTokens}`);

  await unloadModel({ modelId });
}

main().catch(console.error);
