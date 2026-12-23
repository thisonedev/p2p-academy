import { loadModel, transcribe, unloadModel, PARAKEET_TRANSCRIBEPSY_250M_Q8_0 } from "@qvac/sdk";

async function main() {
  const modelId = await loadModel({
    modelSrc: PARAKEET_TRANSCRIBEPSY_250M_Q8_0,
    modelType: "parakeet-transcription",
  });

  const run = transcribe({ modelId, audioChunk: "./examples/qvac/transcription/input/sample-16khz.wav" });
  console.log(`▸ ${await run}`);
  const stats = await run.stats;
  console.log(`▸ Audio: ${stats?.audioDuration} ms, encoder ${stats?.encoderTime} ms, decoder ${stats?.decoderTime} ms`);

  await unloadModel({ modelId });
}

main().catch(console.error);
