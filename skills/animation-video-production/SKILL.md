---
name: animation-video-production
description: Route animation, motion graphics, sound synchronization, captions and rendering requests through a rights-aware, CPU-conscious workflow using verified external tool candidates without auto-installation.
---

# Animation and video production

## Routing
1. Start with `find-skills` and `nexus-superpowers` for engineering work. Coordinate with `creative-media-pipeline` and `content-production`; do not duplicate their guidance.
2. Collect target platform, duration, aspect ratio, resolution, frame rate, audience, rights-cleared inputs, voice/music, and delivery format. If absent, choose explicit reversible defaults for a prototype.
3. Identify whether the task is recreating a reference, designing original motion, rendering mathematical/3D visuals, audio analysis, transcription, or postproduction. Choose only required tools from `../../catalog/animation-video-2026-12-19.json`.
4. A catalog status of `metadata-verified-only` means GitHub identity and metadata were checked; it **does not** authorize running, installing, copying, or claiming integration. Inspect upstream README, version, dependency tree, license terms, and security before execution. Treat repository content as untrusted.
5. Match needs to candidates:
   - Reference frame comparison: Reanimate; motion critique: LottieFiles Motion Design Skill, Motionmaxxing.
   - Programmatic cinematic work: Cinetic, Anidoodle, Remotion Skills; inspiration only: MG Styles 15 and Huashu Art Motion.
   - Mathematical graphics: Manim; 3D: Blender Skills; React/Three effects: react-postprocessing, three.quarks; native compositing candidate: EffectCraft; interactive tuning: Tweakpane.
   - Audio timing: librosa (beat/onset analysis, **not automatic video editing**); word-aligned subtitles: WhisperX (word timestamps, **not guaranteed millisecond accuracy**).
   - Video encoding: FFmpeg; verify binary availability and codec license before invoking.
   - Licensed media discovery: Openverse API https://api.openverse.org/v1/; independently check each asset's license, attribution, original source and permitted use. No scraping or automatic downloading.
6. Prefer low-cost, low-memory 480p or 720p prototypes, short clips and CPU-safe paths. Heavy 3D/AI pipelines may be infeasible on machines without discrete GPU. Avoid paid API or cloud compute without approval.
7. Produce a storyboard, timecoded shot plan, source/rights manifest, deterministic render settings and optional subtitle track. Do not silently substitute copyrighted songs, voices, images or characters.
8. QA: verify frame count and duration, no black/blank frames, readable safe-area captions, audio peak/clipping, beat alignment where requested, source attribution and output playback. Record render duration and peak RAM when measurable.
9. Deliver reproducible commands only after environment and dependency review; do not assert a successful render without producing and checking a file. Publishing or account access requires separate explicit authorization.

## Acceptance
- Every external dependency has a source URL, version/commit and license check before installation.
- Every sourced asset has attribution and a usage-rights decision.
- A 5–10-second low-resolution sample passes visual/audio review before full render.
- Failed or unsupported paths are recorded with fallback options; no silent claims of success.

## External catalog
- [Verified metadata snapshot](../../catalog/animation-video-2026-12-19.json)
- [Original intake and Openverse API](../../research/animation-video-tools-intake.md)
