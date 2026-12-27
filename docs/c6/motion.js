export const actions=['대기','이동','공격','방어','피격','퇴각','승리']
export const weapons=['검 내려치기','기마 돌격','창 찌르기','활 발사']
export const names=['중갑 장수','중장기병','일반 보병','궁병']
export const directions=['북','북동','동','남동','남','남서','서','북서']
// Same normal-attack impact fractions as the live battle. Counter follows the damage popup.
export function strike(type){
 return type===3?{ms:620,impact:.62}:{ms:460,impact:.42}
}
export function pose(action,i,type){
 const f=i*Math.PI/4,s=Math.sin(f),r=Math.round
 const t=i/7,m={}
 if(action===0){
  m.bob=r(1+s);m.wind=r(3*Math.sin(f-.8));m.guardUp=.08*(1+s)
 }else if(action===1){
  if(type===1)m.gait=i
  else{
   m.step=r(10*Math.cos(f))-7;m.lift=r(10*s)
   m.bob=r(2-2*Math.abs(s));m.lean=r(2+1.5*Math.cos(f))
  }
  m.wind=r(-3+4*s)
 }else if(action===2){
  m.windup=[0,.55,1,.3,0,0,0,0][i]
  m.reach=[0,0,.02,.54,1,.92,.53,.14][i]
  m.lean=r(4*m.reach-5*m.windup)
  m.bob=r(2*m.windup+2*m.reach)
  m.wind=r(3*m.windup-5*m.reach)
  m.pull=[0,.55,1,1,.97,.8,.54,0][i]
  m.release=i>=3&&i<=6
 }else if(action===3){
  m.guardUp=[.05,.4,.82,1,1,.87,.52,.15][i]
  m.bob=r(5*m.guardUp);m.lean=r(3*m.guardUp)
 }else if(action===4){
  const recoil=[.1,.74,1,.8,.54,.33,.1,0][i]
  m.lean=-r(6*recoil);m.bob=r(4*recoil);m.guardUp=.65*recoil;m.wind=r(5*recoil)
 }else if(action===5){
  m.lean=-r(4*t);m.bob=r(6*t);m.wind=r(6*t)
  m.lift=r(7*s);m.step=r(7*Math.cos(f))-6
  if(type===1)m.gait=7-i
 }else{
  m.cheer=[0,.22,.68,1,.86,1,.91,.72][i]
  m.wind=r(-4*s);m.bob=r(2+2*Math.cos(2*f))
 }
 if(type===1){m.bob=0;m.lean=0}
 return m
}
export function sequence(type,choice=-1,short=false){
 const result=[]
 let time=0
 function add(action,other=false,final=false){
  const actor=other?2:type
  const {ms,impact}=strike(actor)
  const length=[1000,440,ms,600,400,520,640][action]
  const marks=action===2?(actor===3?[0,.09,.16,.2,.39,.51,impact,.8]:[0,.12,.23,.33,impact,.53,.68,.84]):Array.from({length:8},(_,i)=>i/8)
  const keys=short?[0,action===2?(actor===3?6:4):4,7]:marks.map((_,i)=>i)
  for(const [j,i] of keys.entries()){
   const t=marks[i]
   result.push({action,other,final,i,t,at:time+length*t,ms:length*((marks[keys[j+1]]??1)-t),
    hit:action===2&&t===impact,contact:action===2&&t>=impact,hold:false})
  }
  time+=length
  if(action===2&&choice<0){
   const tail=ms*impact+750-ms
   for(let i=0;i<6;i++)result.push({action,other,final,i:7,t:1,at:time+i*tail/6,ms:tail/6,hold:true,contact:true,hit:false})
   time+=tail
  }
 }
 if(choice>=0)add(choice)
 else{
  if(!short)add(0)
  add(1);add(2);add(2,true);add(2,false,true)
  if(!short)add(6)
 }
 return result
}
