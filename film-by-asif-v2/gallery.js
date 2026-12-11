
/* FILM BY ASIF — Original photo assets and cinematic gallery (2026) */
(() => {
  window.FILM_GALLERY_V2=true;
  const photoRecords = [
    ["f01","The Golden Hour","model","A cinematic portrait in the forest, where the last rays of sunlight meet quiet reflection."],
    ["f02","A Journey Home","street","A cyclist moves through warm evening light and the everyday rhythm of life."],
    ["f03","Among the Trees","model","An environmental portrait shaped by natural light and layered greenery."],
    ["f04","In the Quiet Woods","model","Light and shadow frame a moment of contemplation."],
    ["f05","Joy in the Rain","human","A child's unguarded joy in a splash of water."],
    ["f06","The Long Road","street","A quiet portrait of an older man and the stories a street can hold."],
    ["f07","Cabin by the Water","nature","A small green retreat held between dense foliage and a still river."],
    ["f08","A Moment of Joy","human","A fleeting moment of childhood, framed with water and light."],
    ["f09","Morning Headlines","street","A newspaper, a market, and the passing rhythm of city life."],
    ["f10","Through the Blue Window","portrait","A young face looking through a weathered blue window."],
    ["f11","The Nets We Carry","documentary","Fishermen carry the tools of their livelihood beneath a painted sky."],
    ["f12","A Place to Pause","human","A solitary figure rests before the quiet, open river."],
    ["f13","Fragments of the River","drone","A top-down perspective on the changing life of a riverbank."],
    ["f14","Wind Across the Water","drone","Wind turbines and waterways seen from above."],
    ["f15","The Way Forward","documentary","A human journey along an open and distant landscape."],
    ["f16","Colour in Her Hands","human","A mother, child and balloons hold a story of tenderness."],
    ["f17","Behind Film By Asif","portrait","Asif Ahmad Udoy, filmmaker and visual storyteller."]
  ].map(([id,title,category,caption])=>({id,title,category,caption,asset:"assets/photos/"+id+".b64"}));
  const aerialRecords = DRONE_PHOTOS.map((p,i)=>({
    id:"d"+String(i+1).padStart(2,"0"),title:p.title,category:"drone",
    subcategory:p.category,caption:p.description,asset:"assets/photos/d"+String(i+1).padStart(2,"0")+".b64"
  }));
  const records=[...photoRecords,...aerialRecords];
  const categories=[
    ["all","All Frames"],["documentary","Documentary"],["street","Street"],["portrait","Portrait"],
    ["human","Human Stories"],["model","Model Photography"],["nature","Travel & Nature"],["drone","Drone & Aerial"]
  ];
  const imgCache = new Map();
  function sourceFor(path) {
    if(!imgCache.has(path)) {
      imgCache.set(path,fetch(path.replace(/\.b64$/,".webp"),{cache:"force-cache"}).then(r=>{
        if(!r.ok)throw new Error("Binary file not found ("+r.status+")");
        return r.blob();
      }).then(blob=>{
        return URL.createObjectURL(blob.type?blob:new Blob([blob],{type:"image/webp"}));
      }).catch(()=>fetch(path,{cache:"force-cache"}).then(r=>{
        if(!r.ok)throw new Error("Image source unavailable: "+path+" ("+r.status+")");
        return r.text();
      }).then(base64=>{
        const clean=base64.trim();
        if(!clean.startsWith("UklGR"))throw new Error("Invalid image data: "+path);
        return "data:image/webp;base64,"+clean;
      })));
    }
    return imgCache.get(path);
  }
  function showImage(img,path) {
    if(!img)return;
    img.classList.add("loading-photo");
    sourceFor(path).then(src=>{
      img.onload=()=>{img.classList.remove("loading-photo");img.classList.add("loaded-photo")};
      img.onerror=()=>{img.classList.add("failed-photo");img.classList.remove("loading-photo")};
      img.src=src;
    }).catch(e=>{
      img.classList.remove("loading-photo");img.classList.add("failed-photo");
      img.alt=(img.alt||"Image")+" — image could not be loaded";
      console.warn(e.message);
    });
  }
  let lastTrigger=null;
  function openPhoto(p, trigger){
    let modal=document.getElementById("filmPhotoViewer");
    if(!modal){
      modal=document.createElement("div");modal.id="filmPhotoViewer";modal.className="modal photography-modal";modal.hidden=true;
      modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-label","Photo viewer");
      modal.innerHTML='<div class="modal-inner"><button class="close-btn" type="button" aria-label="Close photograph">×</button><div class="viewer-photo-holder"><img alt=""></div><div class="photo-viewer-details"><span class="mono gold" id="viewPhotoCategory"></span><h3 id="viewPhotoTitle"></h3><p id="viewPhotoCaption"></p></div></div>';
      document.body.appendChild(modal);
      modal.querySelector(".close-btn").addEventListener("click",closePhoto);
      modal.addEventListener("click",e=>{if(e.target===modal)closePhoto()});
    }
    lastTrigger=trigger||null;
    modal.querySelector("#viewPhotoCategory").textContent=categories.find(x=>x[0]===p.category)?.[1]||"AERIAL PHOTOGRAPHY";
    modal.querySelector("#viewPhotoTitle").textContent=p.title;
    modal.querySelector("#viewPhotoCaption").textContent=p.caption;
    const image=modal.querySelector("img");image.removeAttribute("src");image.className="";image.alt=p.title+" — "+p.caption;
    modal.hidden=false;document.body.classList.add("photo-open");
    showImage(image,p.asset);modal.querySelector(".close-btn").focus();
  }
  function closePhoto(){
    const modal=document.getElementById("filmPhotoViewer");
    if(modal)modal.hidden=true;
    document.body.classList.remove("photo-open");
    if(lastTrigger&&lastTrigger.isConnected)lastTrigger.focus();
  }
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closePhoto()});
  function makePhotoCard(p,i){
    const card=document.createElement("button");card.type="button";card.className="portfolio-work reveal";
    card.setAttribute("aria-label","View "+p.title+" photograph");
    const image=document.createElement("img");image.loading="lazy";image.alt=p.title+": "+p.caption;image.decoding="async";
    const index=document.createElement("span");index.className="mono shot-number";index.textContent="FRAME "+String(i+1).padStart(3,"0");
    const info=document.createElement("span");info.className="work-info";
    const label=document.createElement("small");label.textContent=categories.find(x=>x[0]===p.category)?.[1]||"Aerial";
    const title=document.createElement("strong");title.textContent=p.title;
    info.append(label,title);card.append(image,index,info);
    card.addEventListener("click",()=>openPhoto(p,card));
    showImage(image,p.asset);
    return card;
  }
  function updateGallery(filter){
    const g=document.getElementById("photoGrid");if(!g)return;
    g.replaceChildren();
    const shown=filter==="all"?records:records.filter(x=>x.category===filter);
    shown.forEach((p,i)=>g.appendChild(makePhotoCard(p,i)));
    const count=document.getElementById("photoCount");if(count)count.textContent=shown.length+" ORIGINAL FRAMES";
    const obs=window.observe;if(typeof obs==="function")obs();
  }
  function setupPhotoGallery(){
    const filterBar=document.getElementById("filterBar");if(!filterBar)return;
    filterBar.replaceChildren();
    const filters=categories;
    let active=window.location.hash.slice(1);
    if(!filters.some(x=>x[0]===active))active="all";
    filters.forEach(([slug,label])=>{
      const btn=document.createElement("button");btn.type="button";btn.className="filter-btn";btn.textContent=label;btn.dataset.category=slug;
      btn.addEventListener("click",()=>{
        active=slug;
        filterBar.querySelectorAll("button").forEach(el=>{const yes=el.dataset.category===slug;el.classList.toggle("active",yes);el.setAttribute("aria-pressed",String(yes))});
        updateGallery(slug);
        history.replaceState(null,"",slug==="all"?location.pathname:"#"+slug);
      });
      filterBar.append(btn);
    });
    const current=filterBar.querySelector('[data-category="'+active+'"]');
    if(current)current.click();
  }
  function setupDrone(){
    const grid=document.getElementById("droneGrid"),bar=document.getElementById("droneFilters");
    if(!grid||!bar)return;
    const subset=records.filter(x=>x.category==="drone");
    const subs=["All",...new Set(subset.map(p=>p.subcategory||"Recent Frames"))];
    bar.replaceChildren();
    const render=c=>{
      grid.replaceChildren();
      const selected=c==="All"?subset:subset.filter(p=>(p.subcategory||"Recent Frames")===c);
      selected.forEach((p,i)=>{
        const b=document.createElement("button");b.type="button";b.className="drone-card reveal";
        const im=document.createElement("img");im.loading="lazy";im.decoding="async";im.alt=p.title+": "+p.caption;
        const info=document.createElement("span");info.className="drone-caption";info.innerHTML='<small></small><h3></h3>';
        info.querySelector("small").textContent=(p.subcategory||"Recent Frames").toUpperCase()+" / AERIAL FRAME";
        info.querySelector("h3").textContent=p.title;
        b.append(im,info);b.addEventListener("click",()=>openPhoto(p,b));
        grid.append(b);showImage(im,p.asset);
      });
      const count=document.getElementById("droneCount");if(count)count.textContent=selected.length+" / "+subset.length+" FRAMES";
      bar.querySelectorAll("button").forEach(el=>{const yes=el.dataset.group===c;el.classList.toggle("active",yes);el.setAttribute("aria-pressed",String(yes))});
      if(typeof window.observe==="function")window.observe();
    };
    subs.forEach(cat=>{const b=document.createElement("button");b.type="button";b.className="filter-btn";b.dataset.group=cat;b.textContent=cat;b.addEventListener("click",()=>render(cat));bar.appendChild(b)});
    render("All");
  }
  function setupFeatured(){
    const root=document.getElementById("featuredGrid");if(root){
      root.replaceChildren();
      [photoRecords[4],photoRecords[0],photoRecords[10]].forEach((p,i)=>{
        const a=document.createElement("a");a.className="feature-card premium-feature reveal";a.href="photography.html#"+p.category;
        const media=document.createElement("div");media.className="feature-art";
        const im=document.createElement("img");im.loading="eager";im.alt=p.title;media.append(im);showImage(im,p.asset);
        const body=document.createElement("div");body.className="feature-body";
        const type=document.createElement("small");type.textContent=categories.find(x=>x[0]===p.category)?.[1]||"Photography";
        const title=document.createElement("h3");title.textContent=p.title;
        const caption=document.createElement("p");caption.textContent=p.caption;
        const link=document.createElement("span");link.className="view";link.textContent="VIEW COLLECTION ↗";
        body.append(type,title,caption,link);a.append(media,body);root.append(a);
      });
    }
    const catroot=document.getElementById("categoryGrid");
    if(catroot){
      catroot.replaceChildren();
      const samples={documentary:"f11",street:"f09",portrait:"f10",human:"f05",model:"f01",nature:"f07",drone:"d02"};
      categories.slice(1).forEach(([slug,label])=>{
        const p=records.find(x=>x.id===samples[slug]);const a=document.createElement("a");a.href="photography.html#"+slug;a.className="category-card picture-category reveal";
        const image=document.createElement("img");image.loading="lazy";image.alt="Preview of "+label;image.className="category-preview";
        const title=document.createElement("h3");title.textContent=label;
        const action=document.createElement("span");action.className="arrow";action.textContent="EXPLORE FRAMES ↗";
        a.append(image,title,action);catroot.append(a);showImage(image,p.asset);
      });
    }
  }
  const filmPosterIds=["f13","f02","f07","f12","f05","f17"];
  function setupVideos(){
    for(const [selector,limit] of [["featuredFilms",3],["allFilms",6]]){
      const root=document.getElementById(selector);if(!root)continue;
      root.replaceChildren();
      DATA.videos.slice(0,limit).forEach((v,i)=>{
        const poster=records.find(x=>x.id===filmPosterIds[i]);
        const article=document.createElement("article");article.className="film-card real-film-card reveal";
        const link=document.createElement("a");link.className="film-video-link";link.href=v.url;link.target="_blank";link.rel="noopener noreferrer";
        const media=document.createElement("div");media.className="film-thumb";
        const image=document.createElement("img");image.loading="lazy";image.alt="Illustrative poster for "+v.title;
        const play=document.createElement("span");play.className="cover-play";play.textContent="▶";
        const hint=document.createElement("span");hint.className="film-cover-hint mono";hint.textContent="EDITORIAL PHOTO COVER";
        media.append(image,play,hint);showImage(image,poster.asset);
        const copy=document.createElement("div");copy.className="film-card-body";
        const typ=document.createElement("small");typ.className="mono";typ.textContent="FILM "+String(i+1).padStart(2,"0")+" / "+v.kind;
        const title=document.createElement("h3");title.textContent=v.title;
        const caption=document.createElement("p");caption.textContent=v.desc;
        const watch=document.createElement("span");watch.className="film-watch";watch.textContent="WATCH ORIGINAL ON FACEBOOK ↗";
        const disclosure=document.createElement("span");disclosure.className="cover-disclosure";disclosure.textContent="Poster is a portfolio photograph, not a verified video frame.";
        copy.append(typ,title,caption,watch,disclosure);link.append(media,copy);article.append(link);root.append(article);
      });
    }
  }
  function setupPortrait(){
    const img=document.getElementById("portraitPhoto");if(!img)return;
    img.removeAttribute("onload");img.hidden=false;
    img.removeAttribute("src");
    img.alt="Asif Ahmad Udoy wearing a Film By Asif hoodie — original portrait";
    img.addEventListener("load",()=>{
      img.hidden=false;
      const fallback=document.querySelector(".portrait-placeholder");if(fallback)fallback.style.opacity="0";
      const note=document.querySelector(".portrait-photo-note");if(note)note.textContent="ASIF AHMAD UDOY / FILM BY ASIF";
    });
    showImage(img,"assets/photos/f17.b64");
  }
  function run(){
    setupPhotoGallery();
    setupDrone();
    setupFeatured();
    setupVideos();
    setupPortrait();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);
  else run();
})();
