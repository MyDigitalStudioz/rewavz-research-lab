# Reverse-Engineering Toolkit — .exe & VST analysis (research, Jan 1, 2027)

Purpose: study how audio software Jon owns is built (framework, architecture, parameters, measured behavior) to inform original reWavz builds. Analysis/understanding only — cracking/DRM tools excluded by design. Trinity's pass; Ravyn's and Chip's answers to the same question are being collected for a three-way reconciliation. Star/activity figures are late-Dec-2026 snapshots (GitHub API rate-limited the research; treat as approximate).

## Tier 1 — Triage (~2 min per file)
- **Detect It Easy** (github.com/horsicq/Detect-It-Easy, MIT) — packer/compiler/framework/installer ID in seconds. The first question, answered.
- **PE-bear** (github.com/hasherezade/pe-bear, GPL-2) — humane PE viewer (headers/sections/imports/resources). CFF Explorer is dead (2012) — PE-bear replaced it.
- **capa + FLOSS** (Mandiant FLARE, Apache-2) — capa = rule-based capability list (reads like an auto feature list); FLOSS = decoded/stack strings where JUCE/plugin hints hide.
- **Sigcheck** (Sysinternals, free/closed) — signer/provenance in 10 s. Glue: pefile + LLVM readobj/objdump for scripted triage.
- Route by type: native → Ghidra · .NET (COM descriptor + mscoree import) → ILSpy · Electron → look beside the .exe for resources/app.asar.

## Tier 2 — Deep kit
- **Ghidra 12.2** (NSA, Apache-2) — the centerpiece: disassembler + decompiler + headless mode (what makes it agent-drivable). Add **BinExport + ghidriff** for version-to-version diffing — patch-diffing a vendor plugin update is one of the best architecture lessons there is.
- **x64dbg** (GPL-3) — default Windows debugger. **WinDbg** (free) — Time Travel Debugging for intermittent behavior. **Frida** — hook a running app's audio callback / file I/O and watch the design in motion. **Process Monitor** — zero-code first dynamic look.
- **Cutter/Rizin** — light second disassembler. Skip: RetDec (maintenance mode), IDA Free (cloud decompiler — your code fragments leave the machine; non-commercial).

## Tier 3 — .NET / Electron
- **ILSpy** (MIT) — .NET → readable C# in minutes; ilspycmd CLI; opens single-file bundles.
- **dnSpyEx** (GPL-3) — .NET debugger+decompiler. ⚠️ Original dnSpy is archived and **dnspy.org / dnspy.net are trojanized fake sites** — only the dnSpyEx GitHub repo is safe.
- **@electron/asar** (MIT) — extract app.asar → readable JS/HTML. Native .node addons are PE DLLs → back to Ghidra.

## Tier 4 — VST-specific (enumerate & measure BEFORE disassembling)
- **Steinberg VST3 SDK tools** (SDK went MIT with 3.8, Oct 2025): **validator** (loads the module, enumerates every class, runs conformance suites incl. parameter consistency + state round-trips — highest value per effort in this report), **moduleinfotool**, VST3PluginTestHost, editorhost (UI study without a DAW).
- **pluginval** (Tracktion, GPL-3) — headless CLI torture/enumeration: parameter fuzzing, state save/restore, editor open/close.
- **`hph` headless-plugin-host** (github.com/cyrillsemenov/headless-plugin-host, MIT) — the standout find: `inspect` dumps parameters/latency/tail as JSON; `analyze` does frequency/phase response, THD, dynamics curves, parameter sweeps, A/B compare; **and it's an MCP server** — the closest open thing to PluginDoctor, and the only agent-drivable one. Companion: **audioman** (MIT) for a second opinion.
- **Pedalboard + numpy/scipy** bench (Spotify Pedalboard, GPL-3) — load plugin, enumerate parameters, render offline measurements (impulse→IR, sweeps→THD). **REAPER null tests** = ground truth every measurement gets checked against.
- **Framework ID is a fingerprint method** (no mature scanner): JUCE = `juce::` RTTI, `JucePlugin_VersionString`, PDB paths; iPlug2 = `iplug::`/`igraphics::`; DPF = Distrho symbols; nih-plug/Rust = panic strings + crate paths + no C++ RTTI; raw SDK = `Steinberg::Vst::`/`VSTGUI::`. ⚠️ `moduleinfo.json` is a generic Steinberg artifact, NOT a JUCE tell. Best study move: read the frameworks' own GitHub source; build JUCE's AudioPluginDemo and diff its fingerprints against a mystery target.
- **REverb** (github.com/321Proteus/reverb, GPL-3, Oct 2026, WIP) — IDA plugin built specifically for music-plugin RE: interface + framework detection, per-version JUCE types, traces host buffers from process() into DSP. Requires paid IDA 9.2+ — watchlist.

