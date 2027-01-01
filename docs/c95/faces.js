import {designs} from './designs.js'
import {complexions,details,locks} from './details.js'
import {scholar,robes} from './scholar.js?c11'
import {kits} from '../c9/kits.js'
import {pen,ink,gold,shine} from '../c7/pen.js'
import {hero} from '../c9/art.js?c11'

export const pilots={
 ...Object.fromEntries(Object.entries(designs).map(([id,v])=>[id,v.note])),
 zhugeliang:'푸른 띠를 두른 밝은 학자복과 백우선',
 eulji:'짙은 청색 겉옷과 단정한 검은 관',
 ganggamchan:'자주색 겉옷과 옥 장식 관모',
 guanyiwu:'황토색 겉옷과 높은 갈색 관',
 abumuslim:'검은 겉옷과 청록색 허리띠, 두건',
 lijingTang:'짙은 남색 겉옷과 뒤로 늘어진 검은 복두',
 gwonyul:'흉배가 달린 붉은 관복과 양옆으로 뻗은 사모',
 gimchunchu:'자줏빛 겉옷과 금빛 날개 모양 관 꾸미개',
 luxun:'청색 겉옷과 뒤로 접은 붉은 두건',
 simayi:'먹빛 겉옷과 높은 검은 관, 잿빛 턱수염',
 guanyu:'붉은 뺨과 길게 갈라지는 수염, 뒤로 묶은 녹색 두건',
 yisunsin:'붉은 술이 달린 투구와 목가리개, 짧은 수염',
 napoleon:'양끝이 올라간 검은 이각모와 삼색 장식, 짙은 옆머리',
 itzcoatl:'청록색 깃과 계단 무늬 머리띠, 둥근 귀 장식'
}
export function field(unit,d=2,a=0,i=0,decorate=null){
 if(!Object.hasOwn(pilots,unit.officer))throw Error('C9.5 시안에 없는 장수')
 const paint=decorate?((...args)=>{decorate(...args);profile(...args)}):profile
 if(robes[unit.officer])return scholar(kits.get(unit.officer),d,a,i,paint,unit.motion)
 return hero(unit,d,a,i,paint)
}

