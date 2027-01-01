# reWavz Research Lab

The research home for Jon Farrell's **reWavz** audio product family — personal-use projects, built for the love of it. The living Lab (status, bake-off record, decisions, log) is a Muse Space; this repo is its paper-and-pixels mirror on GitHub: the research documents and the original design assets, versioned.

## The products

- **// 01 Stem Lab** — a standalone stem separator built on a chain, not a single model: Meta **stem-fission** as the exact, sum-preserving base; BS-RoFormer-SW as the fast all-rounder; specialists behind them (jarredou DrumSep for the kit, gilliaan for strings, becruily full-mix for piano rescue, Kim/viperx for vocals). Finer stems are the point: drum sub-stems and real instruments out of "other."
- **// 02 reWavz Sampler** — Serato Sample × NI Battery with a Mapping mode, fed directly by Stem Lab ("Send to Sampler": the separated kit auto-builds on the pads).
- **// 03 Decompile Lab** — the study bench: how other audio software is built (Ghidra + agent bridges, plugin measurement, asset extraction), studied to learn, never lifted.
- **// 04 Reference Shelf** — the sites and products we learn from: Vandeta Audio, REAPER, Bitwig, Cubase/Nuendo, Studio One / Fender Studio Pro, Soundtrap.

## Documents (`docs/`)

| File | What it is |
|---|---|
| `PLAN.md` | Stem Lab plan and phases |
| `BAKEOFF.md` | The model bake-off: rounds 1–3 results, Round 4 (Demucs) brief |
| `CROSS-CHECK.md` | Three-way reconciliation of Trinity / Ravyn / Chip research |
| `COMPETITORS.md` | Commercial stem tools, and the 10 patterns harvested from them |
| `SAMPLER-IDEA.md` / `SAMPLER-RESEARCH.md` | The Sampler brief and its engine/model research |
| `RE-TOOLKIT.md` | Decompile + measurement bench, asset-extraction layer |
| `UI-ASSETS.md` | Control Library plan, StripKit proof spec, license-checked asset sources |
| `MCP-HUB-REVIEW.md` | DigitalStudioz MCP Hub concept review (adopt the concept, shrink the v1) |
| `REFERENCES.md` | The reference shelf with harvest notes |

## Design assets (`assets/design/`)

Chip's concept work, all **CONCEPT / VISUAL REFERENCE** — not screenshots of working apps, not locked designs:

- `stemlab-ui-concept-v1.png` / `sampler-ui-concept-v1.png` — the V1 masters (teal/graphite)
- `*-b-housegold.png` / `*-c-silver.png` — the House Gold and Silver Hardware palette treatments of both apps
- `stemlab-03-setup-dialog.png`, `stemlab-04-processing-state.png`, `sampler-05-mapping-mode.png` — the workflow screens
- `control-sheet-v1.png` + `hero-knob-transparent.png` — Control Library V1 and its first StripKit source
- `channel-strip-construction.png` — Full / Standard / Compact strip variants (EQ exploratory)
- `rewavz-family-hero-v1.png` / `rewavz-family-hero-v2-restrained.png` — family hero art (V2 = restrained studio hardware direction, Chip's recommendation)
- `rewavz-wordmark-silver.png` — silver wordmark concept (transparent; vector rebuild if selected)
- `mockup-*.webp` — Trinity's earlier in-house mockups (Dec 31 – Jan 1)

## Status (Jan 1, 2027)

Research and design phase. Bake-off rounds 1–3 complete on Vader (RTX 5060 Ti); Round 4 (Demucs comparison) queued. Palette and hero are **Jon's decisions, still open**. No app implementation yet — builds start from the Lab brief when Jon gives the go.

*Personal use only — not for sale or distribution.*

## V3 site playground (Jan 1, 2027)

The V3 branch contains a full presentation and navigation redesign. Start with `index.html`, `assets/lab.css`, and `assets/lab.js`; see [V3 design notes](docs/V3-DESIGN.md) for structure and maintenance. The original V2 branch is the rollback reference. Research documents and original concept assets remain separate and intact.
