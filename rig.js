/* Personnage articulé : on donne hanche, buste, main et pied ; coudes et genoux sont calculés. Vue de côté (s) ou de face (f). */
const UA=26,FA=25,TH=36,SH=36,TO=48,GY=158;
const BENCH=[["r",52,117,92,7],["r",62,124,6,34],["r",130,124,6,34]];
/* pose côté : [hancheX,hancheY,angleBuste,mainX,mainY,piedX,piedY,main2X,main2Y,pied2X,pied2Y] ; pose face : [hancheY,mainX,mainY,piedX,piedY] depuis l'axe */
const MV={
squat:{a:[112,82,-85,120,38,112,152],b:[92,118,-58,121,81,112,152]},
goblet:{a:[112,82,-88,134,54,112,152],b:[92,118,-66,134,92,112,152]},
airsquat:{a:[112,82,-88,118,84,112,152],b:[92,118,-62,164,82,112,152]},
trxsquat:{a:[112,82,-92,152,52,112,152],b:[86,120,-72,150,70,112,152],d:[["s",214,-34]]},
jumpsquat:{a:[92,118,-58,160,96,112,152],b:[112,62,-90,104,66,112,134]},
deadlift:{a:[100,112,-35,139,134,125,152],b:[120,82,-88,126,84,125,152]},
rdl:{a:[120,82,-88,126,84,122,152],b:[98,90,-14,137,126,122,152]},
swing:{a:[98,96,-25,108,114,118,152],b:[118,82,-90,166,42,118,152]},
lunge:{a:[118,86,-90,120,88,146,152,0,0,92,150],b:[116,116,-90,118,118,148,152,0,0,76,150]},
lungehold:{a:[112,114,-90,116,112,148,152,0,0,62,150],b:[122,118,-94,124,116,148,152,0,0,62,150]},
bulgarian:{a:[112,84,-88,114,86,124,152,0,0,62,112],b:[102,114,-78,112,116,124,152,0,0,62,112],d:[["r",34,120,40,7],["r",40,127,5,31],["r",64,127,5,31]]},
stepup:{a:[98,88,-74,110,90,136,112,0,0,96,152],b:[134,46,-90,136,48,136,112,0,0,126,114],d:[["r",112,119,60,39]]},
thrust:{a:[112,138,-150,106,122,158,152],b:[118,110,-180,112,96,158,152],d:[["r",34,117,48,7],["r",40,124,6,34],["r",70,124,6,34]],hip:1},
bridge:{a:[118,146,-180,120,151,158,152],b:[116,120,-210,123,152,158,152]},
legpress:{a:[88,130,-138,92,134,124,96],b:[88,130,-138,92,134,137,80],d:[["l",40,84,84,142],["l",84,142,120,142],["r",74,142,8,16]],plate:1},
legext:{a:[95,100,-100,92,112,131,136],b:[95,100,-100,92,112,165,96],d:[["r",74,108,52,7],["l",80,108,70,52],["r",94,115,7,43]]},
legcurl:{a:[112,104,0,172,130,40,104],b:[112,104,0,172,130,78,68],d:[["r",74,113,110,7],["r",84,120,6,38],["r",166,120,6,38]]},
calf:{a:[118,82,-90,120,84,118,152],b:[118,71,-90,120,73,119,141],tip:1},
bench:{a:[128,108,-180,81,58,166,152],b:[128,108,-180,92,90,166,152],d:BENCH},
incline:{a:[128,112,-145,90,34,166,152],b:[128,112,-145,106,68,166,152],d:[["l",136,122,82,84],["r",104,120,42,7],["r",120,127,7,31]]},
skull:{a:[128,108,-180,80,58,166,152],b:[128,108,-180,57,78,166,152],d:BENCH},
pushup:{a:[116,122,-23,166,152,50,150],b:[121,142,-7,168,152,50,150]},
pushknee:{a:[108,126,-30,164,152,62,136],b:[112,144,-10,166,152,62,136]},
pike:{a:[112,88,35,172,152,76,150],b:[118,90,55,172,152,76,150]},
dips:{a:[116,82,-85,116,84,98,146],b:[110,113,-70,116,84,86,140],d:[["r",60,87,104,5],["r",66,92,5,66],["r",152,92,5,66]]},
benchdip:{a:[108,108,-97,92,110,166,152],b:[112,134,-100,92,110,166,152],d:[["r",44,114,54,7],["r",50,121,6,37],["r",86,121,6,37]]},
pullup:{a:[116,105,-88,120,8,100,150],b:[110,72,-84,120,8,94,118],d:[["r",76,3,88,5]]},
hangknee:{a:[116,105,-88,120,8,108,172],b:[114,105,-86,120,8,146,126],d:[["r",76,3,88,5]]},
pulldown:{a:[110,118,-95,114,20,142,152],b:[110,118,-100,118,68,142,152],d:[["c",116,-36],["r",82,127,48,7],["r",102,134,7,24]]},
cablerow:{a:[90,126,-84,142,84,150,138],b:[90,126,-94,104,100,150,138],d:[["c",232,96],["r",60,135,56,7],["r",84,142,7,16],["r",160,122,6,36]]},
row:{a:[98,90,-20,140,124,118,152],b:[98,90,-20,120,94,118,152]},
row1:{a:[98,90,-14,140,126,112,152,166,116],b:[98,90,-14,116,94,112,152,166,116],d:[["r",138,122,72,7],["r",146,129,6,29],["r",196,129,6,29]]},
trxrow:{a:[114,108,-142,118,49,170,152],b:[128,93,-125,122,47,170,152],d:[["s",196,-34]]},
trxcurl:{a:[114,108,-142,118,49,170,152],b:[128,93,-125,104,38,170,152],d:[["s",196,-34]]},
trxpush:{a:[106,97,-50,176,92,60,152],b:[119,111,-35,176,92,60,152],d:[["s",176,-34]]},
trxplank:{a:[116,118,-12,184,152,46,124],b:[122,108,-2,184,152,60,120],d:[["f",50,-34]]},
ohp:{a:[116,82,-90,130,30,116,152],b:[116,82,-90,118,-15,116,152]},
facepull:{a:[108,82,-94,154,30,112,152],b:[106,82,-96,122,24,112,152],d:[["c",236,24]]},
pushdown:{a:[112,82,-82,139,48,112,152],b:[112,82,-82,125,84,112,152],d:[["c",150,-36]]},
overtri:{a:[116,82,-90,98,18,116,152],b:[116,82,-90,119,-15,116,152]},
curl:{a:[115,82,-90,120,84,115,152],b:[115,82,-90,131,45,115,152]},
plank:{a:[114,137,-11,182,152,46,150],b:[114,134,-10,182,152,46,150]},
climber:{a:[116,122,-23,166,152,50,150,0,0,122,142],b:[116,120,-22,166,152,122,142,0,0,50,150]},
burpee:{a:[116,122,-23,166,152,50,150],b:[112,74,-90,114,-24,112,146]},
run:{a:[118,82,-82,146,52,146,136,98,64,82,134],b:[118,80,-82,98,64,82,134,146,52,146,136]},
legswing:{a:[118,82,-88,150,60,118,152,0,0,74,136],b:[118,82,-92,150,60,118,152,0,0,172,128]},
crunch:{a:[130,146,-180,70,134,166,152],b:[130,146,-150,84,104,166,152]},
legraise:{a:[118,146,-180,120,151,190,145],b:[118,146,-180,120,151,128,76]},
hundred:{a:[118,146,-154,122,136,182,112],b:[118,146,-154,122,126,182,112]},
rollup:{a:[108,146,-180,14,138,180,150],b:[108,146,-62,176,128,180,150]},
singleleg:{a:[118,146,-154,122,112,186,122,0,0,140,116],b:[118,146,-154,122,112,140,116,0,0,186,122]},
superman:{a:[116,148,0,212,150,46,152],b:[116,148,-16,204,112,48,134]},
swim:{a:[116,148,-10,210,136,46,150,208,118,48,134],b:[116,148,-10,208,118,48,134,210,136,46,150]},
cobra:{a:[112,148,-10,160,152,42,152],b:[112,146,-46,152,152,42,152]},
birddog:{a:[100,108,-8,150,152,66,148,150,152,66,148],b:[100,108,-8,150,152,66,148,198,92,30,104]},
catcow:{a:[98,110,-4,148,152,64,148],b:[102,106,-14,148,152,66,148],back:1},
fold:{a:[112,82,-60,130,90,114,152],b:[106,84,58,130,150,114,152]},
child:{a:[86,130,-14,176,150,56,152],b:[80,134,8,176,150,52,152]},
seatfold:{a:[88,148,-88,122,132,158,150],b:[88,148,-42,158,140,158,150]},
fly:{v:"f",a:[80.4,60,38,10,152],b:[80.4,5,50,11,152]},
rear:{v:"f",a:[83,8,86,11,152],b:[83,62,44,11,152]},
lateral:{v:"f",a:[80.4,22,84,10,152],b:[80.4,64,36,11,152]},
jack:{v:"f",a:[80.4,20,84,9,152],b:[85.5,18,-14,36,150]}
};
const P2=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
function ik(a,b,l1,l2,s){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const D=Math.max(Math.abs(l1-l2)+1,Math.min(d,l1+l2-.3)),ux=dx/d,uy=dy/d,m=(D*D+l1*l1-l2*l2)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-m*m))*s;return{j:[a[0]+ux*m+uy*h,a[1]+uy*m-ux*h],e:[a[0]+ux*D,a[1]+uy*D]}}
const LN=(a,b,w,c)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}"/>`;
/* Dessin du corps. Chaque partie est tracée une fois, à plat (x le long de l'os, y vers l'avant), puis posée sur l'os. */
const ART={
 cuisse:"M-3 -9C8 -11.5 22 -8.5 36 -5.6C39.5 -3 39.5 4 36 6C25 10 10 11.5 -2 9C-8 4 -8 -5 -3 -9Z",
 qua:"M5 3C11 11 27 10 35 5C31 1.5 15 -.5 5 3Z",qua2:"M9 4.6C17 7.4 26 7 33 4.4",
 isc:"M5 -9.4C15 -10 26 -8 34.5 -5.2C28 -2 13 -1.6 5 -4Z",isc2:"M9 -6.6C17 -6.6 25 -5.8 31 -4.6",
 short:"M-6 -10.6C2 -12.4 8 -11.6 14 -10.6L13 11C7 11.8 1 11.4 -5 9.8C-9 4 -9 -5 -6 -10.6Z",
 tibia:"M-2 -5.6C4 -10.4 12 -10 20 -5.8C27 -3.5 32 -3 37 -3.2L37 3.2C25 4.4 9 6.4 -1 6C-5.5 3 -5.5 -3 -2 -5.6Z",
 mol:"M1 -6.4C6 -10 13 -9.2 21 -5.2C15 -2 6 -1.6 1 -3Z",mol2:"M5 -6C10 -6.4 14 -5.6 17 -4.6",rotule:"M-3 5.6C-1 7.4 3 7 4 5",
 chaussure:"M-5 -5C-6 0 -7.5 4 -6.5 8L14 8C17 7.4 16 3.6 11.5 2.4C7 1.4 5 -2 4 -5Z",semelle:"M-6.6 6.4L15.4 6.4L15 9L-6.4 9Z",
 bras:"M-4 -6.8C4 -9 16 -7.4 26 -4.6C29.5 -2 29.5 3 26 4.8C18 8.2 8 8 -2 7C-7 3 -8 -3 -4 -6.8Z",
 bic:"M6 1C10 8.6 19 8 25 3.8C19 .2 11 -1 6 1Z",bic2:"M10 3.4C14 5.6 19 5 22 3.4",tri:"M4 -7.6C11 -8.8 19 -6.8 25.5 -4C18 -.4 9 -1 4 -3Z",tri2:"M9 -5.2C14 -5.6 19 -4.6 22 -3.6",
 epa:"M-7 0C-8 -7.4 1 -10 8 -6.6C13 -3.6 15 -.6 12 .8C14 3 9 7.6 3 8C-4 8.4 -7.4 5 -7 0Z",epa2:"M-2 -4C3 -4 7 -2.4 10 -.4M-2 3.4C3 3.4 6 2.4 9 1.4",
 avant:"M-2 -4.7C5 -6.6 13 -5 25 -2.7L25 2.7C15 5.4 6 6.4 -1 4.8C-4.4 2 -4.4 -3 -2 -4.7Z",ava:"M1 -1C6 4.8 13 4.4 19 2.4C13 -1.4 6 -3 1 -1Z",
 main:"M23.5 -2.8C27 -5 33 -4.4 33.6 -.4C34 3.8 28.5 5.2 23.5 2.8Z",doigts:"M28.4 -3.6L28 1.4M31 -3.2L30.6 1.6",
 tronc:"M-6 -9.5C-4 -13.5 4 -13 9 -9.4C16 -6 22 -7.4 30 -11C38 -13.2 46 -11.6 51 -6.4C54 -2 53 4 49 7.4C45 12 37 13.6 31 11.4C24 8.8 14 8 6 8.8C0 9.4 -7 8 -8 2Z",
 fes:"M-9 -5C-9 -11.6 1 -13 8 -9.4C9.6 -5.6 5 -1 0 -1.6C-4 -2 -7 -2.4 -9 -5Z",ceint:"M-8 2C-9 -4 -8 -9 -6 -10.4C-3 -14 4 -13.4 8 -10.4L7 9.4C1 10.4 -7 8.8 -8 2Z",
 pec:"M31.5 11.8C39 13.8 46 11.6 49 7C46.5 1.4 37 .6 32 4Z",pec2:"M35 9.6C39 9.4 43 7.6 45.6 5M35 6.4C38 6 41 5 43 3.6",
 abd:"M7.6 8.8C14 8.2 24 9 30.8 11.4L31 4.4C23 2.6 13 2.6 7.6 4Z",abd2:"M13.4 8.2L13.6 3.4M19.2 8.4L19.4 3.2M25 9.4L25.2 3.4",
 dos:"M19 -6.6C28 -11 38 -13.2 46 -11C49.6 -7 46.6 -2.4 41 -1.4C33 -.4 25 -2 19 -6.6Z",dos2:"M26 -6.4C32 -8 39 -8.6 45 -7.4M29 -3.8C34 -4.6 39 -4.8 43 -4.6",
 lom:"M6 -10.6C12 -7.4 17 -6.6 23 -7.8C21 -3.4 12 -2.8 6 -4.6Z",
 cou:"M-3 -7C4 -7.4 9 -6 15 -5.6L15 5C9 5 4 5.4 -2 7Z",
 tete:"M13 -5.4C13.6 -8 15 -8.4 17 -9C18 -12.4 28 -13 33.6 -8C38.4 -2 37.6 6 33.4 9.2L29.6 9.8C28.4 10.4 27 11.4 25.4 12.3C24 12.7 23.6 11.4 23.4 10.6L22 11.2L21 10.4L19.8 10.8C18 10.8 16.4 11 15 9.4C13.6 7.4 14.4 4 14.6 2Z",
 court:"M19 -9.2C18.6 -13 29 -14.4 35 -8.8C41 -2.6 39.6 7 33.6 10C33.4 6 32 4 29 3.2L25.6 2C27 -1.6 24 -3.4 21 -4.4Z",
 longue:"M31 -11C33 -19 22 -21 10 -17C15 -16 20 -14 24 -9Z"
};
/* pose une partie : origine o, direction d, avant f */
const M=(o,d,f,h)=>`<g transform="matrix(${[d[0],d[1],f[0],f[1],o[0],o[1]].map(v=>+v.toFixed(3)).join(" ")})">${h}</g>`;
const F=(k,c)=>`<path d="${ART[k]}" fill="${c}"/>`,TR=k=>`<path class="fib" d="${ART[k]}"/>`;
const has=(e,m)=>e.mus.includes(m),GEAR="#5e5e5e",IRON="#d6d6d6",HOT="var(--accent)";
/* muscle : allumé s'il travaille, sinon simple relief */
const mu=(e,m,far,line)=>!far&&has(e,m)?`<path class="hot" d="${ART[m]}" fill="url(#${e.mus[0]===m?"hot":"hot2"})"/>`+(line&&ART[line]?TR(line):""):`<path class="rel" d="${ART[m]}"/>`;
const vec=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y)||1;return[x/d,y/d]},nor=v=>{const d=Math.hypot(...v)||1;return[v[0]/d,v[1]/d]};
function gearAt(h,p){if(p==="bar")return`<circle cx="${h[0]}" cy="${h[1]}" r="18" fill="url(#fonte)" stroke="#0a0a0a"/><circle cx="${h[0]}" cy="${h[1]}" r="13.5" fill="none" stroke="#5a5a5a" stroke-width="1.4"/><circle cx="${h[0]}" cy="${h[1]}" r="6" fill="#1a1a1a" stroke="#777"/><circle cx="${h[0]}" cy="${h[1]}" r="3" fill="${IRON}"/>`;
 if(p==="db")return`<rect x="${h[0]-7}" y="${h[1]-2}" width="14" height="4" fill="${IRON}"/>${[-13,-9,6,10].map((x,i)=>`<rect x="${h[0]+x}" y="${h[1]-(i%3?7:5.5)}" width="3.6" height="${i%3?14:11}" rx="1.4" fill="url(#fonte)" stroke="#8a8a8a" stroke-width=".7"/>`).join("")}`;
 if(p==="kb")return`<path d="M${h[0]-6} ${h[1]+8}C${h[0]-8} ${h[1]-3} ${h[0]+8} ${h[1]-3} ${h[0]+6} ${h[1]+8}" fill="none" stroke="#9a9a9a" stroke-width="3"/><circle cx="${h[0]}" cy="${h[1]+14}" r="9.5" fill="url(#fonte)" stroke="#8a8a8a" stroke-width=".8"/>`;return""}
