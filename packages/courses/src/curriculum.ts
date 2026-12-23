// Per-chapter numbering: each chapter resets at 01 so the strip
// stays scannable as the course grows

import type {
  Course,
  CurriculumChapter,
  CurriculumLesson,
  CurriculumLessonState,
} from './types.js';

const COURSE_BASE = '/courses/qvac/en';

export function lessonHref(chapterSlug: string, lessonSlug: string): string {
  return `${COURSE_BASE}/${chapterSlug}/${lessonSlug}`;
}

export function chapterHref(chapterSlug: string): string {
  return `${COURSE_BASE}/${chapterSlug}`;
}

/** Single source of truth for /courses. Add new courses here. */
export const COURSES: Course[] = [
  {
    slug: 'qvac',
    name: 'QVAC',
    description: 'Local-first, peer-to-peer SDK for running AI models locally.',
    href: '/courses/qvac',
  },
  {
    slug: 'wdk',
    name: 'WDK',
    description: 'Open-source SDK for building self-custodial wallets.',
    href: '/courses/wdk',
    planned: true,
  },
  {
    slug: 'pears',
    name: 'Pears',
    description: 'A peer-to-peer platform for building mobile, desktop, and terminal apps.',
    href: '/courses/pears',
    planned: true,
  },
  // {
  //   slug: 'stable',
  //   name: 'Stable',
  //   description: 'The USDT-native Layer 1 built for stablecoin payments.',
  //   href: '/courses/stable',
  //   planned: true,
  // },
];

