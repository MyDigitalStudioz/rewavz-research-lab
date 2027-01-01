# Cross-Check — Three Desks Reconciled (2026-12-31)

*Trinity's research (~/workspace/link-reviews/stem-models-research-2026-12-31.md, personal-use amendment applies) vs Ravyn + squad (Google Doc: https://docs.google.com/document/d/1rp8WLgEY5Atz7RGqDucrWykBZxmGlB4WSSc6_KxthcQ/edit) vs Chip (https://docs.google.com/document/d/1N0uQZTIakJgTwqjOCmzIHj4r4__IfmgaQgp4k8aWF6o/edit). All three independent; personal-use framing (quality-first, licenses footnote-only) accepted by all desks.*

## Where all three agree — the build list

- **Stem-fission v1-Large stays the 4-stem foundation.** Ravyn's MVSEP Multisong numbers (vocals 13.18 / bass 17.14 / drums 16.02) and Chip's paper cSDR (avg 14.97) both put it ahead of every older 4-stem model. Nobody replaces it; we build around it.
- **BS-RoFormer-SW is the 6-stem test** for guitar/piano (guitar ~9.0, piano ~7.8, MVSEP boards). Mirror-only weights; pin the SHA-256 in a model registry.
- **Drum sub-stems = a second pass on the drums stem**, jarredou MDX23C DrumSep as the verified downloadable, Sucial HT-RoFormer as the A/B. Hi-hat and cymbals are the weakest stems on every model, leaders included — label them that way in the UI.
- **htdemucs_6s is out** (guitar 5.25, piano 2.23 on MVSEP; Meta's own README warns on piano).
- **Horns/strings have no strong downloadable specialist.** Hosted MVSEP leaders (Wind BS-RoFormer 9.82, Strings BS-RoFormer 5.42) have no public weights. Local v1 = best-downloadable + honest "experimental" labels.
- **VST later, offline-render only.** Never a neural model on the real-time audio callback.
- **Quality setting:** fission Large **defaults to Highest** unless told otherwise; High costs ~half the time for −0.07 dB vocals (Ravyn's ruling: High default, Highest for final renders). Our separate.bat already pins `--quality high`.

## Design upgrades both other desks brought (adopt into the brief)

- **The app is a chain, not a model picker.** Ravyn: chain builder with per-step routing + saved presets ("Full kit split"). Chip: parent/child stem graph — expand drums → kit pieces, expand "other" → guitar/piano/brass/strings/residual, children replace parent in the audible mix, parent preserved for instant A/B. This supersedes the single-model dropdown in the Dec 31 mockups.
- **A/B compare is a core feature**, not a nicety: gain-matched, synced transport, difference listen (both desks, independently).
- **Output discipline (Chip):** never normalize stems independently; preserve relative gains/phase/alignment; 32-bit float WAV masters; cache by audio hash + model/config hash.
- **Safety/ops (Ravyn):** model registry with SHA-256 for every weight (jarredou originals 404; mirrors only — DrumSep mirror unverified until cross-checked); visible "Ran on CPU" badge, never a silent CPU fallback; logged OOM recovery.
- **UX convergence with Pixel:** 5 screens (Queue & Import → Setup → Processing → Results mixer + A/B → Models library), left rail, bottom transport, charcoal #161616 / gold #D4A64A / red #B23A32, rounded rectangles, no pills, no teal. Matches Jon's palette rules independently.

## Disagreements — the test list (settled by the bake-off, not by opinion)

1. **Strings:** Mega-53 vendor-reported bowed strings 12.45 (Chip) vs MVSEP board 0.20/−2.28 (Ravyn) — different test sets, not comparable. Test gilliaan Bowed Strings v2 (4.70, best downloadable on the board) vs Mega-53 strings vs DeFormer-M strings on Jon's material.
2. **Horns:** Mega-53 wind (8.63 board / brass 6.70 vendor) vs DeFormer-M wind (6.69). Mega-53 first, DeFormer the A/B.
3. **"Stem Fission + 6stem" tops both guitar (10.33) and piano (9.02) boards** — method UNVERIFIED by all seats. Working hypothesis = SW run on fission's "other" (cascade) vs SW on the full mix. The bake-off tests exactly this.
4. **New candidates Trinity's report missed:** xlance MSR Guitar (8.60) / MSR Keys (7.78, near-tie with SW piano); becruily dedicated piano-guitar model. Both go on the bake-off list.
5. **Speed:** Ravyn's ESTIMATE for fission Large High is 3–5 min per 4-min song; Trinity's MEASURED Vader run was ~14 min for a 5:12 song at High. Measured beats estimated — the bake-off timing run replaces both.
6. **Known fission weakness (Buzz):** crossovers + phase-inverted duplicate stems on loud electronic/hardstyle; drum reverb sometimes lands in "other." Bake-off includes one loud electronic track + a stem-sum-vs-mix check.

## Safety flag

UVR GitHub issue #2525 contains a PowerShell command the repo owner identified as **malware**. Never run commands from those threads. (Ravyn/Buzz, spot-checked by Ravyn.)

## Cut list (agreed)

htdemucs_6s · LarsNet (Chip keeps it as a third drum baseline — minor dissent, cheap to include) · inagoy DrumSep · Banquet/SAM-Audio as main engine · Mega-53 strings/drum heads as *trusted* outputs (test only) · 4-stem ensembles · early VST · ONNX/TensorRT ports for v1.

## Questions waiting on Jon

1. A/B compare view in v1, or v1.1? (Trinity's lean: v1 — both desks call it core, and the bake-off itself needs it.)
2. EXE now, or pinned venv + launcher first with the EXE once the chain locks? (Wrench's dissent; Trinity's lean: launcher for the bake-off phase — it's how we test anyway — EXE as the product once the chain is proven. Jon's EXE-first framing stands as the end state either way.)
3. **Go for the Vader test run (the bake-off)?** — timing + listening tests per Ravyn's 9-step plan and Chip's 6-step sequence, merged in PLAN.md phase 2. This is the gate everything else waits on.
