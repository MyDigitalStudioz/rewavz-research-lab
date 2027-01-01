# reWavz Sampler — research (Jan 1, 2027)

Companion to SAMPLER-IDEA.md. Two passes: (A) analysis models (Hugging Face / GitHub), (B) open-source sampler projects on GitHub. Personal use — licenses are footnotes, recorded anyway.

## A. Models — the smart parts

**Recommended loadout (total ~1.2 GB, all CPU-feasible except where noted):**

| Feature | Model | Disk |
|---|---|---|
| Root note (one-shots) | FCPE ONNX (`Scicom-intl/fcpe-onnx`, MIT) — best of the ONNX pitch family on the shared benchmark (F0 frame error 2.77%) | 48 MB |
| Root note fallback (noisy hits) | RMVPE ONNX (`Scicom-intl/rmvpe-onnx`, MIT) — trained on vocals in polyphonic music | 186 MB |
| Audio → MIDI | Spotify Basic Pitch (Apache-2.0, ONNX builds) — polyphonic, pitch bends, ~10× realtime on CPU | <1 MB |
| BPM / beat grid / downbeats / auto-slice grid | Beat This! (CPJKU, MIT code+weights; ONNX at `nilsbc/beat-this-onnx`) — current SOTA, no DBN post-processing | ~88 MB |
| Key detection | Essentia KeyExtractor (DSP; Essentia is AGPL — footnote) or S-Key ONNX (`musetric/skey-onnx`, 0.33 MB) | ~0 |
| Transient chops | aubio / spectral-flux DSP (GPL-3.0) — for drum hits, DSP honestly suffices | 0 |
| Drum-hit auto-labels | CLAP zero-shot now; fine-tuned head later (only purpose-built open classifier: `yojul/wav2vec2-base-one-shot-hip-hop-drums-clf`, 7 classes, 92.4% val, hip-hop bias, no toms) | shared |
| Text search + similarity + dedup | LAION CLAP music checkpoint (`laion/larger_clap_music_and_speech`, Apache-2.0) — "find me a dark kick"; also powers zero-shot drum labels | ~0.8 GB |
| Cleanup button | DeepFilterNet3 ONNX (MIT/Apache) — speech-trained: great on vocal chops/field recordings, can eat drum transients — per-sample button with wet/dry, default off for drums | ~8 MB |
| Offline "Restore" button | AudioSR basic (HF `haoheliu/audiosr_basic`) — diffusion bandwidth extension to 48 kHz for crusty old samples; slow, offline only | 6.2 GB |

Notes:
- The Scicom-intl ONNX family (FCPE/RMVPE/CREPE/PESTO with front ends baked in) is the standout find for pitch — numpy + onnxruntime only at inference.
- madmom is the historical accuracy reference for beats/onsets but effectively unmaintained (Python <3.10) — reference its algorithms, don't build on the package.
- No open model exists for auto loop-point detection — that's DSP (zero-crossing + seam cross-correlation, scored against the Beat This! bar grid). Stated so nobody goes looking later.
- Bonus garnish: D1D-Turbo (HF `sixf0ur/D1D-Turbo`, 19.5 MB ONNX) generates kick/snare/hat one-shots — a "generate a hit for this empty pad" button no big sampler ships.
- arraypress/muse-sample-types has the best sample-type taxonomy (22 classes) but is macOS-only — steal the taxonomy, not the weights.

## Study tools (Jon, Jan 1, 2027 — "get ideas and see how theirs work")

- **ArtCraft Craft Anything** (getartcraft.com/apps/craft-anything; github.com/storytold/craft-anything, Rust, free/open source) — not itself a sampler: it's a *software-study* workbench. Inspect websites/apps/games/files with evidence-backed tools → build your own with a coding agent → compare against the original and refine. Already in Jon's records (Raindrop round 18, graded 4.0) and the full Craft family (18 apps + Launcher) is already banked on Vader's Desktop (Dec 31). Its sibling **SoundCraft** is a Rust DAW in the same family — open source, so study its source directly. Verdict: **use it as the study lane** for closed apps' behavior/UX (Serato Sample, Battery flows) — evidence-backed feature study, not code copying.
- **morluto/rea** (github.com/morluto/rea) — **already a standing keeper in Jon's records** (reviewed Oct 6, 2026; dedupe-confirmed three times since). A general-purpose reverse-engineering MCP for agents: app behavior down to native binaries (binaries, Electron/JS apps, .NET, websites), evidence-backed conclusions. Verdict: **already ours** — this is the deep-inspection lane when Craft Anything's clean-room tools aren't enough.
- Division of labor: open-source targets (Shortcircuit XT, sfizz, SoundCraft) need no RE tools — read the source. Closed targets: Craft Anything first (clean-room, evidence-backed), rea when behavior-level depth is needed.
- **Harvested Jan 1 (6 Raindrop YouTube saves, 5 transcripts):** full combined note at `~/workspace/video-harvests/2027-01-01-craft-anything-rea-COMBINED.md`. Load-bearing facts: Craft Anything v0.6.1 loop is Study→Build→Check→Ready; Deep mode's "Just look inside" (read-only .exe, plain questions, evidence labeled Seen it / Worked it out / Best guess, "Show me the proof," pseudo-C on demand, Ghidra optional) is the sampler-study tool; setup traps = Claude desktop ≠ Claude Code, Auto mode OFF for project one, and it's provider-agnostic (DeepSeek ≈ $0.54–0.69 per app-scale build; local via Ollama/LM Studio weaker); similarity % measures look, not function (verify by use); famous targets may be model-memorized despite clean-room; SIG scored the Adobe clones <2/5 maintainability. One video (Talking Tech With Williams setup review) stayed transcript-blocked from this box — re-pull from Vader if wanted.

