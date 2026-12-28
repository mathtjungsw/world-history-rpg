// 전투와 이야기의 시점만 기록한다. 여러 해에 걸치거나 연대에 이설이 있으면 연도는 null.
// 사료의 범위와 같은 전투를 나눈 임무는 docs/history-h4-korea.md 참조.
import { heukEvents } from './group1-heuk.js';
import { sinEvents, sinSources } from './group1-sin.js';
const aks = (title, id) => ['한국민족문화대백과사전 · ' + title, 'https://encykorea.aks.ac.kr/Article/' + id];
const tong = volume => ['자치통감 권' + volume, 'https://zh.wikisource.org/wiki/資治通鑑/卷' + volume];
const yun = aks('윤관', 'E0042215');
const goryeo = ['고려사 권96 윤관전', 'https://db.history.go.kr/id/kr_096r_0010_0030_0060'];
const ansi = aks('안시성전투', 'E0034848');
const heuk = aks('흑치상지', 'E0065916');
const cheonmun = aks('천문령전투', 'E0071955');
const sin = aks('신립', 'E0032901');
const gwak = aks('곽재우', 'E0004695');
const chu = aks('추풍역전투', 'E0057914');
const jeong = aks('정기룡', 'E0050017');

export const koreaEvents = {
  yungwan: {
    ykRetreat: [1104, '1104년 3월', '고려 동북면', '동북면행영병마도통', yun],
    ykWinter: [1107, '1107년 겨울', '동음성', '고려군 원수', yun],
    ykPath: [1108, '1108년 초', '가한촌 길목', '고려군 원수', goryeo],
    ykGate: [1108, '1108년 초', '영주성 남쪽', '고려군 원수', goryeo]
  },
  kimjong: {
    opening: [1418,'1418년','강원도','수확 피해를 다시 조사한 감찰',aks('김종서','E0010494')],
    ep133x0: [1433, '1433년 12월', '함길도', '함길도 도관찰사', aks('김종서', 'E0010494')],
    ep133x1: [null, '1434년부터 여러 해', '두만강 중·하류', '육진 개척을 맡은 문신', aks('육진', 'E0042168')],
    ep133order: [1437,'1437년 음력 4월','함길도','함길도 도절제사',['세종실록 · 출병 시기를 의논하다','https://sillok.history.go.kr/id/kda_11904013_003']],
    ep133history: [1451,'1451년','한성','고려사 편찬을 맡은 좌찬성',aks('김종서','E0010494')],
    farewell: [1453,'1453년','한성','단종을 보좌한 좌의정',aks('김종서','E0010494')]
  },
  ansiLord: {
    ep134x0: [645, '645년 여름', '요동 안시성', '고구려 안시성주', ansi],
    ep134night: [645, '645년 포위 중', '안시성 성벽 아래', '고구려 안시성주', ['우리역사넷 · 안시성전투','https://contents.history.go.kr/front/hm/view.do?levelId=hm_014_0020']],
    ep134x1: [645, '645년 가을', '안시성 동남쪽', '고구려 안시성주', ansi],
    ep134x2: [645, '645년 가을', '안시성 토산', '고구려 안시성주', ansi]
  },
  heukchi: {
    ep135x0: [660, '660년', '백제 임존성', '백제 부흥군 지휘관', heuk],
    ep135x1: [663, '663년', '임존성', '당에 귀순한 백제 장수', heuk],
    ep135x2: [678, '678년', '청해 인근 승풍령', '당 좌령군원외장군', tong(202)],
    ep135x3: [null, '680년 무렵 · 연대 이설', '양비천', '당의 하원 방면 지휘관', tong(202)],
    ...heukEvents,
    ep135x4: [687, '687년', '삭주 방면 황화퇴', '당 연연도대총관', tong(204)]
  },
  daejo: {
    ep136x0: [null, '7세기 말 · 연대 이설', '천문령 길목', '고구려 유민의 지도자', cheonmun],
    ep136x1: [null, '7세기 말 · 연대 이설', '천문령', '고구려·말갈 연합군 지휘관', cheonmun]
  },
  sinrip: {
    ep137gw:sinEvents.sinrip.ep137gw,
    ep137x0: [1583, '1583년', '함경도 훈융진', '온성부사', sin],
    ep137x1: [1583, '1583년', '두만강 건너편', '온성부사', sin],
    ep137sam:sinEvents.sinrip.ep137sam,
    ep137js:sinEvents.sinrip.ep137js,
    ep137x2: [1592, '1592년 음력 4월 28일', '충주 탄금대', '삼도순변사', sinSources.battle]
  },
  gwakjaeu: {
    ep138x0: [1592, '1592년', '의령 기강', '의병장', gwak],
    ep138x1: [1592, '1592년', '남강 정암진', '의병장', gwak],
    ep138x2: [1597, '1597년 8월', '창녕 화왕산성', '경상좌도방어사', gwak]
  },
  giryong: {
    ep139x0: [1592, '1592년', '거창 신창', '조경 휘하 돌격장', chu],
    ep139x1: [1592, '1592년', '경상도 김산 일대', '조경 휘하 별장', jeong],
    ep139x2: [1592, '1592년 4월', '추풍령 아래 추풍역', '조경 휘하 돌격장', chu],
    ep139x3: [1592, '1592년', '상주성', '상주판관', jeong],
    ep139x4: [1597, '1597년', '경상도 고령', '토왜대장', jeong]
  },
  eungha: {
    ep140x0: [1619, '1619년 3월', '만주 부차', '조선군 좌영장', aks('부차전투', 'E0024571')],
    ep140x1: [1619, '1619년 3월', '만주 부차', '조선군 좌영장', aks('김응하', 'E0010157')]
  }
};
