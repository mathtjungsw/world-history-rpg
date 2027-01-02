import { sources as philip } from './philip-sources.js';
import { entry as charles } from './group37-charles5.js';
import { sources as seaSources } from './hayreddin-sources.js';
import { sources as cordoba } from './cordoba-sources.js';
import { sources as bayard } from './bayard-sources.js';
import { sources as bayezid } from './bayezidY-sources.js';

// scenes 첫 항목은 대표 장면이다. 나머지는 같은 전투 또는 그 전장에서 바로 이어진 준비와 수습이다.
const livy = ['리비우스 『로마사』 30권 33~36장','https://classicsincontext.org/read/livy-30/'];
const yuan = ['『원사』 권121 수부타이전','https://zh.wikisource.org/wiki/元史/卷121'];
const waterloo = ['영국 국립육군박물관 · 워털루 전투','https://www.nam.ac.uk/explore/battle-waterloo'];

export const westViews = [
  {
    id:'ankara1402', title:'앙카라 전투', date:'1402년 7월',
    question:'같은 기병이 말머리를 돌렸을 때 두 군주는 각각 무엇을 보았을까?',
    context:'앙카라 북쪽 추부크 평원에서 두 군대가 만났다. 양쪽 대열 사이로 오스만군 앞에 서 있던 타타르인들이 움직였다.',
    people:[
      {
        book:'timur', scenes:['ankaraField','kingAndKing'], role:'앙카라에서 상대를 기다린 원정군 지휘관',
        text:'물길을 끼고 선 티무르의 눈앞에 상대의 대열이 벌어진다. 이틈에 상대 진영 안에서 누구를 자기편으로 끌어들일 수 있을까?',
        source:bayezid.ank
      },
      {
        book:'bayezidY', scenes:['ankara','rope'], role:'급히 돌아와 중앙을 지킨 오스만 술탄',
        text:'내가 선두에 세운 기병의 등이 점점 멀어진다. 이제 양 날개와 언덕을 잇는 길은 누가 지킬까?',
        source:bayezid.battle
      },
    ],
    note:'브리태니커의 시기와 장소에 실트베르거 여행기 13장의 이탈과 포로 기록을 대조했다. 티무르 편의 바예지트가 이 술탄이다. 전투 뒤의 대화는 각색이다.'
  },
  {
    id:'garigliano1503', title:'가릴리아노 전투', date:'1503년 12월 말',
    question:'도하에 성공한 쪽과 길이 막힌 쪽에는 다리 하나가 각각 어떤 의미였을까?',
    context:'겨울비 속에 두 군대가 강을 사이에 두고 마주 섰다. 상류에 새 다리가 놓이고 가에타로 가는 길에는 포차가 몰렸다.',
    people:[
      {
        book:'cordobaAD', scenes:['garigliano'], role:'상류 도하를 지휘한 원정군 사령관',
        text:'달비아노의 선발대가 강을 건너면 본대가 뒤따라야 한다. 하류에서 프랑스군이 눈치채기 전에 어디까지 갈 수 있을까?',
        source:cordoba.river
      },
      {
        book:'bayard', scenes:['mola'], role:'몰라의 퇴로를 지킨 후위 기사',
        text:'상드리쿠르와 바야르 뒤에서 포차가 길을 가로막았다. 적을 멈춰 세운 기사는 어느 순간 말머리를 돌려야 할까?',
        source:bayard.river
      },
    ],
    note:'프레스콧의 같은 장에서 두 역할을 대조했다. 상류에서 건너는 장면과 그 뒤 몰라 부근의 추격전이다. 한 기사가 홀로 수백을 막았다는 전승은 따로 다룬다.'
  },
  {
    id:'rocca1496', title:'로카굴리엘마 공방전', date:'1496년경',
    question:'성문 안의 도리아와 밖의 곤살로에게 하루의 지연은 각각 어떤 의미였을까?',
    context:'조반니 델라 로베레가 젊은 도리아에게 리리강 근처의 요새를 맡겼다. 그 앞에 곤살로의 에스파냐군이 다가왔다.',
    people:[
      {
        book:'doriaC5', scenes:['rocca'], role:'요새를 맡은 수비대장',
        text:'문을 하루 더 지키면 무너진 부분을 수리할 시간을 번다. 한정된 사람과 도구를 어느 쪽에 써야 할까?',
        source:cordoba.doria
      },
      {
        book:'cordobaAD', scenes:['rocca'], role:'포위군의 지휘관',
        text:'성을 공격하던 곤살로에게 오스티아로 와 달라는 요청이 왔다. 여기에 묶인 병사와 대포를 언제까지 남겨 둘 수 있을까?',
        source:cordoba.first
      },
    ],
    note:'같은 요새를 서로 다른 쪽에서 시작한다. 전역과 두 사람의 역할은 확인되지만 방어와 최종 함락의 정확한 날짜는 확정하지 않았다.'
  },
  {
    id:'chaeroneia338', title:'카이로네이아 전투', date:'기원전 338년',
    question:'서로의 목소리가 닿지 않는 두 날개에서 아버지와 아들은 무엇을 보고 움직였을까?',
    context:'보이오티아에서 아테네와 테베의 연합군이 마케도니아군을 막아섰다. 필리포스는 노련한 장수들을 아들에게 붙이고 다른 한쪽을 직접 이끌었다.',
    people:[
      {
        book:'philip', scenes:['chaeroneia','wings'], role:'마케도니아 왕과 총지휘관',
        text:'필리포스는 한쪽에서 물러나는 동작으로 아테네군을 끌어냈다고 전한다. 흔들리지 않고 뒷걸음질을 치려면 뒤에 선 병사까지 같은 순간에 발을 떼야 했다.',
        source:philip.feint
      },
      {
        book:'alexander', scenes:['chaeroneia','sacred-band'], role:'한쪽 날개를 맡은 왕자',
        text:'디오도로스는 아버지 앞에서 실력을 보이고 싶던 왕자가 동료들과 함께 적의 전열에 처음으로 틈을 냈다고 적었다. 알렉산드로스 편에서는 신성대를 상대하는 왕자의 자리에서 싸운다.',
        source:philip.wings
      }
    ],
    note:'디오도로스는 부자가 양쪽을 맡았다고 전한다. 왕의 후퇴를 적은 폴리아이노스는 훨씬 뒤의 저자다. 두 사람의 좌우 위치와 정확한 공격 순서는 재구성에 따라 달라진다.'
  },
  {
    id:'zama', title:'자마 전투', date:'기원전 202년',
    question:'코끼리가 달려올 길을 로마군은 왜 일부러 비워 두었을까?',
    context:'스키피오가 북아프리카로 건너오자 카르타고는 이탈리아에서 싸우던 한니발을 불러들였다. 자마 부근에서 두 장군이 서로의 대열을 마주 보았다.',
    people:[
      {
        book:'hannibal', scenes:['zama'], role:'카르타고군 지휘',
        text:'한니발은 코끼리를 맨 앞에 세워 로마 보병을 위협했다. 그 뒤에 여러 지역에서 모은 병사들을 세우고, 이탈리아에서 데려온 병사들은 앞줄과 거리를 두어 맨 뒤에 남겨 두었다.',
        source:livy
      },
      {
        book:'scipio', scenes:['zama','zamaScouts','threeSpies','twoGenerals','cillaHill','zamaVeterans','scZamaCamp'], role:'로마군 지휘',
        text:'스키피오는 보병 부대 사이에 앞뒤로 길이 나도록 간격을 맞췄다. 길목의 경보병은 코끼리가 다가오면 양옆으로 비켜서서 창을 던질 수 있었다. 오른쪽 날개는 동맹인 마시니사의 누미디아 기병이 맡았다.',
        source:livy
      }
    ],
    note:'두 진영의 배치를 전하는 리비우스는 전투가 끝난 지 오랜 뒤에 글을 쓴 로마 역사가다. 양쪽 장군이 실제로 무슨 말을 했는지까지 알 수는 없다.'
  },
  {
    id:'mohi', title:'모히 전투', date:'1241년 4월 11일',
    question:'같은 강을 건너는데 바투의 군대와 수부타이의 군대는 왜 발을 맞추기 어려웠을까?',
    context:'헝가리로 들어온 몽골군과 벨러 4세가 이끄는 군대가 모히 부근의 셔요강을 사이에 두고 맞섰다.',
    people:[
      {
        book:'batu', scenes:['ep167x5','ep167Hill'], role:'몽골군 상류 도하 지휘',
        text:'바투가 맡은 상류에는 말이 건널 만한 얕은 곳과 다리가 있었다. 바투의 군대는 수부타이가 아직 강을 건너지 못한 사이에 헝가리군과 다리를 놓고 싸웠다.',
        source:yuan
      },
      {
        book:'subutai', scenes:['mohi'], role:'몽골군 하류 도하 지휘',
        text:'수부타이는 헝가리군의 뒤로 돌아가려 했다. 하지만 하류는 말이 걸어서 건너기엔 깊었다. 상류에서 싸움이 벌어졌을 때도 이쪽에서는 뗏목을 엮고 있었다.',
        source:yuan
      },
      {
        book:'bela', scenes:['mohi'], role:'헝가리군을 이끈 왕',
        text:'왕의 아우 콜로만과 우그린 대주교가 밤에 다리를 지키러 나갔다. 벨러가 머문 진영 안에서도 길이 문제였다. 천막들이 바짝 붙어 줄 사이로 병사들이 빠르게 오가기 어려웠다.',
        source:['스플리트의 토마스 『살로나 역사』 37장','https://archive.org/details/sim_monumenta-germaniae-historica_1892_29']
      }
    ],
    note:'『원사』는 수부타이의 공을 기리는 전기에서 두 부대의 사정을 설명한다. 스플리트의 토마스는 헝가리 진영의 혼란을 강조했지만 현장에서 싸움을 지켜본 사람은 아니었다.'
  },
  {
    id:'tunis1535', title:'튀니스 우물가의 싸움', date:'1535년 7월',
    question:'같은 우물을 두고 왜 한쪽은 걸음을 재촉하고 다른 쪽은 시간을 끌었을까?',
    context:'골레타를 빼앗은 카를 5세의 군대가 더위를 무릅쓰고 튀니스로 향했다. 하이렛딘은 도시 밖의 우물 근처에서 진격을 막으려 했다.',
    people:[
      {
        book:'charles5', scenes:['wells'], role:'황제군의 진격 지휘',
        text:'갑옷을 입고 더위 속을 걷는 동안 마실 물이 줄었다. 우물에 먼저 닿아야 진격을 이어 갈 수 있었다.',
        source:charles
      },
      {
        book:'hayreddinC5', scenes:['wells'], role:'튀니스 외곽 방어',
        text:'우물을 등진 쪽은 기다릴 수 있었다. 황제군이 목마른 채로 서 있는 시간이 길수록 도시로 다가가는 걸음도 무거워졌다.',
        source:seaSources.tunisBattle
      },
    ],
    note:'두 편은 같은 지형을 쓴다. 하이렛딘 편의 버티기는 우물을 빼앗기기 전의 지연전이다. 실제로 물을 확보한 쪽은 카를 5세였다.'
  },
  {
    id:'preveza1538', title:'프레베자 해전', date:'1538년 9월 28일',
    question:'바람이 멎었을 때 베네치아의 큰 범선을 두 제독은 어떻게 보았을까?',
    context:'오스만 함대가 해협에서 나왔다. 신성동맹의 갤리선은 노를 저어 움직였지만, 콘둘미에로의 범선은 바람을 받지 못해 뒤처졌다.',
    people:[
      {
        book:'hayreddinC5', scenes:['carrack','preveza'], role:'오스만 함대의 접근',
        text:'멈춘 배에도 포가 있었다. 갤리선의 기동력을 살려 범선을 돌면 동맹의 벌어진 틈으로 들어갈 수 있었다.',
        source:seaSources.islands
      },
      {
        book:'doriaC5', scenes:['rescue','preveza'], role:'신성동맹의 함대 지휘',
        text:'구원에 갤리선을 보내면 본대가 흩어질 수 있었다. 도리아는 코로니에서 뒤처진 범선을 도운 적이 있었다. 여기서도 같은 결정을 내릴 수 있었을까?',
        source:seaSources.battle
      },
    ],
    note:'같은 지도에서 양쪽이 출발한다. 도리아가 직접 예인하는 임무는 가정이다. 실제로 큰 범선은 즉시 도움을 받지 못한 채 버텼고, 동맹 함대가 물러났다.'
  },
  {
    id:'waterloo', title:'워털루 전투', date:'1815년 6월 18일',
    question:'미셸 네가 중앙에 증원을 청했을 때 나폴레옹은 왜 오른쪽을 살펴야 했을까?',
    context:'웰링턴은 몽생장 능선에서 프랑스군과 맞섰다. 그와 합류하려는 블뤼허의 프로이센군이 나폴레옹의 오른쪽으로 다가오고 있었다.',
    people:[
      {
        book:'napoleon', scenes:['lahaye','hougoumont','plancenoit','guard'], role:'프랑스군 총지휘',
        text:'나폴레옹은 우구몽 농장을 공격해 웰링턴의 병력을 한쪽으로 끌어내려 했다. 정작 중앙에 보낼 병력이 필요해지자 자신의 오른쪽 플랑스누아 마을에도 병력을 나눠 보내야 했다.',
        source:waterloo
      },
      {
        book:'ney', scenes:['ep165x11'], role:'프랑스군 기병 돌격 지휘',
        text:'미셸 네가 이끈 기병 앞에서 연합군 보병은 사방으로 총검을 내민 네모난 방진을 짰다. 이후 라에생트 농장 부근에서 연합군 중앙이 흔들리자 네는 이 기회를 살리려고 황제에게 증원을 청했다.',
        source:waterloo
      },
      {
        book:'wellington', scenes:['greatSquares','hougoumontGate','laHaye','erlonAttack','lastGuard','waterlooNight'], role:'영국·네덜란드 등 연합군 지휘',
        text:'웰링턴은 우구몽과 라에생트 같은 앞쪽 거점에 수비병을 두고 병력 대부분을 능선 뒤에 숨겼다. 프랑스군이 프로이센군을 상대하러 병력을 돌리는 동안 그는 약해진 중앙을 보강할 수 있었다.',
        source:waterloo
      }
    ],
    note:'세 사람의 임무는 시간이 서로 겹친다. 농장을 두고 싸우는 동안에도 능선에서는 기병과 보병이 맞붙었다. 게임에 등장하는 순서만으로 공격 시각을 짚기는 어렵다.'
  }
];
