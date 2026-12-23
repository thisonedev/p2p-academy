import { loadModel, textToSpeech, unloadModel, TTS_QWEN3_TTS_12HZ_1_7B_CUSTOMVOICE_TALKER_BF16, TTS_QWEN3_TTS_12HZ_1_7B_CUSTOMVOICE_MMPROJ_BF16 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({
    modelSrc: TTS_QWEN3_TTS_12HZ_1_7B_CUSTOMVOICE_TALKER_BF16,
    modelType: "tts",
    modelConfig: {
      ttsEngine: "qwen3-tts",
      qwen3TtsCodecModelSrc: TTS_QWEN3_TTS_12HZ_1_7B_CUSTOMVOICE_MMPROJ_BF16,
      language: "english",
      seed: 1234,
    },
  });

  const result = textToSpeech({ modelId, text: "The train leaves in ten minutes.", stream: true });
  const samples: number[] = [];
  for await (const sample of result.bufferStream) samples.push(sample);
  console.log(`▸ Samples: ${samples.length} at ${await result.sampleRate} Hz`);

  await unloadModel({ modelId });
}

main().catch(console.error);
