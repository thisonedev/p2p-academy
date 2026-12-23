import { loadModel, unloadModel, embedBatch, close, GTE_LARGE_FP16 } from "@qvac/sdk";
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

  const samples = [
    "Machine learning is a subset of artificial intelligence that focuses on algorithms that can learn from data.",
    "Deep learning uses neural networks with multiple layers to process complex data patterns.",
    "Natural language processing combines computational linguistics with machine learning.",
  ];

  const corestore = new Corestore(path.join(os.tmpdir(), "qvac-rag-save"));
  const rag = createRag({ corestore });
  await rag.ready();

  const { spaceId } = await rag.createNamespace({ name: "save-embeddings-demo", space });
  const { embedding: vectors } = await embedBatch({ modelId, inputs: samples });

  const result = await rag.ingest({
    namespace: "save-embeddings-demo",
    documents: samples.map((content, i) => ({
      id: `doc-${i + 1}`,
      spaceId,
      chunks: [{ content, embedding: vectors[i]! }],
    })),
  });

  console.log(`▸ Saved ${result.documents.length}/${samples.length} documents with their embeddings`);
  await rag.dropNamespace({ name: "save-embeddings-demo" });

  await rag.close();
  await corestore.close();
  await unloadModel({ modelId });
  await close();
}

main().catch(console.error);
