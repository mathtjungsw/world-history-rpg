// scenes 첫 항목은 대표 장면이다. 나머지는 같은 전투 또는 그 전장에서 바로 이어진 준비와 수습이다.
const livy = ['리비우스 『로마사』 30권 33~36장','https://classicsincontext.org/read/livy-30/'];
const yuan = ['『원사』 권121 수부타이전','https://zh.wikisource.org/wiki/元史/卷121'];
const waterloo = ['영국 국립육군박물관 · 워털루 전투','https://www.nam.ac.uk/explore/battle-waterloo'];

export const westViews = [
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