## B. Open-source sampler projects (GitHub)

**Headline: Shortcircuit XT** (github.com/surge-synthesizer/shortcircuit-xt) — the Surge Synth Team's modern JUCE/C++ rebuild of the classic Shortcircuit creative sampler; mature beta, nightlies, Windows/VST3; **source relicensed to MIT in Jan 2026** (binaries AGPL only due to bundled deps). Architecturally the closest open thing to this brief — study it first whether we build on it or not.

**Tier 1 — buildable bases:**
- **sfizz** (github.com/sfztools/sfizz, BSD-2-Clause) — embeddable SFZ engine, C/C++ API; **v2.0.0 shipped Dec 30, 2026**. The Mapping-mode answer: SFZ is a text format (house style — kits stay user-editable), best open opcode coverage, zero license friction. Pair with our own JUCE UI.
- **HISE** (github.com/christophhart/HISE, GPL-3/commercial) — the open-source Kontakt-builder: streaming sampler, mapping editor, scripting, exports VST3/AU/AAX/standalone. Deep but opinionated; a lean Serato-style chopper fights its grain. Reference for "what deep looks like," or a Mapping-mode shortcut.
- **Just a Sample** (github.com/BOBONA/Just-a-Sample, MIT) — modern JUCE one-shot instrument plugin (Bungee stretch, region bounds, state-embedded samples). Essentially One Shot mode, finished — borrow pattern and, legally, code.

**Building blocks (all "build on it"):**
- Time-stretch/pitch: **Signalsmith Stretch** (MIT, header-only) or **Bungee** (MPL-2.0, what Just a Sample ships); Rubber Band (GPL/commercial) is the quality reference. No phase vocoder to write.
- SF2: **FluidSynth** (LGPL) or **TinySoundFont** (MIT, single header) — never hand-roll an SF2 engine.
- SRC: **r8brain-free-src** (MIT, header-only, pro quality).
- Onsets in C++: **aubio** (GPL-3.0); offline analysis: librosa / Essentia from the Python side (Essentia is Linux-first — offline only, not in a Windows plugin).

**Reference only:**
- **Ninjas2** — the canonical open Serato-style chopper (aubio onsets, per-slice ADSR/playmodes, Rubber Band) but **archived 2023**, VST2/LV2-era. Required reading for slice UX; don't fork.
- **Hydrogen** (standalone drum machine, GPL) — borrow the kit model + humanize ideas; `.h2drumkit` import is cheap goodwill. **DrumGizmo** — best open model of a multi-mic velocity-layered real kit; reference only, no official GitHub repo.
- **Polyphone** (SF2 editor) and **ConvertWithMoss** (format converter: WAV⇄SFZ/SF2/Kontakt/MPC/…) — borrow patterns for the mapping editor and import/export; "export kit as SFZ + Kontakt" is a differentiator feature.
- **CL0N3** (MPL-2.0, JUCE auto-sampler, Nov 2026) and **OWMB** (weeks old) — auto-sampler UX references if a "sample this synth" feature is ever scoped. Watch, don't build on yet.
- DecentSampler is **not** open source (free closed player) — don't plan around its code.

**Suggested stack (researcher's synthesis):** JUCE shell (VST3 + standalone) · One Shot = Just a Sample pattern + Bungee/Signalsmith · Mapping = sfizz under custom UI, SFZ native format · Drum Machine = Hydrogen/DrumGizmo kit concepts + Ninjas2 slice workflow reimplemented, aubio onset snapping · SF2 via FluidSynth/TinySoundFont · r8brain SRC · study Shortcircuit XT + HISE before writing code.
