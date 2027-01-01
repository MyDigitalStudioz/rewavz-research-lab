# Research Lab V3 — design playground

## Design direction
A professional product-lab site, not a storefront. Inspired by the editorial product imagery and feature hierarchy of VAS Horizon, and by the graphite / warm metallic identity of reWavz.com. The artwork is a concept, not a screenshot of a shipped app. The V3 editorial hero is another proposed treatment; no logo, palette, product specification, or research verdict is locked by this pass.

## Structure
- Overview: editorial hero, evidence snapshot, product cards, research/design/decision shortcuts, house standards.
- Stem Lab: original model stack and recorded findings, measured highlights, chain diagram, V1 concept screen.
- Sampler: preserved research, V1 concept and three-mode summary.
- Research: original bake-off, decompile study, eight searchable favorites and linked Bitwig beta notes.
- Design Studio: all existing artwork, V3 editorial hero, filter groups, cross-product A/B/C palette comparison, original-resolution image viewer and downloads.
- Status: decided/review/queued, plus the original status and source links.

## Maintain
The static HTML contains the research summaries and all gallery cards; CSS tokens and layout live in assets/lab.css, interaction logic in assets/lab.js. Each section retains its original anchor. The hash router provides page-like navigation, with all content accessible when JS is off. Add images to assets/design/ and add a figure to the relevant gallery-group with its matching caption and original asset path. Gallery controls and viewer automatically pick up new figures. Keep statuses and research documents authoritative; the public site is a mirror, not the private working log. No build system, third-party JS, telemetry, or paid services.

## Verification
Local static checks: all image/CSS/JS references exist, no duplicate IDs, all in-page links target valid anchors, JavaScript parses, and git diff whitespace check passes. Local headless Chromium unavailable in the environment; run live browser checks after deploying Pages (navigation, search, palette switching, filter groups, keyboard viewer, asset loads and narrow-width readability). Original V2 is preserved on its branch. No application builds are part of this redesign.
