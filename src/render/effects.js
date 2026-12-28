import { corpsOf } from '../battle/corps.js';
import { INK } from '../art/palette.js';
import { ANDEAN } from '../art/units-inca.js';
import { MODERN } from '../art/units-modern.js';

// 전투의 효과 그림. 화살과 총알이 날아가고, 칼날이 번쩍이고, 책략이 퍼지는 모습을 도트로 그린다.
// 규칙과 결과는 바꾸지 않는다.
//
// ms      보여 주는 시간
// impact  그 가운데 맞는 순간(0~1). 이때 상대가 흔들리고 피해가 뜬다.
// melee   몸을 내밀며 치는가
export const EFFECTS = {
  rush: { ms: 720, impact: .58 },
  pincer: { ms: 820, impact: .6 },
  volley: { ms: 900, impact: .58 },
  dragon: { ms: 860, impact: .54 },
  formation: { ms: 960, impact: .56 },
  wings: { ms: 980, impact: .6 },
  slash: { ms: 460, impact: 0.42, melee: true },
  thrust: { ms: 420, impact: 0.42, melee: true },
  ram: { ms: 460, impact: 0.4, melee: true },
  arrows: { ms: 620, impact: 0.62 },
  stones: { ms: 600, impact: 0.64 },
  boulder: { ms: 760, impact: 0.6 },
  shot: { ms: 560, impact: 0.36 },
  cannon: { ms: 860, impact: 0.5 },
  gust: { ms: 560, impact: 0.6 },
  fire: { ms: 1100, impact: 0.42 },
  heal: { ms: 900, impact: 0.3 },
  confuse: { ms: 950, impact: 0.3 },
  level: { ms: 700, impact: 0.2 },
  fall: { ms: 520, impact: 0 },
};

const WEAPONS = {
  shield: 'ram', mountain: 'thrust',
  spear: 'thrust', elephant: 'ram', archer: 'arrows', horsearcher: 'arrows', chariot: 'arrows', musket: 'shot', cannon: 'cannon',
  strategist: 'gust', healer: 'ram',
  panok: 'cannon', turtle: 'cannon', tekko: 'cannon', frigate: 'cannon', liner: 'cannon', gunboat: 'shot', atake: 'shot',
  nuseon: 'arrows', trireme: 'ram', quinquereme: 'boulder',
};

// 그 부대가 공격할 때의 효과. 총검을 단 근대의 보병은 찌르고, 안데스의 궁병은 돌팔매를 던지며, 서하의 포병은 낙타 위 투석기로 돌을 쏜다.
export function weaponOf(unit, equipment) {
  if (equipment?.effect) return equipment.effect;
  const { type, side, general } = unit;
  if (corpsOf(unit)) return corpsOf(unit).weapon;
  if (type === 'infantry' && !general && MODERN.has(INK[side])) return 'thrust';
  if (type === 'archer' && ANDEAN.has(INK[side])) return 'stones';
  if (type === 'cannon' && side === 'tangut') return 'stones';
  return WEAPONS[type] ?? 'slash';
}

const UNIT = 48; // 효과를 그리는 자의 눈금. 한 칸이 48이다.
const DOT = 2; // 도트 한 칸의 크기
const { sin, cos, PI, floor, round, min, max, hypot, abs } = Math;
// 늘 같은 흩어짐
const spread = (i, k) => { const v = sin(i * 127.1 + k * 311.7) * 43758.5453; return v - floor(v); };
const part = (t, from, to) => min(1, max(0, (t - from) / (to - from)));

