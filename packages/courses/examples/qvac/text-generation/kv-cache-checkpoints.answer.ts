import { loadModel, completion, deleteCache, unloadModel, QWEN3_5_0_8B_MULTIMODAL_Q8_0 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({
    modelSrc: QWEN3_5_0_8B_MULTIMODAL_Q8_0,
    modelConfig: { ctxSize: 4096, cacheCheckpoints: 2 },
  });

  const kvCache = "order-support";
  await deleteCache({ kvCacheKey: kvCache });
  const generationParams = { temperature: 0, seed: 42, predict: 48 };

  const orders = Array.from(
    { length: 12 },
    (_, i) => `Order ${100 + i} shipped on day ${i + 1} from the Lyon warehouse.`,
  ).join(" ");
  const history = [{ role: "user", content: `${orders} When did order 103 ship?` }];

  const first = await completion({ modelId, history, stream: false, kvCache, generationParams }).final;
  console.log(`▸ First turn: ${first.stats?.promptTokens} prompt tokens`);

  history.push({ role: "assistant", content: first.cacheableAssistantContent ?? first.contentText });
  history.push({ role: "user", content: "And order 105?" });

  const second = await completion({ modelId, history, stream: false, kvCache, generationParams }).final;
  console.log(`▸ Second turn: ${second.stats?.promptTokens} prompt tokens`);

  history[history.length - 1] = { role: "user", content: "And order 108?" };
  const edited = await completion({ modelId, history, stream: false, kvCache, generationParams }).final;
  console.log(`▸ Edited turn: ${edited.stats?.promptTokens} prompt tokens`);

  await unloadModel({ modelId });
}

main().catch(console.error);