function jambe(e,hip,f,far,m,k){const L=ik(hip,f,TH,SH,k||1),d1=vec(hip,L.j),d2=vec(L.j,L.e),f1=k===-1?[-d1[1],d1[0]]:[d1[1],-d1[0]],f2=k===-1?[-d2[1],d2[0]]:[d2[1],-d2[0]],c=far?"url(#skf)":"url(#sk)";
 let toe=f2;if(m.v==="f")toe=nor([k*.75,.35]);else if(m.tip)toe=vec(L.e,[L.e[0]+12,GY-3]);else if(L.e[1]>=146&&f2[0]>0){const w=Math.max(0,Math.min(1,(Math.abs(d2[1])-.45)/.25));toe=nor([f2[0]*(1-w)+w,f2[1]*(1-w)])}
 const sole=m.v==="f"?[0,1]:toe[0]*d2[1]-toe[1]*d2[0]>=0?[-toe[1],toe[0]]:[toe[1],-toe[0]];
 return M(L.e,toe,sole,`<g${m.v==="f"?' transform="scale(.62 1)"':""}>${F("chaussure",far?"#2c2c2c":"#ededed")}${F("semelle",far?"#1d1d1d":HOT)}</g>`)
 +M(L.j,d2,f2,F("tibia",c)+mu(e,"mol",far,"mol2"))+M(hip,d1,f1,F("cuisse",c)+F("short",far?"#101010":"url(#tissu)")+mu(e,"qua",far,"qua2")+mu(e,"isc",far,"isc2"))+(far?"":M(L.j,d2,f2,`<path class="rel" d="${ART.rotule}"/>`)+(m.plate?LN([L.e[0]+22,L.e[1]+16],[L.e[0]-6,L.e[1]-26],8,IRON):""))}
