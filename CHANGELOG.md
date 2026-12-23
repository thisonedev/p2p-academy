# Changelog

Each release has a section here, drafted by `pnpm release` and edited in its release PR.
Versions before 0.2.20 were not tracked in this file; see the git history.

## [0.7.0] - 2026-12-23

Lessons target `@qvac/sdk` 0.28.0. Seventeen new lessons, and RAG moves to `@qvac/rag` ([#98](https://github.com/thisonedev/p2p-academy/pull/98)).

Update with `p2p-academy update`.

### Breaking changes

- A device on 0.6.1 or older cannot exchange paired runs with a device on 0.7.0. Update both devices.
- The "Reindex a RAG workspace after many writes" lesson is removed.
- Settings > Models no longer has the RAG search index choice between TurboVec and HyperDB.

### New lessons

- Check runtime and model readiness with getReadiness
- Stop a slow completion with a request deadline
- Limit what a caller can do with session grants
- Edit a cached message using KV cache checkpoints
- Speed up a completion with speculative decoding
- Count prompt tokens before running a completion
- Score next-token choices with log-probabilities
- Compare text with images and audio using EmbeddingGemma 2
- Restrict a vector search to chosen ids
- Estimate upscaler memory for different tile sizes
- Lay out a poster from JSON with MOSS-Image
- Generate a video with sound using LTX
- Animate a still image with sound using LTX
- Transcribe European speech with TranscribePsy
- Speak text with a preset Qwen3-TTS voice
- Match two photos of a place with MegaLoc
- Outline each object in a photo with instance segmentation

### Updated lessons

- Read the stop reason from a completion
- Check whether a model fits before downloading it
- Read the SDK's own memory fit check from the log stream
- Capture thinking content from a completion
- Use tool calls from a completion
- Plug MCP into a completion
- Generate structured JSON output
- Cache conversation state across turns
- Call tools with automatic dialect detection
- Defer tool definitions until the model searches for them
- Run several prompts in one batch on a single model
- Share one model's decode loop across several completions
- Split a completion model across two GPUs
- Ingest documents into a namespace
- Search a namespace
- Chunk documents for RAG
- List and delete namespaces
- Save pre-computed embeddings
- Delete documents from a namespace
- Delete a namespace and its data
- Search your own documents with a TurboVec vector index
- Run a fine-tune
- Pause, resume, and cancel a fine-tune
- Load a multimodal model and projection
- Send a single image to a completion
- Compare multiple images in a completion
- Generate image with img2img
- Generate image with FLUX.2-klein split layout
- Generate image with Stable Diffusion
- Upscale a generated image in one step
- Build a video from text
- Build a video from a still image
- Stream transcription from microphone
- Stream transcripts with VAD and end-of-turn events
- Stream a WAV file through Whisper's duplex session
- Transcribe a file with Parakeet Unified and its Core ML encoder
- Transcribe audio with speaker labels using MOSS
- Check MOSS transcription memory before downloading the model
- Diarize up to eight speakers with Nemotron 3
- Speak a streaming LLM answer with textToSpeechStream
- Stream speech from MOSS while it generates
- Answer a typed question in text with MOSS-Speech
- Generate a sound effect with MOSS-SoundEffect
- Keep unwanted sounds out of a MOSS-SoundEffect clip
- Translate text between languages
- Translate a batch of texts in one call
- Build a real-time voice assistant loop
- Stop the voice assistant from hearing itself
- Classify an image
- Batch decode a neural signal file
- Stream-transcribe a sliding window over a neural signal
- Run a SmolVLA action inference
- Run a pi05 action inference
- Run a GR00T action inference across embodiments
- Split a model across two RPC servers
- Generate music from a caption
- Generate a cover from an existing track
- Edit an existing track with Flow-Edit and Repaint
- Describe an existing track with a caption and metadata
- Fit a world walk into less VRAM with layer streaming
- Answer typed questions about a support ticket with Laya

### App

- The app runs on `@qvac/sdk` 0.28.0, and its memory fit checks use the new `assessModelFit` results.
- The playground's Search documents node compares the chunks in memory and no longer creates a RAG workspace.
- The app downloads the image classifier from the model registry as `MOBILENETV3_3CLASS_V3_FP16`.

### Fixes

- Traced SDK calls keep `stats` and `requestId`, so lessons print real numbers.
- Stop in the microphone transcription lesson no longer ends with an error.
- An MCP lesson no longer times out on a paired Mac. The sandbox now lets `npx` create its lock folder.

### Models

- Added: `EMBEDDINGGEMMA_2_Q8_0`, `GEMMA_3_12B_Q4_K_XL`, `LTX_2_3_22B_DISTILLED_EMBEDDINGS_CONNECTORS`, `LTX_2_3_22B_Q2_K`, `LTX_2_3_AUDIO_VAE`, `LTX_2_3_VIDEO_VAE`, `MEGALOC_F16`, `MMPROJ_EMBEDDINGGEMMA_2_Q8_0`, `MOBILENETV3_3CLASS_V3_FP16`, `MOSS_IMAGE_SFT_5B_BF16`, `MOSS_IMAGE_SFT_TOKENIZER`, `MOSS_IMAGE_VAE`, `PARAKEET_TRANSCRIBEPSY_250M_Q8_0`, `QWEN3_5_0_8B_MTP_Q4_K_M`, `QWEN3_5_0_8B_MULTIMODAL_Q8_0`, `QWEN3_5_9B_MULTIMODAL_Q4_K_M`, `REALESRGAN_X4PLUS_ANIME_6B`, `RTMDET_INS_M_COCO_F16`, `TTS_QWEN3_TTS_12HZ_1_7B_CUSTOMVOICE_MMPROJ_BF16`, `TTS_QWEN3_TTS_12HZ_1_7B_CUSTOMVOICE_TALKER_BF16`.

### Tooling

- Dependency updates clear the open Dependabot alerts, including `mongodb` 7 and `next` 15.5.29 ([#97](https://github.com/thisonedev/p2p-academy/pull/97)).
- The SCORM build zips with `fflate` instead of `archiver`.
- GitHub Actions updates ([#93](https://github.com/thisonedev/p2p-academy/pull/93), [#96](https://github.com/thisonedev/p2p-academy/pull/96)), with `actions/setup-python` added to the license allowlist ([#94](https://github.com/thisonedev/p2p-academy/pull/94)).
- The lessons check no longer crashes on a non-identifier argument name.
- The review backoff test in `exec-host.cjs` waits for each run to start and end ([#95](https://github.com/thisonedev/p2p-academy/pull/95)).

## [0.6.1] - 2026-10-27

Lessons target `@qvac/sdk` 0.22.0. This release fixes `p2p-academy start` on macOS ([#89](https://github.com/thisonedev/p2p-academy/pull/89)) and updates `fast-uri` to 3.1.9 ([#90](https://github.com/thisonedev/p2p-academy/pull/90)).

Update with `p2p-academy update`.

### Fixes

- On macOS, `p2p-academy start` copied the Electron framework's relative symlinks as absolute links, so the app could not find `icudtl.dat` and its GPU process exited at launch. The CLI now copies the symlinks as they are and rebuilds a cached copy whose framework link is absolute.

### Tooling

- A macOS test for the app copy runs in CI.
- `fast-uri` 3.1.9.

## [0.6.0] - 2026-10-26

Lessons target `@qvac/sdk` 0.22.0. The peer worker restarts after a crash ([#78](https://github.com/thisonedev/p2p-academy/pull/78)), paired devices get an "Always ask before running" switch and a Stop control on the host ([#79](https://github.com/thisonedev/p2p-academy/pull/79)), and the macOS sandbox has tighter rules for a run ([#84](https://github.com/thisonedev/p2p-academy/pull/84)). The project is now licensed under Apache 2.0 ([#87](https://github.com/thisonedev/p2p-academy/pull/87)).

Update with `p2p-academy update`.

### Breaking changes

- A device on 0.5.0 or older cannot pair with a device on 0.6.0 or exchange paired runs with it. Update both devices.

### Updated lessons

- Stop the voice assistant from hearing itself
- Build a real-time voice assistant loop
- Save pre-computed embeddings to a RAG workspace

### App

- The pear-end worker restarts after it crashes, with the same device identity and the current revoked-device list. A fourth crash within 60 seconds stops the restarts, and the app starts a new worker the next time it needs the peer network.
- Quit now releases every model service and the QVAC SDK worker, not only the chat model and the pear-end worker.
- Each paired device's card in Settings > Paired devices has an "Always ask before running" switch, off when a device pairs. When it is on, a run that needs no microphone or network waits for approval like any other run.
- A run notice on the host shows both devices, the run's network mode, and whether the host was asked. Its Stop control ends that run and keeps the pairing.
- Pair requests and permission requests use the same notice card.
- An invite nobody pairs with closes after 30 minutes, and a device joining an invite can send at most 10 pairing wake frames per minute.
- Profile has a "Remove the root key" action. The device stays signed in but can no longer publish the public profile.
- On Linux, a run that asks for localhost gets a loopback of its own and can no longer reach services running on the host.
- On macOS, a run can signal only itself and its child processes, use Unix sockets only inside its run directory, look up only the listed system services (plus the ones the microphone needs when it is granted), and cannot load native code from a path it can write. A run with no network grant cannot resolve a host name.
- A run gets loopback access only when its lesson declares it.
- Runs can no longer get camera access. A lesson that declares `camera` gets no prompt for it.
- With `--storage <dir>`, the worker uses that directory, and the macOS and Linux sandboxes deny `<dir>` and `<dir>/keys` to a run.
- The run console strips terminal escape codes and lone carriage returns.
- Electron 44.9.3.

### Fixes

- Stopping a chat reply cancels the SDK run, so the next reply no longer waits for the stopped one to finish.
- Stopping a run no longer prints the whole log a second time or prints "SDK is shutting down".
- Stop during playback in the voice assistant lessons no longer prints an ffplay error first.
- When a run with a paired device ends and the next run with that device starts within 10 seconds, the ended run no longer closes the new run's notification.
- The sign-in prompt refuses usernames that start or end with a dash or underscore, using the same check as the Profile tab.
- The `save-embeddings` starter file no longer has a stray `}` that kept it from parsing.

### Tooling

- Apache 2.0 `LICENSE` at the repository root, and `"license": "Apache-2.0"` in every `package.json`.
- `apps/desktop/contract/ipc.json` lists every IPC channel with its payload schema. `pnpm ipc:contract` writes it and `pnpm ipc:contract:check` fails when it is out of date.
- Errors that reach the page have a code from one map in `@academy/validation/errors`.
- `@academy/constants`, `@academy/core`, `@academy/validation`, and `@academy/ui` each have an `api-surface.json`, and `pnpm api:check` fails when an export is added, removed, or changes kind.
- The desktop `typecheck` covers `electron/`, `shared/`, and `runner.cjs`.
- New root scripts: `pnpm check:examples`, `pnpm knip`, `pnpm format:check`, `pnpm typecheck`, and `pnpm prepare:husky` for an optional pre-commit hook.
- `next` 15.5.28, and overrides for `zod`, `body-parser`, and `undici`.
- `sharp` is no longer installed.

## [0.5.0] - 2026-10-21

Lessons target `@qvac/sdk` 0.22.0. Eleven new lessons ([#76](https://github.com/thisonedev/p2p-academy/pull/76)), and the CLI on Windows handles install paths with spaces ([#74](https://github.com/thisonedev/p2p-academy/pull/74)).

Update with `p2p-academy update`.

### New lessons

- Answer typed questions about a support ticket with Laya
- Run several prompts in one batch on a single model
- Split a completion model across two GPUs
- Share one model's decode loop across several completions
- Generate a sound effect with MOSS-SoundEffect
- Keep unwanted sounds out of a MOSS-SoundEffect clip
- Answer a typed question in text with MOSS-Speech
- Switch Whisper's language with a config reload
- Transcribe audio with speaker labels using MOSS
- Check MOSS transcription memory before downloading the model
- Diarize up to eight speakers with Nemotron 3

### Updated lessons

- Check whether a model fits before downloading it
- Read the SDK's own memory fit check from the log stream
- Generate image with FLUX.2-klein split layout
- Fire two completions, then await both
- Call tools with automatic dialect detection
- Run a GR00T action inference across embodiments
- Run a pi05 action inference
- Run a SmolVLA action inference

### Fixes

- On Windows, the CLI runs `git` directly instead of through `cmd.exe`, which split paths with spaces and dropped the `^` from revisions like `HEAD^{commit}`.
- Bare 1.35 drops stdout and stderr writes still pending at exit, so `process.exit()` in a Bare run now waits up to 250 ms for both streams to flush.
- Settings no longer shows installed Parakeet Core ML models as missing.

### Models

- Added: `LAYA_MULTILINGUAL_322M_Q8_0`, `MOSS_TRANSCRIBE_DIARIZE_Q8_0`, `PARAKEET_NEMOTRON_3_DIARIZATION_Q8_0`, `TTS_MOSS_SPEECH_Q8_0`, `TTS_CODEC_MOSS_SPEECH_F16`, `AUDIOGEN_MOSS_SFX_V2_Q8_0`, `QWEN3_5_0_8B_MULTIMODAL_Q8_0`

### Tooling

- The lessons-check report sorts new upstream examples into update, blocked, and new groups.
- `pnpm release` drafts release notes in the format `RELEASING.md` describes. The 0.2.20 to 0.4.0 sections of this file now use that format too.
- Pull request templates: a default one and `ci.md` for changes under `.github/`.
- `RELEASING.md` covers registering a release key on GitHub as a Signing Key and the Homebrew `ssh-keygen` setup on macOS. `CONTRIBUTING.md` lists the `cli` jobs on Linux, macOS, and Windows as required checks.
- `actions/setup-node` 7.1.0 in the setup action ([#75](https://github.com/thisonedev/p2p-academy/pull/75)).

## [0.4.0] - 2026-10-14

Lessons target `@qvac/sdk` 0.21.0. Signed releases ([#72](https://github.com/thisonedev/p2p-academy/pull/72)), QVAC SDK lessons on paired devices ([#67](https://github.com/thisonedev/p2p-academy/pull/67)), Electron 44 ([#68](https://github.com/thisonedev/p2p-academy/pull/68)) and maintainer docs ([#65](https://github.com/thisonedev/p2p-academy/pull/65)).

Update with `p2p-academy update`.

### Breaking changes

- `p2p-academy install` and `update` on the `stable` channel build only a release tag signed with the maintainer's security key, and refuse a version older than the installed one. The `latest` channel builds `master`, which has no signature to check.
- Electron 44.7.2, which drops macOS 12, 32-bit Windows and 32-bit ARM Linux. On macOS, the first start after an Electron update asks once for keychain access to "P2P Academy Safe Storage", and `p2p-academy update` prints a note when an update changes the Electron version.
- Spreadsheet import reads `.xlsx` and `.csv`, and legacy `.xls` import is dropped. PDF export uses `jspdf` 4.
- On Linux, the host refuses remote runs when the profile keys use the `basic_text` backend, and Settings > Profile shows a note about it ([#64](https://github.com/thisonedev/p2p-academy/pull/64)).

### App

- A lesson that imports `@qvac/sdk` runs on a paired device, on the Node runtime.
- For a remote run, the host builds the lesson source the paired device sent and refuses the run when the result differs from the code sent with it. The code review and the consent prompt show that source only after it matches.
- MCP server packages in the allowlist have an exact version and an integrity value, and the host installs them with lifecycle scripts off.
- Every peer message has a size cap and a fixed field list for its kind. The host caps pairing data from a guest and no longer stores or logs the pairing code.
- The AI bot's chat model loads on first use. With nothing loaded, chat, answer check, security scan and the playground preload use the model set for the AI bot instead of the largest installed one ([#63](https://github.com/thisonedev/p2p-academy/pull/63)).
- The lesson pager stays on one row and scrolls to keep the current lesson in view.

### Fixes

- Revealing and reading saved lesson files resolves symlinks before checking that a path is inside the lesson folder.
- Code scanning fixes: saved files and the docs cache are read through one file handle, the remote run log is created owner-only, the Linux seccomp filter file gets a random name, slow regexes are rewritten, and unused code is removed, including the unshipped workflow generator ([#69](https://github.com/thisonedev/p2p-academy/pull/69), [#70](https://github.com/thisonedev/p2p-academy/pull/70), [#71](https://github.com/thisonedev/p2p-academy/pull/71)).

### Tooling

- The maintainer signs each release tag. CI publishes the GitHub Release only for a pushed tag that passes the same check.
- Dependencies with open advisories are updated, and the `unit` check fails on a high or critical advisory in a production dependency.
- New `SECURITY.md`, `CONTRIBUTING.md` and `RELEASING.md`, architecture and trust boundary pages, configuration, testing and repository layout docs, and `pnpm docs:lint`.

## [0.3.0] - 2026-10-12

Lessons target `@qvac/sdk` 0.21.0. Seven new lessons, and lesson models download from the lesson toolbar ([#61](https://github.com/thisonedev/p2p-academy/pull/61)).

Update with `p2p-academy update`.

### New lessons

- Deferred tool loading
- Parakeet Unified with Core ML
- Parakeet Indic Conformer
- MOSS streaming speech
- RPC server
- RPC inference
- World layer streaming

### Updated lessons

The fit lessons, the tool lessons and the world walk lesson are updated for `@qvac/sdk` 0.21.0.

### App

- A download button in the lesson toolbar fetches the lesson's models through the Settings queue, with a percent ring while it runs and a check when they are on disk.
- Toolbar icons replace the "heavy run" text badge and open a panel of label and value rows. Lessons whose models total more than 5 GB have a "large download" label.
- Run is refused while Settings downloads a model the lesson needs, and Settings downloads are refused during a lesson run.
- The desktop app's memory fit checks are updated for `@qvac/sdk` 0.21.0.
- Header: Learn and Play sit beside the logo, and the download button shows a progress ring with the percentage.
- The home page hero drops the Learn and Play pills, and the X link points to p2pacademyhq ([#60](https://github.com/thisonedev/p2p-academy/pull/60)).

### Fixes

- The console download bar works for models stored in set folders and for lessons that never load their model. A `prefetchModels` lesson flag skips the fetch before a run.
- Correct answers in lesson questions no longer sit on a predictable position.
- The runner no longer fetches models a lesson only assesses, and the Node-only check counts a leftover `node:` import.

### Tooling

- The lessons check takes its baseline from the SDK dependency, suggests only code files as new lessons and lists demo app code as reference only. The sync check compares against the pinned SDK release tag.

## [0.2.21] - 2026-10-11

Lessons target `@qvac/sdk` 0.20.1. Design studio removal ([#58](https://github.com/thisonedev/p2p-academy/pull/58)) and desktop hardening ([#57](https://github.com/thisonedev/p2p-academy/pull/57)).

Update with `p2p-academy update`.

### Breaking changes

- Design studio removed from the app, along with the playground's Create design node and "Design Studio" preset. It is now a separate app, Slaps Studio.
- Saved items and the playground library list workflows only. Designs and brand kits saved earlier stay on disk but are no longer shown.

### App

- Home page shows two products, Learn and Play.
- IPC handlers refuse a caller that is not the top frame of an app page, and permission handlers deny everything except clipboard and file dialogs.
- With no static build, the window shows a "run pnpm build" page instead of loading `http://localhost:4712`.
- Identity recovery refuses to replace a ready identity, and usernames are checked at the IPC boundary.

### Fixes

- No EPIPE crash when `p2p-academy start` is stopped with Ctrl+C ([#56](https://github.com/thisonedev/p2p-academy/pull/56)).

### Tooling

- License exceptions for sharp's libvips packages, `duck`, `lru-cache` and `sax` ([#55](https://github.com/thisonedev/p2p-academy/pull/55)).
- `actions/setup-node`, `pnpm/action-setup` and `actions/cache` updated in the setup action ([#54](https://github.com/thisonedev/p2p-academy/pull/54)).

## [0.2.20] - 2026-10-09

Lessons target `@qvac/sdk` 0.20.1. Supply chain and CI hardening ([#51](https://github.com/thisonedev/p2p-academy/pull/51)).

Update with `p2p-academy update`.

### Breaking changes

- Repo and branch overrides in the installers and CLI need `P2P_ACADEMY_DEV=1`.

### App

- CLI installs use the frozen lockfile, and only electron may run install scripts.
- `install.ps1` checks git, Node and ffmpeg downloads against their published SHA-256.
- Both installers pin pnpm to `package.json` `packageManager`, checked in CI.

### Tooling

- Tether's security baseline (TruffleHog, CodeQL) and license compliance checks from tetherto/qvac-actions.
- zizmor workflow-security check that fails on any finding.
- Every GitHub Action pinned to a commit SHA, scoped workflow permissions, checkouts no longer keep credentials.
- NOTICE files generated from `pnpm-lock.yaml`, with a CI check that fails when they go stale.
- Dependabot for GitHub Actions.
