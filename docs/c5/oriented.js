// Draw the far equipment before the torso and the near equipment last.
// The non-weapon hand carries the shield, including when the figure turns away.
function oriented(type,dir,attack=false,motion=null,style=null){
 const {reach=0,windup=0,guardUp=0,cheer=0,release=false,pull=0}=motion??{}
 const mix=(a,b,f)=>a+(b-a)*f
 const mirror=dir>4,d=mirror?8-dir:dir
 const rear=d<2,side=d===2,angle=d===1?-1:d===3?1:0
 const pose=rear?2:side?(attack?3:1):0
 const view={mirror,motion,headOffset:angle?2:side?3:0,eyeOffset:angle?1.5:side?4:0}
 const mount=type===1?warhorse(pose,style?.heavy??true,style?.coat??0,motion?.gait??-1,angle):null
 function gear(c,t,p,x,y){
  const kit=equipment(c,t,p,x,y,angle,motion)
  const {line,hand,bracer,blade,helmet,shield}=kit.parts
  const sword=t===0||style?.sword,bow=t===3||style?.bow
  const sign=(mirror?-1:1)*(rear?-1:1)
  const width=side?11:angle?23:25
  const offset=side?15:angle?5:0
  const a=side?x+27:x+offset+width*sign,b=y+23+(angle?sign*angle*5:0)
  const ink='#100f1b',gold='#efb555'
  function weapon(){
   let h=attack?(side?x+31:angle?x+22+sign*8:a):a
   let v=attack?(rear?y+5:side?y+14:y+39):b
   let tipX=attack?(side?124:angle?116:h+sign*4):side?111:h+sign*12
   let tipY=attack?(side?v:rear?4:117):6
   if(motion){
    const tx=tipX,ty=tipY
    const startX=a-8*windup+3*guardUp
    const startY=b-(sword?17:6)*windup-20*cheer-8*guardUp
    h=mix(startX,h,reach)
    v=mix(startY,v,reach)
    const restX=side?111:Math.min(118,a+sign*12)
    tipX=mix(restX,tx,reach)
    tipY=mix(6,ty,reach)
    if(side&&sword){
     const arc=mix(-1.22-.76*windup,.29,reach)
     h-=13*reach
     const len=mix(Math.min(51,v-5),39,reach)
     tipX=h+Math.cos(arc)*len
     tipY=v+Math.sin(arc)*len
    }else if(side){
     tipX=mix(108,124,Math.max(windup*.72,reach))
     tipY=mix(tipY,v+7,windup)
    }
    if(cheer){
     tipX=mix(tipX,h+(side?18:sign*9),cheer)
     tipY=mix(tipY,4,cheer)
    }
    tipX=Math.max(5,Math.min(124,tipX))
    tipY=Math.max(4,Math.min(120,tipY))
   }
   bracer(x+sign*14,y+18,h,v)
   if(!sword){
    const startX=h-(tipX-h)*.46,startY=v-(tipY-v)*.46
    line(ink,startX,startY,tipX,tipY,4)
    line('#b57237',startX,startY,tipX,tipY,2)
   }
   motion?.origin?.(c,tipX,tipY)
   blade(h,v,tipX,tipY,sword);hand(h,v)
  }
  function guard(){
   const u=mix(x+offset-width*sign,x+(side?25:angle?17:0),guardUp)
   const w=y+24-(angle?sign*angle*5:0)-guardUp*9-cheer*29
   bracer(x-sign*14,y+17,u,w);hand(u,w)
   if(t===2){
    c.save();c.translate(u,w);c.scale(side?.45+.37*guardUp:angle?.76:1,1)
    shield(0,0);c.restore()
   }
  }
  function archery(){
   const u=side?101:angle?90:65,v=y+(rear?(attack?0:9):side?17:34)-cheer*10-guardUp*5
   const grip=side?u:angle?u-6:u-sign*7
   let draw=attack?(side?56:angle?67:u+sign*13):grip-9
   let dy=attack?(rear?y+15:side?v:y+10):v-4
   if(motion){
    draw=mix(grip-9,draw,pull)
    dy=mix(v-4,dy,pull)
   }
   const dx=side?0:angle?22:43,ey=side?32:angle?(rear?22:-22):0
   const bend=rear?-1:1
   bracer(x-sign*14,y+17,grip,v);bracer(x+sign*14,y+21,draw,dy)
   for(const k of [-1,1]){
    const bx=grip+dx*k-(side?12:angle?7:0),by=v+ey*k-(side?0:bend*8)
    const mx=grip+dx*k*.56,my=v+ey*k*.56
    line(ink,grip,v,mx,my,5);line(ink,mx,my,bx,by,5)
    line(gold,grip,v,mx,my,2);line(gold,mx,my,bx,by,2)
    if(release)line('#fff2c9',bx,by,grip-(side?10:5),v)
    else if(side&&attack&&k<0){
     line('#fff2c9',bx,by,bx-4,by+4)
     line('#fff2c9',draw+13,dy-13,draw,dy)
    }else line('#fff2c9',bx,by,draw,dy)
   }
   if(!release){
   const tx=side?123:angle?113:grip,ty=side?v:rear?7:110
   line(ink,draw,dy,tx,ty,3);line(gold,draw,dy,tx,ty)
   line('#eff2eb',tx,ty,tx-(d%4?5:0),ty-(side?0:5*bend),4)
   }
   motion?.origin?.(c,grip,v)
   hand(grip,v);hand(draw,dy)
  }
  const nearWeapon=side?mirror:angle?sign<0:true
  const forward=attack&&!bow
  return {
   customHead:!!style?.face,
   behind(){
    if(!style?.lightKit)kit.behind()
    style?.behind?.(c,x,y,rear)
    if(style?.weapon)return
    if(rear&&bow)archery()
    else if(!bow&&(side||angle)){
     if(nearWeapon)guard()
     else if(!forward)weapon()
    }
   },
   overArmor(){if(!style?.lightKit)kit.overArmor()},
   finish(head){
    if(style?.face)style.face(c,head,y)
    else helmet(head,style?.plume)
    style?.helmet?.(c,head,y)
    if(style?.weapon){style.weapon(c,x,y,kit.parts,rear,side,angle);return}
    if(bow){if(!rear)archery();return}
    if(!side&&!angle){guard();weapon()}
    else {
     if(nearWeapon||forward)weapon()
     if(!nearWeapon)guard()
     else if(guardUp||cheer)guard()
    }
   }
  }
 }
 return figure(type,pose,128,style?.body??((...args)=>armor(...args,angle,motion)),gear,mount,view)
}