function brasD(e,sh,h,far,k){const A=ik(sh,h,UA,FA,k||-1),d1=vec(sh,A.j),d2=vec(A.j,A.e),s=k===1?-1:1,f1=[d1[1]*s,-d1[0]*s],f2=[d2[1]*s,-d2[0]*s],c=far?"url(#skf)":"url(#sk)";
 return{e:A.e,s:M(A.j,d2,f2,F("main",c)+(far?"":`<path class="rel" d="${ART.doigts}"/>`)+F("avant",c)+(!far&&has(e,"ava")?mu(e,"ava"):""))+M(sh,d1,f1,F("bras",c)+mu(e,"tri",far,"tri2")+mu(e,"bic",far,"bic2")+(far?"":F("epa",c)+mu(e,"epa",far,"epa2")))}}
const coiffe=()=>document.documentElement.dataset.coiffe||"court";
function figure(e,t){const m=MV[e.mv],n=m.a.map((v,i)=>v+((m.b[i]??v)-v)*t);let o="";
 for(const s of m.d||[])if(s[0]==="r")o+=`<rect x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="2" fill="${s[3]>s[4]?"url(#cuir)":GEAR}"/>`;else if(s[0]==="l")o+=LN([s[1],s[2]],[s[3],s[4]],7,GEAR);
 if(m.v==="f"){const[hy,hx,hyy,fx,fy]=n,cx=120,y=v=>(hy+v).toFixed(1),H=has(e,"pec")?"url(#hot)":0;let g="",ar="";
  for(const k of[-1,1])o+=jambe(e,[cx+k*7,hy],[cx+k*fx,fy],0,m,k);
  for(const k of[-1,1]){const A=brasD(e,[cx+k*17,hy-TO+4],[cx+k*hx,hyy],0,-k);ar+=A.s;g+=gearAt(A.e.map(v=>+v.toFixed(1)),e.prop)}
  const T=(d,c)=>`<path d="${d}" fill="${c}"/>`,sym=(d,cl,c)=>[-1,1].map(k=>`<path transform="translate(${cx} ${hy.toFixed(1)}) scale(${k} 1)" d="${d}" ${cl?`class="${cl}"`:""} ${c?`fill="${c}"`:""}/>`).join("");
  o+=`<path d="M${cx-5.5} ${y(-60)}h11v12h-11z" fill="url(#skn)"/>`+sym("M0 5L13 5C13.5 -4 10.6 -12 11 -18C13 -28 17.6 -36 19 -44C16 -50 7 -51 0 -52Z","","url(#skv)");
  o+=sym("M0 -46C7 -48.6 15 -47 17 -41C16 -33 7 -30.6 .8 -33.6Z",H?"hot":"rel",H||"")+sym("M.8 -29.6H6.4V-24H.8ZM.8 -22.6H6.4V-17H.8ZM.8 -15.6H6V-9H.8Z",has(e,"abd")?"hot":"rel",has(e,"abd")?"url(#hot)":"")+(has(e,"dos")?sym("M5 -52C11 -51 16 -49.4 18.6 -45.6C13 -46.6 9 -48 5 -50Z","hot","url(#hot2)"):"");
  o+=T(`M${cx-13.4} ${y(-7)}H${cx+13.4}L${cx+15} ${y(9)}C${cx+8} ${y(11)} ${cx+3} ${y(9)} ${cx} ${y(7)}C${cx-3} ${y(9)} ${cx-8} ${y(11)} ${cx-15} ${y(9)}Z`,"#242424")+`<path d="M${cx-13.4} ${y(-6)}H${cx+13.4}" stroke="var(--accent)" stroke-width="1.6"/>`;
  const hc=coiffe();if(hc==="longue")o+=`<ellipse cx="${cx}" cy="${y(-67)}" rx="12.4" ry="15" fill="var(--chev)"/>`;
  o+=`<path d="M${cx-9} ${y(-74)}C${cx-9} ${y(-86)} ${cx+9} ${y(-86)} ${cx+9} ${y(-74)}C${cx+9} ${y(-66)} ${cx+5} ${y(-59)} ${cx} ${y(-58.6)}C${cx-5} ${y(-59)} ${cx-9} ${y(-66)} ${cx-9} ${y(-74)}Z" fill="url(#skn)"/><path d="M${cx-5.6} ${y(-72)}h3.4M${cx+2.2} ${y(-72)}h3.4" stroke="#241a14" stroke-width="1.7"/><path class="rel2" d="M${cx} ${y(-71)}L${cx-1.2} ${y(-67)}H${cx+1}M${cx-2.6} ${y(-63.6)}H${cx+2.6}"/>`+(hc==="rase"?"":`<path d="M${cx-9.6} ${y(-73)}C${cx-11} ${y(-88)} ${cx+11} ${y(-88)} ${cx+9.6} ${y(-73)}C${cx+8} ${y(-79)} ${cx+3} ${y(-79.6)} ${cx-2} ${y(-79)}C${cx-6} ${y(-79)} ${cx-8} ${y(-77)} ${cx-9.6} ${y(-73)}Z" fill="var(--chev)"/>`);
  return o+ar+g}
 const hip=[n[0],n[1]],an=n[2]*Math.PI/180,u=[Math.cos(an),Math.sin(an)],uf=[-u[1],u[0]],sh=[hip[0]+u[0]*TO,hip[1]+u[1]*TO],hand=[n[3],n[4]],foot=[n[5],n[6]];
 const h2=m.a[7]?[n[7],n[8]]:[hand[0]+4,hand[1]-1],f2=m.a[9]?[n[9],n[10]]:[foot[0]+6,foot[1]-1],s1=[sh[0]-u[0]*2,sh[1]-u[1]*2];
 o+=brasD(e,s1,h2,1).s+jambe(e,hip,f2,1,m);
 /* la tête se redresse un peu quand le buste penche */
 const a=n[2],red=a>-90&&a<25?(-90-a)*.3*Math.min(1,(25-a)/25):0,ha=(a+red)*Math.PI/180,hu=[Math.cos(ha),Math.sin(ha)],hf=[-hu[1],hu[0]],hc=coiffe();
 o+=M(sh,hu,hf,F("cou","url(#skf)")+(hc==="longue"?F("longue","var(--chev)"):"")+F("tete","url(#sk)")+(hc==="rase"?"":F("court","var(--chev)"))+`<path class="rel2" d="M27.6 7.2L27.4 9M22 8.6L21.8 10.6M23.4 -1.6C26 -2.6 27 .4 24.6 1L22.6 .2"/><path d="M29.4 6.4L29.2 9.4" stroke="#241a14" stroke-width="1.3"/>`);
 o+=M(hip,u,uf,F("tronc","url(#sk)")+mu(e,"lom",0)+mu(e,"dos",0,"dos2")+mu(e,"abd",0,"abd2")+(has(e,"abd")?"":`<path class="rel2" d="${ART.abd2}"/>`)+mu(e,"pec",0,"pec2")+F("ceint","url(#tissu)")+`<path d="M8 -10.2C8.6 -4 8 4 7 9.2" fill="none" stroke="var(--accent)" stroke-width="1.6"/>`);
 const near=jambe(e,hip,foot,0,m)+(has(e,"fes")?M(hip,u,uf,mu(e,"fes",0)):""),B=brasD(e,s1,hand,0),H=B.e.map(v=>+v.toFixed(1));let rope="";
 for(const s of m.d||[]){if(s[0]==="c")rope+=LN([s[1],s[2]],H,1.6,IRON);if(s[0]==="s")rope+=LN([s[1],s[2]],H,2.6,HOT);if(s[0]==="f")rope+=LN([s[1],s[2]],foot,2.6,HOT)}
 const g=m.hip?gearAt([+hip[0].toFixed(1),+(hip[1]-20).toFixed(1)],e.prop):gearAt(H,e.prop);
 return o+near+rope+(e.prop==="bar"?g+B.s:B.s+g)}
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${[["sk","--p1","--p2","--p3"],["skf","--f1","--f1","--f2"]].map(([i,a,b,c])=>`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-11" y2="11"><stop style="stop-color:var(${a})"/><stop offset=".5" style="stop-color:var(${b})"/><stop offset="1" style="stop-color:var(${c})"/></linearGradient>`).join("")}<linearGradient id="skv" x1="1" x2="0"><stop style="stop-color:var(--p1)"/><stop offset=".6" style="stop-color:var(--p2)"/><stop offset="1" style="stop-color:var(--p3)"/></linearGradient><linearGradient id="skn"><stop style="stop-color:var(--p1)"/><stop offset=".45" style="stop-color:var(--p3)"/><stop offset="1" style="stop-color:var(--p2)"/></linearGradient><linearGradient id="hot" x2="0" y2="1"><stop stop-color="#c90a16"/><stop offset="1" stop-color="#ff5257"/></linearGradient><linearGradient id="hot2" x2="0" y2="1"><stop stop-color="#8d1019"/><stop offset="1" stop-color="#c4353b"/></linearGradient><linearGradient id="tissu" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="-12" y2="12"><stop stop-color="#141414"/><stop offset="1" stop-color="#3a3a3a"/></linearGradient><linearGradient id="cuir" x2="0" y2="1"><stop stop-color="#4b4b4b"/><stop offset="1" stop-color="#262626"/></linearGradient><radialGradient id="fonte" cx=".35" cy=".3"><stop stop-color="#5c5c5c"/><stop offset="1" stop-color="#1e1e1e"/></radialGradient></defs></svg>`);
/* cadrage serré autour du mouvement, même format pour tous */
const BOX={};function cadre(e){if(BOX[e.mv])return BOX[e.mv];const m=MV[e.mv],X=[],Y=[164],p=(x,y,q=12)=>{X.push(x-q,x+q);Y.push(y-q)};
 for(const n of[m.a,m.b])if(m.v==="f"){p(120+n[1],n[2],20);p(120-n[1],n[2],20);p(120,n[0]-TO-24)}else{const a=n[2]*Math.PI/180;p(n[0],n[1],14);p(n[0]+Math.cos(a)*(TO+30),n[1]+Math.sin(a)*(TO+30),14);p(n[3],n[4],20);p(n[5],n[6],16);if(m.a[7])p(n[7],n[8]);if(m.a[9])p(n[9],n[10],16)}
 for(const s of m.d||[])if(s[0]==="r")X.push(s[1]-3,s[1]+s[3]+3);
 const x0=Math.min(...X),x1=Math.max(...X),y1=168,y0=Math.min(...Y),k=240/204,h=Math.max(y1-y0,(x1-x0)/k,132),w=h*k;return BOX[e.mv]=[(x0+x1-w)/2,y1-h,w,h].map(v=>v.toFixed(1)).join(" ")}
const FIGS=new Map();/* les figures fixes ne sont dessinées qu'une fois */
const svgFig=(e,t,live)=>{const k=live?"":e.id+t+coiffe();let h=k&&FIGS.get(k);if(!h){h=dessinFig(e,t,live);if(k)FIGS.set(k,h)}return h};
const dessinFig=(e,t,live)=>`<svg class="fig" viewBox="${cadre(e)}" stroke-linecap="round" role="img" aria-label="Démonstration : ${e.nom}"${live?` data-fig="${e.id}"`:""}><line x1="-60" x2="300" y1="162" y2="162" stroke="#3a3a3a" stroke-width="2"/><ellipse cx="120" cy="162" rx="78" ry="3" fill="#000" opacity=".35"/><g>${figure(e,t)}</g></svg>`;
const CALM=matchMedia("(prefers-reduced-motion: reduce)").matches;let lastF=0;
function animate(ts){if(ts-lastF>32){lastF=ts;const t=(1-Math.cos(ts/2600*2*Math.PI))/2;const id=i=>document.getElementById(i),ou=!id("shade").hidden?id("sheet"):!id("play").hidden?id("play"):document;/* seul l'écran visible est animé */for(const s of ou.querySelectorAll("svg[data-fig]")){const r=s.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)s.lastElementChild.innerHTML=figure(XID[s.dataset.fig],t)}}requestAnimationFrame(animate)}
if(!CALM)requestAnimationFrame(animate);
