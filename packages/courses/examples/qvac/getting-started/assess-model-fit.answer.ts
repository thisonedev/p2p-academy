import {
  assessModelFit,
  QWEN3_600M_INST_Q4,
  QWEN3_8_27B_MULTIMODAL_UD_Q8_K_XL,
} from "@qvac/sdk";

const candidates = [QWEN3_600M_INST_Q4, QWEN3_8_27B_MULTIMODAL_UD_Q8_K_XL];

async function main() {
  const result = await assessModelFit({
    models: candidates.map((modelSrc) => ({ modelSrc, modelConfig: { ctxSize: 8192 } })),
  });

  const gib = (n: number) => (n / 1024 ** 3).toFixed(2);
  for (const pool of result.pools) {
    console.log(`▸ Pool ${pool.id}: ${gib(pool.usedBytes)} GiB needed`);
  }

  for (const [index, model] of result.models.entries()) {
    console.log(`▸ ${candidates[index]!.name}: ${model.status}`);
  }

  console.log("▸ Combined verdict:", result.verdict);
}

main().catch(console.error);
