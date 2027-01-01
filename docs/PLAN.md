# reWavz Stem Lab — Plan (v1)

*Set 2026-12-31. Owner: Jon. Builder: Cursor (after the VaderDesk 7.5.3 pass). Research: `~/workspace/link-reviews/stem-models-research-2026-12-31.md` (see its personal-use amendment).*

## What it is

Jon's own stem-separation app under the reWavz brand — its first audio product. **Standalone Windows EXE first; VST is a later hope, not a v1 requirement.** **Personal use only** (Jon's call, Dec 31): not for sale, not for distribution — model selection is quality-first, licenses are a footnote unless distribution ever comes up.

## Why

Meta's stem-fission (installed on Vader, DTQ #283 PASS) proved local separation quality is real, but it's 4 stems in a .bat file. This app adds the finer stems and the proper interface.

## Model stack (quality-first, per the amended research)

- **Engine:** python-audio-separator (MIT) — one inference layer, many models, checksum-verified downloads.
- **Default model:** BS-RoFormer-SW — 6 stems in one pass (vocals/drums/bass/other/**guitar/piano**).
- **Vocals quality tier:** viperx BS-RoFormer ep_317 and Kim Mel-Band RoFormer — A/B them, keep the winner.
- **Drum splitter (second pass):** DrumSep on the drums stem → kick/snare/toms/hats (hats are its weak spot — label honestly in the UI).
- **Experimental mode:** MVSep Mega-53 — the only model attempting brass/strings; shipped in-app as *experimental*, expectations set in the UI copy.
- **Baseline:** stem-fission stays installed; every candidate gets compared against it on Jon's own songs.

## The app (from the Dec 31 concept mockups)

- **Setup screen:** drag-and-drop (files or a queue of up to ~10), waveform preview, quality tiers in plain names (Fast Draft / Balanced / Best Quality) with honest time estimates, model dropdown, stem checkbox grid (drums expand into sub-stems; stems a model can't produce are greyed out, never faked), output format WAV/FLAC/MP3 + folder picker, one big Separate button.
- **Progress:** elapsed timer + estimate + current stage. No fake percentage — the engines don't emit real progress (stem-fission lesson).
- **Results mixer:** stem lanes with waveforms, solo/mute, per-stem volume, per-stem export + export-all + export-mix, "done in MM:SS" badge.
- **Look:** Jon's palette — dark charcoal/grays, red/gold accents, no teal/aqua/purple, no pill buttons.
- **Agent-readable (Jon's build standard):** plain-file log, JSON state file, every UI action also a named command.

## Phases

1. **Cross-check:** Ravyn+squad and Chip research returns come in; Trinity reconciles the three reports (agreements = build list, disagreements = test list).
2. **Model bake-off on Vader:** SW 6-stem vs stem-fission on 2–3 of Jon's songs; vocals A/B; DrumSep pass; Mega-53 reality check. Jon's ears decide.
3. **Cursor build brief** (Trinity writes it, off the bake-off results + mockup reactions).
4. **Build → audit (different model, end-of-line) → ship** per Jon's build standard.

## Open

- Jon's reactions to the two concept mockups (keep/cut list folds into the brief).
- Installer story: Python/Torch payload is 2–3 GB; UVR6's per-GPU-tier installers are the pattern to copy.
- VST: parked as a phase-2 study (pymss-ara's separate-process ARA design); nothing in v1 should mortgage it, nothing in v1 depends on it.
