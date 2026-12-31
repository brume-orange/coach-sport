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
/* Dessin du corps, façon pochoir : peau beige mate avec un léger volume, contours fins, fibres sur les muscles, cheveux, short et chaussures noirs, muscles travaillés en rouge.
   Chaque partie est tracée à plat (x le long de l'os, y vers l'avant), puis posée sur l'os. */
const ART={
 cuisse:"M-6 -11C4 -13.6 20 -12.4 30 -8C36 -6.6 40.4 -6 41 -2C41.5 3 40 6.8 36 7.2C30 10.4 21 14 10 13.2C2 12.6 -6 12 -9 8C-12 2 -11 -8 -6 -11Z",
 qua:"M12 3C15 .6 27 -.6 35 1.4C37 4 34 6.4 30 8.2C24 11.6 17 12.4 12 11.8C10.4 9 10.4 6 12 3Z",
 isc:"M12 -10.8C19 -11.4 26 -9.4 33.4 -5.8C35 -3.6 30 -2 24 -2C18 -2 13 -3.4 11.6 -5.4C11 -7.4 11 -9.4 12 -10.8Z",
 tibia:"M-3 -6C2 -9.6 7 -12.2 13 -11.2C20 -9.8 24 -5.2 30 -4.2C33 -3.7 36 -3.8 38 -3.6L38 3.6C30 4 22 6.2 12 6.8C6 7.2 0 7.6 -3 6.4C-6 3 -6 -3 -3 -6Z",
 mol:"M2 -7.6C6 -10.4 10 -11 14 -10C19 -8.6 22 -5.6 25.4 -4C20 -1.6 8 -1 2 -3Z",
 short:"M-6 -11.2C0 -12.8 5 -13.2 10.5 -13C13 -5 13 5 10.5 13.3C2 12.8 -6 12.2 -9 8C-12 2 -11 -8 -6 -11.2Z",
 ceint:"M-7 -10.6C-3 -13.2 3 -11.6 8.6 -9.8C6.5 -4 6.5 5 8.6 11.8C2 11.6 -6 10.8 -9 6.2C-11.2 0 -11 -7 -7 -10.6Z",
 chaussure:"M-6 -4.4C-6.4 0 -8.4 4 -7.4 9L16 9C18.4 8 17 4 12.6 2.6C8 1.4 5.4 -1.6 4.4 -4.4Z",
 bras:"M-4 -8C4 -10.2 14 -10.8 21 -7.8C25 -6 29 -5 29.5 -1C29.6 3 28 5 25 5.6C21 9.2 14 10.6 8 9C3 7.8 -3 8 -6 5C-9 0 -8 -6 -4 -8Z",
 bic:"M8 1.4C13 -.6 20 -.2 26 2.2C27 4 24 5.4 21.4 6.8C17 9.4 12 9.4 8.4 8.2C6.6 6 6.6 3 8 1.4Z",
 tri:"M7 -8.8C13 -9.8 18 -8.8 22 -6.6C25 -5.2 27 -3.6 26.4 -2C20 -1.4 13 -1.6 7.4 -3C6 -5 6 -7.4 7 -8.8Z",
 epa:"M-8 1C-9 -7 -1 -11 6 -9C12 -7.4 17 -3 20 .6C16 4.6 9 9.4 2 9.6C-4 9.6 -7.4 6 -8 1Z",
 avant:"M-3 -5.4C3 -8.2 11 -7.6 18 -4.8C22 -3.4 25 -3 27 -2.8L27 2.9C22 3.4 17 5.8 11 7.4C5 8.6 -1 7.8 -4 4.8C-6 1 -6 -3.6 -3 -5.4Z",
 ava:"M1 1C6 -.6 14 -.6 21 1C18 3.4 13 5 9.4 5.8C5 6.4 1.4 5.8 0 4C-.4 2.8 0 1.6 1 1Z",
 main:"M22.5 -3.2C26 -6.2 33 -5.8 34.6 -1.6C35.6 3 31.6 6.2 27 5.6C24.6 5.2 23 3.8 22.5 3Z",
 tronc:"M-7 -10.4C-3 -13 5 -11 11 -9C19 -9 27 -13.4 36 -14.6C43 -15.2 50 -12 53 -6C56 0 55 11 51 15.4C47 20.4 38 22 32 19.4C26 16 18 12.4 8 11.6C2 11.4 -6 10.6 -9 6C-11 0 -11 -7 -7 -10.4Z",
 fes:"M-9 -4.6C-9.6 -11 -2 -12.4 5 -10.4C8.4 -8 6.4 -2 1 -.8C-4 0 -8.4 -1 -9 -4.6Z",
 pec:"M33.4 13.6C30 8 32 1 39 -1C46 -1.6 51 3 51.4 8C50.6 12 47 15 42.6 15.2C39 15.6 35.4 15.4 33.4 13.6Z",
 pecb:"M34.4 16.2C38 17.4 43 17.2 48.6 15.2C46 19.4 38.4 20.6 34 18.2Z",
 abd:"M8.6 10.6C16 11 23 13 29.6 15.8C32 12 31.6 8 30 4.6C22 2 14 1.8 8.6 3C7.6 5.4 7.6 8 8.6 10.6Z",
 dos:"M14 -8C22 -9.4 28 -13 36 -14.2C42 -14.6 47 -12 49 -8.6C46 -5 40 -4 34 -3.6C26 -3 19 -4 14 -8Z",
 lom:"M4 -10.4C9 -9 14 -8 19 -8.4C24 -7 24 -4.4 20 -3.6C14 -2.8 8 -3.2 4.4 -4.6C3 -6.4 3 -8.8 4 -10.4Z",
 cou:"M-8 -11.4C2 -11 8 -7.8 17 -7.4L18 4.6C11 4.8 4 7 -5 11Z",
 tete:"M9 -7C14 -7 18 -7.4 21 -8.6C26 -11 34 -10.2 37 -4.6C39 0 38.4 6 35.4 8.8C34 9.9 32.4 10.2 31.2 10.5C30.2 10.6 29.6 10.1 28.8 9.9C27.4 10.5 25.9 11.4 24.7 12.2C23.9 12.8 23.1 12.5 22.9 11.7C22.8 11 22.6 10.4 22 10.1C21.5 10.2 21 10.7 20.5 10.7C20 10.6 19.8 10 19.6 9.7C19.3 10.1 18.9 10.4 18.5 10.2C18 9.9 17.9 9.2 17.3 9.1C16.7 9.2 16.2 10.3 15.2 10.3C13.8 10.2 13 8.8 13.2 7C13.6 5 14.6 2 15.4 -.5L9 1Z",
 court:"M19 -7.9C25 -11.4 35 -12 39.4 -6C41.8 -2.4 43 4 41.6 9.4C41 11.4 38.4 11.6 36 9.9C34.8 9.1 33.6 8.4 33 7.6C32.6 5 31.8 3 30 1.6C28.4 1.4 26.4 1 24.2 .3L24.6 -.8C27.4 -.4 29.2 -1.2 29.4 -3.2C29.4 -5.6 27.4 -6.8 25 -6.4C23 -6.2 21 -7 19 -7.9Z",
 lisse:"M19 -7.9C25 -11.2 34 -11 37.8 -5.4C40 -1 39.6 5.6 36.8 8.4C35.6 9.2 34 8.6 33 7.6C32.6 5 31.8 3 30 1.6C28.4 1.4 26.4 1 24.2 .3L24.6 -.8C27.4 -.4 29.2 -1.2 29.4 -3.2C29.4 -5.6 27.4 -6.8 25 -6.4C23 -6.2 21 -7 19 -7.9Z",
 longue:"M36.5 -6.5C37.4 -13 32 -17.5 24 -18C15 -18.6 8 -16 3 -18.4C4 -13.6 10 -11.6 16 -12C22 -12.4 27 -11.6 30 -9Z"
};
/* trait effilé, comme un coup de plume : départ, courbure, arrivée, épaisseur au milieu */
const TRAIT=(x0,y0,cx,cy,x1,y1,w)=>{const d=Math.hypot(x1-x0,y1-y0)||1,a=-(y1-y0)/d*w,b=(x1-x0)/d*w;return`M${x0} ${y0}Q${+(cx+a).toFixed(2)} ${+(cy+b).toFixed(2)} ${x1} ${y1}Q${+(cx-a).toFixed(2)} ${+(cy-b).toFixed(2)} ${x0} ${y0}Z`};
const TR=Object.fromEntries(Object.entries({
 cuisse:[[13,9,25,10,34,4,1.3],[11,-1,23,-3,35,.4,1.2],[13,-8.6,22,-9.4,31,-5.6,1]],
 tibia:[[4,-8.2,15,-10.6,24,-4.4,1.2],[4,-1,15,-3.4,27,-1,1.1],[12,4.4,20,4.4,30,1.8,.9]],
 rotule:[[-3,2,3.4,.6,4,6.4,1.2]],
 bras:[[9,6.2,17,9,23.4,4.4,1.2],[8,-.8,17,-2.6,27,.4,1.2],[8.4,-7,15,-8.8,23,-5,1]],
 epa:[[4,-9.4,14,-7.4,20,.6,1.5],[20,.6,13,8,3,9.6,1.5],[-4,-4,3,-7.4,10,-3.4,1]],
 avant:[[2,5.2,11,7,20,2.4,1.1],[2,-3.6,10,-6,19,-2.4,1]],
 main:[[28,-3.6,29.4,-.4,28,2.6,1],[31,-3.4,32.4,-.4,31,2.6,.9]],
 pec:[[50,-1,29,0,32.6,15.2,1.9],[50.6,13.6,42,18,33.4,15.4,1.3]],
 abd:[[31,13,19,9,8,9.6,1.3],[26,4.6,23.4,8,25.8,11.2,1.4],[19.8,3.6,17.2,6.6,19.4,9.4,1.4],[13.6,3.4,11.2,6,13.4,8.8,1.3],[26,12.6,24.4,14,25,15.4,.8],[19.6,10.8,18,12,18.8,12.8,.8]],
 fla:[[29,-1.6,24.6,-1,22.6,2,1.2],[25,-3.8,20,-3,17.6,.4,1.2],[20,-5.2,15.4,-4,13,-.8,1.1]],
 dos:[[46,-10.6,31,-11.6,17,-7,1.4],[44,-6.6,34,-5.6,27,-5.6,1.1]],
 taille:[[8.6,-9.6,5,0,8.6,11.6,1.5]],
 fes:[[4,-8.6,-6,-9.4,-7,-3,1.2]],
 cou:[[17,-3.4,8,-1.4,1,4.6,1.5],[13,-6.2,6,-6.4,-1,-8.6,1]],
 tete:[[17.4,-3,14.6,1,15.4,6.6,1],[22.8,-2.4,25.4,-6.6,28,-3.6,.8],[28,-3.6,29,-1.2,26.2,-1.4,.6],[24.2,-2.8,26,-4.4,26.8,-3,.35],[30,9,31.4,6.4,29.8,4.4,.55],[27.9,8.4,28.8,6.8,27.5,5.2,.5],[19.7,9.6,19.8,8.6,19.2,7.6,.3]],
 court:[[39.8,9,41.4,0,36,-7,.9],[37.4,6.6,37.8,0,33,-6.4,.55]],
 lisse:[[36.4,5.6,38,0,35.4,-6,.7],[33,3,34,-2,31.6,-7,.55]],
 longue:[[34,-10,31,-15.4,20,-15.4,.9],[22,-14,14,-13.6,7,-15.8,.6]]
}).map(([k,v])=>[k,v.map(l=>TRAIT(...l)).join("")]));
/* pose une partie : origine o, direction d, avant f */
const M=(o,d,f,h)=>`<g transform="matrix(${[d[0],d[1],f[0],f[1],o[0],o[1]].map(v=>+v.toFixed(3)).join(" ")})">${h}</g>`;
const F=k=>`<path d="${ART[k]}"/>`,T=k=>`<path class="tr" d="${TR[k]}"/>`,N=k=>`<path class="no" d="${ART[k]}"/>`,K=(k,c)=>`<path class="${c}" d="${ART[k]}"/>`,C=k=>`<path class="tr cl" d="${TR[k]}"/>`;/* N : pièce noire, C : trait clair posé dessus */
/* un membre : d'abord le contour clair de toutes ses parties, puis l'aplat, puis les détails ; ainsi aucune coupure aux articulations */
const membre=(P,far)=>`<g class="ct">${P.map(p=>M(p[0],p[1],p[2],p[3])).join("")}</g><g class="${far?"loin":"co"}">${P.map(p=>M(p[0],p[1],p[2],p[3])).join("")}</g>`+P.map(p=>p[4]?M(p[0],p[1],p[2],p[4]):"").join("");
const has=(e,m)=>e.mus.includes(m),GEAR="#85868a",IRON="#6b6c70",HOT="var(--btn)";
/* muscle qui travaille : rouge, plus vif pour le principal */
const mu=(e,m,d)=>has(e,m)?rouge(ART[d||m],e.mus[0]===m,m==="pec"):"";
/* rouge en volume, puis fibres par-dessus */
const rouge=(d,un,v)=>`<path class="${un?"hot":"hot b"}" d="${d}"/><path class="${v?"fi v":"fi"}" d="${d}"/>`;
const vec=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y)||1;return[x/d,y/d]},nor=v=>{const d=Math.hypot(...v)||1;return[v[0]/d,v[1]/d]};
function gearAt(h,p){const g=s=>`<g class="fo" transform="translate(${h[0]} ${h[1]})">${s}</g>`;
 if(p==="bar")return g(`<circle r="18"/><path class="tr cl" d="${TRAIT(-13.6,3,-14,-13,3,-13.6,1.5)}${TRAIT(13.6,-3,14,13,-3,13.6,1.2)}"/><circle class="an" r="6.4"/><circle class="an" r="2.4"/>`);
 if(p==="db")return g(`<path d="M-6 -2.2H6V2.2H-6Z"/><circle cx="-10.5" r="8"/><circle cx="10.5" r="8"/><path class="tr cl" d="${TRAIT(-15.6,1.6,-15.4,-5.4,-9,-5.4,1.2)}${TRAIT(5.4,1.6,5.6,-5.4,12,-5.4,1.2)}"/>`);
 if(p==="kb")return g(`<path class="anse" d="M-6 8C-8 -3 8 -3 6 8"/><circle cy="14" r="10"/><path class="tr cl" d="${TRAIT(-6.6,15.4,-6.6,7.6,1,7.4,1.3)}"/>`);return""}
