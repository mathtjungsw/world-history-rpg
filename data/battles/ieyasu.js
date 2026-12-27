import { own, foes, pick, beat, fall, alive, within, come, weaken } from './army.js';
import { adapted as X, guideBy } from './lines.js';
import { officers } from '../officers.js';
import { marune } from './nobunaga/early.js';
import { mikata } from './nobunaga/ring.js';
import { takatenjin } from './nobunaga/last.js';

const side = 'tokugawa';
const words = { infantry:'보병', spear:'장창대', archer:'궁병', cavalry:'기마대', musket:'철포대', cannon:'대포대' };
const early = 'tadatsugu ishikawaK honda';
const clan = 'honda tadatsugu sakakibara ishikawaK';
const east = 'iiN honda sakakibara fukushimaM kurodaN';
const late = 'hidetada masazumi todo';
const guide = guideBy('ieyasu');

// 보관 지도의 성벽은 통과 지점을 명시한다. 열린 입구는 여러 칸을 함께 쓴다.
function fort(rows, cells, name, turn) {
  const gates = new Set(cells.map(([x,y]) => y*rows[0].length+x));
  const walls = rows.flatMap((row,y) => [...row].flatMap((c,x) => {
    const key = y*row.length+x;
    return c==='c' && !gates.has(key) ? [key] : [];
  }));
  return {version: 1, walls, passages: [{name, cells, breach:true, turn}]};
}

function battle(title, opponent, enemy, chart, level, team, units, aim, hint, moment, options={}) {
  const rows = typeof chart==='string' ? chart.trim().split(/\s+/) : [...chart];
  const {home=[1,4], spots=[[2,3],[2,5],[1,2],[1,6]], max=4, bonus, label='도쿠가와군', turn=3, effects=[], ...extra} = options;
  const hold = typeof aim==='number';
  const reach = Array.isArray(aim);
  const targets = hold || reach ? [] : aim.split(' ');
  const objective = hold ? aim+'턴 버티거나 적 전멸' : reach ? '이에야스가 '+aim[0]+'에 도착' : targets.map(k=>officers[k].name).join(' · ')+' 격파';
  const win = hold ? [{type:'after',turn:aim},{type:'rout',side:opponent}] : reach ? [{type:'reach',unit:'ieyasu',cells:aim[1]}] : beat(...targets);
  const challenge = bonus ? within(bonus) : alive(side);
  const verb = reach ? aim[2] : '방어 성공';
  return {
    title, rows, sides:[side,opponent], sideNames:{[side]:label,[opponent]:enemy}, focus:'ieyasu',
    goal:'목표: '+objective+' · 이에야스 퇴각 시 패배 · 도전: '+challenge[0].text,
    units:[...own(side,1,['ieyasu',...home]),...foes(opponent,level,words,units)],
    muster:{size:[max-1,max],level:Math.max(1,level-3),spots:spots.slice(0,max-1),choose:pick(team)},
    win, lose:fall('ieyasu'), bonus:challenge,
    ...((hold||reach) && {victory:{title:verb,verb}}),
    turns:[{turn:1,talk:[guide(hint)]},{turn,effects,talk:[X('ieyasu',moment)]}], ...extra,
  };
}

export const otaka = battle('쌀을 실은 밤','oda','오다군',`
  mmf..f...f..m
  .mf....f...mm
  ..f..m...f...
  ....ff...f...
  .f.....m....c
  ...f..f.....c
  .....f....f..
  .m......ff...
  mm..mm....mmm`, 2,early,
  [['spear',5,4],['archer',7,3],['infantry',8,5],['spear',10,4,0,'hold'],['archer',11,6],['infantry',6,1]],
  ['동쪽 오다카성',[[12,4],[12,5]],'군량 반입 성공'],
  '쌀은 내 부대가 운반한다. 동쪽 끝 성 두 칸 중 하나에서 행동을 마쳐라.',
  '앞에 선 이들만 보고 달리지 마라. 마지막 짐이 들어가야 문을 닫을 수 있다.',
  {max:3,theme:'night',label:'마쓰다이라군',bonus:7});

const maruneMap = [...marune.rows];
maruneMap[7] = '...ccccccc.f..';
maruneMap[4] = '.f.c.....c....';
export const fortRaid = battle('마루네의 아침','oda','오다군',maruneMap,3,early,
  [['sakumaM',7,4,0,'hold'],['archer',5,5],['spear',7,6],['infantry',4,8],['archer',8,3],['spear',10,7]],
  'sakumaM','남쪽 두 길이 열렸다. 바깥의 적을 먼저 끊고 안으로 모여라.',
  '저 문을 어제는 멀리 돌아갔지. 오늘은 눈앞에 두고 아침을 맞는군.',
  {home:[7,9],spots:[[6,8],[8,8],[5,9]],max:3,label:'마쓰다이라군',
   siege:fort(maruneMap,[[5,7],[6,7],[7,7],[8,7]],'남쪽 입구',2)});

