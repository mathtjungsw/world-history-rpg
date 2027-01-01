import { INK } from './palette.js';
import { person } from './portraits-goryeo.js';
import { bow, spear, sword, winds, wrinkles } from './portraits-saladin.js';
import { beret, burgonet, chain, cuirass, flatcap, kaftan, musket, slashed, vial } from './portraits-suleiman.js';
import { ellipse, limb, shape } from './pixels.js';

const {tan:T,umber:U,pale:F,black:K,leather:L,ginger:G,silver:V,snow:W,iron:I,steel:E,bronze:B,rome:R,cream:C,leaf:A,water:Q,sea:S,sand:D,lily:blue}=INK;
const soldier = options=>person({skin:F,frame:[21,76,11],open:4,brow:1,thick:3,hair:L,nose:13,...options});

function pennon(p){
  p.paint(limb(13,95,2,16,6,2),L).paint(shape([[15,11],[33,6],[40,20],[15,29]]),blue);
  p.paint(shape([[13,10],[17,0],[20,10]]),V);
  for(let i=0;i<3;i++)p.paint(ellipse(15,32+5*i,3,2),Q);
}
function lily(p){
  p.paint(limb(12,94,5,35,77,5),blue);
  p.paint(shape([[21,86],[22,79],[25,83],[29,75],[30,84],[36,82],[32,88],[29,88],[29,92],[25,87]]),B);
  p.line(C,4,23,86,31,86);
}
function horn(p){
  p.paint(limb(8,90,1,18,24,2),B).paint(shape([[7,23],[32,27],[22,36],[15,35]]),B);
  p.paint(ellipse(19,24,13,4),D).paint(ellipse(19,24,10,2),L);
  p.paint(shape([[13,49],[23,50],[20,75],[15,70],[10,75]]),blue);
  p.line(D,4,13,52,22,53);
}
function bolt(p){
  p.paint(limb(80,93,3,86,11,2),L).paint(limb(69,25,1,86,18,2),E).paint(limb(86,18,2,95,26,1),E);
  p.line(C,2,69,25,82,52).line(C,2,82,52,95,26).line(V,4,82,46,86,12);
  p.paint(shape([[83,13],[87,6],[89,14]]),I);
}
function shield(p){
  p.paint(shape([[2,76],[30,70],[33,84],[27,103],[8,101]]),I);
  p.paint(limb(4,78,2,29,73,2),B).paint(ellipse(19,89,6,6),V);
}

// 세 매듭과 나팔은 부대를 알아보는 단서다. 같은 인물이 다시 나올 때는 원래 초상을 쓴다.
export const BAYARD = {
  bayard:soldier({frame:[22,78,11],nose:16,beard:5,lip:3,under:pennon,wear:cuirass(V,blue,false),hat:burgonet(E,W),over:lily}),
  clarionBY:soldier({hair:G,mouth:'smile',open:5,under:horn,wear:slashed(blue,C),hat:beret(blue,B,G)}),
  seamBY:soldier({hair:L,frame:[19,73,9],lash:true,thick:2,brow:0,nose:10,under:vial,wear:kaftan(A,C),hat:winds(C,{tail:true})}),
  pikeBY:soldier({frame:[24,77,14],beard:9,lip:5,under:spear,wear:cuirass(E,Q),hat:flatcap(blue,W,L)}),
  shieldBY:soldier({skin:T,hair:K,open:3,under:sword,over:shield,wear:cuirass(I,blue),hat:burgonet(I,Q)}),
  bowBY:soldier({skin:T,frame:[20,72,11],beard:5,hair:G,under:bolt,wear:slashed(S,Q),hat:flatcap(A,C,G)}),
  gunBY:soldier({skin:U,hair:K,beard:10,lip:4,nose:15,wear:cuirass(I,L),hat:burgonet(E)}),
  shotBY:soldier({under:musket,hair:K,brow:2,nose:11,wear:slashed(C,blue),hat:beret(S,D,K)}),
  sandricourtBY:soldier({hair:L,beard:11,nose:15,mouth:'smile',under:sword,wear:chain(cuirass(E,blue)),hat:flatcap(blue,C,L)}),
  foixBY:soldier({frame:[19,72,10],hair:G,open:5,thick:2,under:pennon,wear:chain(cuirass(V,R)),hat:beret(R,B,G)}),
  bonnivetBY:soldier({skin:T,beard:7,lip:4,hair:K,under:sword,wear:chain(kaftan(S,D)),hat:beret(K,D,K)}),
  leagueBY:soldier({skin:T,frame:[24,77,14],under:spear,beard:7,wear:cuirass(E,R),hat:burgonet(I,R)}),
  gateBY:soldier({hair:V,open:3,beard:9,under:sword,over:wrinkles,wear:slashed(Q,W),hat:flatcap(S,B,V)}),
  sotomayorBY:soldier({skin:U,hair:K,lip:5,beard:6,wear:cuirass(E,B),hat:burgonet(V,R)}),
  coastBY:soldier({skin:T,under:bolt,hair:K,wear:kaftan(L,D),hat:flatcap(R,W,K)}),
  lagoonBY:soldier({skin:T,hair:L,nose:15,lip:3,under:spear,wear:slashed(R,C),hat:beret(R,D,L)}),
  malvezziBY:soldier({skin:T,hair:K,brow:2,beard:9,under:sword,wear:chain(cuirass(E,A)),hat:burgonet(I,C)}),
  stradiotBY:soldier({skin:U,hair:K,frame:[19,76,10],lip:6,under:bow,wear:kaftan(R,D),hat:flatcap(L,B,K)}),
  manfroneBY:soldier({frame:[23,75,14],hair:V,beard:10,under:sword,over:wrinkles,wear:chain(cuirass(I,R)),hat:beret(R,C,V)}),
  papalBY:soldier({skin:T,hair:G,beard:7,under:spear,wear:cuirass(V,C),hat:burgonet(E,D)}),
  canalBY:soldier({skin:U,hair:L,open:3,under:spear,wear:slashed(R,L),hat:flatcap(K,R,L)}),
  cantonBY:soldier({frame:[25,79,13],hair:G,beard:14,lip:5,under:spear,wear:slashed(C,R),hat:beret(K,W,G)}),
  navarreBY:soldier({hair:K,brow:2,beard:7,under:bolt,wear:cuirass(I,C),hat:burgonet(E,B)}),
  spurBY:soldier({hair:G,nose:16,beard:6,under:spear,wear:chain(cuirass(V,R)),hat:flatcap(R,W,G)}),
  sickingenBY:soldier({hair:L,frame:[24,78,14],nose:16,thick:4,wear:chain(cuirass(I,B)),hat:beret(K,C,L),over:shield}),
  nightBY:soldier({skin:T,hair:K,beard:5,open:3,under:sword,wear:cuirass(E,L),hat:burgonet(I,K)}),
  arquebusBY:soldier({skin:T,hair:L,beard:9,lip:5,under:musket,wear:slashed(B,K),hat:flatcap(K,B,L)}),
};
