import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { robe } from './portrait-parts.js';
import { person } from './portraits-goryeo.js';
import { bow, crowned, hairs, mail, mailed, scimitar, spear, sword, veil } from './portraits-saladin.js';
import { chichak, kaftan, kavuk, mace, mirror } from './portraits-suleiman.js';
import { brigandine } from './portraits-timur.js';

const { bronze,cream,iron,steel,leather,black,snow,hide,ginger,osman,water,leaf,pale }=INK;
const shoe=p=>{
  p.paint(curve([[6,88],[1,72],[7,63],[17,60],[25,67],[22,86],[16,86],[19,70],[11,67],[7,73],[12,87]]),steel);
  for(const [x,y] of [[5,74],[8,67],[20,69],[20,77]])p.paint(ellipse(x,y,1.4,1.7),iron);
};
const scarf=(cloth,trim)=>p=>{
  p.paint(curve([[21,51],[16,24],[28,10],[57,5],[74,19],[77,42],[60,22],[42,28],[27,37]]),cloth);
  p.paint(limb(26,34,3,65,21,3),trim).paint(limb(24,29,2,62,16,3),cloth);
  p.paint(shape([[20,29],[29,29],[21,80],[7,96],[14,54]]),cloth);
};
const lady=p=>{
  veil(p,cream);
  p.paint(curve([[22,33],[38,22],[56,21],[72,32],[52,28],[41,28]]),bronze);
  for(const [x,y] of [[28,30],[36,27],[46,25],[56,26],[65,30]])p.paint(ellipse(x,y,2.6,2.4),water);
  for(const x of [24,72])p.paint(limb(x,59,1.1,x,68,1.1),bronze).paint(ellipse(x,70,2.7,4),water);
};

// 바예지드, 두 아들, 스테판, 예니체리 대장은 티무르 편 초상을 이어 쓴다.
export const BAYEZID = {
  shoeYZ1:person({frame:[23,75,14],brow:.1,thick:3,nose:14,beard:6,lip:9,hair:leather,under:spear,wear:kaftan(hide,iron),hat:scarf(osman,cream),over:shoe}),
  bowYZ1:person({frame:[19,72,10],brow:1.7,nose:10,lip:4,open:3,under:bow,wear:kaftan(leaf),hat:scarf(leaf,bronze)}),
  roadYZ1:person({frame:[24,74,14],brow:2,open:3,thick:4,lip:8,mouth:'frown',under:sword,wear:mail,hat:chichak({metal:iron,trim:hide})}),
  careYZ1:person({frame:[20,73,9],brow:-.3,open:4,beard:10,hair:steel,mouth:'smile',wear:kaftan(water,cream),hat:kavuk({cap:leaf})}),
  rideYZ1:person({brow:1.4,open:5,lip:5,chin:4,under:bow,wear:brigandine(hide),hat:chichak({metal:bronze,plume:osman})}),
  relayYZ1:person({frame:[21,75,10],brow:.7,open:3,lip:7,beard:4,hair:black,under:spear,wear:mirror(iron),hat:scarf(cream,osman)}),
  aliYZ1:person({frame:[20,75,12],brow:2,open:4,nose:15,beard:9,hair:black,lip:8,under:scimitar,wear:mirror(leaf),hat:kavuk({cap:leaf,gem:osman})}),
  lazarYZ1:person({skin:pale,frame:[22,74,13],brow:.6,beard:12,hair:steel,nose:14,under:sword,wear:brigandine(osman),hat:crowned(steel,water)}),
  candarYZ1:person({frame:[22,74,13],brow:1.5,nose:13,chin:8,lip:10,under:mace,wear:kaftan(iron,bronze),hat:kavuk({cloth:hide,cap:water,gem:bronze})}),
  gateYZ1:person({skin:pale,brow:1.2,open:3,nose:13,beard:5,under:spear,wear:brigandine(INK.rome,steel),hat:mailed(iron)}),
  mirceaYZ1:person({skin:pale,frame:[19,76,10],brow:1.1,open:4,lip:8,chin:4,hair:leather,under:sword,wear:kaftan(INK.rome,bronze,cream),hat:crowned(leather,leaf)}),
  sigYZ1:person({skin:pale,frame:[21,75,12],brow:1.5,nose:15,beard:7,hair:ginger,under:mace,wear:brigandine(iron,steel),hat:crowned(ginger,osman)}),
  towerYZ1:person({frame:[20,71,9],open:5,lip:5,under:bow,wear:kaftan(leaf,cream),hat:chichak({plume:snow})}),
  pierYZ1:person({brow:2.3,nose:12,lip:8,beard:4,hair:leather,under:scimitar,wear:brigandine(water,bronze),hat:scarf(iron,water)}),
  ditchYZ1:person({skin:INK.tan,brow:1.9,open:3,nose:13,lip:7,under:spear,wear:mirror(hide),hat:kavuk({cloth:cream,cap:iron})}),
  muradYZ1:person({frame:[23,74,15],thick:3,brow:1.1,nose:16,open:3,beard:12,hair:steel,lip:10,under:mace,wear:kaftan(osman,bronze,snow),hat:kavuk({cap:osman,gem:bronze,plume:osman})}),
  yakubYZ1:person({frame:[20,73,10],brow:.4,nose:14,mouth:'smile',hair:ginger,lip:5,under:spear,wear:mirror(osman),hat:chichak({metal:steel,plume:water})}),
  oliveraYZ1:person({skin:pale,frame:[19,72,9],brow:.2,open:5,lash:true,nose:10,wear:kaftan(water,bronze),hat:lady}),
  johannYZ1:person({skin:pale,frame:[18,72,9],brow:-.4,open:5,nose:9,hair:ginger,wear:robe,hat:hairs(ginger)}),
};
