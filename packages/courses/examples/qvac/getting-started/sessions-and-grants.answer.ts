import { openSession, capabilityPermissions, CAPABILITY_CONTRACTS, CapabilityNotGrantedError, close, QWEN3_600M_INST_Q4 } from "@qvac/sdk";

async function main() {
  const plugin = openSession({
    name: "plugin",
    grant: [
      "runtime/loadModel",
      ...capabilityPermissions(CAPABILITY_CONTRACTS.completion),
    ],
  });

  const modelId = await plugin.loadModel({ modelSrc: QWEN3_600M_INST_Q4 });
  await plugin.completion({ modelId, history: [{ role: "user", content: "Hi" }], stream: false }).final;
  console.log("▸ Completion allowed");
  try {
    await plugin.embed({ modelId, text: "Hi" });
  } catch (error) {
    if (!(error instanceof CapabilityNotGrantedError)) throw error;
    console.log("▸ Embedding refused");
  }
  await plugin.close();

  await close();
}

main().catch(console.error);