export const CURRICULUM: CurriculumChapter[] = [
  {
    num: '01',
    label: 'Getting started',
    slug: 'getting-started',
    href: chapterHref('getting-started'),
    lessons: [
      {
        num: '01',
        title: 'Load your first model',
        slug: 'load-model',
        href: lessonHref('getting-started', 'load-model'),
      },
      {
        num: '02',
        title: 'Run a completion',
        slug: 'run-completion',
        href: lessonHref('getting-started', 'run-completion'),
      },
      {
        num: '03',
        title: 'Read the stop reason from a completion',
        slug: 'stop-reasons',
        href: lessonHref('getting-started', 'stop-reasons'),
      },
      {
        num: '04',
        title: 'Unload the model from memory',
        slug: 'unload-model',
        href: lessonHref('getting-started', 'unload-model'),
      },
      {
        num: '05',
        title: 'Show download progress',
        slug: 'show-download-progress',
        href: lessonHref('getting-started', 'show-download-progress'),
      },
      {
        num: '06',
        title: 'Read CPU and memory capacity',
        slug: 'system-resources',
        href: lessonHref('getting-started', 'system-resources'),
      },
      {
        num: '07',
        title: 'Check whether a model fits before downloading it',
        slug: 'assess-model-fit',
        href: lessonHref('getting-started', 'assess-model-fit'),
      },
      {
        num: '08',
        title: "Read the SDK's own memory fit check from the log stream",
        shortTitle: 'Read the fit check',
        slug: 'advisory-model-fit',
        href: lessonHref('getting-started', 'advisory-model-fit'),
      },
      {
        num: '09',
        title: 'Check runtime and model readiness with getReadiness',
        slug: 'runtime-readiness',
        href: lessonHref('getting-started', 'runtime-readiness'),
      },
      {
        num: '10',
        title: 'Stop a slow completion with a request deadline',
        slug: 'request-deadlines',
        href: lessonHref('getting-started', 'request-deadlines'),
      },
      {
        num: '11',
        title: 'Limit what a caller can do with session grants',
        slug: 'sessions-and-grants',
        href: lessonHref('getting-started', 'sessions-and-grants'),
      },
    ],
  },
  {
    num: '02',
    label: 'Text generation',
    slug: 'text-generation',
    href: chapterHref('text-generation'),
    lessons: [
      {
        num: '01',
        title: 'Capture thinking content from a completion',
        slug: 'thinking-content',
        href: lessonHref('text-generation', 'thinking-content'),
      },
      {
        num: '02',
        title: 'Send a multi-turn conversation',
        slug: 'multi-turn',
        href: lessonHref('text-generation', 'multi-turn'),
      },
      {
        num: '03',
        title: 'Use tool calls from a completion',
        slug: 'tool-calls',
        href: lessonHref('text-generation', 'tool-calls'),
      },
      {
        num: '04',
        title: 'Plug MCP into a completion',
        slug: 'mcp',
        href: lessonHref('text-generation', 'mcp'),
      },
      {
        num: '05',
        title: 'Generate structured JSON output',
        slug: 'raw-output',
        href: lessonHref('text-generation', 'raw-output'),
      },
      {
        num: '06',
        title: 'Cache conversation state across turns',
        slug: 'kv-cache',
        href: lessonHref('text-generation', 'kv-cache'),
      },
      {
        num: '07',
        title: 'Edit a cached message using KV cache checkpoints',
        slug: 'kv-cache-checkpoints',
        href: lessonHref('text-generation', 'kv-cache-checkpoints'),
      },
      {
        num: '08',
        title: 'Fire two completions, then await both',
        slug: 'concurrent',
        href: lessonHref('text-generation', 'concurrent'),
      },
      {
        num: '09',
        title: 'Handle event types in a completion stream',
        slug: 'event-types',
        href: lessonHref('text-generation', 'event-types'),
      },
      {
        num: '10',
        title: 'Call tools with automatic dialect detection',
        slug: 'llamacpp-tools-auto-dialect',
        href: lessonHref('text-generation', 'llamacpp-tools-auto-dialect'),
      },
      {
        num: '11',
        title: 'Defer tool definitions until the model searches for them',
        slug: 'llamacpp-deferred-tools',
        href: lessonHref('text-generation', 'llamacpp-deferred-tools'),
      },
      {
        num: '12',
        title: 'Run several prompts in one batch on a single model',
        slug: 'batch-completion',
        href: lessonHref('text-generation', 'batch-completion'),
      },
      {
        num: '13',
        title: "Share one model's decode loop across several completions",
        slug: 'multi-job-completion',
        href: lessonHref('text-generation', 'multi-job-completion'),
      },
      {
        num: '14',
        title: 'Split a completion model across two GPUs',
        shortTitle: 'Split across two GPUs',
        slug: 'llamacpp-multi-gpu',
        href: lessonHref('text-generation', 'llamacpp-multi-gpu'),
      },
      {
        num: '15',
        title: 'Speed up a completion with speculative decoding',
        slug: 'speculative-decoding',
        href: lessonHref('text-generation', 'speculative-decoding'),
      },
      {
        num: '16',
        title: 'Count prompt tokens before running a completion',
        slug: 'calc-tokens',
        href: lessonHref('text-generation', 'calc-tokens'),
      },
      {
        num: '17',
        title: 'Score next-token choices with log-probabilities',
        slug: 'logprobs-and-continuation',
        href: lessonHref('text-generation', 'logprobs-and-continuation'),
      },
    ],
  },
  {
    num: '03',
    label: 'Text embeddings',
    slug: 'text-embeddings',
    href: chapterHref('text-embeddings'),
    lessons: [
      {
        num: '01',
        title: 'Load an embedding model',
        slug: 'load-embedding-model',
        href: lessonHref('text-embeddings', 'load-embedding-model'),
      },
      {
        num: '02',
        title: 'Embed a single string',
        slug: 'embed-single-text',
        href: lessonHref('text-embeddings', 'embed-single-text'),
      },
      {
        num: '03',
        title: 'Embed many strings at once',
        slug: 'embed-many-strings',
        href: lessonHref('text-embeddings', 'embed-many-strings'),
      },
      {
        num: '04',
        title: 'Compare embeddings with cosine similarity',
        slug: 'cosine-similarity',
        href: lessonHref('text-embeddings', 'cosine-similarity'),
      },
      {
        num: '05',
        title: 'Build a tiny semantic search',
        slug: 'tiny-search',
        href: lessonHref('text-embeddings', 'tiny-search'),
      },
      {
        num: '06',
        title: 'Compare text with images and audio using EmbeddingGemma 2',
        slug: 'embed-multimodal',
        href: lessonHref('text-embeddings', 'embed-multimodal'),
      },
    ],
  },
  {
    num: '04',
    label: 'RAG',
    slug: 'rag',
    href: chapterHref('rag'),
    lessons: [
      {
        num: '01',
        title: 'Ingest documents into a namespace',
        slug: 'ingest-documents',
        href: lessonHref('rag', 'ingest-documents'),
      },
      {
        num: '02',
        title: 'Search a namespace',
        slug: 'search-workspace',
        href: lessonHref('rag', 'search-workspace'),
      },
      {
        num: '03',
        title: 'Chunk documents for RAG',
        slug: 'chunk-documents',
        href: lessonHref('rag', 'chunk-documents'),
      },
      {
        num: '04',
        title: 'List and delete namespaces',
        slug: 'list-and-close',
        href: lessonHref('rag', 'list-and-close'),
      },
      {
        num: '05',
        title: 'Save pre-computed embeddings',
        slug: 'save-embeddings',
        href: lessonHref('rag', 'save-embeddings'),
      },
      {
        num: '06',
        title: 'Delete documents from a namespace',
        slug: 'delete-embeddings',
        href: lessonHref('rag', 'delete-embeddings'),
      },
      {
        num: '07',
        title: 'Delete a namespace and its data',
        slug: 'delete-workspace',
        href: lessonHref('rag', 'delete-workspace'),
      },
      {
        num: '08',
        title: 'Build RAG with an external vector DB',
        slug: 'external-vector-db',
        href: lessonHref('rag', 'external-vector-db'),
      },
      {
        num: '09',
        title: 'Build RAG with MongoDB Atlas Vector Search',
        slug: 'rag-mongodb',
        href: lessonHref('rag', 'rag-mongodb'),
      },
      {
        num: '10',
        title: 'Search your own documents with a TurboVec vector index',
        slug: 'rag-turbovec',
        href: lessonHref('rag', 'rag-turbovec'),
      },
      {
        num: '11',
        title: 'Restrict a vector search to chosen ids',
        slug: 'rag-turbovec-filtered',
        href: lessonHref('rag', 'rag-turbovec-filtered'),
      },
    ],
  },
  {
    num: '05',
    label: 'Fine-tuning',
    slug: 'fine-tuning',
    href: chapterHref('fine-tuning'),
    lessons: [
      {
        num: '01',
        title: 'Check if a model is fine-tunable',
        slug: 'check-eligibility',
        href: lessonHref('fine-tuning', 'check-eligibility'),
      },
      {
        num: '02',
        title: 'Run a fine-tune',
        slug: 'run-finetune',
        href: lessonHref('fine-tuning', 'run-finetune'),
      },
      {
        num: '03',
        title: 'Pause, resume, and cancel a fine-tune',
        slug: 'pause-resume-cancel',
        href: lessonHref('fine-tuning', 'pause-resume-cancel'),
      },
    ],
  },
  {
    num: '06',
    label: 'Multimodal',
    slug: 'multimodal',
    href: chapterHref('multimodal'),
    lessons: [
      {
        num: '01',
        title: 'Load a multimodal model and projection',
        slug: 'load-pair',
        href: lessonHref('multimodal', 'load-pair'),
      },
      {
        num: '02',
        title: 'Send a single image to a completion',
        slug: 'send-image',
        href: lessonHref('multimodal', 'send-image'),
      },
      {
        num: '03',
        title: 'Compare multiple images in a completion',
        slug: 'compare-images',
        href: lessonHref('multimodal', 'compare-images'),
      },
    ],
  },
  {
    num: '07',
    label: 'Image generation',
    slug: 'image-generation',
    href: chapterHref('image-generation'),
    lessons: [
      {
        num: '01',
        title: 'Generate image with txt2img',
        slug: 'txt2img',
        href: lessonHref('image-generation', 'txt2img'),
      },
      {
        num: '02',
        title: 'Set image width, height, and steps',
        slug: 'size-and-steps',
        href: lessonHref('image-generation', 'size-and-steps'),
      },
      {
        num: '03',
        title: 'Track diffusion progress',
        slug: 'progress',
        href: lessonHref('image-generation', 'progress'),
      },
      {
        num: '04',
        title: 'Generate image with img2img',
        slug: 'img2img',
        href: lessonHref('image-generation', 'img2img'),
      },
      {
        num: '05',
        title: 'Generate image with FLUX.2-klein split layout',
        slug: 'flux2-split-layout',
        href: lessonHref('image-generation', 'flux2-split-layout'),
      },
      {
        num: '06',
        title: 'Generate image with Stable Diffusion',
        slug: 'stable-diffusion',
        href: lessonHref('image-generation', 'stable-diffusion'),
      },
      {
        num: '07',
        title: 'Upscale a generated image in one step',
        slug: 'esrgan-postprocess',
        href: lessonHref('image-generation', 'esrgan-postprocess'),
      },
      {
        num: '08',
        title: 'Estimate upscaler memory for different tile sizes',
        slug: 'esrgan-memory-fit',
        href: lessonHref('image-generation', 'esrgan-memory-fit'),
      },
      {
        num: '09',
        title: 'Lay out a poster from JSON with MOSS-Image',
        slug: 'moss-image',
        href: lessonHref('image-generation', 'moss-image'),
      },
    ],
  },
  {
    num: '08',
    label: 'Video generation',
    slug: 'video-generation',
    href: chapterHref('video-generation'),
    lessons: [
      {
        num: '01',
        title: 'Load a video model',
        slug: 'load-video-model',
        href: lessonHref('video-generation', 'load-video-model'),
      },
      {
        num: '02',
        title: 'Build a video from text',
        slug: 'txt2vid',
        href: lessonHref('video-generation', 'txt2vid'),
      },
      {
        num: '03',
        title: 'Build a video from a still image',
        slug: 'img2vid',
        href: lessonHref('video-generation', 'img2vid'),
      },
      {
        num: '04',
        title: 'Generate a video with sound using LTX',
        slug: 'txt2vid-ltx',
        href: lessonHref('video-generation', 'txt2vid-ltx'),
      },
      {
        num: '05',
        title: 'Animate a still image with sound using LTX',
        slug: 'img2vid-ltx',
        href: lessonHref('video-generation', 'img2vid-ltx'),
      },
    ],
  },
  {
    num: '09',
    label: 'Transcription',
    slug: 'transcription',
    href: chapterHref('transcription'),
    lessons: [
      {
        num: '01',
        title: 'Transcribe an audio file',
        slug: 'transcribe-file',
        href: lessonHref('transcription', 'transcribe-file'),
      },
      {
        num: '02',
        title: 'Stream transcription from microphone',
        slug: 'mic-transcribe',
        href: lessonHref('transcription', 'mic-transcribe'),
      },
      {
        num: '03',
        title: 'Transcribe an audio file with a Whisper prompt',
        slug: 'whisper-prompt',
        href: lessonHref('transcription', 'whisper-prompt'),
      },
      {
        num: '04',
        title: 'Stream transcripts with VAD and end-of-turn events',
        slug: 'whisper-vad',
        href: lessonHref('transcription', 'whisper-vad'),
      },
      {
        num: '05',
        title: 'Transcribe multilingual audio with Parakeet TDT',
        slug: 'parakeet-tdt',
        href: lessonHref('transcription', 'parakeet-tdt'),
      },
      {
        num: '06',
        title: 'Transcribe English audio with Parakeet CTC',
        slug: 'parakeet-ctc',
        href: lessonHref('transcription', 'parakeet-ctc'),
      },
      {
        num: '07',
        title: 'Diarize speakers with Parakeet Sortformer',
        slug: 'parakeet-sortformer',
        href: lessonHref('transcription', 'parakeet-sortformer'),
      },
      {
        num: '08',
        title: 'Transcribe the microphone live with Parakeet TDT',
        slug: 'parakeet-microphone-record',
        href: lessonHref('transcription', 'parakeet-microphone-record'),
      },
      {
        num: '09',
        title: 'Stream microphone transcripts with Parakeet EOU',
        slug: 'parakeet-microphone-stream',
        href: lessonHref('transcription', 'parakeet-microphone-stream'),
      },
      {
        num: '10',
        title: 'Stream speaker-attributed transcripts with Sortformer v2.1',
        slug: 'parakeet-sortformer-streaming',
        href: lessonHref('transcription', 'parakeet-sortformer-streaming'),
      },
      {
        num: '11',
        title: 'Transcribe long audio files in silence-aware chunks',
        slug: 'parakeet-tdt-filesystem-chunked',
        href: lessonHref('transcription', 'parakeet-tdt-filesystem-chunked'),
      },
      {
        num: '12',
        title: "Stream a WAV file through Whisper's duplex session",
        slug: 'whispercpp-filesystem-streaming',
        href: lessonHref('transcription', 'whispercpp-filesystem-streaming'),
      },
      {
        num: '13',
        title: 'Transcribe an audio file with Parakeet Nemotron',
        shortTitle: 'Transcribe with Nemotron',
        slug: 'parakeet-nemotron-filesystem',
        href: lessonHref('transcription', 'parakeet-nemotron-filesystem'),
      },
      {
        num: '14',
        title: 'Transcribe a file with Parakeet Unified and its Core ML encoder',
        shortTitle: 'Transcribe with Core ML',
        slug: 'parakeet-unified-coreml',
        href: lessonHref('transcription', 'parakeet-unified-coreml'),
      },
      {
        num: '15',
        title: 'Transcribe Hindi audio with Parakeet Indic Conformer',
        shortTitle: 'Transcribe Hindi audio',
        slug: 'parakeet-indic-conformer-filesystem',
        href: lessonHref('transcription', 'parakeet-indic-conformer-filesystem'),
      },
      {
        num: '16',
        title: 'Transcribe European speech with TranscribePsy',
        slug: 'parakeet-transcribepsy',
        href: lessonHref('transcription', 'parakeet-transcribepsy'),
      },
      {
        num: '17',
        title: 'Transcribe audio with speaker labels using MOSS',
        shortTitle: 'Transcribe with MOSS',
        slug: 'moss-transcribe-filesystem',
        href: lessonHref('transcription', 'moss-transcribe-filesystem'),
      },
      {
        num: '18',
        title: 'Check MOSS transcription memory before downloading the model',
        shortTitle: 'Check MOSS memory fit',
        slug: 'moss-transcribe-fit',
        href: lessonHref('transcription', 'moss-transcribe-fit'),
      },
      {
        num: '19',
        title: 'Diarize up to eight speakers with Nemotron 3',
        shortTitle: 'Diarize with Nemotron 3',
        slug: 'nemotron-diarization-filesystem',
        href: lessonHref('transcription', 'nemotron-diarization-filesystem'),
      },
      {
        num: '20',
        title: "Switch Whisper's language with a config reload",
        shortTitle: 'Reload Whisper config',
        slug: 'config-reload',
        href: lessonHref('transcription', 'config-reload'),
      },
    ],
  },
  {
    num: '10',
    label: 'Text-to-speech',
    slug: 'text-to-speech',
    href: chapterHref('text-to-speech'),
    lessons: [
      {
        num: '01',
        title: 'Synthesize speech from text',
        slug: 'tts-synthesize',
        href: lessonHref('text-to-speech', 'tts-synthesize'),
      },
      {
        num: '02',
        title: 'Clone a voice with Chatterbox TTS',
        slug: 'chatterbox',
        href: lessonHref('text-to-speech', 'chatterbox'),
      },
      {
        num: '03',
        title: 'Synthesize multilingual speech with Supertonic',
        slug: 'supertonic-multilingual',
        href: lessonHref('text-to-speech', 'supertonic-multilingual'),
      },
      {
        num: '04',
        title: 'Stream TTS audio with bufferStream',
        slug: 'stream-tts-buffer',
        href: lessonHref('text-to-speech', 'stream-tts-buffer'),
      },
      {
        num: '05',
        title: 'Synthesize speech with Parler-TTS',
        slug: 'parler',
        href: lessonHref('text-to-speech', 'parler'),
      },
      {
        num: '06',
        title: 'Generate speech with Audio8',
        slug: 'audio8',
        href: lessonHref('text-to-speech', 'audio8'),
      },
      {
        num: '07',
        title: 'Upsample Chatterbox speech to 48 kHz with the LavaSR enhancer',
        slug: 'chatterbox-enhanced',
        href: lessonHref('text-to-speech', 'chatterbox-enhanced'),
      },
      {
        num: '08',
        title: 'Synthesize speech in 23 languages with Chatterbox',
        slug: 'chatterbox-multilingual',
        href: lessonHref('text-to-speech', 'chatterbox-multilingual'),
      },
      {
        num: '09',
        title: 'Steer CosyVoice3 speech',
        slug: 'cosyvoice3',
        href: lessonHref('text-to-speech', 'cosyvoice3'),
      },
      {
        num: '10',
        title: 'Speak a streaming LLM answer with textToSpeechStream',
        slug: 'llm-to-tts-streaming',
        href: lessonHref('text-to-speech', 'llm-to-tts-streaming'),
      },
      {
        num: '11',
        title: 'Clean up Supertonic speech with the LavaSR denoiser',
        slug: 'supertonic-enhanced',
        href: lessonHref('text-to-speech', 'supertonic-enhanced'),
      },
      {
        num: '12',
        title: 'Stream speech from MOSS while it generates',
        shortTitle: 'Stream speech from MOSS',
        slug: 'moss',
        href: lessonHref('text-to-speech', 'moss'),
      },
      {
        num: '13',
        title: 'Answer a typed question in text with MOSS-Speech',
        shortTitle: 'Text reply with MOSS-Speech',
        slug: 'moss-speech',
        href: lessonHref('text-to-speech', 'moss-speech'),
      },
      {
        num: '14',
        title: 'Generate a sound effect with MOSS-SoundEffect',
        shortTitle: 'Sound effect with MOSS',
        slug: 'moss-sound-effect',
        href: lessonHref('text-to-speech', 'moss-sound-effect'),
      },
      {
        num: '15',
        title: 'Keep unwanted sounds out of a MOSS-SoundEffect clip',
        shortTitle: 'Sound effect controls',
        slug: 'moss-sound-effect-controls',
        href: lessonHref('text-to-speech', 'moss-sound-effect-controls'),
      },
      {
        num: '16',
        title: 'Speak text with a preset Qwen3-TTS voice',
        slug: 'qwen3-tts',
        href: lessonHref('text-to-speech', 'qwen3-tts'),
      },
    ],
  },
  {
    num: '11',
    label: 'Translation',
    slug: 'translation',
    href: chapterHref('translation'),
    lessons: [
      {
        num: '01',
        title: 'Translate text between languages',
        slug: 'translate-text',
        href: lessonHref('translation', 'translate-text'),
      },
      {
        num: '02',
        title: 'Translate a batch of texts in one call',
        slug: 'translate-batch',
        href: lessonHref('translation', 'translate-batch'),
      },
      {
        num: '03',
        title: 'Stream a batch of translations',
        slug: 'translate-batch-stream',
        href: lessonHref('translation', 'translate-batch-stream'),
      },
    ],
  },
  {
    num: '12',
    label: 'Voice assistant',
    slug: 'voice-assistant',
    href: chapterHref('voice-assistant'),
    lessons: [
      {
        num: '01',
        title: 'Build a real-time voice assistant loop',
        slug: 'voice-assistant-loop',
        href: lessonHref('voice-assistant', 'voice-assistant-loop'),
      },
      {
        num: '02',
        title: 'Stop the voice assistant from hearing itself',
        slug: 'voice-assistant-echo',
        href: lessonHref('voice-assistant', 'voice-assistant-echo'),
      },
    ],
  },
  {
    num: '13',
    label: 'OCR',
    slug: 'ocr',
    href: chapterHref('ocr'),
    lessons: [
      {
        num: '01',
        title: 'Extract text from an image',
        slug: 'ocr-image',
        href: lessonHref('ocr', 'ocr-image'),
      },
    ],
  },
  {
    num: '14',
    label: 'Image classification',
    slug: 'image-classification',
    href: chapterHref('image-classification'),
    lessons: [
      {
        num: '01',
        title: 'Classify an image',
        slug: 'classify-image',
        href: lessonHref('image-classification', 'classify-image'),
      },
      {
        num: '02',
        title: 'Match two photos of a place with MegaLoc',
        slug: 'megaloc',
        href: lessonHref('image-classification', 'megaloc'),
      },
      {
        num: '03',
        title: 'Outline each object in a photo with instance segmentation',
        slug: 'instance-segmentation',
        href: lessonHref('image-classification', 'instance-segmentation'),
      },
    ],
  },
  {
    num: '15',
    label: 'BCI',
    slug: 'bci',
    href: chapterHref('bci'),
    lessons: [
      {
        num: '01',
        title: 'Batch decode a neural signal file',
        slug: 'bci-filesystem',
        href: lessonHref('bci', 'bci-filesystem'),
      },
      {
        num: '02',
        title: 'Stream-transcribe a sliding window over a neural signal',
        shortTitle: 'Stream a neural window',
        slug: 'bci-streaming',
        href: lessonHref('bci', 'bci-streaming'),
      },
    ],
  },
  {
    num: '16',
    label: 'VLA',
    slug: 'vla',
    href: chapterHref('vla'),
    lessons: [
      {
        num: '01',
        title: 'Run a SmolVLA action inference',
        slug: 'vla-smolvla',
        href: lessonHref('vla', 'vla-smolvla'),
      },
      {
        num: '02',
        title: 'Run a pi05 action inference',
        slug: 'vla-pi05',
        href: lessonHref('vla', 'vla-pi05'),
      },
      {
        num: '03',
        title: 'Run a GR00T action inference across embodiments',
        slug: 'vla-groot',
        href: lessonHref('vla', 'vla-groot'),
      },
    ],
  },
  {
    num: '17',
    label: 'P2P',
    slug: 'p2p',
    href: chapterHref('p2p'),
    lessons: [
      {
        num: '01',
        title: 'Pre-download a model with downloadAsset',
        slug: 'download-asset',
        href: lessonHref('p2p', 'download-asset'),
      },
      {
        num: '02',
        title: 'Connect through blind relays',
        slug: 'blind-relays',
        href: lessonHref('p2p', 'blind-relays'),
      },
      {
        num: '03',
        title: 'Download multiple models in parallel',
        shortTitle: 'Download models in parallel',
        slug: 'parallel-download',
        href: lessonHref('p2p', 'parallel-download'),
      },
      {
        num: '04',
        title: "Serve a machine's devices with an RPC server",
        shortTitle: 'Start an RPC server',
        slug: 'rpc-server',
        href: lessonHref('p2p', 'rpc-server'),
      },
      {
        num: '05',
        title: 'Split a model across two RPC servers',
        shortTitle: 'Split a model over RPC',
        slug: 'rpc-inference',
        href: lessonHref('p2p', 'rpc-inference'),
      },
    ],
  },
  {
    num: '18',
    label: 'Music generation',
    slug: 'music-generation',
    href: chapterHref('music-generation'),
    lessons: [
      {
        num: '01',
        title: 'Generate music from a caption',
        slug: 'generate-music',
        href: lessonHref('music-generation', 'generate-music'),
      },
      {
        num: '02',
        title: 'Generate a cover from an existing track',
        slug: 'generate-cover',
        href: lessonHref('music-generation', 'generate-cover'),
      },
      {
        num: '03',
        title: 'Edit an existing track with Flow-Edit and Repaint',
        shortTitle: 'Edit a track',
        slug: 'edit-music',
        href: lessonHref('music-generation', 'edit-music'),
      },
      {
        num: '04',
        title: 'Describe an existing track with a caption and metadata',
        shortTitle: 'Describe a track',
        slug: 'understand-music',
        href: lessonHref('music-generation', 'understand-music'),
      },
    ],
  },
  {
    num: '19',
    label: 'ABot-World',
    slug: 'abot-world',
    href: chapterHref('abot-world'),
    lessons: [
      {
        num: '01',
        title: 'Walk a world from a single image',
        slug: 'walk-a-world',
        href: lessonHref('abot-world', 'walk-a-world'),
      },
      {
        num: '02',
        title: 'Fit a world walk into less VRAM with layer streaming',
        slug: 'layer-streaming',
        href: lessonHref('abot-world', 'layer-streaming'),
      },
    ],
  },
  {
    num: '20',
    label: 'Decisions',
    slug: 'decisions',
    href: chapterHref('decisions'),
    lessons: [
      {
        num: '01',
        title: 'Answer typed questions about a support ticket with Laya',
        shortTitle: 'Answer typed questions',
        slug: 'answer-typed-questions',
        href: lessonHref('decisions', 'answer-typed-questions'),
      },
    ],
  },
];

