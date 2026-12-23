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

  // 1: search the "recipes" namespace for the sandwich question with k: 3

  // 2: log each result's score and content

  await rag.close();
  await corestore.close();
  await unloadModel({ modelId });
  await close();
}

main().catch(console.error);
