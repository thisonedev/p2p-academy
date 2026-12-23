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

  const corestore = new Corestore(path.join(os.tmpdir(), "qvac-rag-drop"));
  const rag = createRag({ corestore, embeddings });
  await rag.ready();

  const namespace = "delete-workspace-demo";
  const samples = ["A temporary namespace holds documents we want to remove in one go."];
  await rag.createNamespace({ name: namespace, space });
  await rag.ingest({ namespace, documents: samples.map((text, i) => ({ id: `doc-${i + 1}`, text })) });
  console.log(`▸ Created namespace '${namespace}' with ${samples.length} document`);

  const dropped = await rag.dropNamespace({ name: namespace });
  console.log(`▸ Deleted namespace '${dropped.name}' with ${dropped.documentCount} document`);
  console.log(`▸ Namespaces left: ${(await rag.listNamespaces()).length}`);

  await rag.close();
  await corestore.close();
  await unloadModel({ modelId });
  await close();
}

main().catch(console.error);
