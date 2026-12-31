import { closed, passageAt } from './siege.js';
// 같은 병과 안의 고정 병종. 명칭과 수치는 게임용 각색이다.
// officer, 기초 병과, 진영, 승급 경로, 이동, 사거리, 반격, 일반 공격 효과, 연출, 문양
const rows = {
  light: ['crassusYoung','cavalry','rome','경기병 기동기병 선봉기병',7,1,1,'평지 공격 +6% · 받는 피해 +8%','thrust','wing'],
  heavy: ['murat','cavalry','france','중장기병 철갑기병 근위중기병',6,1,1,'원거리에서 받는 피해 −9% · 숲 공격 −10%','ram','helm'],
  bow: ['richardArcher','archer','valois','장궁병 숙련장궁병 명궁대',3,3,2,'거리 3 공격 +6% · 인접 공격 −15%','arrows','bow'],
  cross: ['huangzhong','archer','shu','석궁병 강노병 연노대',4,2,2,'기병·궁기병 상대 +8% · 인접 공격 −5%','arrows','cross'],
  javelin: ['langaros','archer','tribe','투창병 숙련투창병 정예투창병',5,2,1,'인접 공격 +12% · 거리 2 공격 −8%','thrust','spear'],
  siege: ['marmont','cannon','france','공성병 공성포대 중공성포대',3,3,3,'성·닫힌 문 공격 +20% · 그 외 공격 −6%','cannon','tower'],
  tiger: ['caochun','cavalry','wei','호표기 호표정기 호표친위기',6,1,1,'평지의 궁병 상대 +10% · 숲 공격 −5%','rush','fang'],
  white: ['chendao','spear','shu','백이병 백이정병 백이친위대',3,1,1,'붙어서 받는 피해 −6% · 원거리에서 받는 피해 +4%','thrust','feather'],
  gaema: ['galno','cavalry','goguryeo','개마무사 철갑개마무사 왕실개마대',5,1,1,'붙어서 받는 피해 −14% · 숲 이동 비용 3','ram','horse'],
  flower: ['gimyusin','cavalry','silla','화랑 화랑선봉 화랑대장',6,1,1,'성에서 받는 피해 −10% · 여울에서 받는 피해 +5%','slash','flower'],
  rocket: ['yimongseo','archer','joseon','신기전병 신기전대 정예신기전대',3,3,1,'거리 3 공격 +10% · 인접 공격 −18%','volley','rocket'],
  keshig: ['khasar','horsearcher','mongol','케식 케식정병 칸친위대',6,2,1,'거리 2 공격 +8% · 인접 공격 −8%','arrows','moon'],
  legion: ['caesar','infantry','rome','군단병 숙련군단병 정예군단병',4,1,1,'평지에서 받는 피해 −7% · 숲에서 받는 피해 +6%','slash','eagle'],
  phalanx: ['krateros','spear','macedon','팔랑크스 중장팔랑크스 왕실팔랑크스',3,1,1,'기병·궁기병 상대 +12% · 숲 공격 −12%','thrust','pikes'],
  immortal: ['ariobarzanes','infantry','persia','불사부대 불사정예대 왕실불사대',4,1,1,'성에서 받는 피해 −14% · 평지에서 받는 피해 +5%','slash','sun'],
  samurai: ['maeda','spear','oda','사무라이 무사대장 선봉무사장',3,1,1,'보병 상대 +12% · 원거리에서 받는 피해 +8%','slash','blade'],
  english: ['montgomery','archer','england','잉글랜드장궁병 왕실장궁병 근위장궁병',3,3,2,'기병·궁기병 상대 +12% · 인접 공격 −15%','arrows','crown'],
  guard: ['mortier','musket','france','근위대 중견근위대 고참근위대',4,2,2,'원거리에서 받는 피해 −10% · 숲 공격 −8%','shot','star'],
  janissary: ['izmailAgha','musket','ottoman','예니체리 정예예니체리 술탄친위대',4,2,2,'거리 2 공격 +10% · 인접 공격 −10%','shot','crescent'],
  tusk: ['chandragupta','elephant','maurya','인도전투코끼리 중장전투코끼리 왕실코끼리대',4,1,1,'평지 공격 +10% · 원거리에서 받는 피해 +10%','ram','tusk'],
};

