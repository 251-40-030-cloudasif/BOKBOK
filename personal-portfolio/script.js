/* =========================================================
   ASIF AHMAD UDOY (FILM BY ASIF) — BLACK & YELLOW PORTFOLIO
   - Filmmaking Three.js Camera Lens / Aperture + 35mm Frames
   - 11 Documentary & Street Photographs
   - 6 Real Facebook Videos with Downloaded Video Thumbnails
   ========================================================= */
const SKILLS = [
  { name: "Documentary & Street Photography", level: 95 },
  { name: "Cinematography & Reels Production", level: 92 },
  { name: "Color Grading (DaVinci / Lightroom)", level: 88 },
  { name: "HTML5, CSS3 & Responsive Design", level: 91 },
  { name: "JavaScript (ES6+) & Motion UI", level: 84 },
  { name: "Three.js & 3D Web Graphics", level: 82 }
];

const GALLERY_FRAMES = [
  { title: "Fire & Flame Performance", cat: "street", img: "images/photo-fire-artist.jpg", specs: "Street Night • High Shutter • Flame Rim Light", note: "Raw night fire-breathing performance captured against pure black negative space." },
  { title: "Golden Sunbeams Courtyard", cat: "street", img: "images/photo-courtyard-rays.jpg", specs: "Morning Light • Low Angle • Natural Haze", note: "Sweeper silhouetted beneath morning sun rays piercing through historic courtyard trees." },
  { title: "Sujood in Geometric Light", cat: "faith", img: "images/photo-prayer-light.jpg", specs: "Mosque Interior • Window Lattice Shadows", note: "Quiet prayer moment framed by rhythmic afternoon light beams." },
  { title: "Shaheed Minar Rain Splash", cat: "moments", img: "images/photo-shaheed-minar.jpg", specs: "Fast Shutter • 85mm Telephoto • Motion Freeze", note: "Playful water droplets frozen in mid-air with Shaheed Minar standing behind." },
  { title: "Turquoise Mosque Symmetry", cat: "faith", img: "images/photo-mosque-symmetry.jpg", specs: "Overhead Wide • Architectural Symmetry", note: "Congregational prayer framed beneath ornate turquoise arches." },
  { title: "Monsoon Puddle Joy", cat: "moments", img: "images/photo-rain-joy.jpg", specs: "1/2000s Freeze • Shallow Depth of Field", note: "Pure childhood joy splashing in rain puddles." },
  { title: "Golden Harvest Winnowing", cat: "street", img: "images/photo-harvest.jpg", specs: "Low Foreground Blur • Warm Backlight", note: "Rural grain workers raking sunlit harvest across dusty courtyard." },
  { title: "Carrying the Tin Roof", cat: "street", img: "images/photo-roof-carriers.jpg", specs: "Documentary Wide • Open Char Landscape", note: "Villagers moving an entire tin-shed roof together across open riverbank land." },
  { title: "Mother & Rainbow Balloons", cat: "moments", img: "images/photo-mother-balloons.jpg", specs: "Street Portrait • Layered Foreground", note: "Mother and child framed beside colorful street balloons." },
  { title: "Quiet Steps & Green Shutters", cat: "street", img: "images/photo-green-shutter.jpg", specs: "Street Documentary • Color Contrast", note: "Afternoon pause against weathered emerald shop shutters." },
  { title: "Pink Shutter & Vintage Cycle", cat: "street", img: "images/photo-pink-bicycle.jpg", specs: "Color Blocking • Urban Geometry", note: "Classic bicycle resting before bold magenta shutters." }
];

