import { adapted, commentary, fiction, record } from '../stories/lines.js';

// 본편에서는 주인공이 했던 일을 읽고, 기존 전투는 같은 ID의 별도 재현으로 보존한다.
// 원문과 대조 근거는 docs/history-h3-participation.md에 있다.
const novel = (n, text, scene) => fiction('삼국지연의 제' + n + '회', null, text, { scene });
const accounts = {
  gwakjaeu: {
    ep138x2: ['가상 재현', '성 아래를 지나간 군대', [
      commentary('화왕산성의 방어', null, '일본군은 화왕산성을 공격하지 않고 지나갔다. 수비가 튼튼해서 피했는지, 갈 길이 달라 지나쳤는지는 해석이 갈린다.', { scene:'siege' }),
      adapted('gwakjaeuGuard', '아버지가 저더러 화살을 한 발도 안 쏘고 무슨 공을 세웠느냐십니다.'),
      adapted('gwakjaeu', '두 분이 같은 밥상에 앉아 그 얘길 하실 수 있게 됐으니 됐네.'),
    ]],
  },
  zhugeliang: {
    bowangFire: ['소설 재현', '박망의 불, 두 가지 이야기', [
      record('삼국지 권32 선주전', null, '제갈량이 유비를 만나기 전, 박망에서 유비는 진영에 불을 지르고 물러났다. 뒤쫓아 온 하후돈과 우금을 기다린 것은 유비가 숨겨 둔 복병이었다.', { scene: 'thatchedHut' }),
      novel(39, '소설은 이 싸움을 제갈량이 산을 내려온 뒤로 옮겼다. 관우와 장비에게 처음으로 군령을 내리는 젊은 군사가 그 불의 주인공이 된다.'),
      adapted('liubei', '싸움 뒤에는 다들 불을 누가 놓았는지 묻더군. 불이 번지는 동안 숨어서 기다린 병사들은 아무도 묻지 않고.'),
      adapted('zhugeliang', '그 사람들을 기억하시는 분이 저를 세 번 찾아오셨군요.'),
    ]],
    xinyeFire: ['소설 재현', '신야를 떠나는 사람들', [
      novel(40, '『삼국지연의』에서 제갈량은 신야를 비워 조인을 끌어들인다. 한밤중 성문 세 곳에서 불길이 솟자 조조군은 남은 한 문으로 몰려갔다.', 'river'),
      record('삼국지 권32 선주전', null, '유종이 조조에게 항복했을 때 유비가 머물던 곳은 번성이었다. 유비는 자신을 따라나선 사람들과 남쪽으로 향했다.'),
      adapted('zhugeliang', '행렬의 끝이 보이지 않습니다. 뒤에 남은 이들에게도 길을 알려 줄 사람을 남겨야겠습니다.'),
    ]],
    strawBoats: ['소설 재현', '안개가 걷힌 자리', [
      novel(46, '소설에서 조조군은 안개 속 북소리에 놀라 강 쪽으로 화살을 퍼부었다. 제갈량의 배가 돌아왔을 때 짚단마다 화살이 빼곡했다.', 'strawFog'),
      adapted('lusu', '끝까지 세어 보시겠습니까? 십만 대에서 한 대가 모자라면 어쩌시려고요.'),
      adapted('zhugeliang', '그 한 대라면 자경의 소매에 걸려 있습니다.'),
    ]],
    redCliffWind: ['소설 재현', '바람과 동맹', [
      record('삼국지 권54 주유전', null, '황개가 항복을 가장해 배를 접근시킨 뒤 불을 놓았다. 거센 바람에 불길이 강안의 진영까지 번졌다.', { scene: 'windAltar' }),
      commentary('삼국지 권35 제갈량전 · 권54 주유전', null, '제갈량이 손권에게 건넨 것은 함께 싸우자는 제안이었다. 그 제안으로 맺은 동맹이 강 위에서 힘을 발휘했다. 바람을 부른 제단은 소설 속 장면이다.'),
      adapted('zhugeliang', '손권을 뵈러 갈 때는 저쪽에서 배 한 척 보내 줄지조차 몰랐습니다. 돌아올 때는 주유와 정보의 수군이 제 뒤를 따랐지요.'),
    ]],
    linglingLure: ['가상 재현', '영릉의 군량 장부', [
      record('삼국지 권35 제갈량전', null, '유비가 강남을 차지한 뒤 제갈량은 영릉·계양·장사 세 군을 맡았다. 세금을 거두어 군대의 살림을 대는 일이었다.', { scene: 'chengduOffice' }),
      adapted(null, '죽간 한쪽에 군량으로 보낼 곡식의 양이 적혀 있었다. 제갈량은 그 옆에 한 칸을 더 그었다.'),
      adapted('zhugeliang', '다음 봄에 이 고을에서 뿌릴 씨앗은 얼마나 남는가? 그것까지 적어 주시오.'),
      record('삼국지 권35 제갈량전', null, '유비가 익주로 떠나자 제갈량은 관우와 함께 형주를 지켰다.'),
      record('삼국지 권35 제갈량전', null, '유비와 유장 사이에 싸움이 벌어졌다. 관우가 형주에 남고 제갈량은 장비와 조운을 이끌어 유비를 도우러 갈 차례였다.'),
      adapted('zhugeliang', '장부를 덮고 배를 준비하시오. 이젠 곡식을 나르던 강으로 군사들이 거슬러 올라갑니다.'),
    ]],
    jinyanLure: ['소설 재현', '안교에서 성도까지', [
      record('삼국지 권32 선주전 주 익부기구잡기', null, '낙성을 지키던 장임이 안교에서 유비와 싸우다 붙잡혔다.', { scene: 'river' }),
      novel(64, '소설에서는 제갈량이 수레 위에서 장임을 도발한 뒤 말로 갈아타고 금안교 너머로 유인한다.'),
      record('삼국지 권35 제갈량전', null, '강을 거슬러 군현을 평정한 제갈량은 유비와 합류해 성도를 에워쌌다.'),
    ]],
  },
  genghis: {
    hulaan: ['가상 재현', '네 용사를 보내다', [
      record('원조비사 권6', null, '옹 칸의 식구와 백성이 나이만에 붙잡혔다. 밤중에 모닥불만 남기고 떠났던 옹 칸이 이번에는 네 용사를 보내 달라고 청했다.', { scene: 'mongolCamp' }),
      adapted('boorchu', '저들이 밤새 비워 둔 모닥불을 우리더러 다시 살려 달라는군.'),
      adapted('genghis', '그 불가에 앉아야 할 아이들이 무슨 잘못을 했느냐. 가서 데려오너라.'),
      record('원조비사 권6', null, '칭기즈 칸은 보오르추 등 네 용사를 보냈다. 홀라안 쿠트에서 셍굼의 말이 화살에 맞았을 때, 구원군이 도착했다.'),
    ]],
    otrar: ['가상 재현', '오트라르에 남은 두 아들', [
      record('신원사 권3 태조', null, '오트라르를 포위하고 끝내 성을 함락하는 임무는 차가타이와 우구데이가 맡았다.', { scene: 'desert' }),
      adapted('ogedei', '성문이 열릴 때 아버지의 깃발은 어디까지 가 있을까요?'),
      adapted('genghis', '소식을 가지고 달려올 말 한 필은 아껴 두거라.'),
    ]],
  },
};

export function separateReenactments(book) {
  const chapters = accounts[book.id];
  if (!chapters) return;
  book.exercises ??= [];
  book.steps = book.steps.map(step => {
    if (!Object.hasOwn(chapters, step.id)) return step;
    const [kind, name, lines] = chapters[step.id];
    const title = kind + ' · ' + step.name;
    book.exercises.push({ ...step, name: title, battle: { ...step.battle, title } });
    return { id: step.id, name, lines };
  });
}
