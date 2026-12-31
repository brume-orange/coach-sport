/* Personnages 3D : une planche de 16 images par exercice (4 × 4) et une planche de vignettes (mini2.webp, 10 par ligne), rangées dans img1/.
   Images fabriquées avec 3d/film.js. Changer le nom du dossier à chaque nouvelle série d'images. */
const IMG="img1/",LIG=Math.ceil(EX.length/10),CASE=Object.fromEntries(EX.map((e,i)=>[e.id,i]));
const vignette=id=>{const n=CASE[id];return`background:url(${IMG}mini2.webp) ${n%10/9*100}% ${(n/10|0)/(LIG-1)*100}%/1000% ${LIG*100}%`};
/* live : figure animée ; sinon simple vignette */
const svgFig=(e,t,live)=>`<div class="fig" role="img" aria-label="${e.nom}"${live?` data-fig="${e.id}"`:""}><i style="${vignette(e.id)}"></i></div>`;
const PLANCHES=new Map();/* image chargée ou non, par exercice */
function planche(id){let p=PLANCHES.get(id);if(!p){const i=new Image;p={ok:0};PLANCHES.set(id,p);i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>{p.ok=1});i.onerror=()=>PLANCHES.delete(id);i.src=IMG+id+".webp"}return p}
const CYCLE=e=>({br:4200,sj:2000,h1:900,h6:1500,pl:5000,h7:5000,e2:2400,e1:2200,h3:2600})[e.id]||({k:1300,s:6500}[e.type]||3000);
const CALM=matchMedia("(prefers-reduced-motion: reduce)").matches;let lastF=0;
function animate(ts){if(ts-lastF>45){lastF=ts;const id=i=>document.getElementById(i),ou=!id("shade").hidden?id("sheet"):!id("play").hidden?id("play"):document;/* seul l'écran visible est animé */
 for(const s of ou.querySelectorAll("[data-fig]")){const r=s.getBoundingClientRect();if(r.bottom<=0||r.top>=innerHeight)continue;const e=XID[s.dataset.fig],c=s.firstElementChild;if(!planche(e.id).ok)continue;
  const u=ts/CYCLE(e)%1,n=e.id==="e2"?u*16|0:Math.round((u<.5?u*2:2-u*2)*15);if(c.dataset.n==n)continue;if(!c.dataset.n){c.style.backgroundImage=`url(${IMG}${e.id}.webp)`;c.style.backgroundSize="400% 400%"}c.dataset.n=n;c.style.backgroundPosition=`${n%4/3*100}% ${(n>>2)/3*100}%`}}requestAnimationFrame(animate)}
if(!CALM)requestAnimationFrame(animate);
