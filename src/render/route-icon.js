// 구조·대피 대상은 칸을 막는 전투 부대가 아니다. 첫 지점에서 합류하면 표시를 거둔다.
const icons = {
  rescue: [
    '      oo        ',
    '     orro       ',
    '      oo    o   ',
    '    obbbo  oyo  ',
    '   obwbbbo  o   ',
    '   oyyyyyo  o   ',
    '   obfffoo  o   ',
    '    offooo  o   ',
    '   obbybbo fo   ',
    '  oobbwbboofo   ',
    '  ofobbbbo  o   ',
    '   ooyyyo   o   ',
    '    obobbo  o   ',
    '   ooo ooo  o   ',
  ],
  canoe: [
    '                ',
    '       ooo      ',
    '      oyyyo  o  ',
    '       ofo  owo ',
    '   oo owwwo oo  ',
    '  oyo owroofo   ',
    '   ofo owoyo  oo',
    'oo owwwooyo ooyo',
    'oyooooooyoooyyo ',
    ' oyyyyoyyyyroo  ',
    '  orroyrrrroo   ',
    '   ooyooooo     ',
    '    oyo    ww   ',
    '   woow         ',
  ],
};
const colors = {o:'#211923',b:'#4276a5',r:'#a34228',y:'#e6ad46',w:'#fff5cb',f:'#efa273'};
export function routeIcon(ctx,kind,x,y,tile) {
  const sprite=icons[kind];
  if (!sprite) return;
  const unit=Math.max(1,Math.floor(tile/20));
  const left=x+Math.round(tile*.58-unit*8);
  const top=y+Math.round(tile*.5-unit*7);
  for (let j=0;j<sprite.length;j++) for (let i=0;i<sprite[j].length;i++) {
    const color=colors[sprite[j][i]];
    if (!color) continue;
    ctx.fillStyle=color;
    ctx.fillRect(left+i*unit,top+j*unit,unit,unit);
  }
}
