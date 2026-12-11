# Film By Asif — Cinematic Portfolio v2

A fresh, film-frame-inspired responsive portfolio for Asif Ahmad Udoy. Built as a new version for review, **without deleting the original personal-portfolio/** in this repository.

Pages: index.html, photography.html, videography.html, drone.html, about.html. Shared style.css and app.js.

## Complete
- Cinematic hero and large prepared portrait area.
- Animated HUD, viewfinder details, film perforations, grain, floating typography and pointer-responsive parallax.
- Photography categories: Documentary, Street, Portrait, Human Stories, Culture, Drone & Aerial.
- Filterable photography gallery structure, awaiting the owner's actual photographs and category mapping.
- Separate aerial/drone page ready for original images.
- Six original Facebook video URLs from the prior Film By Asif website.
- About and collaboration pages, keyboard-friendly nav and reduced-motion fallbacks.

## Awaiting owner assets
- Homepage portrait: `assets/asif-portrait.png` (transparent portrait preferred, but image container can adapt to JPG).
- All source photography images and thumbnails; **do not confuse old metadata with submitted photographs**.
- Drone photographs and exact categorization.
- Personal social/contact links; the draft currently links to generic Facebook/LinkedIn homepages and explicitly labels them as not personal links.

Media fallbacks are clearly marked until the owner supplies image assets. No arbitrary web photographs are presented as Asif's original work.

Vercel production: https://film-by-asif-portfolio.vercel.app
GitHub Pages: https://251-40-030-cloudasif.github.io/BOKBOK/film-by-asif-v2/

## Aerial gallery and motion update (11 December 2026)

- 17 user-supplied drone WebP photographs catalogued under `assets/drone/` with thematic grouping: Coastline, Landscape, Human Stories, Rural Life, and Portrait.
- 17-item interactive gallery implemented in `drone.html` and `app.js`: filter buttons, accessible photo viewer, photo titles, graceful unavailable-image fallback.
- Warm cursor-following lighting, reactive radial hover light, parallax, and zoom-on-hover added throughout the site. Reduced-motion and coarse-pointer preferences are respected.
- **Important publishing limitation:** The photo *files* have been optimized and packaged in `Film_By_Asif_Drone_Photos_Ready_To_Publish.zip` in this conversation, but the current connected GitHub/Vercel text-only file tools did not permit directly transferring the uploaded image bytes. The live website has the gallery structure and motion changes, but full aerial images still require copying the photo pack's `assets/drone/` folder into this repo and deploying it. Avoid stating that the original photos are live before that step is complete.
- Original DNG RAW DJI_0031.DNG was not embedded because it is not a browser-native format and is considerably larger.
