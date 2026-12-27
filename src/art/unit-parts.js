import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';

// 여러 부대가 함께 쓰는 얼굴과 몸, 말

// 갑옷 미늘 무늬
export const scales = (x, y) => {
  const row=Math.floor(y/5),u=(x+row%2*3)%6;
  if(y%5<1) return -1.65;
  if(u<1) return -1.1;
  return y%5<2 && u<4 ? 1.1 : .12;
};

export function face(p) {
  // 턱선을 좁히고 투구 아래에 눈썹과 눈을 서로 다른 높이로 둔다.
  p.paint(curve([[33,23],[45,18],[59,20],[65,28],[65,38],[61,44],[55,47],[43,46],[34,40],[32,31]],{round:.73}),
    INK.skin,{tone:.58,contrast:2.5,detail:(x,y)=>y<32?-.75:x<41?-.5:0});
  p.paint(ellipse(36,36,3.5,4),INK.skin,{tone:.28});
  p.dot(INK.skin,1,35,35,2,3);
  for(const x of [47,59]) {
    p.line(INK.hair,0,x-2,30,x+3,31,2);
    p.dot(INK.hair,-1,x,34,4,5).dot(INK.cream,4,x+2,34,1,2);
    p.dot(INK.skin,4,x-2,39,3,1);
  }
  p.dot(INK.skin,1,54,42,5,1).dot(INK.skin,0,57,38,2,2).dot(INK.skin,4,55,37,2,2);
}

export function cape(p,team) {
  p.paint(curve([[40,45],[29,47],[21,56],[14,69],[5,76],[15,76],[9,82],[25,81],[40,77],[46,60]]),team,{
    tone:-.34,detail:(x,y)=>Math.sin((x+y*.51)*.53)*.77,
  });
  p.line(INK.bronze,3,12,80,26,78,2).line(INK.bronze,2,26,78,35,74,2);
  p.line(team,3,18,68,28,52,2);
}

export function legs(p) {
  // 앞발은 앞으로, 뒷발은 뒤로 디뎌 두 신발 사이에 여백을 둔다.
  const step=p.pose==='left'?1:p.pose==='right'?-1:0;
  for(const [x,rest,tone] of [[39,34,-.55],[56,60,.16]]) {
    const lift=step && (x===39)===(step>0) ? 6 : 0;
    const foot=rest+(x===39?1:-1)*step*7;
    p.paint(limb(x,69,6,foot,81-lift,4.6),INK.leather,{tone});
    p.paint(shape([[foot-5,79-lift],[foot+3,79-lift],[foot+9,82-lift],[foot+8,86-lift],[foot-5,86-lift]],{round:.5}),INK.black,{tone:tone+.35});
    p.line(INK.leather,3,foot-4,79-lift,foot+4,79-lift);
    p.line(INK.iron,2,foot+3,82-lift,foot+6,83-lift);
    p.line(INK.black,-1,foot-5,86-lift,foot+7,86-lift);
  }
}

export function body(p,team,armor) {
  p.paint(curve([[31,63],[63,63],[69,74],[58,76],[49,73],[38,76],[26,74]]),team,{
    detail:x=>Math.floor(x)%7===0?-1.25:.16,
  });
  p.paint(curve([[33,46],[59,45],[66,51],[61,66],[35,66],[29,53]]),armor,{detail:scales,contrast:2.65});
  for(const x of [34,60]) {
    p.paint(limb(x,48,7,x-2,55,8),armor,{detail:scales});
    p.line(team,3,x-8,54,x+4,56,2);
    p.dot(INK.bronze,4,x-4,51,2,2);
  }
  p.paint(limb(33,65,2.5,62,65,2.5),INK.leather);
  p.dot(INK.bronze,3,44,62,8,6).dot(INK.leather,0,46,63,4,4).dot(INK.bronze,4,47,64,2,2);
  p.paint(limb(37,47,3.5,59,47,3.5),team,{tone:.6});
  p.line(team,1,41,49,51,53,2).line(team,4,51,52,59,48,2);
}

export function arm(p,team,[x1,y1],[x2,y2]) {
  const dx=x2-x1,dy=y2-y1;
  p.paint(limb(x1,y1,6.3,x2,y2,4.6),team);
  p.paint(limb(x1+dx*.55,y1+dy*.55,4.9,x1+dx*.78,y1+dy*.78,4.6),INK.leather,{tone:.18});
  p.paint(ellipse(x2,y2,4.4,4.2),INK.skin,{tone:.4});
  p.line(INK.skin,1,x2-2,y2+1,x2+1,y2+1);
}