export const mikawa = battle('같은 깃발 아래','ikko','미카와 문도',`
  ...f....f....
  .ff..rr...f..
  .....rr....f.
  ...f.bb..f...
  .....bb......
  .f...dd..f...
  .....nn......
  ...f.rr.f...f
  ...f....ff...`,4,clan,
  [['spear',4,3],['archer',7,4],['infantry',7,6],['archer',8,2],['spear',10,4],['infantry',9,7],['cavalry',11,5]],
  5,'다리와 나루터를 나눠 지켜라. 다섯 턴만 버티면 된다.',
  '저편에서 내 이름을 부르는 자가 있다. 어디서 들은 목소린지 나는 알아.',
  {label:'마쓰다이라군'});

export const kakegawa = battle('가케가와의 포위선','imagawa','이마가와군',`
  ..f.....f....
  .m...f..ccccc
  ...f....c...c
  ......f.c...c
  ....f...c...c
  .f......c...c
  .....f..ccccc
  .f.f......f..
  .......f.....`,5,clan,
  [['asahinaY',10,4,0,'hold'],['spear',6,4],['archer',9,3],['infantry',5,2],['cavalry',7,7],['archer',9,5],['spear',6,6]],
  'asahinaY','서쪽 돌파구가 3턴에 열린다. 그때까지 성 밖의 군사를 상대한다.',
  '저 안에 있는 이들도 한때는 나를 모토야스라 불렀다.',{bonus:9});
kakegawa.siege = fort(kakegawa.rows,[[8,3],[8,4],[8,5]],'서쪽 돌파구',3);

export const ane = battle('아네가와의 왼쪽 날개','asakura','아사쿠라군',`
  ..ff..rr....f.
  .f....rr..f...
  .....fdd....f.
  ......bb..f...
  ...f..bb......
  ......dd..f...
  .f....nn....f.
  ....f.rr......
  ...f..rr...f..`,6,clan + ' hirateN',
  [['asakuraVan',11,4],['spear',8,3],['spear',9,6],['archer',10,2],['archer',10,5],['infantry',8,4],['cavalry',12,7],['infantry',11,1]],
  'asakuraVan','나루에서 중앙을 거들어라. 아사쿠라 선봉이 목표다.',
  '어제까지 물살을 살피던 자가 오늘 길을 낸다. 얕은 곳을 밟아라!',{max:5,bonus:8});

// 보관 전투의 적 위치와 탈출 지점을 유지하고 아군의 시점·편성을 바꾼다.
export const retreat = battle('미카타가하라에서 살아오라','takeda','다케다군',mikata.rows,7,clan + ' hirateN',
  mikata.units.filter(u=>u.side==='takeda').map(u=>[u.id?.split('-')[0] ?? u.officer,u.x,u.y,0,u.ai]),
  ['남쪽 하마마쓰 성문',mikata.win[0].cells,'귀환 성공'],
  '승부는 이미 났다. 남쪽 산 사이 성문 세 칸 중 한 곳으로 나를 보내라.',
  '저기 성이 보인다. 달리지 못하는 자는 고삐를 붙들어라!',
  {home:[7,5],spots:[[6,6],[8,6],[9,5],[6,5]],max:5,bonus:4,turn:2});

export const nagashino = battle('시타라가하라의 울타리','takeda','다케다군',`
  f...m.....f...
  ...f...f...f..
  ....f....m....
  ...f..f......f
  .........ff...
  ....f..f......
  ...f......m...
  .f....f...f...
  ....m....f...f`,8,clan + ' okudaira',
  [['katsuyori',12,4,1,'hold'],['yamagata',8,2],['spear',7,5],['cavalry',8,4],['archer',11,5],['spear',9,7],['cavalry',10,3],['musket',11,1]],
  'katsuyori','기마대를 숲 쪽으로 유인하라. 선두가 빠져나가면 가쓰요리에게 길이 열린다.',
  '울타리 뒤에 선 자도 앞에 나간 자도 귀를 열어라. 저쪽에서 신호가 온다.',
  {max:5,bonus:10,effects:[come('katsuyori')]});

