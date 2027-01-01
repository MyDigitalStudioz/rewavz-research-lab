# Competitor / reference research — how the pros set up stem separation

Researched by Trinity, Jan 1, 2027, from Jon's link list. FileCR pages are blocked to my fetcher (and shady besides) — for the three products Jon linked there, I used official maker/reseller sources instead; same product facts, cleaner source. Two of the nine aren't separators at all (flagged below).

## Per product

### iZotope RX 12 — Music Rebalance (the pro benchmark)
- Standalone module + real-time plugin version. 4 stems: Vocals, Bass, Percussion, Other.
- **Headline trust claim: the stems NULL against the original** — summed, they recreate the mix exactly, no coloration. (Same property our fission chain has and SW lacks — a real differentiator to say out loud in the app.)
- RX 12's new **Stems View**: stems become a track-based workspace where you keep working on each stem with the full toolkit (repair, de-noise) before recombining. Also a workflow where you can move audio between stems by hand (paste harmony from "other" into the vocal lane).
- UI lesson: RX 12 replaced "sensitivity knobs" with **clear percentage indicators** — plain numbers over mystery knobs.
- Rebalance mode = per-stem gain sliders in real time (the plugin), used for quick fixes and parallel "bolstering" (add a little separated vocal under the original mix).

### Stagecraft Simple Stems ($70 list, often $24.99)
- Standalone AND plugin (VST3/AU/AAX) — same product, both doors.
- 4 stems: vocals, bass, drums, other. "Industry-leading combination of spectral analysis and AI"; v2 was a ground-up architecture change sold purely on quality step-up.
- **Workflow is the product:** drop audio on the splitter → stems appear → **drag the stems straight out** into your DAW or desktop. Output files auto-created in a folder beside the original audio. Zero settings surface.

### FL Studio — built-in Stem Separation (the setup to copy)
- Two model tiers: **4-stem** (Drums/Bass/Instruments/Vocals) and **6-stem** (adds Guitar + Piano — the same pair SW gives us).
- Dialog options worth stealing wholesale: model picker; **per-stem checkboxes** (right-click a checkbox = select only that stem); **"When done"** source handling (mute source clip / mute source track / do nothing); group the stem tracks with the parent; assign each stem to its own mixer track; **Limit CPU usage** toggle; **Safe mode** fallback for weird CPUs/output.
- First use downloads the model on demand (keeps the installer small).
- Honest UX: FL warns the app will be unresponsive during extraction and shows a progress bar — sets expectations instead of pretending.
- "Remix a song" wrapper: browse → auto tempo-detect → split → stems land in stretch mode on the playlist.

### eMastered Stemify (cloud web app)
- 3 steps: Upload → Analyze → Preview. The preview page is the product: solo/mute stems, loop, **pitch shift on preview**.
- **Export any combination** of stems (their mix-dialog) — e.g. download just "everything but vocals" as one file, MP3 or WAV. Combo-export is a feature our mixer can do trivially and nobody local does well.

### Studio One Pro 7 / Fender Studio Pro 8 — native separation
- Right-click an audio event → Stem Separation → 4 stems land as new tracks inside a **Folder Track**, original event auto-muted. Zero export/import round-trip.
- Third-party guide's honest verdict: native engine is "good, not class-leading"; external htdemucs FT beats it on dense modern productions. In-DAW convenience vs quality is the standing trade-off — our app sits on the quality side of that line.

### Serato Sample 2.2 (sampler plugin, Serato Stems)
- 4 stem lanes inside a sampler: acapella, melody, bassline, drums — aimed at chopping/flipping, not export.
- 2.2 additions worth noting: **per-stem levels adjustable in the mix**, and **Stem On + Stem Levels exposed as DAW automation parameters**. Stems as performable controls, not just files.

### aescripts StemSplitter (the FileCR link #1 — Premiere/After Effects plugin, v0.0.2, Oct 2026)
- One-click panel inside Premiere Pro / After Effects: select clip → Split Stems → **six aligned tracks appear on the timeline** (Vocals, Drums, Bass, Guitar, Piano, Other — the SW stem set), original clip disabled, not deleted.
- Runs **fully local**, markets "no per-clip quota / nothing uploaded" as the headline vs cloud tools. Video editors are the audience — ducking music under dialogue is the killer use.

