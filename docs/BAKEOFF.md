# reWavz Stem Lab — Bake-Off Brief + Cross-Check Findings

*Moved into this side chat 2026-12-31 at Jon's request. Bake-off approved by Jon in the main chat ("Yes — run the bake-off on Vader", 16:44 PT). Cursor brief: Grok 4.7 High, NEW chat, sent AFTER the VaderDesk 7.5.3 paste.*

## The bake-off — what it tests

Rig (not the app): `H:\AI_Models\Stem-Bakeoff` on Vader — venv, models, tracks, results, logs. Baseline: stem-fission at `H:\AI_Models\Stem-Fission` (do not touch). Test tracks: "1 - The Ringer.mp3" + the 45-second stem-fission test clip. Safety: weights only from the named HF/GitHub sources, SHA-256 for every weight into MODELS.md before first use; never run commands from GitHub issue threads (UVR issue contains a confirmed malware PowerShell command).

Runs (one model at a time, VRAM freed between; every run logs wall time, peak VRAM via nvidia-smi sampling, exact command, errors):
1. **sw-fullmix** — BS-RoFormer-SW on The Ringer full mix → 6 stems
2. **sw-cascade** — SW on fission's `other.wav` → settles the cascade question
3. **drumsep** — jarredou MDX23C DrumSep 5-stem on fission's `drums.wav`
4. **sucial** — Sucial HT-RoFormer on the same drums stem (A/B vs #3)
5. **strings** — gilliaan Bowed Strings v2 on the full mix (The Ringer is string-light, so this doubles as a false-positive / hallucination check)
6. **mega53-excerpt** — Mega-53 via MSST on a 60s excerpt, only wind / bowed_strings / guitar / piano, batch 1; an OOM on 16 GB is a recorded result, max 2 tuning attempts
7. **fission-quality** — existing install, 45s clip at `--quality high` vs `highest`, timed
8. **Sum check** — sw-fullmix stems summed, residual vs original mix reported

Deliverables on Vader: `MODELS.md` (registry with hashes), `RESULTS.md` (per-run time / VRAM / stems / errors + blank "Jon's verdict:" lines), `results.json`, short chat report. Stretch only if the above finishes: DeFormer-M via MSST low-memory path; xlance MSR guitar/keys.

Honest notes: The Ringer is piano-driven but light on strings/horns. Mega-53 excerpt-first because it's the one model that may not fit 16 GB.

## Track 2 added Dec 31 (Jon's pick): NF — "The Search" (2019)

Jon uploaded `01_The_Search.mp3` (4:08, 320 kbps, 44.1 kHz stereo; measured −12.2 LUFS integrated, LRA 12.4 — sparse-to-massive dynamics) and asked how it works as a tester. Verdict: **excellent — it covers the exact gap The Ringer leaves.** Per Sound on Sound's session breakdown of Tommee Profitt's mix: 24 string tracks, 3 brass tracks (tucked — low brass / "12 Horn" from CineBrass Pro + Berlin Brass), 2 choir tracks, tubular bells, 7 drum tracks, 4 vocal tracks (soft/spoken + loud rap), 14 SFX tracks, piano throughout. Built on staccato strings.

What it tests: strings as a TRUE positive (gilliaan run stops being only a false-positive check), horns/wind real but tucked (hard mode), choir vs lead-vocal separation, rapid rap vocals, big cinematic drums + fast hats for DrumSep, and the loud-section crossover check. Known gaps: no prominent guitar (SW's guitar stem should come back near-silent — a clean false-positive check), and the low end is orchestral/sub rather than electric bass.

Amendment to the Cursor brief: copy The Search into `tracks\` alongside The Ringer; run fission Large High on it as a second baseline; run sw-fullmix + gilliaan on the full mix; take the Mega-53 60s excerpt from The Search instead of The Ringer (wind/bowed_strings/guitar/piano — guitar is the false-positive slot here).

## Round 1 results — The Ringer (Cursor report Dec 31, verified by Trinity reading RESULTS.md on Vader firsthand)

Rig: `H:\AI_Models\Stem-Bakeoff`, 13.53 GB total, everything on H:. Stem-fission untouched. Note: The Ringer's source is on **I:\Audio_Vault** — the brief's C: path doesn't exist on Vader (corrected in the rig). First `audio-separator[gpu]` install pulled CPU torch; fixed with torch 2.16.0+cu132, CUDA confirmed on the 5060 Ti. No inference run failed.

| Run | Time | Peak VRAM | Result |
|---|---|---|---|
| sw-fullmix (full 5:12 song) | 66.7 s | 4,446 MiB | 6 stems; guitar near-empty (peak 0.0065 — correct, Ringer has no guitar), piano real (peak 0.406) |
| sw-cascade (on fission other) | 69.0 s | 4,446 MiB | 6 stems — listening pair vs fullmix is Jon's call |
| drumsep (jarredou) | 23.0 s | 6,039 MiB | kick/snare/toms/hh/cymbals |
| sucial | 43.7 s | 5,280 MiB | kick/snare/hihat/tom/cymbal/other |
| strings (gilliaan, false-positive) | 85.2 s | 5,996 MiB | strings RMS −47.9 dBFS vs mix −10.4 — quiet, not silence; listen |
| mega53-excerpt (60 s) | 10.9 s | 3,298 MiB | wind/bowed_strings/guitar/piano, **no OOM** — far lighter than the 16 GB warning |
| fission high (45 s clip) | 155.9 s | 9,049 MiB | 4 stems |
| fission highest (45 s clip) | 262.4 s | 9,056 MiB | **1.68× high's time**, same VRAM → High default confirmed |
| DeFormer-M stretch (60 s) | 315.2 s | 12,025 MiB | 12 stems, but 5.25× realtime and near the VRAM ceiling — impractical as a default |

Key findings:
- **Speed shock:** SW did the whole 5:12 song in 67 s; fission Large High needed 156 s for a 45 s clip. If SW's quality holds up by ear, the app's fast path is SW and fission is the quality reference, not the workhorse.
- **Sum check:** SW's six stems do NOT reconstruct the mix (RMS diff 0.0745, max 0.365) — SW predicts each stem independently. Fission's four sum back near-perfectly (RMS 1.14e-4 vs the MP3 decode). Design consequence: a "residual/other = mix − known stems" trick only works on the fission chain, not on SW outputs.
- **Hashes clean:** DrumSep's two HF mirrors matched each other (1f8e636f…bfb2e0); Mega-53 and SW match published checksums.
- xlance guitar/keys downloaded + hashed, unrun (needs its own inference pipeline — parked unless SW disappoints).
- **Still open:** Jon's listening verdicts (blank lines in RESULTS.md), and Round 2 — The Search runs (fission baseline, SW, gilliaan true-positive, Mega-53 excerpt from The Search, DrumSep on its drums), brief amendment already recorded below.

## Round 2 results — The Search (Cursor report Dec 31, verified by Trinity reading RESULTS.md on Vader firsthand)

All five runs passed, nothing new downloaded, fission untouched. Track hash FC8F68C0…2E recorded in the rig.

| Run | Time | Peak VRAM | Result |
|---|---|---|---|
| fission-search (Large, High, full 4:08) | 624.9 s | 9,373 MiB | 4 stems — ~2.5× realtime |
| sw-search | 49.1 s | 3,733 MiB | 6 stems — **12.7× faster than fission** on the same song |
| strings-search (gilliaan) | 63.8 s | 5,912 MiB | strings peak 0.771, RMS −23.0 dBFS vs mix −15.5 — a real string section, ~7.5 dB under the mix |
| mega53-search (60 s excerpt) | 10.9 s | 3,325 MiB | bowed_strings −27.7 dBFS real; wind −56.0 (tucked brass — ear check); guitar −51.3 (bleed-level, not a hallucinated part); piano −85.7 near-silent |
| drumsep-search (jarredou) | 17.1 s | 5,106 MiB | kick −26.0 / snare −34.8 / hh −38.9 / toms −41.2 / cymbals −62.1 dBFS against fission drums at −24.6 — sane kit balance |

Key findings:
- **Strings question answered (level-wise):** gilliaan passes both directions — quiet (−47.9 dBFS) on a string-light track, full and real on a string-led track. It earns its place in the chain; quality/bleed is Jon's listen.
- **SW piano is timbre-dependent:** on The Ringer (prominent piano loop) SW's piano was real (peak 0.406); on The Search the piano stem is near-silent (−104.3 dBFS) and the piano energy sits in SW's `other` (−20.9 dBFS). Mega-53's piano missed it too (−85.7). Orchestral piano buried under strings eludes both — the dedicated becruily piano-guitar model (Chip's find, untested) is the standing Round 3 candidate for this gap.
- **SW sum check improved 10× on this track:** RMS diff 0.00745 (vs 0.0745 on The Ringer) — still not a reconstruction, but much closer; varies by material.
- **SW guitar false-positive: clean pass** (−98.1 dBFS on a guitar-less track, same as Round 1's Ringer result in reverse — SW only claims guitar when it's prominent).
- **Speed table for the app brief:** SW ≈ 0.2× realtime · DrumSep ≈ seconds · gilliaan ≈ 0.26× realtime · Mega-53 excerpt trivial · fission Large High ≈ 2.5× realtime (the slow quality path) · DeFormer-M ≈ 5.25× realtime (out as a default).

**Still open after Round 2:** (1) Jon's listening verdicts — every pair in RESULTS.md, both rounds; (2) the vocals A/B (viperx ep_317 vs Kim Mel-Band) never made it into either round's brief — outstanding; (3) optional becruily piano test on The Search. After verdicts: the Cursor build brief (PLAN phase 3).

## Round 3 results — vocals A/B + becruily (Cursor report Dec 31, verified by Trinity reading RESULTS.md on Vader firsthand)

All runs passed; new weights hashed into MODELS.md before use, hashes match published checksums. **This completes the machine side of the bake-off — every planned run across all three rounds is done. Only Jon's listening verdicts remain.**

| Run | Time | Peak VRAM | Result |
|---|---|---|---|
| vocals-viperx (ep_317) | 159.6 s | 4,199 MiB | vocals RMS −20.7 dBFS, instrumental −17.3 |
| vocals-kim (Mel-Band) | 23.3 s | 4,891 MiB | vocals RMS −20.7 dBFS, other −17.4 — **identical levels, 6.8× faster than viperx** |
| becruily-fullmix | 13.1 s | 3,050 MiB | piano peak 0.230, RMS −49.0 dBFS — real energy in the piano stem (33 dB under the mix; the piano in this track IS buried) |
| becruily-cascade (on fission other) | 13.1 s | 3,054 MiB | piano −95.6 dBFS — near-silent, a fail |

Key findings:
- **Vocals is a pure ears call now:** levels are indistinguishable between viperx and Kim; Kim is 6.8× faster and (bonus) MIT-licensed. If Jon's listen is a tie, Kim wins on speed alone.
- **Cascade loses for piano, decisively.** Becruily on the full mix found piano energy; becruily on fission's `other` found nothing — even though fission's other measures −19.8 dBFS and contains the piano. The specialist needs full-mix context. Combined with Round 2 (SW and Mega-53 piano also missing this piano from the full mix, but at least SW found Ringer's), the piano rule for the app is: **run the dedicated piano model on the full mix, never on a cascade stem.** The "Stem Fission + 6stem" leaderboard method stays unverified — it is not what becruily wants.
- Becruily guitar sat at bleed level (−59.6 / −62.2 dBFS) in both runs on a guitar-less track — honest behavior, no hallucinated part.

**Bake-off final state:** fission = slow/exact quality base · SW = fast all-rounder (guitar/piano only when prominent) · Kim vs viperx = ears · DrumSep (jarredou, Sucial A/B by ear) = kit · gilliaan = strings, proven both directions · becruily full-mix = piano rescue · Mega-53 = cheap experimental layer · DeFormer-M = parked (too slow/heavy). Next: Jon's verdicts → Trinity's Cursor build brief (PLAN phase 3).

## Ravyn + squad findings (independent, Dec 31)

Full report: https://docs.google.com/document/d/1rp8WLgEY5Atz7RGqDucrWykBZxmGlB4WSSc6_KxthcQ/edit

- **Verdict: staged chain, not one model.** Fission v1-Large (High default, Highest for finals) → SW for guitar/piano → gilliaan for bowed strings → Mega-53 wind for horns → jarredou DrumSep for the kit. Save every intermediate; judge by ear.
- Leaderboards (MVSEP, per-board — never compare across boards): guitar SW 9.01 (best downloadable), piano SW 7.80, strings gilliaan 4.70 (best downloadable; Mega-53 strings heads score 0.20 / −2.28), wind Mega-53 8.63 (best downloadable), drums jarredou MDX23C 5-stem kick 16.66 / snare 11.53 / toms 12.32 / hats 4.05.
- "Stem Fission + 6stem" tops the guitar (10.33) and piano (9.02) boards but the method is UNVERIFIED — the bake-off's cascade run tests the working hypothesis.
- Hi-hat/cymbals are weak on every model. Hosted-only leaders (MVSEP Strings/Wind, DrumSep 10-stem) have no public weights.
- Traps: fission crossovers / phase-inverted duplicates on loud electronic music (bake-off includes that check via the sum test + a loud track later); jarredou originals 404 — mirrors only, hash-compare; Blackwell needs CUDA 12.8+ / torch 2.7+ (Vader already on torch 2.16 cu132 via the fission install).
- UX (Pixel): chain builder with presets, gain-matched A/B compare, synced mixer, batch queue, charcoal #161616 / gold #D4A64A / red #B23A32, no pills, no teal — matches Jon's palette independently.

## Chip findings (independent, Dec 31)

Full report: https://docs.google.com/document/d/1N0uQZTIakJgTwqjOCmzIHj4r4__IfmgaQgp4k8aWF6o/edit

- **Verdict: keep fission as the foundation of a multi-engine studio** — expand instruments/drums with specialists, don't replace a great 4-stem engine for more labels. Paper numbers: fission avg cSDR 14.97 (vocals 15.30 / drums 16.84 / bass 15.68 / other 12.05).
- Extra candidates Trinity missed: **becruily piano-guitar** model, **DeFormer-S** as the cheap experiment (MSST low-memory path: ~4.4 GiB peak on an A4000), Banquet/SAM-Audio as query-based exploration only.
- Drum numbers (MVSEP drumsep): MDX23C kick 14.54 / snare 9.79 / toms 10.63 / hats 3.19 — hats hard everywhere; hosted 10-stem/Mel-Band leaders have no local weights.
- Architecture: parent/child stem graph (expand drums → kit, expand other → instruments, children replace parent in the mix, parent kept for A/B), never normalize stems independently, preserve gain/phase/alignment, 32-bit float WAV masters, cache by audio hash + model/config hash, separate Python worker behind a native Windows UI, one model loaded at a time.
- VST later: offline render only, never inference on the real-time audio callback.

## Reconciled (all three desks)

Full write-up: `CROSS-CHECK.md` in this goal's files. Build list: fission Large = foundation · SW = 6-stem test · DrumSep second pass (Sucial A/B) · htdemucs_6s cut · chain architecture + A/B compare as core · SHA-256 model registry · no silent CPU fallback. Test list (ears decide): strings, horns, SW cascade vs full-mix, fission High-vs-Highest timing.

## Round 4 — Demucs (Jon's call, Jan 1, 2027)

Jon: "we should download and do some testing with the demucs too just to try anyway." The 6s cut was made on paper evidence (third-party evals + Meta's own README piano warning); now it gets the same desk test everything else got. Two variants: **htdemucs_ft** (best 4-stem — the honest fission comparison) and **htdemucs_6s** (guitar/piano — the claim under test), both tracks, same measurements as every round (time, peak VRAM, per-stem peak/RMS dBFS) plus the **sum check** — Demucs is not expected to reconstruct the mix the way fission does; measure it, don't assume it. Key slots: 6s piano on The Search (buried piano — SW and Mega-53 missed it, becruily found it) and on The Ringer (prominent piano — SW found it); 6s guitar on The Search is the false-positive slot (no guitar in the track). Weights from official sources only (Meta CDN / maintainer HF), SHA-256 into MODELS.md before first use. Paste delivered to Jon Jan 1 ~00:16 PT; results section to be appended when the report lands.