// put(x, y, 크기, 색): 도트 격자에 맞춘 네모 하나
const burst = (put, x, y, t, colors, { count = 10, reach = 20, size = 4 } = {}) => {
  if (t <= 0 || t >= 1) return;
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * PI * 2 + spread(i, 1);
    const far = reach * (0.4 + spread(i, 2) * 0.6) * (1 - (1 - t) ** 2);
    put(x + cos(angle) * far, y + sin(angle) * far + t * t * 6, size * (1 - t * 0.7), colors[i % colors.length]);
  }
};
const puff = (put, x, y, t, colors, { count = 7, reach = 12, size = 10, rise = 10 } = {}) => {
  if (t <= 0 || t >= 1) return;
  for (let i = 0; i < count; i += 1) {
    const angle = spread(i, 3) * PI * 2;
    const far = reach * spread(i, 4) * (0.4 + t);
    put(x + cos(angle) * far, y + sin(angle) * far * 0.7 - t * rise, size * (0.6 + spread(i, 5) * 0.6) * sin(PI * min(1, t * 0.8 + 0.2)), colors[i % colors.length]);
  }
};
const star = (put, x, y, r, color) => {
  for (let d = 0; d <= r; d += DOT) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put(x + dx * d, y + dy * d, max(DOT, (1 - d / (r + 1)) * r * 0.5), color);
};
// 곧은 선을 도트로 잇는다.
const streak = (put, x1, y1, x2, y2, size, color) => {
  const steps = max(1, round(hypot(x2 - x1, y2 - y1) / DOT));
  for (let i = 0; i <= steps; i += 1) put(x1 + ((x2 - x1) * i) / steps, y1 + ((y2 - y1) * i) / steps, size, color);
};
// a에서 b로 포물선을 그리며 가는 자리
const arc = (a, b, t, height) => [a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - 4 * height * t * (1 - t)];
const SMOKE = ['#d9d5cc', '#b4aea4', '#8f897f'];
const FIRE = ['#fff3b0', '#ffd23c', '#ff8a1f', '#e2401a'];
const EARTH = ['#d8b98a', '#a98a58', '#7a5c38'];
const SPARK = ['#ffffff', '#ffe27a', '#ffb63c'];

