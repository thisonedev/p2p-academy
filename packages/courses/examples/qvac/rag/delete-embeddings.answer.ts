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
    "Machine learning is a subset of artificial intelligence that focuses on algorithms.",
    "Deep learning uses neural networks with multiple layers for complex patterns.",
    "Natural language processing combines computational linguistics with machine learning.",
  ];

  const corestore = new Corestore(path.join(os.tmpdir(), "qvac-rag-delete"));
  const rag = createRag({ corestore, embeddings });
  await rag.ready();

  const namespace = "delete-embeddings-demo";
  await rag.createNamespace({ name: namespace, space });
  await rag.ingest({ namespace, documents: samples.map((text, i) => ({ id: `doc-${i + 1}`, text })) });

  const search = () => rag.search({ scope: { namespace }, query: "neural networks", k: 5 });
  console.log(`▸ Before delete: ${(await search()).length} matches`);

  const { deleted } = await rag.deleteDocuments({ namespace, documentIds: ["doc-1"] });
  console.log(`▸ Deleted ${deleted.length} document`);

  console.log(`▸ After delete: ${(await search()).length} matches`);
  await rag.dropNamespace({ name: namespace });

  await rag.close();
  await corestore.close();
  await unloadModel({ modelId });
  await close();
}

main().catch(console.error);