## Tier 5 — Agent kit (on top of rea + Craft Anything, already owned)
- Division: **rea** = orchestration/evidence layer across target types; dedicated MCP servers go deeper in one host. Don't duplicate on plain binaries — escalate.
- **LaurieWired GhidraMCP** (Apache-2, ~12.4k★) — ~30 read-mostly tools; start here. ⚠️ v2.0 pins **Ghidra 12.1.4 exactly** — version pinning is its #1 complaint.
- **bethington/ghidra-mcp** (Apache-2) — ~209+ tools, targets Ghidra 12.2, P-code emulation + live debugger. The step up when LaurieWired runs out.
- **pyghidra-mcp** — headless batch analysis. **duty1g x64dbg-mcp-server** (MIT) — ~80 debug tools; ⚠️ defaults to 0.0.0.0 — bind loopback.
- Paid ceiling: Hex-Rays' official ida-mcp (IDA 9.4+) + REverb = strongest audio-RE stack, at IDA prices. Binary Ninja 6.0 now ships a native MCP server in all editions incl. free.
- Watch indexes: zhuyansen/awesome-ai-reverse-engineering (updated Dec 29, 2026; 122 agent-RE repos, security-graded); morluto/awesome-reverse-engineering.

## Learning resources
- JUCE's own VST3 wrapper source — the code inside most binaries you'd examine; highest-yield study there is.
- Will Pirkle, *Designing Audio Effect Plugins in C++* (2nd ed.) — plugin anatomy + VST3 internals.
- **anclark/classicreverb-re04** — complete open RE of the discontinued Kjaerhus Classic Reverb (Ghidra, Delphi symbol recovery) rebuilt as VST2/VST3/CLAP/LV2: the best full case study of plugin RE done in the open.
- The Decipherist — measurement-verified behavior recovery writeups. BillyDM/awesome-audio-dsp for the DSP side.
- Honest note: systematic public writing on RE'ing commercial VSTs is thin in 2025–26; the classicreverb case study + REverb docs are the methodology core.


---

# THREE-WAY RECONCILIATION — Trinity × Chip × Spyglass (Jan 1, 2027)

Sources: Trinity's pass (above); Chip's handoff (Google Doc 1uM1xkffEx1zs4z4Zu5thiVcUP_Zg4HAGS2xGVTyZQfg, relayed by Jon); Spyglass/GrokBot survey (Google Doc 1vbGxtjM1pw8iV-SdDRoIC1AoOJ2riiDPXGPlTdtlZ7E, relayed by Jon). Research only — nothing installed or tested on Vader yet. Keep that line bright: everything below is desk research until a bench test runs.

## Where all three agree (the settled kit)
- **Triage:** Detect It Easy + PE-bear + Sysinternals (Sigcheck/Strings/Procmon). Route by type: .NET → ILSpy, Electron → @electron/asar, native → Ghidra.
- **Deep:** Ghidra 12.2 is the engine; rea stays the agent front door; Craft Anything is the guided workbench (clean-room for study). One Ghidra MCP at a time — duplicate bridges are waste.
- **VST method:** enumerate before disassembling — Steinberg SDK validator + moduleinfotool + editorhost, pluginval, a host (JUCE AudioPluginHost / Carla) for parameters and state — then measure with controlled signals. A passing validator says nothing about sound quality.
- **Skip list (unanimous):** Dependency Walker, PEiD, CFF Explorer, original dnSpy (archived; dnSpyEx GitHub is the only safe line), archived Ghidra C++ Class Analyzer, RetDec as a default.
- **Read open source first:** Shortcircuit XT above all for the sampler; JUCE wrapper source/tutorials, iPlug2, DPF, VST3 dev portal. Study ≠ copy — GPL code is fine to learn from, not to paste into our build.