const VIDEOS = [
  {
    title: "Lost Here....Thai Dream",
    type: "Facebook Video",
    stats: "36K views • 1.1K reactions",
    thumb: "images/reel-1.jpg",
    url: "https://www.facebook.com/share/v/1FA3cHwfK5/",
    desc: "Cinematic Thailand travel film & aerial color story by Asif Ahmad Udoy."
  },
  {
    title: "রইদ x যশোর",
    type: "Facebook Video",
    stats: "Film By Asif",
    thumb: "images/reel-2.jpg",
    url: "https://www.facebook.com/share/v/1E5QFJ3YCp/",
    desc: "Atmospheric visual story capturing sunlit streets and life in Jessore."
  },
  {
    title: "Kerala ❌ Barguna ✅",
    type: "Facebook Reel",
    stats: "10K views • 252 reactions",
    thumb: "images/reel-3.jpg",
    url: "https://www.facebook.com/reel/2178417369735684",
    desc: "Lush green coastal countryside of Barguna framed like a cinema travel reel."
  },
  {
    title: "অপেক্ষা……… 🥀",
    type: "Facebook Reel",
    stats: "2.3K views • 144 reactions",
    thumb: "images/reel-4.jpg",
    url: "https://www.facebook.com/reel/1105527429025962",
    desc: "Moody narrative short reel exploring patience, tone, and quiet emotion."
  },
  {
    title: "শৈশবের স্মৃতি 🥹🫠",
    type: "Facebook Reel",
    stats: "2.8K views • 120 reactions",
    thumb: "images/reel-5.jpg",
    url: "https://www.facebook.com/reel/28060623536952385",
    desc: "Nostalgic visual tribute to childhood memories and golden-hour moments."
  },
  {
    title: "Travel Partner — VIVO Y500",
    type: "Facebook Reel",
    stats: "4.5K views • 281 reactions",
    thumb: "images/reel-6.jpg",
    url: "https://www.facebook.com/reel/1017292998008016",
    desc: "Mobile cinematography showcase filmed for VIVO Campus Creator campaign."
  }
];

