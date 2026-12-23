import path from "node:path";
import { loadModel, embedBatch, unloadModel, EMBEDDINGGEMMA_2_Q8_0, MMPROJ_EMBEDDINGGEMMA_2_Q8_0 } from "@qvac/sdk";

const dot = (a: number[], b: number[]) => a.reduce((sum, v, i) => sum + v * b[i]!, 0);

async function main() {
  const modelId = await loadModel({
    modelSrc: EMBEDDINGGEMMA_2_Q8_0,
    modelType: "llamacpp-embedding",
    modelConfig: { projectionModelSrc: MMPROJ_EMBEDDINGGEMMA_2_Q8_0, ctxSize: 2048, batchSize: 2048 },
  });

  const { embedding } = await embedBatch({
    modelId,
    inputs: [
      "task: search result | query: a photo of a cat",
      ["title: none | text: ", { media: { type: "filePath", value: path.resolve("./examples/qvac/multimodal/input/cat.png") } }],
      [{ media: { type: "filePath", value: path.resolve("./examples/qvac/transcription/input/sample-16khz.wav") } }],
    ],
  });
  const [query, image, audio] = embedding;
  console.log(`▸ Text to image: ${dot(query!, image!).toFixed(4)}`);
  console.log(`▸ Text to audio: ${dot(query!, audio!).toFixed(4)}`);

  await unloadModel({ modelId });
}

main().catch(console.error);