// 안장 덮개를 얹은 말. socks를 주면 발목에 그 색 털이 난다.
export function horse(p, team, coat, { mane = INK.hair, socks, cloth = team } = {}) {
  // 먼 다리를 먼저 그리고, 무릎·비절과 발목의 굽은 방향을 구분한다.
  function leg(x,knee,ankle,hoof,front,far) {
    const tone=far?-1:.18;
    const y=front?65:63;
    const stride=(p.pose==='left'?1:p.pose==='right'?-1:0)*(far?-1:1);
    const lift=stride>0?7:0;
    knee+=stride*4;
    ankle+=stride*8;
    hoof+=stride*10;
    p.paint(limb(x,y,6,knee,73-lift*.45,3.3),coat,{tone});
    p.paint(limb(knee,73-lift*.45,2.8,ankle,81-lift,2.25),coat,{tone});
    p.paint(limb(ankle,81-lift,2.4,hoof,84-lift,2.4),socks||coat,{tone});
    p.paint(shape([[hoof-3,83-lift],[hoof+2,82-lift],[hoof+5,86-lift],[hoof-3,86-lift]],{round:.25}),INK.black);
    p.dot(INK.iron,1,hoof,84-lift,3,1);
  }
  p.paint(curve([[24,49],[11,50],[6,55],[5,68],[1,74],[9,71],[8,78],[14,70],[15,59],[25,55]]),mane,{tone:.4});
  p.line(mane,3,7,66,12,55).line(mane,2,10,70,14,57);
  leg(31,28,33,34,false,true);
  leg(58,56,51,52,true,true);
  p.paint(ellipse(43,59,28,13),coat,{contrast:2.5});
  p.paint(ellipse(24,59,11,12),coat,{edge:false});
  leg(24,15,13,15,false,false);
  leg(63,70,73,76,true,false);
  p.paint(curve([[49,58],[57,44],[67,29],[76,27],[79,38],[70,55],[68,65],[59,70]]),coat,{tone:.2});
  p.paint(shape([[70,32],[69,20],[76,29]]),coat).paint(shape([[76,30],[81,20],[82,32]]),coat);
  p.paint(curve([[66,33],[74,27],[81,31],[86,39],[93,45],[90,50],[84,51],[76,44],[70,43]]),coat,{tone:.35});
  p.paint(curve([[73,26],[65,28],[56,37],[51,51],[59,47],[65,40],[74,32]]),mane,{tone:.45});
  for(let i=0;i<4;i++) p.line(mane,2,57+i*3,44-i*4,62+i*3,37-i*3);
  p.paint(ellipse(88,46,5.4,4),coat,{tone:-.76});
  p.dot(INK.black,-1,78,34,4,4).dot(INK.cream,4,80,34,2,1).dot(INK.black,-1,90,45,2,2);
  // 굴레와 재갈, 처진 고삐, 가슴걸이
  p.line(INK.leather,0,73,29,75,43,2).line(INK.leather,0,74,42,84,47,2);
  p.line(INK.bronze,3,82,46,87,40,2).line(INK.leather,0,83,48,69,54,2).line(INK.leather,0,69,54,51,49,2);
  p.paint(ellipse(82,47,2.4,2.4),INK.bronze,{tone:1});
  p.line(INK.leather,0,54,49,67,63,3);
  for(let i=0;i<3;i++) p.dot(INK.bronze,4,56+i*4,51+i*4,2,2);
  p.paint(shape([[28,47],[54,47],[57,62],[50,70],[31,70],[25,63]]),cloth,{tone:.12,detail:x=>Math.floor(x)%7===0?-.55:.1});
  p.line(INK.bronze,3,26,61,32,68,2).line(INK.bronze,3,32,68,49,68,2).line(INK.bronze,3,49,68,55,62,2);
  p.paint(limb(28,48,3.3,53,48,3.6),INK.leather);
  p.line(INK.leather,0,39,50,40,67,3);
  p.line(INK.bronze,3,36,67,44,67,2);
  p.line(INK.bronze,3,29,54,34,58).line(INK.bronze,3,34,58,37,54);
  p.line(INK.bronze,3,29,61,34,65).line(INK.bronze,3,34,65,37,61);
}

// 양 끝이 바깥으로 휜 활에 화살을 메겨 힘껏 당긴 모습. (x, y)는 활을 쥔 자리, turn은 겨눈 각도다.
export function drawnBow(p, x, y, turn, { size = 1, wood = INK.bronze, tips = wood } = {}) {
  const angle = (turn * Math.PI) / 180;
  const at = (along, across) => [x + (along * Math.cos(angle) - across * Math.sin(angle)) * size, y + (along * Math.sin(angle) + across * Math.cos(angle)) * size];
  const hand = at(-25, 0);
  const bow = [[-5, -24], [-8, -18], [-3, -9], [0, 0], [-3, 9], [-8, 18], [-5, 24]].map(([along, across]) => at(along, across));
  p.line(INK.cream, 4, ...bow[1], ...hand).line(INK.cream, 4, ...hand, ...bow[5]);
  bow.slice(1).forEach((to, i) => p.paint(limb(...bow[i], 2.4 * size, ...to, 2.4 * size), i === 0 || i === 5 ? tips : wood, { edge: false, tone: 0.6 }));
  p.line(INK.cream, 3, ...at(-27, 0), ...at(8, 0), 2).paint(shape([at(14, 0), at(6, -4), at(6, 4)], { round: 0 }), INK.steel, { tone: 0.6 });
  return hand;
}