const TIMELINE = [
  { period: "2024 – Present", title: "B.Sc. in Multimedia & Creative Technology (MCT)", place: "Daffodil International University", detail: "Specializing in Cinematography, Interactive Web Engineering, Three.js, and Visual Media." },
  { period: "2023 – Present", title: "Founder & Visual Director — Film By Asif", place: "Dhaka, Bangladesh", detail: "Asif Ahmad Udoy — Directed travel films, documentary reels, and street photography series." }
];

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     SUBTLE CURSOR HIGHLIGHT GLOW & FLOATING CREATOR TOOL ICONS
     --------------------------------------------------------- */
  const cursorGlow = document.createElement("div");
  cursorGlow.className = "cursor-glow";
  document.body.appendChild(cursorGlow);

  const FLOATING_TOOLS = [
    { name: "Premiere Pro", top: "14%", pos: "left:2.2%;", dur: "10s", dx: "10px", dy: "-12px", rot: "-3deg", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="4"/><text x="6.5" y="15.5" font-size="8.5" font-weight="bold" fill="currentColor" stroke="none">Pr</text></svg>` },
    { name: "DaVinci Resolve", top: "22%", pos: "right:2.2%;", dur: "12s", dx: "-10px", dy: "12px", rot: "4deg", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="7.5" r="3"/><circle cx="8" cy="15" r="3"/><circle cx="16" cy="15" r="3"/></svg>` },
    { name: "After Effects", top: "48%", pos: "left:2%;", dur: "11s", dx: "10px", dy: "14px", rot: "2deg", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="4"/><text x="6" y="15.5" font-size="8.2" font-weight="bold" fill="currentColor" stroke="none">Ae</text></svg>` },
    { name: "Maya 3D", top: "68%", pos: "right:2.2%;", dur: "13s", dx: "-10px", dy: "-12px", rot: "-4deg", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18V6l8 7 8-7v12"/></svg>` },
    { name: "Blender", top: "82%", pos: "left:2.5%;", dur: "9.5s", dx: "12px", dy: "-10px", rot: "3deg", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="13" cy="13" r="5"/><circle cx="13" cy="13" r="1.8" fill="currentColor"/><path d="M5 10h6M7 6l4 4M5 15l4-2"/></svg>` },
    { name: "FL Studio", top: "44%", pos: "right:2%;", dur: "11.5s", dx: "-10px", dy: "12px", rot: "-2deg", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 15c0-4 2.5-7 5-7s5 3 5 7-2.5 5-5 5-5-1-5-5z"/><path d="M12 8c0-2 2-4 4-4"/></svg>` },
    { name: "Cinema Cam", top: "13%", pos: "left:46%;", dur: "12.5s", dx: "8px", dy: "10px", rot: "2deg", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="13" height="10" rx="2"/><polygon points="16,10 21,7 21,17 16,14"/></svg>` }
  ];

  const toolsLayer = document.createElement("div");
  toolsLayer.className = "floating-tools";
  const toolEls = FLOATING_TOOLS.map(item => {
    const el = document.createElement("div");
    el.className = "tool-float";
    el.style.cssText = `top:${item.top};${item.pos}--dur:${item.dur};--dx:${item.dx};--dy:${item.dy};--rot:${item.rot};`;
    el.innerHTML = `${item.svg}<span>${item.name}</span>`;
    toolsLayer.appendChild(el);
    return el;
  });
  document.body.appendChild(toolsLayer);

  let cx = -999, cy = -999, tx = -999, ty = -999;
  window.addEventListener("mousemove", e => {
    tx = e.clientX;
    ty = e.clientY;
    toolEls.forEach(el => {
      const r = el.getBoundingClientRect();
      const dist = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      el.classList.toggle("near-cursor", dist < 175);
    });
  });
  (function moveGlow() {
    cx += (tx - cx) * 0.16;
    cy += (ty - cy) * 0.16;
    cursorGlow.style.transform = `translate3d(${cx - 210}px, ${cy - 210}px, 0)`;
    requestAnimationFrame(moveGlow);
  })();

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
    navMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navMenu.classList.remove("open")));
  }

  // Photo Lightbox Modal
  const photoModal = document.getElementById("photoModal");
  function openPhotoModal(item) {
    if (!photoModal) return;
    document.getElementById("modalImg").src = item.img;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalSpecs").textContent = item.specs;
    document.getElementById("modalNote").textContent = item.note;
    photoModal.classList.remove("hidden");
  }
  const closePhotoModal = document.getElementById("closePhotoModal");
  if (closePhotoModal && photoModal) {
    closePhotoModal.addEventListener("click", () => photoModal.classList.add("hidden"));
    photoModal.addEventListener("click", e => { if (e.target === photoModal) photoModal.classList.add("hidden"); });
  }

  // Video Embed Modal
  const videoModal = document.getElementById("videoModal");
  function openVideoModal(v) {
    if (!videoModal) return;
    document.getElementById("vModalTitle").textContent = v.title;
    document.getElementById("vExternalLink").href = v.url;
    const encoded = encodeURIComponent(v.url);
    document.getElementById("vEmbedWrap").innerHTML =
      `<iframe src="https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=false&width=560" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>`;
    videoModal.classList.remove("hidden");
  }
  const closeVideoModal = document.getElementById("closeVideoModal");
  if (closeVideoModal && videoModal) {
    closeVideoModal.addEventListener("click", () => {
      document.getElementById("vEmbedWrap").innerHTML = "";
      videoModal.classList.add("hidden");
    });
  }

  // Home Photography Preview
  const homePhotoGrid = document.getElementById("homePhotoGrid");
  if (homePhotoGrid) {
    GALLERY_FRAMES.slice(0, 6).forEach(item => {
      const card = document.createElement("article");
      card.className = "gal-card";
      card.innerHTML = `<img src="${item.img}" alt="${item.title}" /><div class="gal-meta"><small>${item.cat}</small><h3>${item.title}</h3><p>${item.specs}</p></div>`;
      card.addEventListener("click", () => openPhotoModal(item));
      homePhotoGrid.appendChild(card);
    });
  }

  // Full Photography Gallery
  const photoGalleryGrid = document.getElementById("photoGalleryGrid");
  if (photoGalleryGrid) {
    function renderGallery(cat = "all") {
      const list = cat === "all" ? GALLERY_FRAMES : GALLERY_FRAMES.filter(g => g.cat === cat);
      photoGalleryGrid.innerHTML = "";
      list.forEach(item => {
        const card = document.createElement("article");
        card.className = "gal-card";
        card.innerHTML = `<img src="${item.img}" alt="${item.title}" /><div class="gal-meta"><small>${item.cat}</small><h3>${item.title}</h3><p>${item.specs}</p></div>`;
        card.addEventListener("click", () => openPhotoModal(item));
        photoGalleryGrid.appendChild(card);
      });
    }
    renderGallery();
    document.querySelectorAll(".filter-btn[data-gal]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelector(".filter-btn[data-gal].active").classList.remove("active");
        btn.classList.add("active");
        renderGallery(btn.dataset.gal);
      });
    });
  }

  // Videography Cards with Real Downloaded Thumbnails & Direct Facebook Links
  function renderVideosInto(container, list) {
    if (!container) return;
    list.forEach(v => {
      const card = document.createElement("article");
      card.className = "video-card";
      card.innerHTML = `
        <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="video-thumb-wrap" title="Open video on Facebook">
          <img src="${v.thumb}" alt="${v.title}" class="video-thumb" />
          <span class="video-type-pill">${v.type}</span>
          <span class="video-stats-pill">${v.stats}</span>
          <div class="play-ring">&#9654;</div>
        </a>
        <div class="video-body">
          <h3>${v.title}</h3>
          <p>${v.desc}</p>
          <div class="video-actions">
            <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="btn-sm btn-sm-pri">Watch Video &nearr;</a>
            <button type="button" class="btn-sm btn-sm-out preview-btn">Embed Preview</button>
          </div>
        </div>`;
      card.querySelector(".preview-btn").addEventListener("click", () => openVideoModal(v));
      container.appendChild(card);
    });
  }
  renderVideosInto(document.getElementById("homeVideoGrid"), VIDEOS);
  renderVideosInto(document.getElementById("fullVideoGrid"), VIDEOS);

  // Skills & Timeline
  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid) {
    SKILLS.forEach(s => {
      skillsGrid.innerHTML += `<div class="skill-card"><div class="skill-top"><span>${s.name}</span><span>${s.level}%</span></div><div class="bar"><div class="bar-fill" style="width:${s.level}%"></div></div></div>`;
    });
  }
  const timelineList = document.getElementById("timelineList");
  if (timelineList) {
    TIMELINE.forEach(item => {
      timelineList.innerHTML += `<div class="timeline-item"><small>${item.period} &bull; ${item.place}</small><h3>${item.title}</h3><p>${item.detail}</p></div>`;
    });
  }


  // Graceful missing asset rendering: original image filenames are kept so that
  // uploading images/ later activates the real media without further code edits.
  function mediaFallback(img) {
    if (!img || img.dataset.fallbackApplied === "yes") return;
    img.dataset.fallbackApplied = "yes";
    const isPortrait = img.classList.contains("portrait-cutout");
    if (isPortrait) { img.style.display = "none"; return; }
    const isModal = img.classList.contains("modal-img");
    if (isModal) {
      img.style.display = "none";
      const note = document.getElementById("modalNote");
      if (note) note.textContent = "Original photograph is not included in the uploaded site files. Add its file to the images/ folder to enable the full-resolution view.";
      return;
    }
    const p = document.createElement("div");
    p.className = "asset-image-fallback";
    const video = img.classList.contains("video-thumb");
    const photoTitle = img.alt || "Original image";
    p.innerHTML = '<span class="asset-symbol" aria-hidden="true">' + (video ? '▶' : '▣') + '</span><strong></strong><small>Original media file not provided</small>';
    p.querySelector("strong").textContent = photoTitle;
    img.replaceWith(p);
  }
  document.addEventListener("error", e => {
    if (e.target instanceof HTMLImageElement) mediaFallback(e.target);
  }, true);
  document.querySelectorAll("img").forEach(img => { if (img.complete && !img.naturalWidth) mediaFallback(img); });
  // Escape closes galleries and video previews, even when overlays are nested.
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (photoModal) photoModal.classList.add("hidden");
      if (videoModal) { videoModal.classList.add("hidden"); const embed = document.getElementById("vEmbedWrap"); if (embed) embed.innerHTML = ""; }
      if (navMenu) navMenu.classList.remove("open");
    }
  });

  // Contact Form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const email = document.getElementById("cEmail").value.trim();
      const msg = document.getElementById("cMessage").value.trim();
      const status = document.getElementById("formStatus");
      if (!name || !email.includes("@") || msg.length < 5) {
        status.textContent = "Please enter a valid name, email, and message (5+ chars).";
        status.style.color = "#f87171";
        return;
      }
      const subject = encodeURIComponent("Portfolio inquiry from " + name);
      const body = encodeURIComponent(msg + "\n\nFrom: " + name + "\nReply to: " + email);
      status.textContent = "Your email app will open with a prepared message. Please send it there to complete your inquiry.";
      status.style.color = "#facc15";
      window.location.href = "mailto:?subject=" + subject + "&body=" + body;
    });
  }

  /* =========================================================
     SUBTLE FILMMAKER BACKGROUND MOTION (LOW-OPACITY & CLASSY)
     - Mode 0: Anamorphic Dust Motes + Perspective Studio Grid
     - Mode 1: Subtle Drifting 16:9 Cinema Aspect Frames
     ========================================================= */
  const canvas = document.getElementById("bg3d");
  const hero = canvas ? canvas.parentElement : null;
  if (canvas && hero) {
    let isSpinning = true;
    let mode = 0;
    const toggleSpinBtn = document.getElementById("toggleSpinBtn");
    const toggleShapeBtn = document.getElementById("toggleShapeBtn");
    if (toggleSpinBtn) {
      toggleSpinBtn.addEventListener("click", () => {
        isSpinning = !isSpinning;
        toggleSpinBtn.textContent = isSpinning ? "Pause Motion" : "Resume Motion";
      });
    }

    if (typeof window.THREE !== "undefined") {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, hero.clientWidth / hero.clientHeight, 0.1, 100);
      camera.position.set(0, 0.4, 6.8);

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(hero.clientWidth, hero.clientHeight);

      // Mode 0: Subtle Studio Depth Grid + Anamorphic Streak Lines (very low opacity)
      const ambientGroup = new THREE.Group();
      const studioGrid = new THREE.GridHelper(22, 24, 0xfacc15, 0xfacc15);
      studioGrid.material.transparent = true;
      studioGrid.material.opacity = 0.08;
      studioGrid.position.y = -2.35;
      ambientGroup.add(studioGrid);

      const streakMat = new THREE.LineBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.12 });
      [-1.4, 0.6, 1.85].forEach((yPos, idx) => {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-9, yPos, -2 - idx),
          new THREE.Vector3(9, yPos, -2 - idx)
        ]);
        ambientGroup.add(new THREE.Line(lineGeo, streakMat));
      });
      scene.add(ambientGroup);

      // Mode 1: Subtle Drifting 16:9 Cinema Frames
      const filmGroup = new THREE.Group();
      for (let i = 0; i < 8; i++) {
        const frame = new THREE.Mesh(
          new THREE.PlaneGeometry(1.8, 1.0),
          new THREE.MeshBasicMaterial({ color: 0xfacc15, wireframe: true, transparent: true, opacity: 0.12 })
        );
        const ang = (i / 8) * Math.PI * 2;
        frame.position.set(Math.cos(ang) * 4.2, Math.sin(ang * 2) * 1.4, -2.5 + Math.sin(ang) * 1.5);
        frame.lookAt(0, 0, 2);
        filmGroup.add(frame);
      }
      filmGroup.visible = false;
      scene.add(filmGroup);

      // Soft Floating Cinema Dust Motes / Bokeh (low opacity & slow drift)
      const pGeo = new THREE.BufferGeometry();
      const count = 160;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 18;
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const bokeh = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({ color: 0xfde047, size: 0.055, transparent: true, opacity: 0.28 })
      );
      scene.add(bokeh);

      if (toggleShapeBtn) {
        toggleShapeBtn.addEventListener("click", () => {
          mode = (mode + 1) % 2;
          ambientGroup.visible = mode === 0;
          filmGroup.visible = mode === 1;
        });
      }

      let mouseX = 0, mouseY = 0, t = 0;
      hero.addEventListener("mousemove", e => {
        const rect = hero.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.65;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
      });
      window.addEventListener("resize", () => {
        camera.aspect = hero.clientWidth / hero.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(hero.clientWidth, hero.clientHeight);
      });

      function animate() {
        requestAnimationFrame(animate);
        if (isSpinning) {
          t += 0.008;
          studioGrid.position.z = (t * 0.5) % 0.9;
          filmGroup.rotation.y += 0.0018;
          bokeh.rotation.y += 0.0008;
          bokeh.position.y = Math.sin(t * 0.5) * 0.15;
        }
        camera.position.x += (mouseX - camera.position.x) * 0.035;
        camera.position.y += (0.4 - mouseY - camera.position.y) * 0.035;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      }
      animate();
    } else {
      // Subtle 2D Canvas Cinema Dust & Anamorphic Streaks Fallback
      const ctx = canvas.getContext("2d");
      const motes = Array.from({ length: 42 }, () => ({
        x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.2, s: 0.0004 + Math.random() * 0.0008
      }));
      function resize2D() { canvas.width = hero.clientWidth; canvas.height = hero.clientHeight; }
      resize2D();
      window.addEventListener("resize", resize2D);
      function drawSubtleCinema() {
        requestAnimationFrame(drawSubtleCinema);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = "rgba(250, 204, 21, 0.06)";
        ctx.lineWidth = 1;
        [0.28, 0.72].forEach(ry => {
          ctx.beginPath(); ctx.moveTo(0, canvas.height * ry); ctx.lineTo(canvas.width, canvas.height * ry); ctx.stroke();
        });
        ctx.fillStyle = "rgba(253, 224, 71, 0.22)";
        motes.forEach(m => {
          if (isSpinning) { m.y -= m.s; if (m.y < 0) m.y = 1; }
          ctx.beginPath();
          ctx.arc(m.x * canvas.width, m.y * canvas.height, m.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      drawSubtleCinema();
    }
  }
});