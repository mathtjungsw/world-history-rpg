// 전장 칸을 그대로 축소한다. 작전도에 지리 좌표나 실제 행군로를 추정해 넣지 않는다.
const tile = 24;
const stageColors = ['#ffdb66', '#a3cce4'];
const sides = {
  hero: ['◆', '주인공', '#fff5cf'],
  ally: ['●', '아군', '#63edeb'],
  foe: ['■', '적군', '#ff826d'],
};
const ground = {
  f:'#345c45', m:'#665e56', c:'#856045', r:'#578fa5', d:'#265575', s:'#204c71', w:'#366886',
  b:'#ca9659', n:'#bbab80',
};

function landscape(ctx, { rows, theme, siege }) {
  rows.forEach((row,y) => [...row].forEach((key,x) => {
    const type = key.toLowerCase();
    ctx.save();
    ctx.translate(x*tile,y*tile);
    ctx.fillStyle = ground[type] ?? (theme === 'snow' ? '#97adb5' : '#838858');
    ctx.fillRect(0,0,tile,tile);
    ctx.fillStyle = 'rgba(10,24,32,.19)';
    ctx.fillRect(0,0,tile,2);
    ctx.fillRect(0,0,2,tile);
    if (type === 'f' || type === 'm') {
      const forest = type === 'f';
      ctx.fillStyle = forest ? '#8bb26a' : '#d5c6ac';
      ctx.beginPath();
      ctx.moveTo(12,3);
      ctx.lineTo(forest ? 5 : 2,19);
      ctx.lineTo(forest ? 19 : 22,19);
      ctx.fill();
      if (forest) ctx.fillRect(10,17,4,5);
    } else if ('rdsw'.includes(type)) {
      ctx.fillStyle = '#ffffff48';
      ctx.fillRect(3,8,10,2);
      ctx.fillRect(12,15,9,2);
    } else if (type === 'c') {
      ctx.strokeStyle = '#f6d9a5';
      ctx.lineWidth = 4;
      ctx.strokeRect(6,6,12,12);
    }
    ctx.restore();
  }));
  for (const gate of siege?.passages ?? []) {
    for (const [x,y] of gate.cells) {
      ctx.fillStyle = '#d7ae71';
      ctx.fillRect(x*tile,y*tile,tile,tile);
      ctx.fillStyle = '#533824';
      ctx.fillRect(x*tile,y*tile+3,tile,4);
      ctx.fillRect(x*tile,y*tile+17,tile,4);
    }
  }
}

function marker(ctx, x, y, side, inset) {
  ctx.save();
  ctx.translate((x+.5)*tile,(y+.5)*tile);
  if (inset) {
    ctx.translate(7,7);
    ctx.scale(.6,.6);
  }
  ctx.beginPath();
  if (side === 'ally') ctx.arc(0,0,8,0,2*Math.PI);
  else {
    if (side === 'hero') ctx.rotate(Math.PI/4);
    ctx.rect(-7,-7,14,14);
  }
  ctx.strokeStyle = '#12212d';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = sides[side][2];
  ctx.fill();
  ctx.restore();
}

export function routeGuide(data) {
  const { rows, route, units, focus } = data;
  const hero = units.find(u => (u.id ?? u.officer) === focus);
  const name = route.leader;
  const element = document.createElement('aside');
  element.className = 'route-guide';
  element.setAttribute('aria-label', name + ' 작전 안내');
  element.innerHTML = `
    <p class="route-brief"><strong></strong> </p>
    <canvas role="img"></canvas>
    <div class="route-steps"><ol></ol><small></small></div>
    <div class="route-key"></div>
    <small class="route-note">게임용 각색 · 실제 지리와 다름</small>`;
  element.querySelector('strong').textContent = route.label;
  element.querySelector('.route-brief').append(route.brief);
  for (const [symbol,label,color] of Object.values(sides)) {
    const item = document.createElement('span');
    const icon = document.createElement('b');
    icon.textContent = symbol;
    icon.style.color = color;
    icon.setAttribute('aria-hidden','true');
    item.append(icon,' '+label);
    element.querySelector('.route-key').append(item);
  }
  const canvas = element.querySelector('canvas');
  canvas.width = rows[0].length * tile;
  canvas.height = rows.length * tile;
  const ctx = canvas.getContext('2d');
  const coords = (x,y) => `${x+1}열 ${y+1}행`;
  const description = [`${name} 출발 ${coords(hero.x,hero.y)}`];
  const separate = route.stages.some(stage => stage.hold);
  const hint = element.querySelector('.route-steps small');
  if (separate) hint.remove();
  else hint.textContent = name + ' 부대로 ' + (route.stages.length > 1
    ? '두 지점에서 차례로 행동을 마치세요.' : '표시된 칸 한 곳에서 행동을 마치세요.');
  for (const [i,stage] of route.stages.entries()) {
    const item = document.createElement('li');
    item.style.setProperty('--stage',stageColors[i]);
    item.innerHTML = '<b></b><span></span>';
    item.querySelector('b').textContent = i+1;
    item.querySelector('span').textContent = stage.name+' '+stage.action;
    if (separate) {
      const note = document.createElement('small');
      note.textContent = name + ' 부대로 표시 칸에서 ' + (stage.hold
        ? `적 차례를 ${stage.hold}번 버티세요.` : '행동을 마치세요.');
      item.append(note);
    }
    element.querySelector('ol').append(item);
    description.push(`${i+1}단계 ${stage.name} `+stage.cells.map(([x,y]) => coords(x,y)).join(' 또는 '));
  }
  canvas.setAttribute('aria-label',description.join('. '));

  // 출전 선택을 바꾸면 deploy와 같은 순서로 빈자리를 채운다.
  function draw(count) {
    const key = (x,y) => y*rows[0].length+x;
    const markers = new Map();
    for (const unit of units) {
      const side = unit === hero ? 'hero' : unit.side === data.sides[0] ? 'ally' : 'foe';
      markers.set(key(unit.x,unit.y), {x:unit.x, y:unit.y, side});
    }
    for (const [x,y] of data.muster.spots.slice(0,count)) markers.set(key(x,y), {x,y,side:'ally'});
    landscape(ctx,data);
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    for (const [i,stage] of route.stages.entries()) {
      // 장료처럼 귀환 지점에서 출발하면 빈 칸에만 번호를 써서 주인공을 가리지 않는다.
      let needsNumber = stage.cells.every(([x,y]) => markers.has(key(x,y)));
      for (const [x,y] of stage.cells) {
        ctx.fillStyle = '#15202f';
        ctx.fillRect(x*tile,y*tile,tile,tile);
        ctx.fillStyle = stageColors[i];
        ctx.fillRect(x*tile+1,y*tile+1,tile-2,tile-2);
        const unit = markers.get(key(x,y));
        if (unit && !needsNumber) continue;
        if (unit) unit.inset = true;
        needsNumber = false;
        ctx.fillStyle = '#15202f';
        ctx.fillText(i+1,(x+.5)*tile-(unit ? 4 : 0),y*tile+20);
      }
    }
    for (const {x,y,side,inset} of markers.values()) marker(ctx,x,y,side,inset);
  }

  return {element, draw};
}