function jambe(e,hip,f,far,m,k){const L=ik(hip,f,TH,SH,k||1),d1=vec(hip,L.j),d2=vec(L.j,L.e),f1=k===-1?[-d1[1],d1[0]]:[d1[1],-d1[0]],f2=k===-1?[-d2[1],d2[0]]:[d2[1],-d2[0]];
 let toe=f2;if(m.v==="f")toe=nor([k*.75,.35]);else if(m.tip)toe=vec(L.e,[L.e[0]+12,GY-3]);else if(L.e[1]>=146&&f2[0]>0){const w=Math.max(0,Math.min(1,(Math.abs(d2[1])-.45)/.25));toe=nor([f2[0]*(1-w)+w,f2[1]*(1-w)])}
 const sole=m.v==="f"?[0,1]:toe[0]*d2[1]-toe[1]*d2[0]>=0?[-toe[1],toe[0]]:[toe[1],-toe[0]],pied=h=>m.v==="f"?`<g transform="scale(.66 1)">${h}</g>`:h;
 return membre([[L.e,toe,sole,pied(N("chaussure")),pied(`<path class="tr cl" d="M-7 5.6L15.6 5.6L16 6.7L-7.2 6.7Z"/>`)],[L.j,d2,f2,F("tibia"),(far?"":mu(e,"mol"))+T("tibia")+T("rotule")],[hip,d1,f1,F("cuisse")+N("short"),(far?"":mu(e,"qua")+mu(e,"isc"))+T("cuisse")]],far)
 +(!far&&m.plate?LN([L.e[0]+22,L.e[1]+16],[L.e[0]-6,L.e[1]-26],8,IRON):"")}
