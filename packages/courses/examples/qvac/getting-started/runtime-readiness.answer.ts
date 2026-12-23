import { loadModel, getReadiness, unloadModel, QWEN3_600M_INST_Q4 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({ modelSrc: QWEN3_600M_INST_Q4 });

  const { runtime, capabilities, models } = await getReadiness();
  const completion = capabilities.find((c) => c.id === "completion");
  console.log(`▸ Runtime: ${runtime.state}`);
  console.log(`▸ Completion: ${completion?.state} ${completion?.reason ?? ""}`);
  console.log(`▸ Models: ${models.map((m) => m.state).join(", ")}`);

  await unloadModel({ modelId });
}

main().catch(console.error);
