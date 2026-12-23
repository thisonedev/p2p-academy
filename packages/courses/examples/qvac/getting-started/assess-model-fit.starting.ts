import {
  assessModelFit,
  QWEN3_600M_INST_Q4,
  QWEN3_8_27B_MULTIMODAL_UD_Q8_K_XL,
} from "@qvac/sdk";

async function main() {
  // 1: pass both candidates to assessModelFit, then log each memory pool, each model's status, and the combined verdict
}

main().catch(console.error);
