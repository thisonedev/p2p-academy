import { loadModel, transcribe, unloadModel, PARAKEET_TRANSCRIBEPSY_250M_Q8_0 } from "@qvac/sdk";

async function main() {
  // 1: load TranscribePsy

  // 2: transcribe the sample and log the speed

  await unloadModel({ modelId });
}

main().catch(console.error);
