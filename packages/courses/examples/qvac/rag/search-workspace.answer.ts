import { loadModel, unloadModel, embed, embedBatch, close, GTE_LARGE_FP16 } from "@qvac/sdk";
import { createRag, type EmbeddingSpace } from "@qvac/rag";
import Corestore from "corestore";
import os from "node:os";
import path from "node:path";

// Names the model behind the vectors. A namespace only accepts vectors from its own space.
const space: EmbeddingSpace = {
  model: "gte-large",
  revision: "fp16",
  dimensions: 1024,
  metric: "cosine",
  normalized: false,
  documentEncoding: "",
  queryEncoding: "",
  preprocessing: "none",
};

async function main() {
  const modelId = await loadModel({ modelSrc: GTE_LARGE_FP16 });

  const embeddings = {
    space,
    embedDocuments: async (texts: string[]) => {
      const { embedding } = await embedBatch({ modelId, inputs: texts });
      return Float32Array.from(embedding.flat());
    },
    embedQuery: async (text: string) => {
      const { embedding } = await embed({ modelId, text });
      return Float32Array.from(embedding);
    },
  };

  const samples = [
    "Take two slices of bread, spread peanut butter on one, jelly on the other, then press them together.",
    "Heat water to 205°F, pour 30g of water for the bloom, wait 30s, then pour in slow circles.",
    "Generics let you write a function once and let callers pick the type at the call site.",
  ];

  const corestore = new Corestore(path.join(os.tmpdir(), "qvac-rag-search"));
  const rag = createRag({ corestore, embeddings });
  await rag.ready();

  await rag.createNamespace({ name: "recipes", space });
  await rag.ingest({
    namespace: "recipes",
    documents: samples.map((text, i) => ({ id: `doc-${i + 1}`, text })),
  });

  const results = await rag.search({
    scope: { namespace: "recipes" },
    query: "How do I make a peanut butter sandwich?",
    k: 3,
  });

  results.forEach((result, index) => {
    console.log(`${index + 1}. (Score: ${result.score.toFixed(4)})`);
    console.log(`   ${result.content}`);
  });

  await rag.close();
  await corestore.close();
  await unloadModel({ modelId });
  await close();
}

main().catch(console.error);
