# reWavz Sampler — idea brief (Jon, Jan 1, 2027)

Jon's words: "I want to also make a sampler plug-in that is kind of a combination of all of this together mainly the Serato sampler and the Native Instruments Battery, but elements of the other things here too..." — with a screenshot of the VAS Horizon Sampler section attached. Sibling product to Stem Lab. **Idea stage only — no build. Vader was off for the night; everything waits for tomorrow.**

## The five references and what each contributes

- **Serato Sample** (the workflow model) — load a song, auto-detect BPM + key and sync to the project; up to 32 cue points on a frequency-colored waveform (low = red → high = blue); **Find Samples** auto-picks the best chop points, plus Set Slicer (chop on beat/bar grid) and Set Random; per-pad pitch/speed/level/filter/attack/release/reverse; Keyboard Mode pitches a chop across the keys; mono/poly voicing, hold vs trigger, per-pad output routing; and built-in stem separation (acapella/melody/bassline/drums) with per-stem levels — the feature that makes it the bridge to Stem Lab.
- **NI Battery 4** (the drum-kit model) — a big cell matrix (128 cells) built for kits; per-cell effects and editing; drag-and-drop everywhere; and a famously wide legacy import net (Kontakt .nki, HALion, MPC programs, SF2, REX, EXS24 — the full list is on NI's Battery page).
- **NI Kontakt** (the deep-instrument model) — key + velocity mapping editor, multisamples/layers, round-robin, scripting; the "playable instrument" end of the spectrum.
- **Steinberg HALion** (the hybrid model) — sampler + synth engine in one, zone-based mapping, macro-page idea (a simple performance face over a deep engine).
- **VAS Horizon Sampler** (the presentation + mode model, from Jon's screenshot) — three modes in one instrument: **One Shot** (one sample pitched across the keyboard), **Mapping** (a different sample on every key), **Drum Machine** (64 pads, four banks of 16, per-pad level/pan/velocity/tune/choke groups/reverse). Root note found automatically on drop. Same Horizon design language Stem Lab just adopted.

## The combination (first sketch, not a lock)

- Three modes like Horizon: One Shot / Mapping / Drum Machine — one instrument, tab-switched.
- Serato's front door: drop a song → BPM/key detected → Find Samples / Slicer chops onto pads automatically.
- Battery's kit depth: big pad grid, per-pad effects, choke groups, per-pad outputs.
- Kontakt-lite mapping: velocity layers + round-robin on keys/pads, without the scripting rabbit hole (v1).
- **The differentiator nobody else has: Stem Lab integration.** Separate a song with our fission/RoFormer chain, then "Send to Sampler": vocals/melody/bass/drums land as Serato-style stem lanes — and the **DrumSep kit (kick/snare/toms/hats/cymbals) auto-builds a Battery-style kit on the pads**. Serato's sampler separates with a 4-stem engine; ours would feed it with the deepest separator stack we've tested.
- Same house rules as Stem Lab: personal use, charcoal/gold/red, no pills, Horizon-style windows (brand header, one hero element, value+label controls, footer bar), agent-readable (log + JSON state + named commands).

## Open questions for when Jon picks this up

1. Plugin (VST3) from day one, or standalone first like Stem Lab? (Serato/Battery are plugins; Stem Lab's lock was standalone-first with VST later.)
2. Does it share Stem Lab's engine/worker, or is it a separate app that just reads Stem Lab's output folders?
3. Name — "reWavz Sampler" is a working title only.
