import { completion, loadModel, unloadModel, VERBOSITY, LLAMA_3_2_1B_INST_Q4_0 } from "@qvac/sdk";

const history = [
  {
    role: "user",
    content: "Explain the difference between pipeline and tensor parallelism in one paragraph.",
  },
];

const modelId = await loadModel({
  modelSrc: LLAMA_3_2_1B_INST_Q4_0,
  modelType: "llamacpp-completion",
  modelConfig: {
    splitMode: "layer",
    tensorSplit: "1,1",
    mainGpu: 0,
    ctxSize: 4096,
    gpuLayers: 99,
    verbosity: VERBOSITY.ERROR,
  },
});

const result = completion({ modelId, history, stream: true });
for await (const token of result.tokenStream) {
  process.stdout.write(token);
}
const stats = await result.stats;
console.log("\n\n▸ Stats:", stats);

await unloadModel({ modelId, clearStorage: false });
