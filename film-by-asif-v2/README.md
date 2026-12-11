# Film By Asif — Cinematic Portfolio (December 2026)

**Live Vercel:** https://film-by-asif-portfolio.vercel.app/
**GitHub Pages:** https://251-40-030-cloudasif.github.io/BOKBOK/film-by-asif-v2/

## Published and verified
- Large branded homepage portrait of Asif Ahmad Udoy, shown in the retro golden-film-frame visual design.
- **34 original images**, including 17 user-uploaded portraits/street/human/drone images and 17 previously uploaded aerial photographs. Image titles and captions are curated for the portfolio.
- **7 photo gallery categories**: Documentary, Street, Portrait, Human Stories, Model Photography, Travel & Nature, Drone & Aerial.
- **19 aerial images** in the standalone Drone Gallery (including two aerial photographs from the latest upload).
- Photo category filtering, accessible click-to-expand image viewer with Esc/close support, film-frame animations, warm mouse-follow lighting, hover treatments and reduced-motion fallback.
- **Six original Facebook reel/video links** from the user's previous portfolio are retained and clickable. Each has a **visible editorial photographic poster** made from the user's own uploaded photos. These are explicitly marked as editorial posters, **not original verified video frames**. Raw movie files were not provided and videos play on Facebook via the original links.
- 8 source files, 34 optimized binary WebP image files in Vercel, and the GitHub Pages fallback assets stored as readable base64 text in `assets/photos/*.b64`.

## Image loader and deploying correctly
- `gallery.js` first requests `assets/photos/<id>.webp` (binary WebP, for Vercel).
- If a binary file is unavailable (as on GitHub Pages), it requests `assets/photos/<id>.b64`, validates the base64 WebP data and displays it via an image data URI.
- The 34 `.b64` assets are part of the GitHub repository. Binary `.webp` images have been separately uploaded to the Vercel deployment. **Do not publish the HTML alone without also publishing assets.**
- The previous proof of concept had empty photo placeholders; the December 11 release has been verified by requesting every binary asset (34/34 HTTP 200) plus spot-checking GitHub Pages fallback files.

## Vercel / GitHub path
- GitHub repository: `251-40-030-cloudasif/BOKBOK`, project directory: `film-by-asif-v2/`.
- Vercel project: `film-by-asif-portfolio`, project ID `prj_VvCd1AyaoSVz2DxAZRQ17wjLPdme`.
- No private credentials are stored in the site source.