// a와 b는 때리는 쪽과 맞는 쪽의 가운데, way는 그 방향의 길이 1인 화살표
const DRAW = {
  rush(put,{a,b,way},t) {
    const d = hypot(b.x-a.x,b.y-a.y)*part(t,0,.62);
    for (let i=0;i<24;i++) {
      const at = d-i*1.6;
      if (at<0 || i<40*(t-.55)) continue;
      for (const sign of [-1,1]) {
        const gap = sign*i*.59;
        put(a.x+at*way.x-gap*way.y,a.y+at*way.y+gap*way.x,6-i*.17,i%3?'#ff9245':'#fff6a6');
      }
    }
  },
  pincer(put,{b,way},t) {
    for (const sign of [-1,1]) for (let i=0;i<18;i++) {
      const angle = PI*(part(t-i*.014,0,.65)-.5);
      const r = 40-part(t,.42,.86)*34;
      const x = r*sin(angle), y = sign*r*cos(angle);
      if (t < .014*i || t > .75+.014*i) continue;
      put(b.x+way.x*x-way.y*y,b.y+way.y*x+way.x*y,7-i*.27,i<4?'#fff4bb':'#fd6574');
    }
  },
  volley(put,{a,b},t) {
    for(let i=-2;i<=2;i++) {
      const f = part(t-abs(i)*.06,0,.56);
      const x = a.x+(b.x-a.x)*f+i*6*f;
      const y = a.y+(b.y-a.y)*f-sin(f*PI)*(31+i*5);
      if(f<1) {
        streak(put,x,y,x-(b.x-a.x)*.13,y-(b.y-a.y)*.13+cos(f*PI)*12,3,'#ed7431');
        put(x,y,5,'#fff9bd');
      } else {
        const r=part(t,.56+abs(i)*.06,.99);
        for(let j=0;j<8;j++) put(x+cos(j*PI/4)*r*21,y+sin(j*PI/4)*r*21,6-r*5,'#ffcc65');
      }
    }
  },
  dragon(put, {a,b,way}, t) {
    // 굽이치는 비늘과 뿔, 턱수염을 참격 방향으로 회전한다.
    const point = (d,h) => [a.x+way.x*d-way.y*h, a.y+way.y*d+way.x*h];
    const distance = hypot(b.x-a.x,b.y-a.y);
    const head = (distance+18)*part(t,0,.72);
    for (let i=22;i>=0;i--) {
      const d=head-i*2, h=sin(i*.34+t*5)*min(9,i);
      if (d < -12 || i<40*(t-.6)) continue;
      put(...point(d,h),12-i*.4,'#063d45');
      put(...point(d,h-1),8-i*.25,i%3?'#12ba9a':'#82ffe0');
      put(...point(d,h-4),3,'#ffdf79');
    }
    if (t<.77) {
      put(...point(head,0),13,'#053944');
      put(...point(head+2,0),9,'#16b688');
      for (const side of [-1,1]) {
        streak(put,...point(head-6,3*side),...point(head-14,10*side),3,'#ffdc77');
        streak(put,...point(head,3*side),...point(head+8,7*side),2,'#a2ffdf');
        put(...point(head,3*side),3,'#fff2a0');
      }
      put(...point(head+6,0),6,'#a0ffec');
      put(...point(head+8,0),3,'#09675a');
    }
    const cut=part(t,.34,.72);
    if (cut>0 && t<.85) {
      const end=distance+18;
      streak(put,...point(0,7),...point(end*cut,7-14*cut),6,'#2cdbbf');
      streak(put,...point(0,7),...point(end*cut,7-14*cut),2,'#fcffe2');
    }
    burst(put,b.x,b.y,part(t,.5,1),['#fff7ca','#55ffd6'],{reach:25,count:18});
  },
  formation(put,{b},t) {
    const r=10+19*part(t,0,.43);
    puff(put,b.x,b.y,t,['#cedded88','#a6b6fa88'],{count:18,reach:34,size:18,rise:6});
    for (let i=0;i<8;i++) {
      const angle=i*PI/4+.45*(1-part(t,0,.55));
      const pos=(d,h)=>[b.x+d*cos(angle)-h*sin(angle), b.y+d*sin(angle)+h*cos(angle)];
      streak(put,...pos(r,0),...pos(r*.707,r*.707),2,'#96dfff');
      for (let j=0;j<3;j++) {
        const d=r-4-j*4;
        const color=j===1?'#ffe19b':'#fbf3d9';
        if ((i>>j)&1) streak(put,...pos(d,-5),...pos(d,5),2,color);
        else for (const s of [-1,1]) streak(put,...pos(d,2*s),...pos(d,5*s),2,color);
      }
    }
    put(b.x,b.y,16,'#20284f');
    for (let i=0;i<12;i++) put(b.x+5*cos(i*.25+t*5),b.y+5*sin(i*.25+t*5),5,'#fff2bb');
    burst(put,b.x,b.y,part(t,.51,1),['#affcff','#eac472']);
  },
  wings(put,{a,b},t) {
    for (const side of [-1,1]) for (let i=0;i<3;i++) {
      const x=a.x+side*(12+i*14)*part(t,0,.32), y=a.y-5*i+7;
      streak(put,x-7,y,x+7,y,5,'#122039');
      streak(put,x-5,y+3,x+5,y+3,2,'#78dcfb');
      streak(put,x,y-13,x,y-1,2,'#ffdb83');
      put(x+side*3,y-8,6,'#fff5d8');
      put(x+side*3,y-13,3,'#e35736');
      const k=part(t,.24+.06*i,.56+.07*i);
      if (k>0 && k<1) {
        const tip=arc({x,y},b,k,10);
        streak(put,...arc({x,y},b,max(0,k-.1),10),...tip,3,'#ffab3e');
        put(...tip,5,'#fffed9');
      }
      burst(put,b.x+side*i*5,b.y-i*2,part(t,.5+.07*i,1),['#fffbd1','#ff963e','#82d9ff'],{reach:17});
    }
  },
  slash(put, { b, way }, t) {
    const cut = part(t, 0.22, 0.52);
    const fade = part(t, 0.5, 0.85);
    if (cut > 0 && fade < 1) {
      const lean = way.x >= 0 ? 1 : -1;
      const steps = 46;
      for (let i = 0; i < steps * cut; i += 1) {
        const at = i / steps;
        if (at < fade) continue;
        const angle = -2.2 + at * 3;
        const thick = 11 * sin(PI * at) ** 1.3;
        for (let r = 0; r <= thick; r += DOT) {
          put(b.x + lean * (cos(angle) * (24 - r) - 4), b.y + sin(angle) * (24 - r), 2.4, r < 3 ? '#ffffff' : r < 7 ? '#ffe9a8' : '#ffb63c');
        }
      }
    }
    burst(put, b.x, b.y, part(t, 0.42, 1), SPARK, { count: 9, reach: 24 });
  },
  thrust(put, { b, way }, t) {
    const go = part(t, 0.15, 0.42);
    const fade = part(t, 0.45, 0.75);
    if (go > 0 && fade < 1) {
      const from = { x: b.x - way.x * 30, y: b.y - way.y * 30 };
      const tip = { x: from.x + way.x * 40 * go, y: from.y + way.y * 40 * go };
      const tail = { x: from.x + way.x * 40 * fade, y: from.y + way.y * 40 * fade };
      for (const [size, color] of [[7, '#ffb63c'], [4, '#fff7dc']]) streak(put, tail.x, tail.y, tip.x, tip.y, size, color);
    }
    const hit = part(t, 0.42, 0.7);
    if (hit > 0 && hit < 1) star(put, b.x + way.x * 6, b.y + way.y * 6, 16 * sin(PI * hit), '#ffffff');
    burst(put, b.x, b.y, part(t, 0.42, 1), SPARK, { count: 7, reach: 22 });
  },
  ram(put, { b, way }, t) {
    const hit = part(t, 0.38, 0.72);
    if (hit > 0 && hit < 1) {
      for (let i = 0; i < 8; i += 1) {
        const angle = (i / 8) * PI * 2 + 0.2;
        const near = 6 + 12 * hit;
        streak(put, b.x + cos(angle) * near, b.y + sin(angle) * near, b.x + cos(angle) * (near + 9 * (1 - hit)), b.y + sin(angle) * (near + 9 * (1 - hit)), 4, i % 2 ? '#ffd23c' : '#ffffff');
      }
    }
    puff(put, b.x - way.x * 6, b.y + 16, part(t, 0.4, 1), EARTH, { count: 9, reach: 20, size: 8, rise: 6 });
  },
  arrows(put, { a, b, far }, t) {
    for (let i = 0; i < 5; i += 1) {
      const start = .20 + i * .035;
      const go = part(t, start, start + 0.42);
      const to = { x: b.x + (spread(i, 6) - 0.5) * 26, y: b.y + (spread(i, 7) - 0.5) * 24 + 4 };
      const from = { x: a.x, y: a.y - 4 + (i - 2.5) * 5 };
      const height = 12 + far * 7;
      if (t <= start) continue;
      const [x, y] = arc(from, to, go, height);
      const [px, py] = arc(from, to, go - 0.06, height);
      const long = hypot(x - px, y - py) || 1;
      const [dx, dy] = [(x - px) / long, (y - py) / long];
      if (go === 1 && t > 0.92) continue;
      streak(put, x - dx * 18, y - dy * 18 + 1, x, y + 1, 2, '#4a2c14');
      streak(put, x - dx * 18, y - dy * 18, x, y, 2, '#d9ab66');
      streak(put, x - dx * 19, y - dy * 19, x - dx * 14, y - dy * 14, 2, '#ffffff');
      put(x, y, 4, '#eef3f6');
      burst(put, to.x, to.y, part(t, start + 0.42, start + 0.66), SPARK, { count: 5, reach: 10, size: 3 });
    }
  },
  stones(put, { a, b, far }, t) {
    for (let i = 0; i < 4; i += 1) {
      const start = i * 0.06;
      const go = part(t, start, start + 0.5);
      if (t <= start) continue;
      const to = { x: b.x + (spread(i, 8) - 0.5) * 22, y: b.y + (spread(i, 9) - 0.5) * 20 };
      const [x, y] = arc(a, to, go, 10 + far * 6);
      if (go < 1) { put(x, y, 7, '#3b332c'); put(x - 0.6, y - 0.6, 5, '#b9b0a2'); }
      burst(put, to.x, to.y, part(t, start + 0.5, start + 0.8), EARTH, { count: 6, reach: 13, size: 4 });
    }
  },
  boulder(put, { a, b, far }, t) {
    const go = part(t, 0, 0.6);
    if (go < 1) {
      const [x, y] = arc({ x: a.x, y: a.y - 12 }, b, go, 26 + far * 8);
      put(x, y, 15, '#2c2520');
      put(x, y, 12, '#8b8378');
      put(x - 2, y - 2, 6, '#c4bcae');
    }
    burst(put, b.x, b.y, part(t, 0.6, 1), ['#c4bcae', '#8b8378', ...EARTH], { count: 14, reach: 26, size: 6 });
    puff(put, b.x, b.y + 12, part(t, 0.6, 1), EARTH, { count: 9, reach: 22, size: 11 });
  },
  shot(put, { a, b, way }, t) {
    const muzzle = { x: a.x + way.x * 24, y: a.y + way.y * 24 + 2 };
    puff(put, muzzle.x + way.x * 6, muzzle.y + way.y * 6 - 2, part(t, 0.06, 1), SMOKE, { count: 8, reach: 12, size: 9, rise: 12 });
    const flash = part(t, 0, 0.2);
    if (flash > 0 && flash < 1) { star(put, muzzle.x, muzzle.y, 15 * sin(PI * flash), '#ffd23c'); put(muzzle.x, muzzle.y, 8, '#ffffff'); }
    for (let i = 0; i < 3; i += 1) {
      const start = 0.05 + i * 0.05;
      const go = part(t, start, start + 0.24);
      const to = { x: b.x + (spread(i, 10) - 0.5) * 20, y: b.y + (spread(i, 11) - 0.5) * 20 };
      if (go > 0 && go < 1) {
        const tail = max(0, go - 0.28);
        streak(put, muzzle.x + (to.x - muzzle.x) * tail, muzzle.y + (to.y - muzzle.y) * tail, muzzle.x + (to.x - muzzle.x) * go, muzzle.y + (to.y - muzzle.y) * go, 2.4, '#ffe9a0');
      }
      burst(put, to.x, to.y, part(t, start + 0.24, start + 0.6), SPARK, { count: 6, reach: 13, size: 4 });
    }
  },
  cannon(put, { a, b, way, far }, t) {
    const muzzle = { x: a.x + way.x * 24, y: a.y + way.y * 24 + 2 };
    puff(put, muzzle.x + way.x * 8, muzzle.y + way.y * 8 - 2, part(t, 0.04, 0.9), SMOKE, { count: 11, reach: 17, size: 13, rise: 14 });
    const flash = part(t, 0, 0.18);
    if (flash > 0 && flash < 1) { burst(put, muzzle.x, muzzle.y, flash, FIRE, { count: 9, reach: 20, size: 9 }); put(muzzle.x, muzzle.y, 12 * (1 - flash), '#ffffff'); }
    const go = part(t, 0.06, 0.5);
    if (go > 0 && go < 1) {
      const [x, y] = arc(muzzle, b, go, far * 6);
      put(x, y, 9, '#14100e');
      put(x - 1.4, y - 1.4, 4, '#77706a');
    }
    const boom = part(t, 0.5, 1);
    puff(put, b.x, b.y, part(t, 0.54, 1), ['#5b544c', '#8f897f'], { count: 10, reach: 22, size: 13, rise: 16 });
    if (boom > 0 && boom < 0.6) { const r = 34 * sin(PI * min(1, boom * 1.4)); put(b.x, b.y, r, '#e2401a'); put(b.x, b.y, r * 0.76, '#ff8a1f'); put(b.x, b.y - 1, r * 0.5, '#ffd23c'); put(b.x, b.y - 1, r * 0.26, '#ffffff'); }
    burst(put, b.x, b.y, boom, [...FIRE, '#5a3a1e'], { count: 16, reach: 34, size: 6 });
  },
  // 책략가가 부채로 일으킨 바람
  gust(put, { a, b, way }, t) {
    for (let i = 0; i < 3; i += 1) {
      const go = part(t, i * 0.1, 0.62 + i * 0.1);
      if (go <= 0 || go >= 1) continue;
      const [x, y] = [a.x + (b.x - a.x) * go, a.y + (b.y - a.y) * go];
      const r = 9 + go * 8;
      for (let k = -8; k <= 8; k += 1) {
        const angle = (k / 8) * 1.1;
        const [c, s] = [cos(angle), sin(angle)];
        put(x + (way.x * c - way.y * s) * r - way.x * r, y + (way.y * c + way.x * s) * r - way.y * r, 4 - abs(k) * 0.25, i % 2 ? '#d8fff6' : '#7fe3d2');
      }
    }
    burst(put, b.x, b.y, part(t, 0.6, 1), ['#ffffff', '#d8fff6', '#7fe3d2'], { count: 9, reach: 20 });
  },
  // 불화살이 날아가 칸 전체가 타오른다.
  fire(put, { a, b, far }, t) {
    const go = part(t, 0, 0.4);
    if (go > 0 && go < 1) {
      for (let i = 0; i < 3; i += 1) {
        const to = { x: b.x + (i - 1) * 11, y: b.y + 8 };
        for (let k = 0; k < 6; k += 1) {
          const [x, y] = arc({ x: a.x, y: a.y - 6 }, to, max(0, go - k * 0.035), 16 + far * 6 + i * 4);
          put(x, y, 7 - k, FIRE[min(3, floor(k * 0.7))]);
        }
      }
    }
    const burn = part(t, 0.38, 1);
    if (burn <= 0 || burn >= 1) return;
    const tall = min(1, burn * 5) * min(1, (1 - burn) * 3);
    for (let i = 0; i < 9; i += 1) {
      const x = b.x - 20 + i * 5;
      const flick = 0.65 + 0.35 * sin(burn * 34 + i * 2.1);
      const h = (18 + spread(i, 12) * 18) * tall * flick;
      for (let y = 0; y < h; y += DOT) {
        const up = y / h;
        put(x + sin(burn * 26 + y * 0.24 + i) * 2.4 * up, b.y + 21 - y, 9 * (1 - up * 0.8), up < 0.3 ? FIRE[1] : up < 0.65 ? FIRE[2] : FIRE[3]);
      }
      put(x, b.y + 19, 5 * tall, FIRE[0]);
    }
    for (let i = 0; i < 10; i += 1) {
      const life = (burn * 1.8 + spread(i, 13)) % 1;
      put(b.x + (spread(i, 14) - 0.5) * 44, b.y + 14 - life * 44, 3 * (1 - life) * tall + 1, FIRE[i % 3]);
    }
  },
  heal(put, { b }, t) {
    const glow = sin(PI * min(1, t));
    for (let i = 0; i < 22; i += 1) {
      const angle = (i / 22) * PI * 2 + t * 3;
      put(b.x + cos(angle) * 21, b.y + 18 + sin(angle) * 7, 3.4 * glow, i % 2 ? '#d6ffe2' : '#5fe08a');
    }
    for (let i = 0; i < 6; i += 1) {
      const life = part(t, i * 0.08, 0.6 + i * 0.08);
      if (life <= 0 || life >= 1) continue;
      const x = b.x + [-15, 9, -4, 16, -10, 3][i];
      const y = b.y + 16 - life * 38;
      const r = (i % 2 ? 3.4 : 4.6) * sin(PI * life);
      for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { put(x + dx * r, y + dy * r, r + 1.4, '#1d7a45'); }
      for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { put(x + dx * r, y + dy * r, r, '#b6ffcd'); }
    }
  },
  // 머리 위를 도는 별
  confuse(put, { b }, t) {
    const show = min(1, t * 5) * min(1, (1 - t) * 4);
    for (let i = 0; i < 26; i += 1) {
      const angle = i * 0.42 - t * 11;
      const r = 1 + i * 0.86;
      put(b.x + cos(angle) * r, b.y - 2 + sin(angle) * r * 0.8, 3.6 * show, i % 3 ? '#b88cff' : '#7046c8');
    }
    for (let i = 0; i < 4; i += 1) {
      const angle = (i / 4) * PI * 2 + t * 9;
      star(put, b.x + cos(angle) * 19, b.y - 15 + sin(angle) * 6, 6 * show, '#ffe27a');
    }
  },
  level(put, { b }, t) {
    for (let i = 0; i < 9; i += 1) {
      const life = part(t, spread(i, 15) * 0.4, 0.6 + spread(i, 15) * 0.4);
      if (life <= 0 || life >= 1) continue;
      const x = b.x - 20 + i * 5;
      streak(put, x, b.y + 20 - life * 40, x, b.y + 20 - max(0, life - 0.3) * 40, 3, i % 2 ? '#ffd23c' : '#fff3b0');
    }
    burst(put, b.x, b.y, part(t, 0.1, 1), ['#fff3b0', '#ffd23c'], { count: 12, reach: 26 });
  },
  // 물러나며 일으킨 먼지
  fall(put, { b }, t) {
    puff(put, b.x, b.y + 12, t, ['#e6dcc8', '#c9b898', '#a98a58'], { count: 13, reach: 24, size: 13, rise: 12 });
  },
};

