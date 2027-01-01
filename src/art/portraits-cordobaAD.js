import { INK } from './palette.js';
import { person } from './portraits-goryeo.js';
import { bow, scimitar, spear, sword, winds, wrinkles } from './portraits-saladin.js';
import { beret, burgonet, chain, cuirass, flatcap, kaftan, mirror, musket, slashed, vial } from './portraits-suleiman.js';
import { ellipse, limb, shape } from './pixels.js';

// 곤살로의 초상은 도리아 편에서 이어 쓴다. 방패, 쇠뇌와 말채찍은 부대의 표지다.
const {tan:T,umber:U,pale:F,black:K,leather:L,ginger:G,silver:V,snow:W,iron:I,steel:E,bronze:B,rome:R,cream:C,leaf:A,water:Q,sea:S,sand:D}=INK;
const soldier = options=>person({skin:T,frame:[22,75,12],open:4,brow:1,thick:3,hair:L,nose:13,...options});
function crossbow(p){
  p.paint(limb(16,91,3,12,15,2),L).paint(limb(2,26,2,13,21,2),E).paint(limb(13,21,2,28,24,1),E);
  p.line(C,2,2,26,13,48).line(C,2,13,48,28,24).line(V,3,13,45,12,13);
  p.paint(shape([[10,16],[12,10],[14,16]]),I);
}
function rodela(p){
  p.paint(ellipse(80,84,22,22),B).paint(ellipse(80,84,20,20),I);
  p.paint(ellipse(80,84,7,7),E).paint(ellipse(79,82,3,3),V);
}
function reins(p){
  p.paint(limb(12,95,2,20,17,1),L).paint(ellipse(20,17,4,3),B);
  p.line(L,2,19,16,5,29).line(L,2,5,29,7,75);
}
export const CORDOBA = {
  crossGC:soldier({frame:[20,72,10],hair:G,under:crossbow,wear:slashed(A,L),hat:flatcap(A,D,G)}),
  rodGC:soldier({nose:16,beard:8,over:rodela,under:sword,wear:cuirass(E,R),hat:burgonet(E,D)}),
  lanceGC:soldier({hair:K,brow:2,beard:4,mouth:'smile',under:reins,wear:slashed(R,C),hat:beret(L,B,K)}),
  pikeGC:soldier({frame:[24,78,12],skin:F,beard:6,open:3,under:spear,wear:cuirass(I,C),hat:flatcap(R,D,L)}),
  aidGC:soldier({hair:V,beard:12,lip:5,under:vial,over:wrinkles,wear:kaftan(A,C),hat:beret(K,D,V)}),
  shotGC:soldier({frame:[20,73,11],nose:10,hair:K,brow:2,under:musket,wear:slashed(L,R),hat:flatcap(D,L,K)}),
  gunGC:soldier({skin:U,open:3,beard:9,hair:K,wear:cuirass(I,A),hat:burgonet(I,R)}),
  navarroGC:soldier({frame:[23,78,13],hair:K,beard:10,lip:5,under:sword,wear:cuirass(E,L),hat:beret(K,B,K)}),
  prosperoGC:soldier({nose:15,beard:7,under:reins,hair:V,wear:chain(cuirass(I,S)),hat:flatcap(S,W,V)}),
  alvianoGC:soldier({skin:F,frame:[21,72,9],hair:L,beard:3,under:spear,wear:chain(cuirass(V,R)),hat:beret(R,C,L)}),
  evoraGC:soldier({nose:15,thick:4,hair:K,under:reins,wear:cuirass(V,Q),hat:burgonet(I,W)}),
  vegaGC:soldier({skin:U,open:5,hair:K,beard:6,under:scimitar,wear:mirror(R),hat:winds(C,{tail:true})}),
  wallGC:soldier({skin:U,beard:10,nose:14,hair:V,under:sword,wear:kaftan(A,D),hat:winds(W,{})}),
  bowGC:soldier({open:3,thick:4,hair:K,under:bow,wear:kaftan(Q,C),hat:winds(R,{tail:true})}),
  aubignyGC:soldier({skin:F,hair:G,beard:12,nose:15,under:sword,wear:chain(cuirass(E,S)),hat:beret(S,D,G)}),
  sanGC:soldier({frame:[24,73,13],lip:4,beard:5,hair:L,over:rodela,wear:cuirass(I,D),hat:flatcap(K,B,L)}),
  guerriGC:soldier({skin:U,brow:2,beard:9,hair:K,under:crossbow,wear:slashed(S,A),hat:beret(A,C,K)}),
  watchGC:soldier({skin:U,nose:15,open:3,beard:14,under:scimitar,wear:mirror(Q),hat:winds(A,{})}),
  paliceGC:soldier({skin:F,frame:[20,72,11],beard:6,hair:G,under:reins,wear:cuirass(E,S),hat:burgonet(E,Q)}),
  nemoursGC:soldier({skin:F,frame:[22,73,10],hair:G,open:5,under:sword,wear:chain(cuirass(V,Q)),hat:flatcap(Q,C,G)}),
  saluzzoGC:soldier({frame:[25,77,13],nose:16,hair:V,beard:12,under:sword,over:wrinkles,wear:chain(cuirass(I,R)),hat:beret(S,B,V)}),
  guardGC:soldier({lip:5,skin:F,beard:7,under:sword,wear:cuirass(E,S),hat:burgonet(I,C)}),
  bannerGC:soldier({frame:[20,76,10],skin:F,thick:4,hair:K,under:spear,wear:slashed(Q,W),hat:flatcap(S,B,K)}),
};
