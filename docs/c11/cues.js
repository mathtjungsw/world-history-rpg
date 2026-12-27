import {pose} from '../c6/motion.js'
export const styles={
 dragon:['청룡 내려베기',.25,.68],rush:['돌파',.28,.62],pincer:['양익 협공',.22,.6],
 formation:['봉쇄 지휘',.25,.56],volley:['집중 사격',.26,.56],wings:['함대 지휘',.1,.59]
}
export const phases=['준비','발동','판정','복귀']
export function cue(skill,t){
 const [label,release,arrival]=styles[skill.effect],hit=skill.impact
 const phase=t<release?0:t<hit?1:t<(hit+.16)?2:3
 const fx=t<=hit?arrival*(t-release)/(hit-release):arrival+(1-arrival)*(t-hit)/(1-hit)
 return {phase,label,release,fx:Math.max(0,Math.min(1,fx)),hit:t>=hit}
}
// Separate anticipation, launch and recovery curves. Every track finishes in idle.
const tracks={
 dragon:[0,1,2,3,4,5,5,6,7,0],
 rush:[0,1,2,3,4,4,5,6,7,0],
 pincer:[0,2,1,2,3,4,5,6,7,0],
 formation:[0,1,2,2,3,4,4,5,7,0],
 volley:[0,1,2,4,5,6,6,7,7,0],
 wings:[0,1,2,3,4,4,5,6,7,0]
}
export function keyAt(skill,t){
 const {release}=cue(skill,t),hit=skill.impact
 return [0,.05,release*.65,release,release+(hit-release)*.52,hit,hit+.09,hit+.18,.89,.98].findLastIndex(v=>t>=v)
}
export function stance(h,skill,key){
 const kind=skill.effect,frame=tracks[kind][key],mounted=h.coat>=0
 const idle=key===0||key===9
 const action=idle?0:kind==='formation'&&key<3?6:kind==='rush'&&key===1?3:2
 const motion=pose(action,frame,mounted?1:0)
 if(!idle){
  const force=[0,0,0,.35,.78,1,.85,.5,.18,0][key]
  motion.wind=Math.round(-6*force)
  if(kind==='formation'){
   motion.cheer=[0,.3,.85,1,.7,.35,.2,.1,0,0][key]
   motion.guardUp=.25
  }else if(kind==='volley'){
   motion.pull=key===2?1:0;motion.release=key>=3&&key<=7
  }else if(kind==='pincer'){
   motion.guardUp=key<4 ? .8 : .1
  }else if(kind==='dragon'||kind==='rush'){
   if(mounted)motion.gait=[0,2,3,4,5,6,7,0,1,0][key]
   motion.reach=force
  }
 }
 return {motion,action,frame}
}
export function travel(skill,t){
 const kind=skill.effect
 const amount={rush:102,dragon:75,pincer:49,formation:8,volley:-11,wings:13}[kind]
 const ratio=t<skill.impact?t/skill.impact:(1-t)/(1-skill.impact)
 if(t===0||t===1)return 0
 return Math.round(amount*(1-Math.cos(Math.PI*ratio))*.5)
}