/** Finds a chapter by its URL slug, or undefined. */
export function getCurriculumChapterBySlug(slug: string): CurriculumChapter | undefined {
  return CURRICULUM.find((c) => c.slug === slug);
}

/** Finds a lesson within a chapter by its slug. */
export function getCurriculumLessonBySlug(
  chapter: CurriculumChapter,
  slug: string,
): CurriculumLesson | undefined {
  return chapter.lessons.find((l) => l.slug === slug);
}

/** Everything a lesson can be found by: its own words and its chapter's. */
function haystack(lesson: CurriculumLesson, chapter: CurriculumChapter): string {
  return [
    lesson.title,
    lesson.shortTitle ?? '',
    lesson.slug.replace(/-/g, ' '),
    `${chapter.num}.${lesson.num}`,
    chapter.label,
    chapter.slug.replace(/-/g, ' '),
  ]
    .join(' ')
    .toLowerCase();
}

/**
 * Chapters narrowed to the lessons matching `query`, in curriculum order.
 * Every word has to appear somewhere in the lesson's title, slug, number or
 * chapter, so "tts stream" finds the streaming TTS lesson whichever order it
 * is typed in. A chapter whose own label matches keeps all of its lessons.
 * An empty query returns the chapters untouched.
 */
export function searchLessons(chapters: CurriculumChapter[], query: string): CurriculumChapter[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return chapters;
  const out: CurriculumChapter[] = [];
  for (const chapter of chapters) {
    const lessons = chapter.lessons.filter((lesson) =>
      words.every((word) => haystack(lesson, chapter).includes(word)),
    );
    if (lessons.length > 0) out.push({ ...chapter, lessons });
  }
  return out;
}

/** How many lessons these chapters hold in total. */
export function countLessons(chapters: CurriculumChapter[]): number {
  return chapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0);
}

/** Returns the position state of a lesson relative to the current lesson in the same chapter. */
export function stateOf(
  lesson: CurriculumLesson,
  chapter: CurriculumChapter | undefined,
  currentLesson: CurriculumLesson | undefined,
): CurriculumLessonState {
  if (!chapter || !currentLesson) return 'upcoming';
  const curIdx = chapter.lessons.findIndex((l) => l.num === currentLesson.num);
  const myIdx = chapter.lessons.findIndex((l) => l.num === lesson.num);
  if (curIdx === -1 || myIdx === -1) return 'upcoming';
  if (myIdx < curIdx) return 'done';
  if (myIdx === curIdx) return 'current';
  return 'upcoming';
}
