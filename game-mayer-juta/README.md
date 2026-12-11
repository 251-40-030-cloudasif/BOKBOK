# 🩴 মায়ের জুতা! — বাংলার গলি দৌড়

A family-friendly, original Bangladeshi web endless-runner game made for a Web Engineering Lab assignment.

## Play

- **Vercel:** https://mayer-juta-goli-dour.vercel.app
- **GitHub Pages:** https://251-40-030-cloudasif.github.io/BOKBOK/game-mayer-juta/

## Game Story

After accidentally breaking a drinking glass, a mischievous kid dashes through a colorful Bangladeshi alley while his mother playfully chases after him holding a sandal. The chase is cartoon comedy—no physical harm is depicted.

The stylized boy in a dark hoodie and mother in a pink traditional outfit are **illustrated characters inspired by family photographs provided for this project**, not photorealistic portraits.

## Features

- 2.5D perspective rendered in HTML5 Canvas, with an animated Bangladeshi alley
- Three-lane running; left/right movement, jump and slide
- Rickshaw, crate, pothole, bucket and hanging-clothes obstacles; collectible coins
- Score, distance, lives, pause, replay, game-over and local high score
- Adaptive difficulty based on survival time, successful dodges and collisions
- Bengali/English UI (game title **মায়ের জুতা!** stays unchanged)
- Mobile touch/swipe controls, desktop keyboard and onscreen buttons
- Original synthesized Bengali-inspired instrumental loop with Web Audio; mute option
- Opening glass-break scene and comedic chase concept
- Responsive and fully self-contained: no backend, API key, proprietary game engine, or third-party music needed

## Controls

| Input | Action |
| --- | --- |
| ← / A | Move left |
| → / D | Move right |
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