// one: { kind, from, to, t }. from과 to는 칸이고, tile·originX·originY는 화면의 배율과 자리다.
export function drawEffect(ctx, { kind, from, to, t, clock=t, crest, water=false, shield=false, classic=false, compact=false }, { tile, originX, originY }) {
  if (!(t > 0 && t < 1)) return;
  const scale = tile / UNIT;
  const middle = ({ x, y }) => ({ x: (x + 0.5) * UNIT, y: (y + 0.5) * UNIT });
  const [a, b] = [middle(from), middle(to)];
  const long = hypot(b.x - a.x, b.y - a.y);
  const put = (x, y, size, color) => {
    const wide = round(size / DOT) * DOT;
    if (wide <= 0) return;
    const [left, top] = [round((x - wide / 2) / DOT) * DOT, round((y - wide / 2) / DOT) * DOT];
    const [x1, y1] = [round(left * scale), round(top * scale)];
    ctx.fillStyle = color;
    // 큰 덩어리는 모서리를 깎아 둥글게 보인다.
    const cut = wide >= 6 ? max(DOT, round(wide * 0.2 / DOT) * DOT) : 0;
    const [w, h] = [round((left + wide) * scale) - x1, round((top + wide) * scale) - y1];
    const c = round(cut * scale);
    ctx.fillRect(originX + x1 + c, originY + y1, w - c * 2, h);
    if (c) {
      ctx.fillRect(originX + x1, originY + y1 + c, c, h - c * 2);
      ctx.fillRect(originX + x1 + w - c, originY + y1 + c, c, h - c * 2);
    }
  };
  // 타격 순간에만 중심에서 바깥으로 튀는 짧은 섬광.
  const impact = EFFECTS[kind].impact;
  if (['slash','thrust','ram','arrows','stones','shot','boulder','cannon'].includes(kind)) {
    const age = (t - impact) * EFFECTS[kind].ms / 155;
    if (age >= 0 && age < 1) {
      for (let i = 0; i < 8; i++) {
        const angle = PI * (i + .5) / 4;
        const inner = 4 + 24 * age;
        const outer = inner + (1-age) * (i % 2 ? 10 : 18);
        streak(put, b.x + inner*cos(angle), b.y + inner*sin(angle),
          b.x + outer*cos(angle), b.y + outer*sin(angle), 3-age, age < .4 ? '#fffbd8' : '#ffb63c');
      }
    }
  }
  const way=long?{x:(b.x-a.x)/long,y:(b.y-a.y)/long}:{x:1,y:0};
  const frame={a,b,far:long/UNIT,way};
  if(!classic && !compact) detail(put,frame,kind,t,clock,crest,water,shield);
  DRAW[kind](put,frame,t);

}