const mountainFort = [...takatenjin.rows];
mountainFort[3] = 'mm..cccccc..m';
export const siege = battle('다카텐진의 마지막 밤','takeda','다케다군',mountainFort,9,clan + ' okudaira',
  [['okabe',6,2,1,'hold'],['spear',4,5],['spear',8,5],['infantry',7,4],['musket',5,1],['archer',6,1],['cavalry',10,5],['spear',3,5]],
  'okabe','북쪽 성에서 적이 나온다. 산 아래 넓은 곳으로 끌어내라.',
  '굶주린 사람들이 마지막 길을 나선다. 추격대는 앞으로 나서지 마라.',
  {home:[6,8],spots:[[5,8],[7,8],[4,7],[8,7]],max:5,theme:'night',
   siege:fort(mountainFort,[[5,3],[6,3],[7,3],[8,3]],'남쪽 출구',2),effects:[come('okabe')]});

export const iga = battle('이가 고갯길','bandit','길목의 무리',`
  mmm....mmm..m
  mff..f..mm...
  ....m.f.....f
  ..f.m...ff...
  ......m...f..
  .f..f...m....
  ...mm..f..f..
  .f....mm.....
  mmmf...m..mmm`,10,clan,
  [['archer',5,3],['infantry',5,5],['spear',8,2],['archer',9,4],['infantry',10,6],['spear',11,3],['archer',7,6]],
  ['동쪽 바닷길',[[12,3],[12,4],[12,5],[12,6]],'탈출 성공'],
  '동쪽 끝 4~7행에 닿아라. 낯선 무리와 싸우다 뒤에 처지면 안 된다.',
  '길을 물을 때 내 이름을 먼저 대지 마라. 오늘은 그게 제일 무거운 짐이구나.',{max:3,bonus:8});

export const nagakute = battle('나가쿠테의 역습','toyotomi','하시바군',`
  f...f..m..ff.
  .m....fm....f
  ...ff....f...
  .....f....f..
  ..f......f...
  .....f.m.....
  .f....fm..f..
  ...ff...f....
  f....f.....ff`,11,'iiN '+clan,
  [['ikeda',11,6],['moriN',10,2],['spear',8,1],['archer',9,3],['cavalry',7,4],['infantry',9,5],['musket',11,4],['spear',8,7]],
  'ikeda moriN','두 장수가 떨어져 있다. 한쪽을 먼저 몰아붙이고 돌아서라.',
  '우리 집으로 향하던 군대다. 저들을 먼저 만나러 온 보람이 있군.',{max:5,bonus:10});

export const sekigahara = battle('세키가하라, 산에서 내려온 군대','toyotomi','서군',`
  mmm....mm...mm
  .f...f...f....
  .....r......f.
  ...f.rr..f....
  ......rr......
  .f.....rr..f..
  ....f...r.....
  .......f..ff..
  mm..mmm....mmm`,13,east,
  [['ishidaM',12,3,2,'hold'],['otaniY',10,6],['ukitaH',9,2],['spear',8,4],['archer',11,5],['musket',10,3],['spear',7,7],['cavalry',8,1],['infantry',9,6]],
  'ishidaM otaniY','서군 두 진영을 무너뜨려라. 4턴에 남쪽 오타니 부대가 약해진다.',
  '산 위의 깃발이 움직인다. 오타니 쪽이다. 한 번 더 보고하라!',
  {max:5,turn:4,label:'동군',effects:[weaken(.72,'otaniY','infantry-1','spear-2')]});

export const winter = battle('오사카의 겨울, 차우스야마','toyotomi','도요토미군',`
  ..f....cccccc
  ...f...c....c
  .f.....c....c
  ....f..c....c
  ......fc....c
  .f.....c....c
  .......cccccc
  ...f..f....f.
  .f......f....`,14,late,
  [['sanadaN',8,4],['spear',5,3],['musket',9,3],['infantry',5,6],['archer',8,2],['spear',6,4]],
  6,'본진이 버티면 된다. 성안까지 들어가 싸울 까닭은 없다.',
  '성 안에서 답이 올 때까지 전령이 다닐 길을 열어 두라.',{max:3,theme:'snow'});
winter.siege = fort(winter.rows,[[7,3],[7,4]],'출격로',1);

export const summer = battle('덴노지, 무너지는 본진','toyotomi','도요토미군',`
  mm...f.......
  .m.f.....f..m
  .......f....m
  ...f.....f...
  ......f......
  .........f...
  ..f..f......f
  .m.....f...m.
  mmm......mmm.`,15,late,
  [['sanadaN',8,4,2],['spear',6,3],['cavalry',7,5],['infantry',9,6],['musket',10,4],['archer',9,2]],
  'sanadaN','노부시게의 돌격을 막아라. 본진 앞에서 고립되면 안 된다.',
  '미카타가하라의 먼지를 아직 기억한다. 내 깃발을 여기 세워라!',{max:3,bonus:8});
