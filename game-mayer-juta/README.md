# 🩴 মায়ের জুতা! — বাংলার গলি দৌড়

A family-friendly, original Bangladeshi web endless-runner game made for a Web Engineering Lab assignment.

## Play

- **Vercel:** https://mayer-juta-goli-dour.vercel.app
- **GitHub Pages:** https://251-40-030-cloudasif.github.io/BOKBOK/game-mayer-juta/

## Game Story

After accidentally breaking a drinking glass, a mischievous kid dashes through a colorful Bangladeshi alley while his mother playfully chases after him holding a sandal. The chase is cartoon comedy—no physical harm is depicted.

The boy in a dark hoodie and the mother in pink traditional clothing are **photo-inspired stylized illustrated characters** based on supplied family references, not literal photographic reproductions. The upgraded transparent AVIF atlas is 640 × 320 pixels, with both characters facing to the right.

## Features

- Crisp high-DPI 2D side-scrolling runner in HTML5 Canvas, with layered Bangladeshi alley parallax scenery
- Right-facing forward chase: boy ahead, mother behind, world and obstacles scrolling left; forward/back positioning, high jump, slide
- Rickshaw, crate, pothole, bucket and hanging-clothes obstacles; collectible coins
- Score, distance, lives, pause, replay, game-over and local high score
- Adaptive difficulty based on survival time, successful dodges and collisions
- Bengali/English UI (game title **মায়ের জুতা!** stays unchanged)
- Mobile touch/swipe controls, desktop keyboard and onscreen buttons
- Original synthesized Bengali-inspired instrumental loop, footsteps and street-sound cues with Web Audio; Bengali speech-synthesis opening shout (depends on browser voices); mute option
- Opening glass-break scene and comedic chase concept
- Responsive and fully self-contained: no backend, API key, proprietary game engine, or third-party music needed

## Controls

| Input | Action |
| --- | --- |
| ← / A | Move slightly backward |
| → / D | Move slightly forward |
| ↑ / W / Space | Jump |
| ↓ / S | Slide |
| P / Escape | Pause or resume |
| Mobile swipe or arrows | Move / Jump / Slide |

## Technology

Pure HTML/CSS/JavaScript, HTML Canvas, Web Audio, localStorage. The game logic is developed from scratch. Inspired by the *endless runner genre*, without using any game's proprietary assets.

## Academic objective

The game satisfies the interactive browser game portion of Web Engineering Lab Project 06 through JavaScript game logic, controls, obstacles, scoring and adaptive difficulty logic. The adaptive difficulty is **rule-based AI-inspired intelligence**, not a trained neural network or API model.

## Notes

Sound requires user interaction to start due to browser autoplay policies. High scores are saved only on the current browser/device. This version uses intentionally simplified vector-drawn cartoon gameplay characters, not rigged 3D avatars.

**GitHub structure:** currently stored in the independent `game-mayer-juta/` folder within the existing BOKBOK repository. Vercel has its own project but does not yet have direct Git integration to that folder.

## Latest quality and physics update

- Replaced the original 160 × 125 pixel sprite atlas with **640 × 320 transparent AVIF artwork**, preserving the appearance of the user-supplied references while improving on-screen sharpness.
- Rebuilt the core gameplay as a **side-scrolling rightward chase**. The boy and mother both face right, with Mom following behind; scenery and incoming obstacles move left.
- Jumping uses vertical velocity and gravity with an approximately 230px maximum lift, and obstacle collision checks respond to vertical position, avoiding the old reversed three-lane illusion.
- Canvas backing pixels scale for high-DPI displays. Browser support for AVIF and Bengali text-to-speech may vary.
- Decorative side-view street scenery includes shops with Bangla signs, cables, rickshaw traffic, road markings, and parallax buildings.


## Version 4 — family chase polish (December 2026)

- Added a **new illustrated character atlas** inspired by the user-provided photographs: the boy in a dark hoodie, mother in a bright pink traditional outfit holding a sandal.
- Separated character positions and sizes. **Only the boy reacts to player controls**; the mother remains an autonomous background pursuer positioned behind him.
- Added a custom illustrated **Game Over** scene with animated sandal icon and funny non-graphic comic treatment.
- At Game Over, plays a short synthetic effect and attempts to speak **“উমা! উমা! বাঁচাও!”** using the browser's Bengali text-to-speech. Voice pronunciation and availability vary by browser and device; audio obeys the mute toggle.
- Both character and comic assets are shipped as transparent or illustration AVIF content encoded in `assets/*.b64`; an older sprite remains as fallback.
- Verified source syntax, artwork SHA-256 checksums, and simulated gameplay/popup/replay interactions.

**Note:** These are stylized, photo-inspired illustrations, not photo-real 3D skeletal models or frame-by-frame motion capture. The new sprite images use compressed AVIF for fast web loading.

## Version 5 — Side-view animation and Game Over composition fixes

- Improved the runner's apparent gait: animated lower-body shear and phase-based foot positioning, with a high-DPI Canvas and increased character contrast/saturation for clearer edges. This is a lightweight two-part sprite animation, **not** a newly rigged 3D skeletal run cycle.
- Game Over artwork now uses `object-fit: contain` so the full illustration is visible rather than cropped and zoomed.
- Added an independent, looping mother-and-boy comedy stage over the Game Over backdrop using their existing sprite atlas: the mother waves her sandal, and the boy recoils without showing physical impact.
- Replaced the old "slap" sound cue with a lighter cartoon "wave" sound. Bengali browser speech synthesis still says "উমা! উমা! বাঁচাও!" if audio and voice support are available.
- Ensured the correct mother and boy halves of the sprite atlas are used in the new Game Over stage. The mother's movement remains autonomous; input affects only the boy.
- Verified GitHub Pages and Vercel production both serve this version; tested scene visibility, sprite loading, audio trigger and replay.
