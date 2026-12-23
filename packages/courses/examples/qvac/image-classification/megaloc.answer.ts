import fs from "node:fs";
import { loadModel, embedBatch, unloadModel, ModelType, MEGALOC_F16 } from "@qvac/sdk";

const dot = (a: number[], b: number[]) => a.reduce((sum, v, i) => sum + v * b[i]!, 0);

async function main() {
  const modelId = await loadModel({ modelSrc: MEGALOC_F16, modelType: ModelType.ggmlImageEmbedding });

  const { embedding } = await embedBatch({
    modelId,
    inputs: [
      { image: fs.readFileSync("./examples/qvac/image-classification/input/street.png") },
      { image: fs.readFileSync("./examples/qvac/image-classification/input/street-closer.png") },
      { image: fs.readFileSync("./examples/qvac/multimodal/input/cat.png") },
    ],
  });
  const [street, closer, cat] = embedding;
  console.log(`▸ Same street: ${dot(street!, closer!).toFixed(4)}`);
  console.log(`▸ Street and cat: ${dot(street!, cat!).toFixed(4)}`);

  await unloadModel({ modelId });
}

main().catch(console.error);
