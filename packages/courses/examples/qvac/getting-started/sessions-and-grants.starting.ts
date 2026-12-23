import { openSession, capabilityPermissions, CAPABILITY_CONTRACTS, CapabilityNotGrantedError, close, QWEN3_600M_INST_Q4 } from "@qvac/sdk";

async function main() {
  // 1: open a session limited to completion

  // 2: try an allowed and a refused operation

  await close();
}

main().catch(console.error);
