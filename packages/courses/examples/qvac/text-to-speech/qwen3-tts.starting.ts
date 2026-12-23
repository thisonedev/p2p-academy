import { loadModel, textToSpeech, unloadModel, TTS_QWEN3_TTS_12HZ_1_7B_CUSTOMVOICE_TALKER_BF16, TTS_QWEN3_TTS_12HZ_1_7B_CUSTOMVOICE_MMPROJ_BF16 } from "@qvac/sdk";

async function main() {
  // 1: load the talker and its projector

  // 2: synthesize a sentence and count the samples

  await unloadModel({ modelId });
}

main().catch(console.error);
