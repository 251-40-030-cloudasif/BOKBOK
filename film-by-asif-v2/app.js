const DATA={
videos:[
{title:"Lost Here....Thai Dream",kind:"Travel Film",desc:"Cinematic Thailand travel film & aerial color story.",url:"https://www.facebook.com/share/v/1FA3cHwfK5/"},
{title:"রইদ x যশোর",kind:"Visual Story",desc:"Sunlit streets and everyday life in Jessore.",url:"https://www.facebook.com/share/v/1E5QFJ3YCp/"},
{title:"Kerala ❌ Barguna ✅",kind:"Travel Reel",desc:"Lush coastal landscapes of Barguna through a cinematic lens.",url:"https://www.facebook.com/reel/2178417369735684"},
{title:"অপেক্ষা……… 🥀",kind:"Narrative Reel",desc:"A quiet visual story exploring patience and atmosphere.",url:"https://www.facebook.com/reel/1105527429025962"},
{title:"শৈশবের স্মৃতি 🥹🫠",kind:"Memory Film",desc:"A nostalgic tribute to childhood memories.",url:"https://www.facebook.com/reel/28060623536952385"},
{title:"Travel Partner — VIVO Y500",kind:"Creator Film",desc:"Mobile cinematography for a VIVO Campus Creator campaign.",url:"https://www.facebook.com/reel/1017292998008016"}
],
categories:[
{label:"Documentary",icon:"◉",desc:"Stories of place, life and lived experiences.",slug:"documentary"},
{label:"Street",icon:"▦",desc:"The pulse of everyday city life.",slug:"street"},
{label:"Portrait",icon:"◎",desc:"Character, expression and emotion.",slug:"portrait"},
{label:"Human Stories",icon:"♡",desc:"The small moments that stay with us.",slug:"human"},
{label:"Culture",icon:"✳",desc:"Traditions, faith and the fabric of Bangladesh.",slug:"culture"},
{label:"Drone & Aerial",icon:"⌁",desc:"A perspective beyond the ground.",slug:"drone"}
],
photos:[] // Original photography files and category assignments will be provided by the site owner.
};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function safeText(s){return String(s||"")}
function frameCard(name,index,cat,description,href="photography.html"){
const article=document.createElement("a");article.className="feature-card reveal";article.href=href;
article.innerHTML='<div class="feature-art"><span class="mono frame-number">FRAME '+String(index).padStart(3,"0")+'</span><div class="visual-mark">✳</div><span class="visual-alt"></span></div><div class="feature-body"><small></small><h3></h3><p></p><span class="view">EXPLORE THE COLLECTION ↗</span></div>';
article.querySelector(".visual-alt").textContent="AWAITING ORIGINAL PHOTOGRAPHS";
article.querySelector("small").textContent=cat.toUpperCase();
article.querySelector("h3").textContent=name;article.querySelector("p").textContent=description;
return article
}
function renderFeatured(){const root=$("#featuredGrid");if(!root)return;DATA.categories.slice(0,3).forEach((c,i)=>root.appendChild(frameCard(c.label,i+1,c.slug,c.desc)))}
function renderCategories(){const root=$("#categoryGrid");if(!root)return;DATA.categories.forEach((c,i)=>{const a=document.createElement("a");a.href="photography.html#"+c.slug;a.className="category-card reveal";a.innerHTML='<span class="symbol"></span><h3></h3><p></p><span class="arrow">EXPLORE CATEGORY ↗</span>';a.querySelector(".symbol").textContent=c.icon;a.querySelector("h3").textContent=c.label;a.querySelector("p").textContent=c.desc;root.appendChild(a)})}
function videoCard(v,i){const a=document.createElement("article");a.className="film-card reveal";a.innerHTML='<div class="film-thumb"><div class="film-fallback"><div class="play-icon">▶</div><span>ORIGINAL VIDEO ON FACEBOOK</span></div></div><div class="film-card-body"><small class="mono"></small><h3></h3><p></p><a target="_blank" rel="noopener noreferrer">WATCH FILM ON FACEBOOK ↗</a></div>';a.querySelector("small").textContent="REEL "+String(i+1).padStart(2,"0")+" / "+v.kind.toUpperCase();a.querySelector("h3").textContent=v.title;a.querySelector("p").textContent=v.desc;a.querySelector("a").href=v.url;return a}
function renderVideos(){for(const [id,limit] of [["#featuredFilms",3],["#allFilms",6]]){const root=$(id);if(root)DATA.videos.slice(0,limit).forEach((v,i)=>root.appendChild(videoCard(v,i)))}}
function placeholderPhoto(c,i){const card=document.createElement("article");card.className="work-image reveal";card.tabIndex=0;card.id=c.slug;card.innerHTML='<span class="work-index mono"></span><span class="placeholder-glyph" aria-hidden="true"></span><small></small><h3></h3>';card.querySelector(".work-index").textContent="ROLL "+String(i+1).padStart(3,"0");card.querySelector(".placeholder-glyph").textContent=c.icon;card.querySelector("small").textContent="ORIGINAL IMAGES COMING SOON";card.querySelector("h3").textContent=c.label+" Photography";return card}
function renderGallery(filter="all"){const g=$("#photoGrid");if(!g)return;g.replaceChildren();const cats=filter==="all"?DATA.categories:DATA.categories.filter(x=>x.slug===filter);cats.forEach((c,i)=>g.appendChild(placeholderPhoto(c,i)));$$(".filter-btn").forEach(b=>{b.classList.toggle("active",b.dataset.filter===filter);b.setAttribute("aria-pressed",String(b.dataset.filter===filter))});if(typeof window.observe==='function')window.observe()}
function initFilters(){const bar=$("#filterBar");if(!bar)return;const filters=[{slug:"all",label:"All Frames"},...DATA.categories];filters.forEach(c=>{const b=document.createElement("button");b.type="button";b.className="filter-btn";b.dataset.filter=c.slug;b.textContent=c.label;b.setAttribute("aria-pressed","false");b.onclick=()=>{renderGallery(c.slug);history.replaceState(null,"",c.slug==="all"?"photography.html":"#"+c.slug)};bar.appendChild(b)});const selected=decodeURIComponent(location.hash.slice(1));renderGallery(DATA.categories.some(x=>x.slug===selected)?selected:"all")}
function initReveal(){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){$$(".reveal").forEach(e=>e.classList.add("visible"));return}const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.04,rootMargin:"0px 0px 25px 0px"});window.observe=()=>$$(".reveal:not(.visible)").forEach(e=>io.observe(e));window.observe()}
function initNavigation(){const menu=$("#mobileMenu"),nav=$("#nav");if(!menu||!nav)return;menu.onclick=()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))};$$(".nav a").forEach(a=>a.onclick=()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")})}
function initHeroMotion(){const frame=$("#heroFrame");if(!frame)return;let req=0;frame.addEventListener("pointermove",e=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const b=frame.getBoundingClientRect();const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;cancelAnimationFrame(req);req=requestAnimationFrame(()=>{frame.style.setProperty("--parallax-x",x*15+"px");frame.style.setProperty("--parallax-y",y*12+"px");const words=$$(".floating-word");words.forEach((el,i)=>el.style.translate=(x*(i+1)*8)+"px "+(y*(i+1)*8)+"px");const photo=$(".hero-photo");if(photo)photo.style.transform="translate3d("+x*5+"px,"+y*5+"px,0)"})});frame.addEventListener("pointerleave",()=>{const p=$(".hero-photo");if(p)p.style.transform="";$$(".floating-word").forEach(el=>el.style.translate="")})}
document.addEventListener("DOMContentLoaded",()=>{const y=$("#year");if(y)y.textContent=new Date().getFullYear();renderFeatured();renderCategories();renderVideos();initFilters();initNavigation();initHeroMotion();initReveal();const photo=$("#portraitPhoto");if(photo){const fail=()=>{photo.hidden=true};photo.addEventListener("error",fail);if(photo.complete&&!photo.naturalWidth)fail()}});