// 경로 위의 지난 위치를 따라 흔적을 그린다. 방향을 바꿔도 모서리를 건너뛰지 않는다.
export function drawTrail(ctx, {path, at}, battle, {tile, originX, originY}) {
  const dot = Math.max(1, round(tile / 32));
  for (let i = 1; i <= 12; i++) {
    const past = at - i / 10;
    if (past < 0) break;
    const index = Math.floor(past);
    const a = path[index], b = path[index+1];
    const dx = b.x-a.x, dy = b.y-a.y;
    const x = a.x + dx*(past-index), y = a.y + dy*(past-index);
    const terrain = battle.rows[round(y)][round(x)];
    const water = 'rsw'.includes(terrain) && battle.theme !== 'deck';
    const snow = battle.theme === 'snow';
    const width = dot * (i < 5 ? 3 : i < 9 ? 2 : 1);
    for (const side of [-1,1]) {
      const drift = side * (water ? .13 + i*.021 : .12 + .08*sin(i*7+side));
      const left = originX + round(tile*(x+.5+dy*drift));
      const top = originY + round(tile*(y+.78-dx*drift-(water ? 0 : i*.024)));
      ctx.fillStyle = water ? (i%2 ? '#e6ffffdf' : '#87dcfaaa') :
        snow ? '#effaffcf' : battle.theme === 'deck' ? '#dfb97c99' : (i%2 ? '#ffdf99b0' : '#c99557af');
      ctx.fillRect(left,top,width,water ? dot : width);
    }
  }
}

