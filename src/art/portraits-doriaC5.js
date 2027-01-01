import { INK } from './palette.js';
import { ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { bodice, quill } from './portraits-jeanne.js';
import { book, bow, scimitar, spear, sword, veils, winds, wrinkles } from './portraits-saladin.js';
import { beret, burgonet, chain, cuirass, flatcap, kaftan, kavuk, mirror, morion, musket, slashed, vial } from './portraits-suleiman.js';

// 주인공의 검은 모자와 흰 수염은 카를 5세 편의 초상화를 이어 쓴다.
const {tan:T,umber:U,pale:F,black:K,leather:L,ginger:G,silver:V,snow:W,iron:I,steel:E,bronze:B,rome:R,cream:C,leaf:A,water:Q,sea:S,sand:D}=INK;
const crew = details=>person({skin:T,frame:[21,75,11],open:4,brow:1,thick:3,hair:L,nose:13,...details});
function plumb(p) {
  p.paint(limb(81,12,1,81,65,1),D);
  for(let i=20;i<66;i+=13)p.paint(ellipse(81,i,3,2),W);
  p.paint(shape([[79,66],[83,66],[87,83],[75,83]]),E).line(V,3,80,69,78,81);
}
function coil(p) {
  for(let r=14;r>=6;r-=4)
    p.paint(ellipse(79,82,r,r-1),D).paint(ellipse(79,82,r-2,r-3),L);
  p.paint(limb(88,78,1.3,92,96,1.3),D).paint(limb(72,74,1,76,80,1),W);
}
export const DORIA = {
  lucaAD:crew({brow:2,beard:4,mouth:'smile',under:sword,wear:cuirass(E,R),hat:burgonet(I,W)}),
  cordAD:crew({skin:F,frame:[19,73,10],nose:11,open:5,thick:2,hair:G,under:bow,over:coil,wear:bodice(S,C),hat:veils(D)}),
  pikeAD:crew({frame:[23,76,13],thick:4,hair:K,under:spear,wear:slashed(R,C),hat:morion(E,R)}),
  shotAD:crew({frame:[19,74,11],beard:6,lip:4,brow:2,under:musket,wear:slashed(A,W),hat:flatcap(A,D,L)}),
  surgeonAD:crew({skin:F,nose:12,thick:2,brow:0,under:vial,over:book,wear:bodice(A,W),hat:veils(W)}),
  pilotAD:crew({frame:[22,77,13],beard:10,lip:5,hair:V,under:plumb,over:wrinkles,wear:slashed(S,C),hat:flatcap(K,D,V)}),
  filipAD:crew({skin:F,frame:[22,75,11],brow:2,lip:5,beard:7,hair:L,under:sword,wear:chain(cuirass(I,R)),hat:beret(R,W,L)}),
  antonioAD:crew({frame:[20,74,13],brow:2,beard:5,hair:K,over:coil,under:musket,wear:cuirass(E,S),hat:flatcap(S,B,K)}),
  leoneAD:crew({skin:F,hair:G,nose:14,beard:8,lip:5,under:spear,wear:chain(slashed(K,W)),hat:beret(K,R,G)}),
  cordobaAD:crew({frame:[23,76,12],nose:15,lip:5,beard:7,hair:V,under:sword,over:wrinkles,wear:chain(cuirass(E,R)),hat:beret(R,D,V)}),
  ranuccioAD:crew({frame:[24,74,14],open:3,beard:11,lip:5,hair:K,under:spear,wear:cuirass(I,A),hat:flatcap(L,C,K)}),
  captainAD:crew({skin:F,beard:5,hair:G,brow:2,under:musket,wear:slashed(S,W),hat:burgonet(E,Q)}),
  escortAD:crew({frame:[19,75,10],nose:14,hair:K,under:spear,wear:cuirass(I,D),hat:morion(I,W)}),
  aliAD:crew({skin:U,frame:[23,75,14],beard:10,thick:5,hair:K,under:scimitar,wear:mirror(A),hat:winds(C,{tail:true})}),
  watchAD:crew({nose:11,open:5,mouth:'frown',under:bow,wear:kaftan(Q,D),hat:winds(A,{})}),
  fortAD:crew({skin:U,brow:2,beard:6,hair:K,under:musket,wear:kaftan(A,C),hat:kavuk({cap:R})}),
  lutfiAD:crew({frame:[24,76,13],open:3,lip:5,beard:14,hair:V,under:quill,over:wrinkles,wear:kaftan(S,R,D),hat:kavuk({cap:S,gem:R})}),
  celebiAD:crew({frame:[19,72,10],hair:K,nose:14,beard:6,under:scimitar,wear:mirror(R),hat:kavuk({cloth:D,cap:A,gem:S})}),
  hisarAD:crew({skin:U,frame:[20,74,9],hair:K,brow:2,lip:4,under:sword,wear:kaftan(R,D),hat:winds(S,{tail:true})}),
  merchantAD:crew({skin:F,frame:[22,75,11],beard:8,lip:5,hair:G,under:plumb,over:coil,wear:slashed(L,D),hat:flatcap(R,C,G)}),
};