function brasD(e,sh,h,far,k){const A=ik(sh,h,UA,FA,k||-1),d1=vec(sh,A.j),d2=vec(A.j,A.e),s=k===1?-1:1,f1=[d1[1]*s,-d1[0]*s],f2=[d2[1]*s,-d2[0]*s];
 return{e:A.e,s:membre([[A.j,d2,f2,F("main")+F("avant"),(far?"":mu(e,"ava"))+T("avant")+T("main")],[sh,d1,f1,F("bras")+F("epa"),(far?"":mu(e,"tri")+mu(e,"bic"))+T("bras")+(far?"":mu(e,"epa"))+T("epa")]],far)}}
const coiffe=()=>document.documentElement.dataset.coiffe||"court";
const TF="M0 7L13 7C13.4 -3 10.8 -11 12 -19C14 -28 20.6 -34 22 -43C20 -50 8 -52 6 -57L6 -60L0 -60Z";
const DF={pec:"M1.2 -46C7 -49.6 16 -48.6 19 -42C18.4 -34.4 9 -30.6 1.6 -33.4Z",abd:"M1 -29.8C4 -30.8 7.6 -29.8 8.4 -27.6C8.6 -21 8.2 -14 6.6 -7H1Z",dos:"M5 -54C10 -51 16 -50 19.4 -46C14 -47 8 -48 3 -48Z"};
const LF={pec:TRAIT(19.6,-42,14,-28,1.4,-32.4,1.8)+TRAIT(4,-47.4,11,-49.6,17,-45,1),abd:TRAIT(8.4,-24.6,4.6,-21.6,1.2,-23.6,1.3)+TRAIT(8.2,-18.4,4.6,-15.4,1.2,-17.4,1.3)+TRAIT(7.6,-12,4.4,-9.4,1.2,-11.2,1.2),fla:TRAIT(17,-32,11,-29,10.6,-24,1.2)+TRAIT(14,-26,10.6,-22,10.4,-17,1.1)+TRAIT(12.4,-11,10,-5,5,-2,1.2)};
/* tête de profil, dans les deux vues : [aplat, détails] */
const tete=c=>{const k=c==="rase"?[]:c==="longue"?["lisse","longue"]:["court"];return[F("cou")+K("tete","ph")+k.map(N).join(""),T("cou")+T("tete")+`<ellipse class="oe" cx="27.3" cy="7.3" rx=".85" ry=".6"/>`+k.map(C).join("")]};
function figure(e,t){const m=MV[e.mv],n=m.a.map((v,i)=>v+((m.b[i]??v)-v)*t);let o="";
 for(const s of m.d||[])if(s[0]==="r")o+=`<rect x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="2" fill="${GEAR}"/>`;else if(s[0]==="l")o+=LN([s[1],s[2]],[s[3],s[4]],7,GEAR);
 const hc=coiffe();
 if(m.v==="f"){const[hy,hx,hyy,fx,fy]=n,cx=120;let g="",ar="";
  for(const k of[-1,1])o+=jambe(e,[cx+k*6.6,hy],[cx+k*fx,fy],0,m,k);
  for(const k of[-1,1]){const A=brasD(e,[cx+k*19,hy-TO+5],[cx+k*hx,hyy],0,-k);ar+=A.s;g+=gearAt(A.e.map(v=>+v.toFixed(1)),e.prop)}
  const sym=h=>[-1,1].map(k=>`<g transform="scale(${k} 1)">${h}</g>`).join(""),[ta,td]=tete(hc),pose=h=>M([-1.5,-45.5],[0,-1],[1,0],h),B=sym(`<path class="pf" d="${TF}"/>`)+pose(ta);
  o+=`<g transform="translate(${cx} ${hy.toFixed(1)})"><g class="ct">${B}</g><g class="co">${B}<path class="no" d="M-12.8 -5.4C-7 -4 7 -4 12.8 -5.4L13 7H-13Z"/><ellipse class="no" cx="-7" cy="4" rx="8.6" ry="6.6"/><ellipse class="no" cx="7" cy="4" rx="8.6" ry="6.6"/></g>`+sym(["dos","pec","abd"].map(k=>has(e,k)?rouge(DF[k],e.mus[0]===k,k==="pec"):"").join("")+`<path class="tr" d="${LF.pec+LF.abd+LF.fla}"/><path class="tr cl" d="${TRAIT(0,-4.6,7,-4.6,13,-5.4,1.2)}"/>`)
   +`<path class="tr" d="${TRAIT(0,-47,0,-38,0,-33,1.1)+TRAIT(0,-30,0,-18,0,-7,1.2)}"/>`+pose(td)+`</g>`;
  return o+ar+g}
 const hip=[n[0],n[1]],an=n[2]*Math.PI/180,u=[Math.cos(an),Math.sin(an)],uf=[-u[1],u[0]],sh=[hip[0]+u[0]*TO,hip[1]+u[1]*TO],hand=[n[3],n[4]],foot=[n[5],n[6]];
 const h2=m.a[7]?[n[7],n[8]]:[hand[0]+4,hand[1]-1],f2=m.a[9]?[n[9],n[10]]:[foot[0]+6,foot[1]-1],s1=[sh[0]-u[0]-uf[0]*7,sh[1]-u[1]-uf[1]*7],s2=[s1[0]+uf[0]*14,s1[1]+uf[1]*14];
 o+=brasD(e,s2,h2,1).s+jambe(e,hip,f2,1,m);
 /* la tête se redresse un peu quand le buste penche */
 const a=n[2],red=a>-90&&a<25?(-90-a)*.3*Math.min(1,(25-a)/25):0,ha=(a+red)*Math.PI/180,hu=[Math.cos(ha),Math.sin(ha)],hf=[-hu[1],hu[0]];
 o+=membre([[[sh[0]+uf[0]*1.6,sh[1]+uf[1]*1.6],hu,hf,...tete(hc)],
  [hip,u,uf,K("tronc","pt")+N("ceint"),mu(e,"lom")+mu(e,"dos")+mu(e,"abd")+mu(e,"pec")+(has(e,"pec")?mu(e,"pec","pecb"):"")+T("fla")+T("dos")+T("abd")+T("pec")]]);
 /* raccord de hanche : efface le haut du contour de la cuisse */
 const near=jambe(e,hip,foot,0,m)+M(hip,u,uf,`<ellipse class="ha" cx="-2" rx="13" ry="9.6"/>`+C("taille")+mu(e,"fes")+C("fes")),B=brasD(e,s1,hand,0),H=B.e.map(v=>+v.toFixed(1));let rope="";
 for(const s of m.d||[]){if(s[0]==="c")rope+=LN([s[1],s[2]],H,1.6,IRON);if(s[0]==="s")rope+=LN([s[1],s[2]],H,2.6,IRON);if(s[0]==="f")rope+=LN([s[1],s[2]],foot,2.6,IRON)}
 const g=m.hip?gearAt([+hip[0].toFixed(1),+(hip[1]-20).toFixed(1)],e.prop):gearAt(H,e.prop);
 return o+near+rope+(e.prop==="bar"?g+B.s:B.s+g)}
