import { alive, beat, come, fall, foes, own, pick, startle } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 북쪽 변방의 싸움. 함께 싸운 군관의 이름과 맵, 배치, 병력, 턴은 게임용 각색이다. 레벨은 순서표(scenario-yisunsin.js)에서 정한다.
const life = (by, text) => record('이충무공전서 행록', by, text);
const guide = guideBy('yimongseo');

// 1583년 겨울, 건원보. 여러 해 변방을 괴롭힌 울지내를 꾀어내 숨긴 군사로 사로잡았다.
export const geonwon = {
  title: '건원보 전투',
  goal: '목표: 울지내 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  rows: [
    'rrrrrrrrrrrrrr',
    '..f...rrr...f.',
    'f.......f.....',
    '..ff.......f..',
    '..f....f......',
    '.........f....',
    '.cc...f.......',
    '.cc......f..f.',
    '....f.........',
    'f......f...f..',
  ],
  sides: ['joseon', 'jurchen'],
  units: [
    ...own('joseon', 1, ['yisunsin', 3, 6], ['yimongseo', 3, 3]),
    ...foes('jurchen', 1, { cavalry: '여진 기병', archer: '여진 궁병', infantry: '울지내의 무리' }, [
      ['ulginae', 11, 5, 2, 'hold'], ['cavalry', 8, 4], ['archer', 9, 6], ['infantry', 8, 7], ['cavalry', 11, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 4], [4, 8]], choose: pick('imgyeongbeon yigyeongrok yiunryong') },
  win: beat('ulginae'),
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [life(null, '1583년 겨울, 여진의 추장 울지내가 변방을 크게 괴롭혀 조정이 근심했으나 아무도 잡지 못했다. 건원보에 부임한 이순신은 꾀를 써서 그를 불러냈다.'), guide('장군, 저를 눌러 고르고 파란 칸으로 옮긴 다음, 닿는 적을 눌러 공격하면 됩니다. 숲에 들어가면 덜 다칩니다.'), adapted('yisunsin', '적은 우리가 이것뿐인 줄 안다. 서두르지 말고 가까이 끌어들여라.')] },
    { turn: 3, effects: [come('ulginae', 'cavalry-2'), startle('jurchen')], talk: [life(null, '울지내는 가까이 사는 여진 사람들과 함께 왔다. 이순신이 숨겨 둔 군사들이 한꺼번에 일어났다.'), guide('적이 놀라 얼이 빠졌습니다. 지금입니다!')] },
  ],
  focus: 'yisunsin',
};

// 1588년 겨울, 시전부락. 벼슬 없이 흰옷을 입고 따라갔다. 이때 맡은 일은 기록마다 다르다.
export const sijeon = {
  title: '시전부락 전투',
  goal: '목표: 시전부락의 추장 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  rows: [
    'mmfmmmmfmmmmmm',
    'm...f....c..fm',
    'f......c...c..',
    '...f......f...',
    '........c...c.',
    '..f..f.....c..',
    '.......f......',
    'rrr.......f..f',
    'rrrrr..f......',
    'rrrrrrrr....f.',
  ],
  sides: ['joseon', 'jurchen'],
  units: [
    ...own('joseon', 1, ['yisunsin', 2, 4], ['yigyeongrok', 3, 5]),
    ...foes('jurchen', 1, { cavalry: '시전 기병', archer: '시전 궁병', infantry: '시전 군사' }, [
      ['sijeonChief', 11, 2, 2, 'guard'], ['cavalry', 7, 3], ['cavalry', 8, 6], ['archer', 8, 4, 0, 'hold'], ['infantry', 9, 3, 0, 'hold'], ['archer', 11, 5, 0, 'hold'], ['infantry', 10, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[1, 3], [2, 6]], choose: pick('yiunryong yimongseo imgyeongbeon') },
  win: beat('sijeonChief'),
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [record('선조실록', null, '1588년 정월, 북병사 이일은 밤을 틈타 군사를 여러 길로 나누어 얼어붙은 두만강을 건넜다. 녹둔도를 친 무리 가운데 시전부락이 있었다.'), adapted('yigyeongrok', '우리 둘 다 흰옷 신세구려. 오늘 저들에게 잡힌 백성의 몫까지 갚읍시다.')] },
    { turn: 4, effects: [come('archer-1', 'archer-2', 'infantry-1', 'infantry-2')], talk: [record('선조실록', null, '군사들이 집 이백여 채에 불을 놓았다. 연기 속에서 시전의 군사들이 뛰쳐나왔다.')] },
    { turn: 8, effects: [come('sijeonChief')], talk: [adapted('sijeonChief', '집이 다 타는구나! 더 숨을 곳이 없다. 나가서 싸워라!')] },
  ],
  focus: 'yisunsin',
};
