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
    "PostgreSQL is an open-source relational database that extends SQL with advanced features. It supports JSON, full-text search, and custom data types, making it suitable for both transactional and analytical workloads. Performance tuning involves indexing, query optimization, and connection pooling.",
    "Kubernetes is an open-source container orchestration platform that automates the deployment, scaling, and management of containerized applications. It groups containers into pods and provides service discovery, load balancing, and self-healing capabilities. Cluster management relies on etcd for state and kubelet for node communication.",
    "React is a JavaScript library for building user interfaces, originally developed by Facebook. It uses a component-based architecture and a virtual DOM to efficiently update the browser when state changes. Hooks like useState and useEffect manage state and side effects in functional components.",
  ];

  const corestore = new Corestore(path.join(os.tmpdir(), "qvac-rag-chunk"));
  // 1: pass chunking: { chunkSize: 50, chunkOverlap: 10 } to createRag
  const rag = createRag({ corestore, embeddings });
  await rag.ready();

  await rag.createNamespace({ name: "tech", space });

  // 2: ingest the samples into "tech" and log how many chunks they became

  await rag.close();
  await corestore.close();
  await unloadModel({ modelId });
  await close();
}

main().catch(console.error);