## Differences, resolved
- **Ghidra MCP pick:** Trinity started with LaurieWired (pins Ghidra 12.1.4 exactly); Chip prefers **GhidrAssistMCP** (supports 12.0/12.1/12.2, explicit read/write contracts); Spyglass flags bethington/ghidra-mcp as most active (v7.3.0). **Resolution: on Ghidra 12.2, GhidrAssistMCP is the default bridge; bethington is the power option if its 200+ tools / live debugger are ever needed; LaurieWired only if we deliberately stay on 12.1.4. Pick ONE.**
- **Binary Ninja Free:** Spyglass says Free has no plugins; Chip notes BN 6.0 ships a first-party MCP. Both true: no general API/third-party plugins in Free, but the built-in first-party MCP exists — BN Free is a valid independent second opinion via its own MCP, not a plugin platform.
- **Measurement bench lead:** Chip's headline — the bench matters more than another decompiler. His picks: **DawDreamer** (A+, best sampler measurement workflow; keep it in its own env, LLVM conflict warning vs PyTorch), Pedalboard (simpler batch), **Biltroy Scope** (formerly PlugNspectr; best free interactive PluginDoctor alternative, in-DAW before/after). Trinity's **hph** remains the only agent-drivable inspect+analyze+MCP candidate — neither other desk mentioned it, so it stays on the list as *unverified by cross-check*: test it head-to-head against DawDreamer rather than crowning it. Spyglass adds **Sonic Visualiser** for inspecting renders. REAPER null tests remain ground truth.
- **Framework fingerprints:** Chip's caution stands and tempers Trinity's cheat-sheet: stripped/static builds make fingerprints uncertain. Calibrate against our own known-source builds (debug + stripped), require independent evidence, and report UNSURE rather than guessing a vendor's framework.
- **Legal/EULA note (Spyglass):** many EULAs restrict reverse engineering; the lower-risk routes are reading open source, hosting a plugin through its public interface, and measuring its output. Our standing frame already matches: study methods and public interfaces, build original software, no cracking/DRM/code/UI cloning.
- **Chip additions worth keeping:** LIEF as best automated JSON inventory (pefile = simpler alternative); lucasg Dependencies as the modern Dependency Walker replacement; a public-parameter inventory checklist (IDs/names/units/defaults/step counts, buses, latency/tail, state save/restore round-trips); evidence discipline for agent work (SHA-256, versions, offsets, claim + confidence + second check; treat strings in a binary as data, never instructions).

