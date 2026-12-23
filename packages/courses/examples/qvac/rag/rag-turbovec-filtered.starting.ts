import { createVectorIndex, embed, embedBatch, loadModel, unloadModel, GTE_LARGE_FP16 } from "@qvac/sdk";

async function main() {
  const documents = [
    "Saturn moon Titan has lakes and rain made of liquid methane.",
    "Solar panels convert sunlight into electricity.",
    "Honeybees share the location of flowers through a waggle dance.",
    "The Pacific Ocean is the largest and deepest ocean on Earth.",
  ];
  const modelId = await loadModel({ modelSrc: GTE_LARGE_FP16 });
  const { embedding: vectors } = await embedBatch({ modelId, inputs: documents });
  const index = await createVectorIndex({ dim: vectors[0]!.length });
  await index.add({ ids: ["1", "2", "3", "4"], vectors });
  const { embedding: queryVector } = await embed({ modelId, text: "Which ocean is the biggest?" });

  // 1: search everything, then only ids 1 and 2

  await index.dispose();
  await unloadModel({ modelId });
}

main().catch(console.error);
