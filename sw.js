/* Garde l'appli sur le téléphone pour l'ouvrir sans réseau. Une nouvelle version remplace l'ancienne en entier. */
const V="coach-137a391690",I="images-img1",F=["index.html", "data.js", "rig.js", "img1/mini2.webp", "app.js", "installe.js", "zxing.js", "montserrat.woff2", "playfair.woff2", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(["./",...F].map(f=>new Request(f,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>(x.startsWith("coach-")||x.startsWith("images-"))&&x!==V&&x!==I).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
if(/\/img1\/(?!mini)/.test(u.pathname))return e.respondWith(caches.open(I).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok)e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));return r}))));
e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
