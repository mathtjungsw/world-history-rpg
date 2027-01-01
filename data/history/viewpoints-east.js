import { sources as cheok } from './cheok-sources.js';
import { sources as gan } from './ganning-sources.js';
import { sources as masa } from './masayuki-sources.js';

// 아직 읽지 않은 편에서도 보이는 비교 해설. 전투 배경은 본편 전투 ID에 따라 연결한다.
export const eastViews = [
  {
    id:'mima1569',title:'미마세 고개의 귀환',date:'1569년 10월 · 당시 달력',
    question:'물러나는 군대의 선봉과 본대는 어떻게 연락했을까?',
    context:'오다와라성에서 돌아가는 다케다군 앞에 호조군이 나타났다. 선두와 후미 사이에 산길이 가로놓였다.',
    people:[
      {book:'shingen',scenes:['tsMi'],role:'귀환을 지휘한 신겐',
        text:'오다와라에서 나온 신겐은 고개를 막은 호조군과 싸웠다. 성을 얻는 데 실패한 뒤에도 가이로 돌아갈 길은 확보해야 했다.',source:masa.aikawa},
      {book:'masayuki',scenes:['runner','mima'],role:'선봉을 찾아간 전령',
        text:'무토 기헤이로 불리던 마사유키의 역할은 바바 노부하루에게 가는 연락이었다. 선봉 지휘와 연락은 서로 다른 임무다.',source:masa.mima},
    ],
    note:'마사유키가 어디에서 말을 갈아탔는지, 어떤 말로 군령을 전했는지는 게임을 위해 구성했다.',
  },
  {
    id:'mikata1572',title:'미카타가하라 전투',date:'1572년 12월 · 양력 1573년 초',
    question:'언덕 위와 그 아래에서 누가 돌아서고 누가 흩어진 사람을 모았을까?',
    context:'신겐은 하마마쓰성을 지나 서진했다. 성을 나온 이에야스가 다케다군을 뒤따라갔다.',
    people:[
      {book:'shingen',scenes:['tsMika'],role:'서진하던 다케다 당주',
        text:'도토미에서 합류한 다케다군을 이끌고 맞서 싸웠다. 전투 뒤에도 하마마쓰성을 바로 공격하지 않고 서쪽으로 갔다.',source:masa.hama},
      {book:'masayuki',scenes:['snow','mikata'],role:'다케다 진영의 무토 기헤이',
        text:'당시 이름으로 다케다군 명단에 든다. 추격을 말렸다는 일화와 참가 자체는 구별해서 읽을 필요가 있다.',source:masa.mikata},
      {book:'ieyasu',scenes:['pursuit','retreat'],role:'성에서 나와 추격한 당주',
        text:'신겐이 지나간 뒤 성에서 나왔다가 크게 패해 하마마쓰로 돌아갔다. 성을 떠날 때와 돌아올 때의 판단을 함께 볼 수 있다.',source:masa.hama},
      {book:'honda',scenes:['ep153x3'],role:'퇴각하는 군사를 모은 장수',
        text:'다다카쓰가 패한 병사들을 모아 성으로 돌아갔다고 후대의 가문 기록이 전한다. 도쿠가와군 전체는 패했다.',source:masa.han},
    ],
    note:'당시 달력과 양력의 연도가 갈리는 한 전투다. 마사유키와 다다카쓰의 직접 교전 장면은 각색이다.',
  },
  {
    id:'naga1575',title:'나가시노와 시타라가하라',date:'1575년 5월 · 당시 달력',
    question:'포위를 풀러 온 연합군과 두 형을 잃은 셋째에게 이 승패는 무엇을 바꿨을까?',
    context:'나가시노성이 포위되자 오다·도쿠가와 연합군이 나섰다. 야전이 벌어진 곳은 시타라가하라였다.',
    people:[
      {book:'nobunaga',scenes:['nagashino'],role:'구원군을 이끈 당주',
        text:'노부나가는 구원에 나서서 지형을 이용해 부대를 배치하고 목책을 세웠다. 어느 장수가 어디에 섰는지를 오다 쪽 기록에서 볼 수 있다.',source:masa.v8},
      {book:'ieyasu',scenes:['nagashino'],role:'오다와 합류한 동맹군 수장',
        text:'구원군과 함께 다케다군을 맞았다. 앞서 미카타가하라에서 신겐을 따라 성을 나섰을 때와 상황이 달랐다.',source:masa.v8},
      {book:'hashiba',scenes:['hyNagashino'],role:'오다군 진지의 하시바',
        text:'히데요시는 다키가와와 니와 등 여러 지휘관과 나란히 배치됐다. 목책을 둔 긴 전선의 한 부분을 맡았다.',source:masa.v8},
      {book:'honda',scenes:['ep153x4'],role:'도쿠가와 쪽 군무를 맡은 장수',
        text:'다다카쓰가 군부교를 맡았다고 전한다. 그가 성을 멀리서 포위했던 1573년과는 다른 싸움이다.',source:masa.han},
      {book:'masayuki',scenes:['sleeves','naga','seal'],role:'다케다군에서 싸운 셋째',
        text:'형 노부쓰나와 마사테루가 모두 전사했다. 무토 집안에 들어갔던 셋째가 사나다 가문을 이어야 했다.',source:masa.brothers},
    ],
    note:'다케다군의 패전과 두 형의 죽음이 이어진다. 게임에서 개울을 건너는 순서와 세 형제의 사적인 일은 창작이다.',
  },
  {
    id:'matsu1590',title:'마쓰이다성의 도랑',date:'1590년 봄',
    question:'북방군의 배치와 아들의 첫 전공은 어디까지 확인할 수 있을까?',
    context:'오다와라 원정에서 우스이 고개를 넘은 군대는 다이도지 마사시게가 지키는 마쓰이다성을 만났다.',
    people:[
      {book:'masayuki',scenes:['north','matsu'],role:'북쪽 포위군에 든 아버지',
        text:'마사유키가 속한 북쪽 부대가 다른 방면의 군대와 성을 포위했다. 다이도지는 한 달가량 맞선 뒤 항복했다.',source:masa.north},
      {book:'sanadaN',scenes:['ep151Matsuida'],role:'첫 출전이 전하는 아들',
        text:'노부시게가 처음 싸워 도랑을 돌파했다는 이야기가 전한다. 세부를 전하는 후대의 사나다 자료와 성의 유구는 성격이 다르다.',source:masa.son},
    ],
    note:'가문의 참전과 아들의 첫 싸움에 관한 전승은 근거가 다르다. 아버지 편에서 아들에게 도랑을 돌파하라고 명령하지 않는다.',
  },
  {
    id:'wood1590',title:'하치오지성의 하루',date:'1590년 6월 · 당시 달력',
    question:'성이 무너진 날, 성주와 그곳에 남은 사람들은 어디에 있었을까?',
    context:'성을 맡은 호조 우지테루는 오다와라에 있었다. 뒤에 남은 병사와 주민이 공격을 맞았다.',
    people:[
      {book:'masayuki',scenes:['home','wood'],role:'북방군의 사나다 부대',
        text:'산성의 공격군에 마사유키가 보인다. 오시와 하치가타를 오간 병력이 어느 길로 산에 올랐는지는 특정하기 어렵다.',source:masa.siege},
      {book:'honda',scenes:['ep153Hachi'],role:'여러 지성을 공격한 장수',
        text:'다다카쓰에 관한 가문 기록은 이와쓰키와 하치오지 등 여러 성을 잇달아 거론한다. 같은 전역의 다른 성까지 한 전투로 합치지 않는다.',source:masa.han},
    ],
    note:'공격에 참여했다는 기록으로 두 장수가 함께 행동했다고 단정하지 않는다. 성이 함락된 뒤 주민들에게도 큰 피해가 남았다.',
  },
  {
    id:'ueda1600',title:'두 번째 우에다 전투',date:'1600년 9월 · 당시 달력',
    question:'성은 지켰는데 어째서 아버지와 아들은 떠나야 했을까?',
    context:'세키가하라 전역에서 장남 노부유키는 동군에 섰다. 마사유키와 차남 노부시게는 우에다에서 히데타다의 진군을 붙들었다.',
    people:[
      {book:'masayuki',scenes:['part','clock','last'],role:'시간을 벌려는 아버지',
        text:'두 번째 우에다에서는 서쪽으로 향하는 도쿠가와군이 상대였다. 히데타다는 성을 함락하지 못하고 물러났다.',source:masa.second},
      {book:'sanadaN',scenes:['ep151x0'],role:'아버지와 농성한 차남',
        text:'아버지 곁에서 성을 지켰으나 서군이 세키가하라에서 패했다. 두 사람은 구도야마로 떠났고 성은 형에게 넘어갔다.',source:masa.pardon},
    ],
    note:'1585년에는 장남이 아버지를 도왔다. 1600년에는 형제가 다른 편에 섰다. 직접 맞붙었다는 장면은 만들지 않았다.',
  },
  {
    id:'jiangxia208',title:'황조의 마지막 강하 전투',date:'208년 봄',
    question:'강하를 치기로 정한 자리와 수로를 막은 배 앞에서 각각 누가 움직였을까?',
    context:'손권은 아버지 때부터 이어진 황조와의 싸움을 끝내려 했다. 강동을 비우면 안 된다는 우려도 있었다.',
    people:[
      {book:'ganning',scenes:['counsel','boxes'],role:'서진을 건의한 옛 부하',
        text:'황조의 밑에서 지낸 감녕은 정비가 소홀한 군선을 보았다. 손권에게 서진을 권하고, 전투 뒤에는 옛 은인의 목숨을 빌었다.',source:gan.west},
      {book:'zhouyu',scenes:['jiangxia'],role:'면구로 향한 지휘관',
        text:'주유는 강하의 수로를 따라 진격했다. 면구의 큰 배를 묶은 줄을 끊은 사람은 동습이었다.',source:gan.mouth},
      {book:'lvmeng',scenes:['ep143x0'],role:'수군 선봉을 격파한 장수',
        text:'여몽은 수군을 이끌고 나온 진취를 죽였다. 이어서 성을 공격한 장수들의 전공은 오주전에 따로 나온다.',source:gan.vanguard},
    ],
    note:'감녕의 건의와 탄원은 두 장의 이야기로 연결한다. 203년 무렵 감녕이 황조를 위해 활을 쏜 하구 전투는 시점과 소속이 다르다.',
  },
  {
    id:'yilingRelief',title:'남군의 이릉 구원전',date:'208년 말~209년경',
    question:'성안에서 다급한 소식이 오자 누가 뒤에 남고 누가 움직였을까?',
    context:'오림에서 물러난 조조는 조인에게 강릉을 맡겼다. 이릉을 먼저 차지한 감녕에게 조인이 별동대를 보냈다.',
    people:[
      {book:'ganning',scenes:['upstream','yiling'],role:'성안의 수비장',
        text:'감녕은 먼저 이릉에 들어가자고 청했다. 조인군이 누대를 세우고 활을 쏘자 태연한 얼굴로 병사들을 안심시키며 구원을 청했다.',source:gan.walls},
      {book:'lvmeng',scenes:['ep143x2'],role:'병력을 나누자고 한 장수',
        text:'병력이 적어 나누기 어렵다는 의견이 나왔다. 여몽은 능통이 본진을 맡을 수 있다고 보고 주유와 함께 떠났다.',source:gan.relief},
      {book:'zhouyu',scenes:['yiling'],role:'구원군 지휘관',
        text:'감녕을 앞서 보낸 주유는 이번에는 직접 군사를 이끌고 그를 구하러 갔다. 남군을 둘러싼 싸움은 더 이어졌다.',source:gan.fleet},
    ],
    note:'주유 편은 208년 말 무렵, 여몽과 감녕 편은 208~209년 무렵으로 잡았다. 222년 유비와 육손이 맞선 이릉과 구별한다.',
  },
  {
    id:'wan214',title:'여강군 환성 공략',date:'214년 여름',
    question:'성에 오른 사람과 북을 친 사람은 어떻게 서로의 시간을 벌었을까?',
    context:'손권이 주광의 성을 에워쌌다. 대형 공성 기구를 갖추려면 시간이 들고, 시간이 지나면 강물이 줄어 배를 돌리기 어려웠다.',
    people:[
      {book:'ganning',scenes:['mallet','wan'],role:'성에 오를 부대의 지휘관',
        text:'감녕은 손에 흰 비단을 들고 직접 성에 올랐다. 아침밥 때에 승부가 났다.',source:gan.wan},
      {book:'lvmeng',scenes:['ep143x5'],role:'북을 든 정예병 지휘관',
        text:'여몽은 감녕을 선두로 추천하고 정예병을 이끌어 뒤를 이었다. 공을 따질 때는 여몽이 첫째였다.',source:gan.drum},
    ],
    note:'감녕전은 성을 오르는 행동을, 여몽전은 공격 시점과 역할을 정한 과정을 전한다.',
  },
  {
    id:'shallows215',title:'익양의 관우뢰',date:'215년',
    question:'건너오겠다는 말과 맞서겠다는 말 사이에서 강가의 군대는 어떻게 움직였을까?',
    context:'형주에서 유비와 손권의 군사들이 맞섰다. 익양의 얕은 여울은 밤에 건너갈 만했다.',
    people:[
      {book:'guanyu',scenes:['guanyuShallows'],role:'여울을 살핀 지휘관',
        text:'관우는 날랜 병사 오천 명을 골랐다. 감녕이 왔다는 말을 듣고 강을 건너는 대신 진을 쳤다.',source:gan.river},
      {book:'ganning',scenes:['shallows'],role:'노숙의 증원을 받은 장수',
        text:'삼백 명을 거느리고 있던 감녕은 오백을 청했다. 노숙은 천 명을 골라 더 보내 주었다.',source:gan.river},
    ],
    note:'두 편의 본편에는 대치한 사실을 담았다. 관우 편의 별도 도하 재현은 비교에서 뺐다.',
  },
  {
    id:'hefei215',title:'합비성을 둘러싼 열흘',date:'215년 8월',
    question:'한 차례 출격이 끝난 뒤 두 진영은 무엇을 기다렸을까?',
    context:'조조가 한중으로 떠나 있는 동안 손권이 합비를 에워쌌다. 장료가 성 밖으로 나갔다가 돌아왔다.',
    people:[
      {book:'zhangliao',scenes:['ep120Hefei'],role:'성안의 수비장',
        text:'장료는 출격 뒤 병사들과 방어를 정비했다. 손권은 열흘 넘게 성을 에워쌌다.',source:gan.hefei},
      {book:'ganning',scenes:['hefei'],role:'손권을 따라온 장수',
        text:'감녕은 합비 공격에 참가했다. 군중에 역병이 돌았고, 물러날 때는 앞서 떠난 부대와 거리가 벌어졌다.',source:gan.ford},
    ],
    note:'감녕전의 합비 공격 기사와 장료전의 농성 기간을 함께 읽었다. 감녕의 구체적인 공성 위치는 각색이다.',
  },
  {
    id:'ford215',title:'소요진 북쪽의 추격',date:'215년 철수 때',
    question:'앞 부대가 멀어진 틈을 발견한 장수와 다리 북쪽에 남은 장수들은 무슨 소리를 들었을까?',
    context:'합비를 떠난 손권과 가까운 병사들이 아직 소요진을 건너지 못했다. 장료가 보병과 기병을 이끌고 다가왔다.',
    people:[
      {book:'zhangliao',scenes:['ep120x9','ep120Beard'],role:'철수하는 군대의 추격장',
        text:'장료는 손권을 거의 붙잡을 뻔했다. 뒤에 항복한 병사에게서 싸움 중 본 장수가 누구인지 들었다.',source:gan.fordKing},
      {book:'lvmeng',scenes:['ep143x7'],role:'손권 곁에 남은 장수',
        text:'여몽과 장흠도 손권 곁에 있었다. 앞 부대를 부르려 했지만 이미 멀리 가 있었다.',source:gan.ford},
      {book:'ganning',scenes:['march','ford','roll'],role:'북소리를 찾던 장수',
        text:'감녕은 활을 쏘며 싸웠다. 능통은 가까운 부하들과 손권을 엄호했고 다시 뒤돌아갔다.',source:gan.ling},
    ],
    note:'합비성 앞의 첫 출격과 철수 때 추격을 나눴다. 능통이 감녕에 대한 원한을 풀었다는 기록은 없다.',
  },
  {
    id:'gate1107',title:'장춘역과 관문의 매복',date:'1107년 음력 12월',
    question:'붙잡은 사람들을 돌려보내겠다는 말은 관문 양쪽에서 어떤 일을 불러왔을까?',
    context:'허정과 나불 등을 돌려보낸다는 소식이 전해졌다. 여진 추장들 가운데 일부는 관문까지 왔다가 의심이 들어 멈춰 섰다.',
    people:[
      {
        book:'yungwan',scenes:['ykGuests'],role:'장춘역에 주둔한 원수',
        text:'윤관과 오연총은 장춘역에 군사를 모았다. 정주와 장주로 파견된 장수들이 여진 추장들을 불러들였다.',
        source:cheok.wine,
      },
      {
        book:'cheok',scenes:['wine'],role:'관문 밖에 매복한 녹사',
        text:'관문에 들어가지 않은 사람들 쪽으로도 군사가 움직였다. 척준경과 김부필이 길을 나누어 숨어 기다렸다.',
        source:cheok.wine,
      },
    ],
    note:'윤관전에서 초청에 응해 술을 마신 이들과 관문에서 발을 멈춘 이들을 나누어 읽었다. 두 편 모두 그 죽음을 이야기로 다룬다.',
  },
  {
    id:'stone1107',title:'석성 공격',date:'1107년 음력 12월',
    question:'같은 석양이 지휘하는 사람과 방패를 든 사람에게 어떻게 보였을까?',
    context:'문관이 이끈 좌군이 석성에서 멈췄다. 성 안에서 화살과 돌이 날아드는 사이 해가 기울었다.',
    people:[
      {
        book:'yungwan',scenes:['ykStone'],role:'좌군을 도우라 명한 원수',
        text:'해 지기 전에 막힌 좌군을 도울 사람을 골라야 했다. 윤관은 척준경에게 이관진과 함께 공격하라고 했다.',
        source:cheok.stone,
      },
      {
        book:'cheok',scenes:['stone','silk'],role:'방패를 들고 뛰어든 녹사',
        text:'장주에서 지은 죄를 용서받을 수 있도록 도와준 사람이 지금 명령을 내렸다. 척준경은 목숨을 걸고 은혜를 갚을 때라고 여겼다.',
        source:cheok.stone,
      },
    ],
    note:'윤관전은 명령과 돌입을 한 대목에 놓았다. 그 뒤에 적힌 석성 사람들의 피해와 포상도 함께 살펴본다.',
  },
  {
    id:'gahan1108',title:'가한촌의 병목',date:'1108년 음력 1월',
    question:'포위된 쪽에서 기다리던 구원을 밖에서는 왜 말렸을까?',
    context:'수풀이 닿을 듯 가까운 좁은 길에서 복병이 일어났다. 포위된 오연총은 화살을 맞았다.',
    people:[
      {
        book:'yungwan',scenes:['ykPath'],role:'포위된 원수',
        text:'군대가 흩어지고 곁에 남은 이는 겨우 십여 명이었다. 부원수까지 다친 지금 병목 안에서 어디까지 버텨야 할까?',
        source:cheok.gahan,
      },
      {
        book:'cheok',scenes:['brother','gahan','hand'],role:'용사 십여 명을 모은 구원장',
        text:'척준신은 형이 헛되이 죽을까 두려웠다. 척준경은 늙은 아버지를 동생에게 부탁하고 포위망으로 달려갔다.',
        source:cheok.gahan,
      },
    ],
    note:'윤관 곁에 남은 십여 명과 척준경을 따라 들어간 십여 명은 서로 다른 사람들이다. 골짜기로 달려온 최홍정과 이관진의 역할도 구별한다.',
  },
  {
    id:'yeong1108',title:'영주성 남쪽의 출격',date:'1108년 초',
    question:'영주성의 문을 열기 전에 두 사람은 무엇부터 헤아렸을까?',
    context:'기병과 보병이 성 남쪽에 모여 싸움을 걸었다. 성 위에서는 들판에 모인 군사들의 수가 한눈에 보였다.',
    people:[
      {
        book:'yungwan',scenes:['ykGate'],role:'성 안을 지키려 한 원수',
        text:'적은 많고 아군은 적었다. 윤관은 임언과 함께 높은 성벽에 기대어 지키는 편이 낫다고 보았다.',
        source:cheok.yeong,
      },
      {
        book:'cheok',scenes:['yeong','pipe'],role:'성 밖으로 나선 결사대장',
        text:'기다리는 동안 적은 늘고 성안의 군량은 줄어든다. 척준경은 장수들에게 성 위에서 싸움을 지켜보라고 청했다.',
        source:cheok.yeong,
      },
    ],
    note:'윤관전에 이어 나오는 웅주 네 문 출격은 최홍정이 지휘했다. 이 장면은 영주성 남쪽의 싸움에 한정한다.',
  },
  {
    id:'chibi', title:'적벽 대전', date:'208년',
    question:'강 위에서 싸울 군대는 누가 모았고, 불배를 쓸 기회는 누가 보았을까?',
    context:'조조가 형주에서 장강을 따라 내려오자 장판에서 밀려난 유비와 강동의 손권은 힘을 합칠지 결정해야 했다.',
    people:[
      {
        book:'caocao', scenes:['chibi','ccRed'], role:'남정에 나선 승상',
        text:'조조는 강릉에서 유비를 치러 나섰다. 막상 적벽에서 마주한 상대는 손권의 수군과 합류한 유비였다. 조조군 안에서는 병까지 돌고 있었다.',
        source:['『삼국지』 권1 무제기','https://zh.wikisource.org/wiki/三國志/卷01']
      },
      {
        book:'zhouyu', scenes:['chibi','zyCouncil','zyFirst','zyFast','zyReport'], role:'손권군 지휘관',
        text:'주유는 장수 정보와 함께 수군을 이끌고 유비와 합류했다. 조조의 배가 앞뒤로 잇닿은 모습을 보고 불배를 쓰자고 제안한 사람은 주유 휘하의 황개였다.',
        source:['『삼국지』 권54 주유전','https://zh.wikisource.org/wiki/三國志/卷54']
      },
      {
        book:'liubei', scenes:['redCliff','lusuMeets'], role:'강동과 손잡은 지휘관',
        text:'추격을 피해 가던 유비는 당양에서 손권의 사절 노숙을 만났다. 하구까지 간 뒤에는 제갈량을 손권에게 보내고 자신도 주유 등과 함께 조조군에 맞섰다.',
        source:['『삼국지』 권32 선주전','https://zh.wikisource.org/wiki/三國志/卷32']
      },
      {
        book:'zhugeliang', scenes:['crossbowSilk','redCliffWind'], role:'유비가 보낸 사절',
        text:'제갈량의 무대는 손권이 머무는 시상이었다. 먼 길을 달려온 조조군의 피로와 북방 병사들이 물싸움에 익숙하지 않다는 점을 들어 손권을 설득했다.',
        source:['『삼국지』 권35 제갈량전','https://zh.wikisource.org/wiki/三國志/卷35']
      },
      {
        book:'ganning',scenes:['wulin'],role:'주유 휘하의 수군 장수',
        text:'황조의 배를 지키던 감녕은 오림에서 손권의 장수로 싸웠다. 불배를 쓰자는 제안은 황개의 몫이었다.',
        source:gan.wulin,
      },
      {
        book:'lvmeng', scenes:['ep143x1'], role:'오림에 출전한 장수',
        text:'여몽은 주유와 정보 등을 따라 오림에서 조조군과 싸웠다. 여몽전은 그가 누구를 따라 어디에서 싸웠는지 짧게 적고, 불배를 준비한 과정은 주유전이 전한다.',
        source:['『삼국지』 권54 여몽전','https://zh.wikisource.org/wiki/三國志/卷54']
      }
    ],
    note:'무제기는 역병을 짧게 기록한다. 주유전은 첫 교전부터 병자가 있었다고 전하며 황개의 계책도 자세히 소개한다. 제갈량이 제단에서 바람을 불렀다는 대목은 소설 속 이야기다.'
  },
  {
    id:'tenochtitlan', title:'테노치티틀란 포위전', date:'1521년 5~8월',
    question:'같은 수로를 한쪽은 왜 메우고 다른 쪽은 왜 다시 팠을까?',
    context:'호수 위 도시 테노치티틀란은 둑길로 육지와 이어졌다. 북쪽 틀라텔롤코 시장으로 가는 길에도 수로가 가로놓여 있었다.',
    people:[
      {
        book:'cortesC5', scenes:['ep178Canal','ep178x5','ep178Landing','ep178Square','ep178Houses','ep178Rubble','ep178x6'], role:'포위군을 이끈 원정대장',
        text:'코르테스는 틀락스칼라 등 원주민 동맹군과 함께 도시로 들어갔다. 앞선 병사들이 수로를 건너도 뒤따르는 기병과 돌아올 부대가 지나려면 돌과 흙벽돌로 빈틈을 메워야 했다.',
        source:['코르테스 · 세 번째 보고서','https://en.wikisource.org/wiki/Letters_of_Cortes_to_Emperor_Charles_V_-_Vol_2/Third_letter%2C_May_15%2C_1522']
      },
      {
        book:'cuauhtemoc', unread:{ep179Paddle:'호수 위의 카누'}, scenes:['ep179x1','ep179x0','ep179x2','ep179Owl','ep179x3','ep179Paddle'], role:'수도를 지키는 멕시카 통치자',
        text:'쿠아우테목이 지휘한 수비군은 포위군이 메운 수로를 다시 팠다. 둑길이 끊기면 앞서 온 적과 뒤따르는 병력 사이를 갈라놓을 수 있었다.',
        source:['멕시코 국립자치대 · 틀라텔롤코 포위전','https://www.noticonquista.unam.mx/sites/default/files/2021-07/arriaga-tlatelolco-final.pdf']
      }
    ],
    note:'코르테스가 황제에게 보낸 보고서와 멕시코 연구자의 해설을 함께 읽어 보자. 수비군의 움직임을 쿠아우테목 개인의 행동으로 단정하기는 어렵다.'
  },
  {
    id:'noryang', title:'노량 해전', date:'1598년 음력 11월 18~19일',
    question:'순천에 갇힌 군대를 두고 왜 두 함대가 노량에서 맞섰을까?',
    context:'조선과 명의 수군이 순천 왜교성 앞바다를 막았다. 철수할 길이 막힌 고니시 유키나가는 배 한 척을 보내 사천 방면에 도움을 청했다.',
    people:[
      {
        book:'yisunsin', unread:{'last-night':'출항 전야',star:'대장선 위에서'}, scenes:['noryang','last-night','star'], role:'조선 삼도수군통제사',
        text:'이순신은 명의 장수 진린과 함께 바다를 지키고 있었다. 순천의 일본군과 바깥의 구원 함대가 양쪽에서 덮칠 수 있어 노량으로 나가 구원 함대를 맞기로 했다.',
        source:['한국민족문화대백과사전 · 노량해전','https://encykorea.aks.ac.kr/Article/E0012716']
      },
      {
        book:'shimazu', scenes:['ep152x4'], role:'일본군 구원 함대 지휘관',
        text:'시마즈 요시히로는 사천에서 구원 요청을 받고 다른 일본군 장수들과 함께 배를 이끌고 나섰다. 순천의 고니시와 합세하려면 남해와 하동 사이의 좁은 물길을 지나야 했다.',
        source:['한국민족문화대백과사전 · 노량해전','https://encykorea.aks.ac.kr/Article/E0012716']
      }
    ],
    note:'두 편 모두 같은 현대 해설에 근거한다. 노량에서 구원 함대와 벌인 싸움과 순천의 고니시 부대가 택한 철수 경로를 나눠 살펴보자.'
  }
];