// Pixel trails use the same clock as the actual hit, even when a skill retimes its flight.
function detail(put,{a,b,way:w,far},kind,t,clock,crest,water,shield){
  const age=(clock-EFFECTS[kind].impact)*EFFECTS[kind].ms/240;
  const xy=(d,h)=>[b.x+w.x*d-w.y*h,b.y+w.y*d+w.x*h];
  if(kind==='slash'||kind==='thrust'){
    const blade=kind==='slash';
    for(let i=0;i<28;i++){
      const u=(t-.18-i*.009)/.24;
      if(u<0||u>1.4)continue;
      const h=blade?22*(u-1):0, d=blade?4-28*(1-u)**2:36*(u-1);
      for(const sign of [-1,1]){
        const at=xy(d,h+sign*(blade?2:4+i*.16));
        put(...at,8-i*.19,blade?'#247edc66':'#e8481877');
        put(...at,4-i*.1,blade?'#96faff':'#ffe98c');
      }
    }
  }
  if(kind==='arrows'){
    for(let i=0;i<5;i++){
      const u=(t-.2-i*.035)/.42;
      if(u<=0||u>1.2)continue;
      const end={x:b.x+(spread(i,6)-.5)*26,y:b.y+(spread(i,7)-.5)*24+4};
      for(let j=0;j<12;j++){
        const v=u-j*.016;
        if(v>0&&v<1)put(...arc({x:a.x,y:a.y-4+(i-2.5)*5},end,v,12+far*7),3-j*.16,j<5?'#fff1bccc':'#fff2b259');
      }
    }
  }
  if(kind==='fire'&&age>=0){
    const heat=part(clock,.42,1);
    for(let i=0;i<10;i++){
      const u=(heat*2+spread(i,4))%1;
      const x=b.x+30*(spread(i,8)-.5)+8*u;
      put(x,b.y-8-27*u,6+10*u,u>.65?'#30273938':'#51333588');
      put(x+sin(12*u+i)*4,b.y+9-36*u,4-2*u,i%2?'#ffb32a':'#ff662a');
    }
  }
  if(!water && (kind==='rush'||kind==='ram') && t<.86){
    for(let i=0;i<9;i++){
      const u=t-i*.045;
      if(u<0)continue;
      const v=part(u,0,.62);
      put(a.x+(b.x-a.x)*v,a.y+(b.y-a.y)*v+12+sin(7*i)*6,10-i*.8,i%2?'#ecd5a388':'#8d684999');
    }
  }
  if(age>=0&&age<1&&(water||shield||kind==='fall')){
    const gold=kind==='fall';
    for(let i=0;i<14;i++){
      const side=i%2?1:-1;
      const x=side*(4+age*(9+20*spread(i,5)));
      const y=10-(water?1:0)*5-(11+spread(i,8)*23)*4*age*(1-age);
      streak(put,b.x+x,b.y+y,b.x+x*.82,b.y+y+4,water?4:2,water?'#57d9ff':'#ff9d32');
      put(b.x+x,b.y+y,water?3:2,water?'#edffff':'#fffac4');
    }
    if(gold)for(const sign of [-1,1]){
      const r=10+age*13;
      streak(put,b.x-r,b.y+sign*r,b.x+r,b.y-sign*r,5-3*age,'#ffcd51');
      star(put,b.x,b.y,12*(1-age),'#fffbe0');
    }
  }
  if(crest){
    const {index,color}=crest;
    const count=4+index%6, offset=floor(index/6)*PI/36;
    const r=12+12*sin(PI*t);
    // The seal opens at the weapon, then breaks into rays at the target.
    const center=age<0?a:b;
    if(age>=0 && age<1){
      const accents={dragon:'#5affd5',formation:'#96deff',wings:'#7cecff',rush:'#ffb14d',pincer:'#ff8792',volley:'#ffe789'};
      const accent=accents[kind]??'#ffe6aa';
      // Paired brush strokes sweep along the attack axis and leave the target readable.
      for(const side of [-1,1]){
        let prev;
        for(let j=0;j<=20;j++){
          const u=j/20;
          const bend=kind==='dragon'?sin(u*PI*2)*8:kind==='pincer'?12:kind==='formation'?0:4;
          const width=sin(u*PI)*(10+bend+4*age);
          const distance=min(96,far*UNIT);
          const pos=xy((u-1)*distance+age*11,side*width);
          if(prev&&j>age*20){
            streak(put,...prev,...pos,6,accent+'55');
            streak(put,...prev,...pos,2,j%5?accent:'#fff8c7');
          }
          prev=pos;
        }
      }
      for(let i=0;i<count;i++){
        const angle=i*2*PI/count+offset;
        const at=r=>[b.x+cos(angle)*r,b.y+sin(angle)*r];
        const r=24+age*10;
        streak(put,...at(r),...at(r+10*(1-age)),3,accent);
        put(...at(r+10*(1-age)),3,'#fff6cb');
      }
    }
    for(let i=0;i<count;i++){
      const angle=i*2*PI/count+offset+t*(index%2?1:-1)*.85;
      const point=(radius,turn=0)=>[center.x+cos(angle+turn)*radius,center.y+sin(angle+turn)*radius];
      const radius=age<0?r*.72:18+12*min(1,age);
      if(age>1)continue;
      const edge=point(radius+6, .16);
      streak(put,...point(radius-3),...edge,5,color);
      streak(put,...edge,...point(radius+2,.36),2,'#ffe99e');
      put(...point(radius-3),3,'#fffce0');
    }
    if(age<0){
      const u=part(clock,0,EFFECTS[kind].impact);
      for(let i=0;i<14;i++){
        const v=max(0,u-i*.023);
        put(...arc(a,b,v,10+index%5*3),5-i*.23,i<3?'#fffac4':color);
      }
    }
  }
}
