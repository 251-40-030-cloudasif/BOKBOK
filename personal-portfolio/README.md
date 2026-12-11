# Film By Asif — Portfolio Rebuild

A rebuilt, responsive **Film By Asif** portfolio for Asif Ahmad Udoy, based on the original six source files uploaded for this project.

## Sections
- Home, street/documentary photography (11 original metadata entries), 6 real Facebook video links, case studies, about, skills, journey, contact.
- Cinematic black/gold design, responsive layout, Three.js visual motion, gallery filters/lightboxes, video preview, accessible mobile navigation.
- Contact form prepares an email using the visitor's default mail app instead of falsely claiming to have saved or sent a submission. **No recipient address was supplied**, so the visitor must choose the recipient; set a verified public contact address before treating it as operational.
- Claymire's published **Stillness** photography challenge recognition is linked from the home page; the original award photograph has not been provided.

## Important: missing image assets
The original HTML/CSS/JS references the following files that were **not included** in the six uploaded source files:
- `images/asif-cutout.png`
- `images/hero-camera.jpg`
- `images/photo-*.jpg` (11 entries)
- `images/reel-1.jpg` through `images/reel-6.jpg`.

To restore the original photography and video thumbnails, put the files under `personal-portfolio/images/` with the exact filenames referenced in `script.js`. Until then the site uses labeled, intentionally non-photographic fallback frames, and a typographic portrait fallback. No stock photos are mislabeled as Asif's work.

## Source/ownership
The portfolio metadata, still-frame descriptions and video links came from the user's supplied code. View counts are historical values from the supplied code and may have changed. The site is an independent portfolio of its owner.

## Deployment
Vercel static site with the same six HTML/CSS/JS files. Published under `personal-portfolio/` in the existing GitHub BOKBOK repo to support GitHub Pages without interfering with other completed projects.