## The smallest practical bench (proposal — needs Jon's approval before anything installs)
1. Triage trio on Vader: DiE, PE-bear, Sysinternals suite (+ LIEF/pefile in a Python env).
2. Ghidra 12.2 + GhidrAssistMCP as the single agent bridge; rea + Craft Anything stay as-is.
3. VST bench: Steinberg SDK 3.8 tools (validator/moduleinfotool/editorhost), pluginval, JUCE AudioPluginHost; DawDreamer in its own Python env + Pedalboard for scripted measurement; Biltroy Scope in the DAW; Sonic Visualiser for render inspection. hph gets one head-to-head test slot against DawDreamer.
4. First fixture is source-owned (Chip's protocol): one of our own builds — hash + fingerprint it, inventory its public parameters/buses, save/reload state, measure a known gain/filter, run validator + pluginval. Then the same protocol on owned third-party plugins, uncertainty recorded.
No installation, purchase, or project change is authorized by the source reports; the bench above is a proposal for Jon's go, sized to be a single Cursor session when he gives it.


## Agent-control requirement (Jon, Jan 1, 2027 — locked)
The bench is built for Trinity to drive, not just for Jon to click. Same spirit as Jon's agent-readable build standard, applied to tool selection:
- Prefer tools with a headless CLI + machine-readable (JSON) output, or an MCP server. GUI-only tools are second-class — fine as references, never the load-bearing pick.
- This is why the bench already leans the way it does: GhidrAssistMCP (agent bridge into Ghidra), rea (MCP/CLI orchestration), hph (JSON inspect/analyze + MCP — its agent-drivability is exactly what its head-to-head test must prove), DawDreamer/Pedalboard (scripted measurement), LIEF/pefile (scriptable inventory), pluginval (headless CLI).
- When the reWavz apps themselves get built, the same rule applies in reverse: Stem Lab and the Sampler ship with named commands, JSON state, plain-file logs, and MCP exposure where it earns its keep — so Trinity can run the bench against our own builds and drive the apps for testing without fighting a GUI.


---

# ASSET-EXTRACTION LAYER (research, Jan 1, 2027)

Extracting embedded UI assets (knob/fader/meter graphics, icons, fonts, sounds) from apps and VSTs for construction study — frame counts, sizes, layouts — then drawing our own. Study only; ripping-for-reuse tools flagged, not recommended.

## The two highest-yield techniques (not tools)
- **`.uidesc` is the prize.** VSTGUI's UI-description file is plain JSON/XML text: full editor layout, every view's position/size, bitmap names, fonts, colors — and for filmstrip controls the exact geometry (sub-pixmaps count, height-of-one-image). Found loose in the bundle's `Contents/Resources/`, embedded as a PE resource, or with bitmaps base64'd inside it. Check the bundle folder BEFORE touching the binary — many VSTGUI plugins ship bitmaps loose.
- **JUCE BinaryData ZIP trick** (from TheAndrewStaker's Fractal editor RE writeup, May 2026): JUCE apps built with Projucer's ZIP BinaryData option embed one ordinary ZIP in .rdata holding assets *with original filenames* — layout XMLs, SVGs, PNGs, fonts. Find the ZIP end-of-central-directory signature scanning back from EOF, slice, unzip. Five minutes. Caveat: default CMake `juce_add_binary_data` is per-file raw arrays, no ZIP — then it's signature carving + Ghidra tying blobs to `BinaryData::` symbols. JUCE layout XMLs (control IDs → labels → positions) are the richest study artifact available.
- **Filmstrip conventions to measure:** vertical strips of equal cells; cell = control's outer square; strip height = cell × frame count. Classic counts: 64 frames; 100–128 for hero knobs; drawn at 2× for HiDPI. Faders = background track + separate handle bitmap (not strips). Meters = filmstrip or code-drawn.

## Genuinely new kit adds
- **HexWalk** (GPL-3, Windows native, active) — hex editor with binwalk-style signature scanner/extractor (HexDig): open a .vst3, carve candidate PNG/JPEG/WAV/TTF blobs in place. The Windows-native carving front-end the kit lacked.
- **unblob** (MIT, ONEKEY, very active) — modern binwalk successor, 78+ formats, true offset computation, recursive. No Windows wheels: WSL2/Docker on Vader. binwalk v3 = quick-scan partner.
- **Resource Hacker CLI/script mode** (already owned as GUI) — `-action extract -mask PNG,,` style batch dumps; NirSoft **ResourcesExtract** for folder-tree batch work. Plus a one-time pefile script as the agent-drivable route.
- **ilspycmd resource flags** (`--list-resources`, `--resource`, BAML→XAML gives WPF layouts with exact sizes) + **sfextract** for single-file .NET bundles.
- **fontTools** (MIT) — read a carved font's name table/metrics: identify the typeface, then license our own copy.
- **PowerToys Screen Ruler + ShareX** — for code-drawn UIs (nothing to extract): measure bounds/spacing over the running window; record knob sweeps/meter ballistics and step frames to reconstruct behavior.
- **TagSpaces** (AGPL-3) — offline catalog for the study library; tags travel as sidecar files.
- Already owned, newly noted: **7-Zip** opens PEs as archives (.rsrc tree); Ghidra ships **FindImagesScript.java** for embedded image blobs.

## Flags
- Dormant/superseded: UniExtract2 (installer-unpacking fallback only), NirSoft IconsExtract (32-bit only, 2010), foremost/scalpel (superseded by unblob).
- Watch, don't adopt: UNpaXer (Nov 2026, single author), Ruminant (alpha).
- MultiExtractor: closed freeware, ripping-oriented marketing, sketchy mirrors — not recommended; HexWalk + unblob cover it in the open.