const deg=(id,p,st)=>`<linearGradient id="${id}" ${p}>${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a===undefined?"":` stop-opacity="${a}"`}/>`).join("")}</linearGradient>`,axe=(a,b)=>`gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${a}" y2="${b}"`,PEAU=[[0,"#a98462"],[.32,"#cfab88"],[.6,"#e0c2a2"],[1,"#b48f6c"]];
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${deg("sk",axe(-12,13),PEAU)+deg("sl",axe(-12,13),[[0,"#8a6a4d"],[.55,"#b39271"],[1,"#92714f"]])+deg("st",axe(-15,21),PEAU)+deg("sh",axe(-11,13),[[0,"#b48f6c"],[.5,"#d8b795"],[1,"#e0c2a2"]])+deg("sf",'gradientUnits="userSpaceOnUse" x1="0" x2="22" y1="0" y2="0"',[[0,"#dcbd9c"],[.55,"#cfab88"],[1,"#a98462"]])+deg("ho",axe(-12,13),[[0,"#a81016"],[.5,"#ee3a34"],[1,"#c01820"]])+deg("hb",axe(-12,13),[[0,"#8f1a1a"],[.5,"#cf4a40"],[1,"#a02422"]])+deg("fi",axe(0,1.9).replace("/>","")+' spreadMethod="repeat"',[[0,"#fff",0],[.5,"#ffe3d6",.34],[1,"#fff",0]])+deg("fv",'gradientUnits="userSpaceOnUse" x1="0" x2="1.8" y1="0" y2=".7" spreadMethod="repeat"',[[0,"#fff",0],[.5,"#ffe3d6",.34],[1,"#fff",0]])+deg("no",axe(-12,13),[[0,"#0c0c0e"],[.55,"#2c2c30"],[1,"#141416"]])}<radialGradient id="fo" cx=".36" cy=".3"><stop stop-color="#6a6b70"/><stop offset="1" stop-color="#202124"/></radialGradient></defs></svg>`);
/* cadrage serré autour du mouvement, même format pour tous */
const BOX={};function cadre(e){if(BOX[e.mv])return BOX[e.mv];const m=MV[e.mv],X=[],Y=[164],p=(x,y,q=12)=>{X.push(x-q,x+q);Y.push(y-q)};
 for(const n of[m.a,m.b])if(m.v==="f"){p(120+n[1],n[2],20);p(120-n[1],n[2],20);p(120,n[0]-TO-36)}else{const a=n[2]*Math.PI/180;p(n[0],n[1],14);p(n[0]+Math.cos(a)*(TO+30),n[1]+Math.sin(a)*(TO+30),21);p(n[3],n[4],20);p(n[5],n[6],16);if(m.a[7])p(n[7],n[8]);if(m.a[9])p(n[9],n[10],16)}
 for(const s of m.d||[])if(s[0]==="r")X.push(s[1]-3,s[1]+s[3]+3);
 const x0=Math.min(...X),x1=Math.max(...X),y1=168,y0=Math.min(...Y),k=240/204,h=Math.max(y1-y0,(x1-x0)/k,132),w=h*k;return BOX[e.mv]=[(x0+x1-w)/2,y1-h,w,h].map(v=>v.toFixed(1)).join(" ")}
const FIGS=new Map();/* les figures fixes ne sont dessinées qu'une fois */
const svgFig=(e,t,live)=>{const k=live?"":e.id+t+coiffe();let h=k&&FIGS.get(k);if(!h){h=dessinFig(e,t,live);if(k)FIGS.set(k,h)}return h};
const dessinFig=(e,t,live)=>`<svg class="fig" viewBox="${cadre(e)}" stroke-linecap="round" role="img" aria-label="Démonstration : ${e.nom}"${live?` data-fig="${e.id}"`:""}><line x1="-60" x2="300" y1="162" y2="162" stroke="#cfc9c6" stroke-width="2"/><g>${figure(e,t)}</g></svg>`;
const CALM=matchMedia("(prefers-reduced-motion: reduce)").matches;let lastF=0;
function animate(ts){if(ts-lastF>32){lastF=ts;const t=(1-Math.cos(ts/2600*2*Math.PI))/2;const id=i=>document.getElementById(i),ou=!id("shade").hidden?id("sheet"):!id("play").hidden?id("play"):document;/* seul l'écran visible est animé */for(const s of ou.querySelectorAll("svg[data-fig]")){const r=s.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)s.lastElementChild.innerHTML=figure(XID[s.dataset.fig],t)}}requestAnimationFrame(animate)}
if(!CALM)requestAnimationFrame(animate);
