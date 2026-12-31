/* Installe l'appli, puis cherche une nouvelle version à chaque retour. Elle s'applique quand rien n'est en cours. */
if("serviceWorker"in navigator){const w=navigator.serviceWorker,avait=!!w.controller,q=s=>document.querySelector(s);let prete=false;
const maj=()=>{if(prete&&q("#play").hidden&&q("#shade").hidden&&!document.activeElement?.matches("input,select,textarea"))location.reload()};
w.addEventListener("controllerchange",()=>{if(avait){prete=true;maj()}});
/* appli installée : range toutes les animations sur le téléphone, une par une, pour la salle sans réseau */
if(navigator.standalone||matchMedia("(display-mode: standalone)").matches)w.ready.then(()=>setTimeout(async()=>{for(const e of EX)try{await fetch(IMG+e.id+".webp")}catch{return}},5000));
w.register("sw.js",{updateViaCache:"none"}).then(r=>document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")prete?maj():r?.update().catch(()=>{})})).catch(()=>{})}
