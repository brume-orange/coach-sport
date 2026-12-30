/* Installe l'appli, puis cherche une nouvelle version à chaque retour. Elle s'applique quand rien n'est en cours. */
if("serviceWorker"in navigator){const w=navigator.serviceWorker,avait=!!w.controller,q=s=>document.querySelector(s);let prete=false;
const maj=()=>{if(prete&&q("#play").hidden&&q("#shade").hidden&&!document.activeElement?.matches("input,select,textarea"))location.reload()};
w.addEventListener("controllerchange",()=>{if(avait){prete=true;maj()}});
w.register("sw.js",{updateViaCache:"none"}).then(r=>document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")prete?maj():r?.update().catch(()=>{})})).catch(()=>{})}
