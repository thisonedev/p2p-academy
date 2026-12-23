import { spawn } from "node:child_process";
import {
  loadModel,
  unloadModel,
  transcribeStream,
  WHISPER_TINY,
  VAD_SILERO_5_1_2,
} from "@qvac/sdk";

const SAMPLE_RATE = 16000;
const BYTES_PER_SAMPLE = 4;
const CHUNK_SIZE = Math.floor(0.1 * SAMPLE_RATE) * BYTES_PER_SAMPLE;

const WHISPER_TINY_F32LE_LOAD_CONFIG = {
  vadModelSrc: VAD_SILERO_5_1_2,
  audioFormat: "f32le",
  strategy: "greedy",
  threads: 4,
  language: "en",
  noTimestamps: true,
  suppressBlank: true,
  suppressNst: true,
  temperature: 0.0,
  vadParams: {
    threshold: 0.6,
    minSpeechDurationMs: 250,
    minSilenceDurationMs: 500,
    maxSpeechDurationS: 15.0,
    speechPadMs: 200,
  },
} as const;

const audioFilePath =
  process.argv[2] ?? "./examples/qvac/transcription/input/sample-16khz.wav";

async function main() {
  // 1: load Whisper + VAD via WHISPER_TINY_F32LE_LOAD_CONFIG

  // 2: open a transcribeStream session

  // 3: pipe the WAV file through ffmpeg into session.write

  // 4: on ffmpeg close, session.end(), iterate segments, log, join, unload

  void modelId;
  await unloadModel({ modelId: "" });
}

main().catch(console.error);