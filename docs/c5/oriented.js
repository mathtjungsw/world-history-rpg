// Draw the far equipment before the torso and the near equipment last.
// The non-weapon hand carries the shield, including when the figure turns away.
function oriented(type,dir,attack=false){
 const mirror=dir>4,d=mirror?8-dir:dir
 const rear=d<2,side=d===2,angle=d===1?-1:d===3?1:0
 const pose=rear?2:side?(attack?3:1):0
 const view={mirror,headOffset:angle?2:side?3:0,eyeOffset:angle?1.5:side?4:0}
 const mount=type===1?warhorse(pose,true,0,-1,angle):null
 function gear(c,t,p,x,y){
  const kit=equipment(c,t,p,x,y,angle)
  const {line,hand,bracer,blade,helmet,shield}=kit.parts
  const sword=t===0,bow=t===3
  const sign=(mirror?-1:1)*(rear?-1:1)
  const width=side?11:angle?23:25
  const offset=side?15:angle?5:0
  const a=side?x+27:x+offset+width*sign,b=y+23+(angle?sign*angle*5:0)
  const ink='#100f1b',gold='#efb555'
  function weapon(){
   const h=attack?(side?x+31:angle?x+22+sign*8:a):a
   const v=attack?(rear?y+5:side?y+14:y+39):b
   const tipX=attack?(side?124:angle?116:h+sign*4):side?111:h+sign*12
   const tipY=attack?(side?v:rear?4:117):6
   bracer(x+sign*14,y+18,h,v)
   if(!sword){
    const startX=h-(tipX-h)*.46,startY=v-(tipY-v)*.46
    line(ink,startX,startY,tipX,tipY,4)
    line('#b57237',startX,startY,tipX,tipY,2)
   }
   blade(h,v,tipX,tipY,sword);hand(h,v)
  }
  function guard(){
   const u=x+offset-width*sign,w=y+24-(angle?sign*angle*5:0)
   bracer(x-sign*14,y+17,u,w);hand(u,w)
   if(t===2){
    c.save();c.translate(u,w);c.scale(side?.45:angle?.76:1,1)
    shield(0,0);c.restore()
   }
  }
  function archery(){
   const u=side?101:angle?90:65,v=y+(rear?(attack?0:9):side?17:34)
   const grip=side?u:angle?u-6:u-sign*7
   const draw=attack?(side?56:angle?67:u+sign*13):grip-9
   const dy=attack?(rear?y+15:side?v:y+10):v-4
   const dx=side?0:angle?22:43,ey=side?32:angle?(rear?22:-22):0
   const bend=rear?-1:1
   bracer(x-sign*14,y+17,grip,v);bracer(x+sign*14,y+21,draw,dy)
   for(const k of [-1,1]){
    const bx=grip+dx*k-(side?12:angle?7:0),by=v+ey*k-(side?0:bend*8)
    const mx=grip+dx*k*.56,my=v+ey*k*.56
    line(ink,grip,v,mx,my,5);line(ink,mx,my,bx,by,5)
    line(gold,grip,v,mx,my,2);line(gold,mx,my,bx,by,2)
    if(side&&attack&&k<0){
     line('#fff2c9',bx,by,bx-4,by+4)
     line('#fff2c9',draw+13,dy-13,draw,dy)
    }else line('#fff2c9',bx,by,draw,dy)
   }
   const tx=side?123:angle?113:grip,ty=side?v:rear?7:110
   line(ink,draw,dy,tx,ty,3);line(gold,draw,dy,tx,ty)
   line('#eff2eb',tx,ty,tx-(d%4?5:0),ty-(side?0:5*bend),4)
   hand(grip,v);hand(draw,dy)
  }
  const nearWeapon=side?mirror:angle?sign<0:true
  const forward=attack&&!bow
  return {
   behind(){
    kit.behind()
    if(rear&&bow)archery()
    else if(!bow&&(side||angle)){
     if(nearWeapon)guard()
     else if(!forward)weapon()
    }
   },
   overArmor(){kit.overArmor()},
   finish(head){
    helmet(head)
    if(bow){if(!rear)archery();return}
    if(!side&&!angle){guard();weapon()}
    else {
     if(nearWeapon||forward)weapon()
     if(!nearWeapon)guard()
    }
   }
  }
 }
 return figure(type,pose,128,(...args)=>armor(...args,angle),gear,mount,view)
}
