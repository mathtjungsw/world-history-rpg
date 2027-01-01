import { INK } from './palette.js';
import { ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { bodice, quill } from './portraits-jeanne.js';
import { book, bow, scimitar, spear, sword, veils, winds, wrinkles } from './portraits-saladin.js';
import { beret, bork, burgonet, chain, chichak, cuirass, flatcap, kaftan, kavuk, mirror, morion, musket, slashed, vial } from './portraits-suleiman.js';

// 주인공과 시난·도리아는 카를 5세 편의 초상화를 공유한다. 선원들의 연장과 표정은 각색이다.
const { tan:T, umber:U, pale:F, black:K, leather:L, ginger:G, silver:V, snow:W, iron:I, steel:E, bronze:B, rome:R, cream:C, leaf:A, water:Q, sea:S, sand:D } = INK;
const sailor = details => person({skin:T,frame:[21,74,12],open:4,brow:1,thick:3,hair:L,nose:13,...details});
function oar(p) {
  p.paint(limb(9,98,2,16,27,2),L).paint(shape([[13,33],[10,21],[13,1],[23,2],[22,21],[18,33]]),D);
  p.line(L,1,17,5,15,29);
}
function reel(p) {
  p.paint(limb(82,99,2,87,62,2),L);
  for(let i=0;i<6;i++) p.paint(limb(76,73+i*3,1.9,92,75+i*3,1.8),i%3?C:D);
}
function hammer(p) {
  p.paint(limb(10,84,2,16,22,2),L).paint(shape([[3,16],[26,18],[28,25],[4,24]]),I);
}
function chalk(p) {
  p.paint(limb(74,97,2,94,71,2),C);
  for(let i=0;i<4;i++)p.paint(ellipse(81+3*i,87-4*i,2,2),L);
}

export const HAYREDDIN = {
  orucHR:sailor({skin:U,frame:[24,76,15],brow:2,thick:5,beard:10,hair:G,lip:6,under:scimitar,wear:kaftan(R,D,L),hat:kavuk({cap:R,gem:Q})}),
  salihHR:sailor({frame:[20,76,10],hair:V,over:wrinkles,beard:9,lip:5,under:oar,wear:mirror(S),hat:kavuk({cloth:C,cap:S})}),
  turgutHR:sailor({skin:U,open:5,thick:4,nose:14,beard:6,hair:K,lip:5,mouth:'shout',under:sword,wear:kaftan(A,B),hat:chichak({plume:W})}),
  reisHR:sailor({frame:[23,76,10],brow:2,beard:5,mouth:'smile',under:oar,wear:kaftan(S,C),hat:winds(D,{tail:true})}),
  pilotHR:sailor({frame:[18,74,9],open:5,hair:K,nose:11,thick:2,under:bow,over:chalk,wear:kaftan(A,C),hat:veils(C)}),
  renegadeHR:sailor({skin:F,nose:15,beard:4,lip:4,mouth:'frown',under:musket,wear:slashed(S,R),hat:flatcap(R,B,L)}),
  doctorHR:sailor({frame:[19,75,11],hair:V,lip:3,beard:11,over:wrinkles,under:vial,wear:kaftan(Q,C),hat:kavuk({cap:A})}),
  ropeHR:sailor({skin:U,nose:11,open:5,frame:[20,73,9],hair:K,over:reel,wear:kaftan(D,L),hat:winds(S,{tail:true})}),
  gunHR:sailor({frame:[24,74,14],nose:15,brow:2,lip:6,hair:K,under:hammer,wear:mirror(R),hat:bork({band:R})}),
  nefHR:sailor({skin:F,frame:[20,74,13],thick:4,beard:7,hair:G,lip:5,under:sword,wear:cuirass(E,S),hat:beret(S,W,G)}),
  escHR:sailor({open:3,brow:2,beard:6,lip:4,under:oar,wear:cuirass(I,D),hat:burgonet(E,R)}),
  genoHR:sailor({skin:F,hair:K,frame:[23,76,10],mouth:'frown',lip:3,under:spear,wear:slashed(R,C),hat:flatcap(K,C,K)}),
  moncadaHR:sailor({skin:F,frame:[22,74,14],hair:V,beard:7,lip:5,over:wrinkles,under:sword,wear:chain(cuirass(I,R)),hat:burgonet(I,W)}),
  kadiHR:sailor({skin:U,frame:[23,74,15],thick:5,hair:K,beard:10,lip:4,under:spear,wear:kaftan(C,R,A),hat:winds(C,{tail:true})}),
  vargasHR:sailor({frame:[19,72,11],brow:2,nose:15,beard:7,hair:V,lip:4,under:musket,wear:cuirass(E,R),hat:morion(I,R)}),
  watchHR:sailor({skin:F,frame:[19,74,10],open:5,lip:4,hair:G,under:oar,wear:slashed(A,C),hat:flatcap(A,C,G)}),
  fortHR:sailor({frame:[22,73,13],beard:5,lip:4,hair:K,under:spear,wear:cuirass(I,S),hat:morion(E,W)}),
  hafsidHR:sailor({skin:U,thick:5,lip:6,hair:K,beard:6,under:scimitar,wear:mirror(A),hat:winds(R,{tail:true})}),
  isleHR:sailor({frame:[19,74,12],beard:8,hair:L,lip:5,under:bow,wear:slashed(L,A),hat:beret(R,D,L)}),
  condHR:sailor({skin:F,brow:2,nose:15,beard:10,hair:V,lip:4,under:oar,wear:chain(slashed(R,S)),hat:beret(K,W,V)}),
  sarmientoHR:sailor({frame:[23,74,13],thick:4,brow:2,beard:6,hair:L,lip:6,under:sword,wear:cuirass(E,R),hat:burgonet(E,D)}),
  sallyHR:sailor({skin:F,open:5,mouth:'shout',nose:11,lip:5,hair:G,under:spear,wear:cuirass(E,A),hat:morion(E,S)}),
  savoyHR:sailor({skin:F,frame:[22,75,9],thick:4,beard:4,lip:4,hair:L,under:musket,wear:slashed(S,W),hat:beret(R,W,L)}),
  hassanAliHR:sailor({skin:U,frame:[20,73,13],brow:2,lip:4,hair:K,beard:5,under:oar,wear:kaftan(R,C),hat:winds(Q,{tail:true})}),
  clerkHR:sailor({frame:[19,76,10],nose:14,lip:3,hair:K,beard:7,under:quill,over:book,wear:kaftan(A,D),hat:kavuk({cap:D})}),
  potHR:sailor({brow:0,hair:V,over:wrinkles,nose:14,beard:11,lip:5,under:oar,wear:kaftan(L,D),hat:winds(C,{})}),
  limeHR:sailor({skin:U,nose:12,hair:K,brow:1.6,beard:5,under:hammer,wear:kaftan(D,C),hat:winds(W,{})}),
  weaverHR:sailor({skin:F,frame:[19,74,10],open:5,nose:11,thick:2,over:reel,wear:bodice(S,D),hat:veils(W)}),
  rowerHR:sailor({frame:[19,74,9],hair:K,nose:12,brow:2,mouth:'frown',under:oar,wear:slashed(D,L),hat:flatcap(L,D,K)}),
  claireHR:sailor({skin:F,frame:[21,75,10],thick:2,brow:0,hair:G,nose:12,wear:bodice(R,W),hat:veils(D)}),
  hafizHR:sailor({skin:U,frame:[22,74,14],beard:6,hair:G,lip:4,under:scimitar,wear:kaftan(S,D),hat:kavuk({cloth:C,cap:A,gem:R})}),
};