// All coordinates start at the collar. The body renderer mirrors the whole pose.
function profile(c,h,x,y,m,action,i){
 const {dot,line,oval,poly}=pen(c)
 const g=h.id==='guanyu',z=h.id==='zhugeliang',yi=h.id==='yisunsin',n=h.id==='napoleon'
 const wind=Math.round((m.wind||0)*.6)
 const model=designs[h.id]
 const skin=model?complexions[model.skin]:g?['#722431','#bc4029','#f4723c','#ffa851']:
  n?['#8b4835','#ce8559','#ffbc81','#ffe1a5']:
  h.id==='itzcoatl'?['#71302c','#ae552c','#df8043','#ffbd6b']:
  ['#733033','#b8643a','#ed9956','#ffd48d']
 const black='#141321', [hair,glint]=model?locks(model):['#302435','#615160'],teal='#13715a'
 c.save()
 c.translate(Math.round(x),Math.max((g?31:35),Math.round(y)))
 if(h.type==='elephant')c.scale(.8,.8)
 if(n){
  // The gun carriage masks most of the torso, keep the collar and epaulettes visible.
  poly('#22365a',[-12,4],[-5,-1],[6,-1],[12,6],[9,12],[-10,12])
  line(gold,-11,4,-5,3,3);line(shine,-10,3,-6,2);line(shine,3,2,6,9,3)
  for(let k=0;k<3;k++)dot(gold,-1,5+3*k,2)
 }
 poly(skin[0],[-8,-9],[5,-8],[6,2],[-3,5],[-9,2])
 line(skin[1],-5,-4,-4,1,4)
 // One visible eye, a stepped nose and jaw. No portrait sampling.
 poly(ink,[-13,-16],[-8,-21],[7,-21],[12,-16],[12,-10],[13,-6],[11,-5],[11,1],[6,3],[-4,1],[-12,-5])
 poly(skin[1],[-8,-16],[9,-17],[11,-13],[11,-9],[12,-6],[10,-6],[10,0],[6,1],[-4,-3])
 dot(skin[2],2,-14,8,8);dot(skin[2],6,-7,6,2);dot(skin[3],10,-8,2,2)
 dot(skin[2],5,-4,5,4);dot(skin[0],7,-4,5,1)
 dot(skin[3],6,-6,3,1);line(skin[0],0,-10,3,-6,2)
 poly(hair,[-12,-16],[-1,-16],[-2,-8],[-6,-6],[-6,-1],[-12,-3])
 line(glint,-11,-12,-10,-5,2)
 oval(ink,-4,-8,3,4);oval(skin[2],-4,-8,2,3);dot(skin[0],-5,-9,2,3)
 line(ink,2,-13,10,-11,2)
 if(action===4&&i>=1&&i<4)line(black,5,-9,10,-8,2)
 else{dot(ink,4,-11,7,4);dot(shine,5,-10,3,2);dot(ink,8,-10,2,3);dot(skin[2],4,-8,2)}
 if(model){details(c,h.id,model,wind);c.restore();return}
 if(g||z||yi||(robes[h.id]&&h.id!=='luxun')){
  const end=g?23:h.id==='gimchunchu'?6:robes[h.id]?13:8
  const beard=h.id==='gwonyul'?'#a7a2a1':h.id==='simayi'||h.id==='lijingTang'?'#554f5c':black
  if(z){
   poly(black,[3,-2],[11,-1],[9,6],[5+wind,16],[6,7])
   line(glint,7,1,7,7)
  }else{
  poly(beard,[-3,-6],[1,-3],[7,-1],[11,-3],[11,5],[6+wind,end],[4+wind,end-4],[1+wind,end-2],[-1,5])
  line(beard===black?hair:beard,1,0,4+wind,end-6,3);line(glint,1,0,2,5)
  line(beard===black?hair:'#d1c7ba',8,2,6+wind,end-5,2)
  }
  line(ink,10,-5,3,-3,2);line(ink,4,-4,0,0,2)
  dot(skin[1],8,-2,3)
 }
 if(g){
  poly('#0b433b',[-11,-18],[-17,-16],[-22,-4+wind],[-16,-8],[-14,2+wind],[-10,-9])
  line('#379460',-14,-12,-18,-7,2)
  poly(teal,[-14,-15],[-12,-24],[-6,-29],[6,-29],[11,-24],[13,-16])
  line('#51a967',-9,-24,-4,-27,3);line('#90c86c',-4,-27,4,-27,2)
  line('#084434',-5,-23,10,-17,3)
  line(black,-14,-14,14,-16,5);line('#34945d',-14,-15,13,-17,3)
  dot(gold,6,-18,4,3)
 }else if(z){
  poly('#e2dfcb',[-13,-15],[-12,-22],[-6,-31],[0,-32],[9,-29],[12,-17])
  poly('#7692a6',[-12,-18],[-7,-28],[-3,-31],[-6,-20],[1,-16])
  line('#fff7cf',2,-29,7,-26,2);line('#607187',-4,-24,8,-20,2)
  line(ink,-14,-16,13,-16,6);line('#275478',-14,-16,13,-16,4)
  dot(gold,6,-18,4,4);dot('#1e7584',7,-17,2)
  poly('#386588',[-12,-17],[-17,-14],[-21,-2+wind],[-15,-6],[-11,-12])
 }else if(h.id==='abumuslim'){
  oval(ink,-1,-18,15,10);oval('#3a394b',-1,-19,14,8)
  for(let j=0;j<3;j++)line('#656073',-13,-17-j*3,11,-14-j*3,2)
  line(ink,-13,-13,12,-16,4);line('#51a398',-13,-14,11,-17,2)
  poly('#313043',[-14,-17],[-10,-14],[-11,4],[-17,6])
 }else if(h.id==='lijingTang'){
  poly(black,[-11,-19],[-20,-15],[-24,5+wind],[-19,1+wind],[-15,-11])
  poly('#29293e',[-14,-15],[-12,-23],[-8,-27],[1,-26],[7,-26],[11,-22],[13,-15])
  line(glint,-10,-21,-6,-24,3);line(glint,2,-24,7,-23,2)
  line(black,-13,-15,12,-16,4);line('#838397',-11,-17,10,-18)
 }else if(h.id==='gwonyul'){
  oval(ink,-19,-17,11,3);line(glint,-27,-18,-14,-17,2)
  poly(black,[-14,-14],[-12,-22],[-7,-23],[-6,-30],[3,-31],[7,-29],[9,-22],[13,-20],[13,-14])
  line(glint,-4,-28,-4,-22,3);line(glint,-10,-20,9,-21,2)
 }else if(h.id==='gimchunchu'){
  poly('#87395e',[-13,-15],[-9,-23],[-2,-30],[7,-27],[12,-16])
  for(const x of [-8,0]){
   poly(gold,[x+2,-17],[x-10,-23],[x-13,-32],[x-4,-28],[x+3,-23])
   line(shine,x-10,-29,x,-20,2)
  }
  line(ink,-14,-15,12,-16,5);line(gold,-14,-15,12,-16,3)
  oval('#267369',6,-16,2)
 }else if(h.id==='luxun'){
  poly('#822e47',[-12,-19],[-25,-13],[-20,2+wind],[-15,-4+wind],[-15,-12])
  poly('#ad3946',[-14,-15],[-13,-23],[-7,-28],[6,-27],[12,-22],[13,-15])
  line('#eb9367',-11,-22,-5,-25,2);line('#582039',-12,-19,12,-16,3)
  line('#f1a16a',-11,-16,12,-15,2)
 }else if(h.id==='masayuki'){
  poly(black,[-15,-14],[-12,-24],[-6,-29],[6,-29],[13,-23],[15,-14])
  line('#b12a37',-15,-16,16,-16,3)
  for(const x of [-5,1,7])for(const y of [-25,-20]){
   oval(gold,x,y,2);dot(ink,x,y,1)
  }
 }else if(h.id==='simayi'){
  poly(black,[-13,-15],[-11,-29],[-7,-32],[7,-31],[12,-15])
  for(let j=-7;j<=5;j+=5)line(glint,j,-28,j+1,-18,2)
  line(ink,-14,-15,12,-16,5);line('#b2b0c4',-14,-15,12,-16,2)
  line('#82819a',-17,-24,12,-25,2)
 }else if(robes[h.id]){
  const high=h.id==='guanyiwu',wing=h.id==='ganggamchan'
  if(wing)poly(ink,[-11,-17],[-26,-24],[-27,-20],[-11,-14])
  const top=high?-32:-27
  poly(high?'#512e22':hair,[-13,-14],[-10,top],[8,top],[12,-14])
  line(glint,-7,top+2,-9,-18,3)
  line(ink,-14,-15,13,-15,6)
  line(robes[h.id][4],-13,-16,12,-16,2)
  if(wing){oval(gold,6,-16,4);oval(teal,6,-16,2)}
  if(high)line(gold,-14,top+6,12,top+6,2)
  if(wing||high)line('#948b85',3,1,5,9,2)
 }else if(yi){
  poly('#972829',[-1,-26],[-6,-34],[-16,-32],[-23,-24+wind],[-14,-28],[-6,-27])
  line('#f25c33',-14,-31,-7,-32,2)
  poly('#475170',[-15,-14],[-12,-23],[-5,-28],[3,-28],[11,-23],[14,-14])
  line('#92adc5',-10,-21,-5,-25,3);line(gold,1,-28,5,-16,2)
  oval(ink,-2,-28,4,3);oval(gold,-2,-28,3,2)
  poly('#253857',[-15,-15],[-6,-14],[-6,-4],[-10,3],[-18,1])
  for(let j=0;j<3;j++)line('#7594b9',-15,-11+4*j,-8,-10+4*j,2)
  line(ink,-15,-15,17,-16,5);line(gold,-14,-16,16,-17,2)
  dot(shine,4,-18,3);line('#b63726',-14,-10,-16,4,3)
 }else if(n){
  poly('#171d31',[-21,-17],[-17,-22],[-9,-23],[-4,-28],[5,-28],[14,-22],[20,-21],[17,-16],[6,-14],[-13,-14])
  line('#535671',-16,-20,-5,-21,2);line('#424461',-4,-26,4,-26,2)
  line('#b7894f',-16,-16,15,-17)
  oval('#be372d',-7,-21,4);oval(shine,-7,-21,3);oval('#204494',-7,-21,2)
  line('#332734',-5,-13,-3,-7,2)
 }else{
  for(let j=-3;j<=2;j++){
   const u=-5+j*5,v=-34+Math.abs(j)*3
   line(ink,-6,-17,u,v,5);line(j%2?'#219980':'#1d586e',-6,-17,u,v,3)
   dot(j%2?'#ef6b34':'#74dcac',u-1,v-1,3,3)
  }
  poly('#136257',[-14,-13],[-13,-21],[12,-20],[14,-14])
  for(let j=-12;j<12;j+=6){dot(gold,j,-19,4,3);dot(shine,j+3,-17,2,3)}
  oval(ink,-5,-4,5);oval(gold,-5,-4,4);oval(teal,-5,-4,2)
 }
 c.restore()
}