### StemMaster by Nomz Studios (FileCR link #2 — NOT a separator)
- Standalone AI **stem mixer/masterer**: you load stems you already have; it balances/EQs/compresses/masters them and explains itself.
- Stealable ideas, big ones:
  - **Engine Notes**: every processing decision written down in plain language with the measurement behind it ("Unmasking: Vocals → Guitar @ 2.5k"). Transparency as the product.
  - **Loudness-matched A/B** with position held — "louder never cheats." Exactly our gain-matched A/B principle, validated as a headline feature.
  - **Full Mix stem export verified by automated null test on every build** (residual −142 dB; build fails if stems don't reconstruct). Honesty-as-engineering — matches Jon's build standard.
  - Auto-labeling: fingerprints unnamed stems and labels them drums/bass/vocals/etc.
  - Two engines: built-in offline analysis by default; optional LLM engine uses YOUR API key and receives measurements only, never audio.

### The Cargo Cult Stemcell (FileCR link #3 — NOT a separator either)
- A multichannel **stem-bus cleanup processor** for film/TV post (AAX/VST3/AU): per-channel HPF/LPF, true-peak limiter, gain trim, LFE redirect, and a **Spectral Ducker** (duck the frequencies in the music/FX stems that clash with the dialogue sidechain).
- Relevance to us is downstream: per-stem cleanup (filter/limit/gain per stem) and spectral ducking are the "after separation" toolkit. A light version — per-stem HPF + gain in our mixer — is a plausible v1.5 bell.

## What actually powers them (researched Jan 1, 2027 — confidence noted)

| Product | Engine | Confidence |
|---|---|---|
| Simple Stems v1 | Deezer **Spleeter** | Retailer listings, consistent |
| Simple Stems v2 (current) | **Demucs**, adopted open-source — Stagecraft's own FAQ: "we did not make this technology; we adopted it from the open-source project demucs." A teardown review found the Demucs model used essentially unchanged, speed ≈ pure Demucs | Maker-admitted |
| FL Studio | **Hybrid Transformer Demucs (HTDemucs)** per multiple trade sources; the 6-stem tier is presumably htdemucs_6s (inference — same stem set) | Strong third-party |
| iZotope RX Music Rebalance | **Proprietary in-house, NOT Demucs** (predates it, 2018): several separate neural nets, one per source (vocals/bass/percussion), each producing a mask; masks combine into adaptive filtering + a remainder "other." Quality tiers Good/Better/Best; Best adds anti-phasing processing | Maker-documented (iZotope research blog + manuals) |
| Serato Stems | **Proprietary in-house algorithms** (Serato says so). Not real-time inference during playback in the DJ apps: tracks are pre-analyzed into four stem versions stored as a `.serato-stems` sidecar file; iOS uses a reduced-quality model | Maker-stated + support docs |
| Studio One / Fender Studio Pro native | **Undisclosed.** Third-party comparisons say it is NOT htdemucs FT (the cloud service StemSplit uses FT and beats it on dense mixes). 8.2 added guitar/piano (6 stems). The separate Moises panel is Moises' own cloud engine | Unknown / proprietary |
| eMastered Stemify | **Undisclosed; maker claims in-house.** One trade review said it "looks and feels like most other Spleeter-based applications" — suspicion, not evidence. 6 stems (vocals/drums/bass/guitar/piano/other) | Unknown |
| aescripts StemSplitter | **Undisclosed.** The 6-stem set (guitar+piano) narrows it to the htdemucs_6s or BS-RoFormer-SW class, but no source names it — do not assert either | Unknown |
| Pro Tools Stem Separator Extension (2026.11, bonus) | Avid-built extension, up to 6 stems incl. "keys"; engine undisclosed | Unknown |

**The pattern:** the commercial field runs on (a) **Demucs in a nice coat** — Simple Stems admits it outright; FL is built on HTDemucs; half the web tools are HTDemucs with a paywall — or (b) **proprietary in-house nets** from the two companies with real research teams (iZotope's per-source mask nets, Serato's pre-analysis system). Nobody in Jon's list ships a RoFormer-class model. Our bake-off stack (fission + BS-RoFormer family + specialists) is a generation ahead of what most of these products actually run — the gap in the commercial field is exactly the finer stems (strings, drum kit) that our chain does and a 4/6-stem Demucs box can't.

## Design reference — Vandeta Audio / VAS Horizon (Jon's pick, Jan 1, 2027)

Jon: "I like the look and feel of this site and their apps and interface and software." (He'd already flagged Horizon in Nov 2026 as the structural model for the reWavz site.) This is now the standing UI design reference for Stem Lab. What makes it work, from the site and the actual app screenshots:

**The site:** stat strip up top (63 stock plugins · VST3/VST2/AU hosting), then numbered feature cards (01–14), each with a REAL screenshot of the app window, a plain-English headline, and 2–3 short bullet facts. "Also in Horizon" gallery, an Included tally, one honest CTA ($199, free trial). No stock imagery, no hype adjectives — the screenshots are the marketing.

**The app windows (the real lesson):**
- Near-black charcoal panels, one accent color used sparingly (theirs is cyan — **we take the structure, not the accent: ours stays gold/red on charcoal per Jon's palette lock**).
- Every tool window has the same skeleton: header bar with brand mark + tool name + a small-caps descriptor ("TEMPO-SYNCED REVERSE REVERB"), one big hero element (the waveform), controls in a single row with **value + plain label under each** ("190 Hz / LOW CUT"), and a footer bar with maker + product name.
- **The Stem Separation dialog specifically** (screenshot read firsthand): two large selectable cards side by side — "4 Stems / The essentials" vs "6 Stems / Guitar and Piano too" — each stem a row with its own small colored icon chip. Under the cards, a dashed-border note box stating exactly what will happen in plain sentences: *"Each part goes to a track of its own, in a folder under the original track. The original event is muted, not deleted. One Undo (Ctrl+Z) puts everything back as it was."* Bottom line gives an honest time estimate: *"Up to about 1 minute. You can keep working and playing while it runs."* Cancel / Separate bottom-right, selected card outlined.
- Copy voice throughout: short, concrete, zero jargon, tells you the consequence before you commit (what lands where, what's muted, how to undo, how long it takes).

**Their stem separation itself:** right-click an audio event → 4 stems (vocals/drums/bass/rest) or 6 (+guitar/piano), parts land in a folder under the original, original muted not deleted, runs in the background while you keep working, one undo reverses everything. Engine undisclosed (stem set is the Demucs-class set; do not assert). Note their 6-stem has no strings/kit/specialists — our chain is deeper; the *presentation* is what we're borrowing, not the capability.

**Apply to Stem Lab:** the setup screen = Horizon's two-card pattern, extended (our tiers: Fast 6-stem / Quality fission / Deep chain); the dashed "what happens" box under the cards, in Jon's plain-language rule; honest time estimates from our measured bake-off numbers (we actually have them: SW ~50 s, fission ~10 min on a 4-min song); value+label controls in the mixer; footer branding bar. Mockup v2 should be drawn against this reference.

## Patterns harvested for reWavz Stem Lab

1. **Null-test honesty is marketable.** RX leads with "stems null against the original"; StemMaster null-tests every build. Our fission chain genuinely sums back (RMS diff 0.000114) and SW doesn't — the app should SAY which mode is exact (badge the fission path "sums to the original") and run the sum check as a built-in self-test.
2. **Two doors, one engine** (Simple Stems: standalone + plugin). Our lock is standalone-first, VST later — the field confirms both doors is where products end up.
3. **FL's dialog is the setup screen checklist**: model tier picker, stem checkboxes with right-click solo-select, "when done" source handling, Limit CPU, Safe mode. Our mockup already has most of this; add Limit CPU + Safe mode.
4. **Stems land somewhere useful, original preserved**: every host integration auto-mutes (never deletes) the source and groups children under the parent — matches our chain/parent-child design exactly.
5. **Combo export** (Stemify): export any checked combination as a single file (karaoke = mix − vocals in one click). Cheap for us, nobody local does it.
6. **Per-stem levels + processing in the results mixer** (Serato levels, RX rebalance sliders, Stemcell cleanup): our mixer mockup has solo/mute/gain — add per-stem HPF as the one "cleanup" bell.
7. **Explain the machine** (StemMaster Engine Notes): our agent-readable log/JSON state is the same instinct — a plain-language "what ran, how long, how much VRAM, what the sum check said" panel per job is both a user feature and Jon's build standard.
8. **On-demand model download** (FL) keeps the installer small — matters when our model shelf is ~5 GB.
9. **Local + no quota is a headline** (StemSplitter, StemMaster "no account or telemetry") — our app already is that; say it on the box.
10. **Price anchors if it ever sells**: Simple Stems $70 list / $25 street, StemMaster $99 one-time, RX Standard $399 (separation is one module of many), cloud at ~$0.10/min. Personal-use build stays free of all this — noted for the hypothetical only.