export const corps = Object.fromEntries(Object.entries(rows).map(([id, row]) => {
  const [officer,type,side,path,move,range,reply,trait,weapon,mark] = row;
  const names = path.split(' ');
  return [id,{id,officer,type,side,names,name:names[0],move,range,reply,trait,weapon,mark}];
}));
// 이름이나 진영으로 추정하지 않는다. 같은 병과의 새 출전에만 적용한다.
export const assignment = {
  ...Object.fromEntries(Object.values(corps).map(c => [c.officer,c.id])),
  charlesboldRelief_middletonCT: 'bow',
  blackPrinceBow: 'english',
  mehmedIIBow: 'janissary',
};
export const corpsOf = u => !u.afloat && corps[u.corps]?.type === u.type ? corps[u.corps] : null;

export const activeCorps = u => u.basicOrders ? null : corpsOf(u);

export function corpsFactor(state,a,d) {
  if (!a.corps && !d.corps) return 1;
  const dist = Math.abs(a.x-d.x)+Math.abs(a.y-d.y);
  const p = passageAt(state,d);
  const tile = p && !closed(state,p) ? '.' : state.rows[d.y][d.x];
  const plain = tile === '.', wood = tile === 'f', fort = tile === 'c';
  const horse = d.type === 'cavalry' || d.type === 'horsearcher';
  let factor = 1;
  switch (activeCorps(a)?.id) {
    case 'light': if (plain) factor *= 1.06; break;
    case 'heavy': if (wood) factor *= .9; break;
    case 'bow': factor *= dist === 3 ? 1.06 : dist === 1 ? .85 : 1; break;
    case 'cross': factor *= (horse ? 1.08 : 1)*(dist === 1 ? .95 : 1); break;
    case 'javelin': factor *= dist === 1 ? 1.12 : dist === 2 ? .92 : 1; break;
    case 'siege': {
      factor *= (p ? closed(state,p) : fort) ? 1.2 : .94;
      break;
    }
    case 'tiger': factor *= plain && d.type === 'archer' ? 1.1 : wood ? .95 : 1; break;
    case 'rocket': factor *= dist === 3 ? 1.1 : dist === 1 ? .82 : 1; break;
    case 'keshig': factor *= dist === 2 ? 1.08 : dist === 1 ? .92 : 1; break;
    case 'phalanx': factor *= (horse ? 1.12 : 1)*(wood ? .88 : 1); break;
    case 'samurai': if (d.type === 'infantry') factor *= 1.12; break;
    case 'english': factor *= (horse ? 1.12 : 1)*(dist === 1 ? .85 : 1); break;
    case 'guard': if (wood) factor *= .92; break;
    case 'janissary': factor *= dist === 2 ? 1.1 : .9; break;
    case 'tusk': if (plain) factor *= 1.1; break;
  }
  switch (activeCorps(d)?.id) {
    case 'light': return factor*1.08;
    case 'flower': return factor*(fort ? .90 : tile === 'r' ? 1.05 : 1);
    case 'heavy': return factor*(dist > 1 ? .91 : 1);
    case 'white': return factor*(dist === 1 ? .94 : 1.04);
    case 'gaema': return factor*(dist === 1 ? .86 : 1);
    case 'legion': return factor*(plain ? .93 : wood ? 1.06 : 1);
    case 'immortal': return factor*(fort ? .86 : plain ? 1.05 : 1);
    case 'samurai': return factor*(dist > 1 ? 1.08 : 1);
    case 'guard': return factor*(dist > 1 ? .9 : 1);
    case 'tusk': return factor*(dist > 1 ? 1.1 : 1);
    default: return factor;
  }
}
