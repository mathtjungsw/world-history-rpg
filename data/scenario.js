import { mission, prepareMissions } from './campaigns/group24-missions.js';
import { events } from './history/group24-liubang.js';
import { adapted, record } from './stories/lines.js';
import { at } from './battles/army.js';
import { baideng } from './battles/baideng.js';
import { chencang } from './battles/chencang.js';
import { feng } from './battles/feng.js';
import { gaixia } from './battles/gaixia.js';
import { dongyuan, liji, tongdi, zangtu } from './battles/liubang/empire.js';
import { changyi, chou, dang, fengAgain, lantian, puyang, quyu, wuguan } from './battles/liubang/rise.js';
import { feiqiu, guling, haozhi, jingsuo, sishui } from './battles/liubang/war.js';
import { pengcheng } from './battles/pengcheng.js';
import { xingyang } from './battles/xingyang.js';
import { yaoguan } from './battles/yaoguan.js';
import { yingbu } from './battles/yingbu.js';
import { zhao, baidengAfter, baidengBefore, court, northward, throne, yingbuAfter, yingbuBefore } from './stories/empire.js';
import { epilogue } from './stories/epilogue.js';
import { gaixiaAfter, gaixiaBefore, hongou } from './stories/gaixia.js';
import { hanzhong } from './stories/hanzhong.js';
import { hongmen } from './stories/hongmen.js';
import { pengchengAfter, pengchengBefore } from './stories/pengcheng.js';
import { guangwu, xingyangAfter, xingyangBefore } from './stories/xingyang.js';
import { yaoguanAfter, yaoguanBefore } from './stories/yaoguan.js';
import { meeting, rations, fengAfter, nanyang, promise, uprising, westward, youth } from './stories/youth.js';

// 유방 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'youth', name: '패현의 젊은이', lines: youth },
  { id: 'uprising', name: '패공이 되다', lines: uprising },
  { id: 'feng', name: '풍읍 전투', battle: at(feng, 1, -0.75) },
  { id: 'feng-after', name: '고향을 맡기다', lines: fengAfter },
  ...mission('lbXue', '설현 성곽 서쪽', 'feng', 'plain', 'strike', '진군', '사천군 수비대', [
    record(events.lbXue[4][0], null, '풍읍을 옹치에게 맡기고 설현으로 나섰다. 이곳에는 진의 사천군 태수 장이 거느린 군사가 있었다. 조참의 전기는 싸운 곳을 설현 성곽 서쪽이라 적었다.', { scene: 'camp' }),
    adapted('fankuai', '풍읍에 남겠다는 사람을 억지로 데리고 나올 걸 그랬습니까?'),
    adapted('liubang', '그들이 지키는 집에 내 식구도 있네. 여긴 자네와 내가 맡지.'),
  ], '성 서쪽으로 나와 있는 부대를 먼저 쳐라.'),
  ...mission('lbFirst', '닫힌 고향 문', 'feng-again', 'fort', 'hold', '위나라에 붙은 수비군', '위군 수비대장', [
    record(events.lbFirst[4][0], null, '위나라 주시가 옹치에게 풍읍을 넘기면 제후로 삼아 주겠다고 했다. 옹치가 위나라 쪽으로 돌아섰다. 떠날 때 유방이 지켜 달라고 한 성문이 이제 유방 앞에서 닫혔다.', { scene: 'siege' }),
    adapted('caocan', '다 아는 얼굴입니다. 저쪽에서도 우리 이름을 부릅니다.'),
    adapted('liubang', '함부로 대답하지 마라. 어느 집 아들인지 알면 밤새 소리치게 된다.'),
  ], '흩어진 사람들이 다시 모일 때까지 성 밖에서 버텨라.'),
  { id: 'lbMeet', name: '길에서 만난 장량', lines: meeting },
  ...mission('lbXiao', '소현 서쪽의 후위', 'dang', 'grove', 'hold', '진군', '진군 별동대', [
    record(events.lbXiao[4][0], null, '경구를 찾아간 유방에게는 풍읍을 되찾을 군사가 필요했다. 마침 진나라 별장 사마 이가 북상했다. 동양 영군과 함께 길을 나서니 고향으로 가는 길은 자꾸 멀어졌다.', { scene: 'camp' }),
    adapted('fankuai', '원군을 빌리러 왔다가 남의 앞줄에 서게 됐습니다.'),
    adapted('liubang', '우리만 돌아간들 진나라 군대도 돌아가 주겠나.'),
  ], '뒤에 처진 군사가 유현 쪽으로 빠질 시간을 벌어라.'),
  { id: 'dang', name: '탕현 공성전', battle: at(dang, 2, 2) },
  ...mission('lbXia', '하읍의 길목', 'dang', 'fort', 'strike', '진군', '하읍 수비대', [
    record(events.lbXia[4][0], null, '탕현에서 새 병력을 얻었다. 내내 돌아보던 풍읍으로 곧장 가기 전에 패공이 옮겨 간 곳은 하읍이었다. 늘어난 군대가 좁은 길에 길게 늘어섰다.', { scene: 'siege' }),
    adapted('fankuai', '이름을 부르면 같은 이름을 가진 사람이 셋씩 대답합니다.'),
    adapted('liubang', '고을도 함께 불러라. 탕현에서 온 이들은 제 고을 이름이 반가울 게야.'),
  ], '길을 가로막은 하읍 수비대를 쳐라.'),
  ...mission('lbSecond', '풍읍 앞의 두 번째 밤', 'feng-again', 'fort', 'pair', '위군', '성 밖의 지휘대', [
    record(events.lbSecond[4][0], null, '탕현에서 얻은 병사들과 다시 풍읍을 쳤다. 진초지제월표는 하읍을 얻은 뒤의 공격과 항량을 만나고 돌아온 뒤의 공격을 다른 달에 적었다.', { scene: 'siege' }),
    adapted('caocan', '두 번째로 온 길인데 저쪽에서는 우리보다 더 잘 압니다.'),
    adapted('liubang', '이 근처 지리를 가르쳐 준 사람이 저 문 안에 있지.'),
  ], '성을 나와 길을 막은 지휘대와 선봉대부터 물려라.'),
  { id: 'feng-again', name: '풍읍 탈환전', battle: at(fengAgain, 4, 5.25, 'fankuai zhoubo luwan xiahouying') },
  ...mission('lbKang', '항보로 향하는 길', 'puyang', 'grove', 'strike', '진군', '항보 길목의 진군', [
    record(events.lbKang[4][0], null, '풍읍을 되찾은 뒤 항량과 장수들은 초 회왕의 손자를 왕으로 세웠다. 북쪽 동아에서 제나라 전영이 포위됐다. 한서 고제기는 이 무렵 유방이 항보를 쳤다고 적었다.', { scene: 'camp' }),
    adapted('caocan', '풍읍에서 기다리던 사람들이 언제 돌아오느냐 묻습니다.'),
    adapted('liubang', '내가 그렇게나 잡고 싶던 문지방인데 넘자마자 또 나서는군.'),
  ], '동아로 군대를 옮길 수 있도록 길목의 진군을 격파해라.'),
  ...mission('lbDong', '동아 구원전', 'puyang', 'river', 'pair', '장한의 진군', '포위군 지휘대', [
    record(events.lbDong[4][0], null, '진나라 장한이 동아를 에워쌌다. 월표는 유방과 항우가 북으로 구원하러 갔다고 적고, 한서는 항량과 함께 전영을 구하러 갔다고 적었다.', { scene: 'river' }),
    adapted('caocan', '성 위에서 우리 깃발을 잘 못 알아봅니다. 저쪽에서 하나를 더 올리랍니다.'),
    adapted('liubang', '항량의 깃발 아래 우리 깃발도 올리게. 저 안에서는 몇 갈래로 왔는지 보일 테니.'),
  ], '성 쪽으로 돌아서는 적의 지휘대와 선봉대를 막아라.'),
  ...mission('lbCheng', '성양의 성문', 'puyang', 'fort', 'strike', '진군', '성양 수비대', [
    record(events.lbCheng[4][0], null, '동아를 구한 뒤 항량은 유방과 항우를 따로 보냈다. 두 장수가 공격한 성양과 복양을 적은 순서가 월표와 본기에서 엇갈린다. 여기서는 본기의 순서를 따른다.', { scene: 'siege' }),
    adapted('caocan', '먼저 들어간 사람이 어느 부대 소속인지 보이질 않습니다.'),
    adapted('liubang', '두 군대에 다 전해라. 문이 열리면 누가 안에서 명령할 것인지부터 정하라고.'),
  ], '성문을 지키는 진군 수비대를 제압하라.'),
  { id: 'puyang', name: '복양 동쪽 전투', battle: at(puyang, 6, 8) },
  ...mission('lbDing', '정도 성 아래', 'puyang', 'fort', 'hold', '진군', '정도 수비대', [
    record(events.lbDing[4][0], null, '진군은 복양을 물로 둘러 지켰다. 유방과 항우는 그 앞을 떠나 정도를 쳤다. 같은 정도에서 뒤에 항량이 죽었지만 아직 그때의 전투는 아니다.', { scene: 'siege' }),
    adapted('caocan', '복양을 돌아서자 또 성입니다. 뒤에 있는 사람들은 저 문이 복양 문인 줄 압니다.'),
    adapted('liubang', '돌아서 온 길을 알려라. 지친 병사들에겐 돌아갈 길도 필요하다.'),
  ], '앞에 나간 군사들이 빠져나올 시간을 벌어라.'),
  ...mission('lbYong', '옹구의 삼천군', 'puyang', 'plain', 'strike', '진군', '삼천군 본대', [
    record(events.lbYong[4][0], null, '서쪽으로 땅을 넓히던 두 장수가 옹구 아래에서 진나라 삼천군 태수 이유의 군대를 만났다.', { scene: 'camp' }),
    adapted('caocan', '저자가 승상 이사의 아들이라는 소문에 다들 저쪽만 쳐다봅니다.'),
    adapted('liubang', '저 깃발만 보다가 말발굽 아래 있는 도랑에 처박히겠군.'),
  ], '삼천군의 지휘를 맡은 본대를 무너뜨려라.'),
  ...mission('lbWai', '외황에서 멎은 진군', 'puyang', 'fort', 'hold', '진군', '외황 수비대', [
    record(events.lbWai[4][0], null, '옹구에서 이기고 돌아온 군대가 외황을 쳤다. 들에서 적을 물리친 뒤 곧장 성벽을 마주한 병사들이 문을 열기 위해 앞으로 나섰다.', { scene: 'siege' }),
    adapted('caocan', '깃발을 눕히라는 겁니까? 아까까지 저 깃발을 높이 들라 하시더니요.'),
    adapted('liubang', '어제는 뒤에서 보고 따라오라고 했지. 오늘은 위에서 내려다보는 눈이 많네.'),
  ], '물러설 군사들이 성 아래 모일 때까지 버텨라.'),
  ...mission('lbChen', '진류에서 온 전갈', 'puyang', 'fort', 'hold', '진군', '진류 수비대', [
    record(events.lbChen[4][0], null, '진류가 성문을 굳게 닫았다. 성을 공격하던 중 정도에서 전령이 달려왔다. 장한이 밤중에 진격해 항량이 죽었다는 소식이었다.', { scene: 'siege' }),
    adapted('caocan', '장군을 따라오던 이들부터 자리를 뜹니다. 누가 이들을 세웁니까?'),
    adapted('liubang', '내가 세우지. 떠나려는 사람에게도 어디로 갈지는 일러 줘야 할 게 아닌가.'),
  ], '동쪽으로 떠날 대열이 갖춰질 때까지 진류 밖을 지켜라.'),
  { id: 'promise', name: '먼저 들어가는 사람이 왕', lines: promise },
  ...mission('lbWu', '성무 남쪽', 'puyang', 'plain', 'strike', '진군', '동군 도위군', [
    record(events.lbWu[4][0], null, '먼저 관중을 평정하는 사람이 왕이 된다는 약속을 안고 서쪽으로 간다. 출발부터 곧장 도성으로 갈 수는 없다. 진나라 동군 도위의 군사가 성무에서 가로막았다.', { scene: 'camp' }),
    adapted('caocan', '누가 먼저 들어가느냐는 말이 나온 뒤로 병사들이 밥을 서서 먹습니다.'),
    adapted('liubang', '밥 한술에 왕이 바뀔까. 앉아서 먹고 제 앞을 똑똑히 보게 해라.'),
  ], '서쪽 길을 막는 동군 도위군을 쳐라.'),
  ...mission('lbLi', '율현에서 합친 군사', 'puyang', 'grove', 'pair', '진군', '진군 본대', [
    record(events.lbLi[4][0], null, '패공이 율현에서 강무후의 병력 사천여 명을 빼앗아 합쳤다. 한서는 위나라 장수들과 진군을 친 일을 창읍 앞에 둔다. 고조본기는 창읍을 두 번 치는 사이에 율현을 넣었다.', { scene: 'camp' }),
    adapted('caocan', '밤새 다른 군대에 들어왔다며 저쪽에서 행군 순서를 묻습니다.'),
    adapted('liubang', '앞에 서던 자는 그 자리에 세워라. 오늘 아침부터 아는 얼굴이 하나는 있어야지.'),
  ], '흩어진 부대가 이어지도록 진군 본대와 선봉을 쳐라.'),
  { id: 'changyi', name: '창읍의 후퇴', battle: at(changyi, 8, 10) },
  { id: 'westward', name: '서쪽으로', lines: westward },
  ...mission('lbGrain', '진류의 곡식', 'puyang', 'fort', 'strike', '진군', '군량고 경비대', [
    record(events.lbGrain[4][0], null, '항우와 함께 물러났던 성 앞으로 다시 왔다. 이번에는 고양에서 만난 역이기가 진류에 쌓인 진나라 곡식을 얻을 방도를 내놓았다.', { scene: 'siege' }),
    adapted('caocan', '전에 그려 둔 성문 그림을 꺼낼까요?'),
    adapted('liubang', '그것도 펴고 이 어른 자리도 내어라. 지난번에 없던 건 이 어른이네.'),
  ], '곡식을 지키는 부대를 꺾어라. 창고에는 불을 놓지 마라.'),
  { id: 'lbRations', name: '역씨 형제가 내준 것', lines: rations },
  ...mission('lbKai', '개봉성의 막힌 길', 'quyu', 'fort', 'hold', '진군', '개봉 수비대', [
    record(events.lbKai[4][0], null, '진류 병사들이 새로 합류했다. 서쪽에 개봉이 버틴다. 이곳을 지키는 쪽에서도 외부에서 온 군량과 낯선 깃발을 지켜보고 있었다.', { scene: 'siege' }),
    adapted('lishang', '저들이 내 이름을 부릅니다. 형님이 고양에서 무슨 일을 했는지도 아는 모양입니다.'),
    adapted('liubang', '누구의 아우인지 아는 자가 많군. 자네가 어떻게 싸우는지도 보게 되겠지.'),
  ], '진류 병사들이 되돌아설 때까지 개봉 성밖에서 버텨라.'),
  ...mission('lbBaima', '백마에서 만난 양웅', 'quyu', 'plain', 'strike', '양웅의 군대', '진군 전위', [
    record(events.lbBaima[4][0], null, '개봉을 지나 백마에서 진나라 장수 양웅과 맞닥뜨렸다. 지명 하나를 건너면 금세 싸움이 끝날 듯 보이지만 대열 끝에는 아직 개봉 쪽에서 넘어오는 짐수레가 보인다.', { scene: 'camp' }),
    adapted('lishang', '적장의 깃발이 뒤로 갑니다. 벌써 끝인가요?'),
    adapted('liubang', '깃발은 옮기면 그만이네. 저 깃발을 따라가는 사람이 몇인지 보게.'),
  ], '양웅의 앞줄을 꺾되 달아나는 깃발에 끌려가지 마라.'),
  { id: 'quyu', name: '곡우 전투', battle: at(quyu, 9, 10.75, 'zhoubo xiahouying zhangliang luwan fankuai caocan guanying') },
  ...mission('lbYing', '영양 남쪽 길', 'quyu', 'fort', 'strike', '진군', '영양 방어대', [
    record(events.lbYing[4][0], null, '양웅의 군대를 물리친 뒤 유방은 남쪽으로 향했다. 고조본기는 영양을, 한서 고제기는 영천을 적었다. 여기서는 본기의 지명을 따른다.', { scene: 'siege' }),
    adapted('lishang', '백성들이 성문 앞에 짐을 내놓았습니다. 군사가 어디까지 들어올지 묻습니다.'),
    adapted('liubang', '저기까지가 군대가 설 자리라고 알려 주게. 우리가 세운 경계를 우리가 먼저 지켜야겠지.'),
  ], '성문을 지키는 방어대를 무너뜨려라.'),
  ...mission('lbPing', '평음 나루 차단', 'chou', 'river', 'strike', '진군', '나루 경비대', [
    record(events.lbPing[4][0], null, '조나라 별장 사마앙이 황하를 건너 관중으로 들어가려 했다. 유방은 북쪽으로 움직여 평음을 쳤다. 나루를 장악하면 다른 군대가 뒤따라와도 물길을 건너기 어려워진다.', { scene: 'river' }),
    adapted('zhangliang', '사마앙의 군대와 싸우러 가시는 겁니까?'),
    adapted('liubang', '배가 없다면 저쪽은 강 건너에 머물겠지. 칼을 맞댈 일도 없이.'),
  ], '평음의 경비대를 밀어내고 나루를 막아라.'),
  ...mission('lbLuo', '낙양 동쪽의 패주', 'chou', 'gorge', 'hold', '진군', '진군 추격대', [
    record(events.lbLuo[4][0], null, '평음에서 남쪽으로 돌아선 유방이 낙양 동쪽에서 진군과 맞섰다. 뒤로 빠져나갈 산길을 알아야 한다. 말과 수레가 한꺼번에 비탈을 내려가기는 어렵다.', { scene: 'camp' }),
    adapted('zhangliang', '말을 잃은 사람과 주인을 잃은 말이 서로 다른 길로 가고 있습니다.'),
    adapted('liubang', '양성 쪽에서 만나자 전하게. 그것만은 누구나 알게 해야 하오.'),
  ], '양성으로 빠지는 아군을 지키며 고갯길에서 버텨라.'),
  { id: 'chou', name: '주현 동쪽 전투', battle: at(chou, 12, 14.75) },
  { id: 'nanyang', name: '세 겹으로 에워싼 완성', lines: nanyang },
  ...mission('lbHu', '호양에서 합친 깃발', 'wuguan', 'grove', 'pair', '진군', '호양 경비대', [
    record(events.lbHu[4][0], null, '완성에서 항복을 받고 서쪽으로 움직였다. 단수까지 간 군대가 돌아서 호양을 공격하고 번군의 별장 매견을 만났다. 조금 전까지 어느 편인지 몰랐던 깃발이 길 위에서 나란히 섰다.', { scene: 'camp' }),
    adapted('fankuai', '낯선 군사가 제게 길을 묻습니다. 자기네 장군을 아느냐고요.'),
    adapted('liubang', '이제부터 알아야지. 매견의 군사와 함께 갈 거라 해라.'),
  ], '호양에서 길을 막는 지휘대와 선봉대를 쳐라.'),
  { id: 'wuguan', name: '무관 습격', battle: at(wuguan, 13, 13.75) },
  { id: 'yaoguan-before', name: '요관 앞에서', lines: yaoguanBefore },
  { id: 'yaoguan', name: '요관 전투', battle: at(yaoguan, 15, 14.25) },
  { id: 'lantian', name: '남전 전투', battle: at(lantian, 17, 19.5) },
  { id: 'yaoguan-after', name: '함양으로', lines: yaoguanAfter },
  { id: 'hongmen', name: '홍문연', lines: hongmen },
  { id: 'hanzhong', name: '한중의 대장군', lines: hanzhong },
  { id: 'chencang', name: '진창 전투', battle: at(chencang, 20, 11.25) },
  { id: 'haozhi', name: '호치 전투', battle: at(haozhi, 21, 22) },
  ...mission('lbYin', '하내로 건넌 군대', 'chencang', 'river', 'strike', '은나라 군대', '은군 본대', [
    record(events.lbYin[4][0], null, '한왕 유방이 임진에서 황하를 건넜다. 위왕 표도 군사를 거느리고 뒤를 따랐다. 동쪽으로 향하는 한군 앞에는 은왕 사마앙의 하내가 있었다.', { scene: 'river' }),
    adapted('hanxin', '나루는 남겨 둘까요? 한때는 우리 손으로 배를 거둬들였습니다.'),
    adapted('liubang', '이제는 위왕도 뒤따라온다네. 건너편까지 몇 번이나 오가야 할 걸세.'),
  ], '은군 본대의 대열을 무너뜨려라.'),
  { id: 'pengcheng-before', name: '팽성으로', lines: pengchengBefore },
  { id: 'pengcheng', name: '팽성 탈출', battle: at(pengcheng, 23, 8.25) },
  { id: 'pengcheng-after', name: '다시 형양으로', lines: pengchengAfter },
  { id: 'jingsuo', name: '경현·삭정 전투', battle: at(jingsuo, 24, 24, 'lishang zhoubo chenping zhangliang fankuai caocan xiahouying') },
  { id: 'feiqiu', name: '폐구 수공', battle: at(feiqiu, 26, 29.75, 'caocan zhoubo zhangliang luwan guanying xiahouying') },
  { id: 'xingyang-before', name: '에워싸인 형양', lines: xingyangBefore },
  { id: 'xingyang', name: '형양 탈출', battle: at(xingyang, 29, 11) },
  { id: 'xingyang-after', name: '기신의 최후', lines: xingyangAfter },
  ...mission('lbChenggao', '성고 옥문 밖으로', 'xingyang', 'gorge', 'hold', '초군', '성고 포위군', [
    record(events.lbChenggao[4][0], null, '형양을 빠져나온 유방은 완과 섭 사이에서 진을 지켰다. 항우가 팽월을 상대하러 가자 북으로 올라가 성고에 들어왔다. 돌아온 항우는 형양을 함락하고 다시 유방을 에워쌌다.', { scene: 'camp' }),
    adapted('chenping', '어느 수레에 타실지 지금 정하셔야 합니다. 등공은 벌써 말을 매어 두었습니다.'),
    adapted('liubang', '하후영의 고삐만은 놓지 않겠다. 나간 뒤에는 어디서 다시 만날지도 정해 두게.'),
  ], '옥문 밖 수레가 떠날 시간을 벌어라.'),
  { id: 'sishui', name: '사수 전투', battle: at(sishui, 31, 34, 'fankuai zhoubo chenping luwan guanying xiahouying') },
  { id: 'guangwu', name: '광무에서 맞서다', lines: guangwu },
  { id: 'hongou', name: '홍구의 약속', lines: hongou },
  { id: 'guling', name: '고릉의 벽', battle: at(guling, 33, 38.5, 'fankuai zhoubo chenping luwan guanying xiahouying') },
  { id: 'gaixia-before', name: '해하로', lines: gaixiaBefore },
  { id: 'gaixia', name: '해하 전투', battle: at(gaixia, 36, 14.25) },
  { id: 'gaixia-after', name: '오강', lines: gaixiaAfter },
  { id: 'throne', name: '황제가 되다', lines: throne },
  { id: 'zangtu', name: '연왕 장도 토벌', battle: at(zangtu, 39, 39.5, 'guanying lishang xiahouying chenping fankuai zhoubo') },
  { id: 'liji', name: '이기의 반란', battle: at(liji, 41, 41.5) },
  { id: 'court', name: '토끼가 죽으면', lines: court },
  { id: 'baideng-before', name: '한왕 신의 배반', lines: baidengBefore },
  { id: 'tongdi', name: '동제 전투', battle: at(tongdi, 43, 43.5) },
  { id: 'northward', name: '눈 덮인 북쪽으로', lines: northward },
  { id: 'baideng', name: '백등산 포위', battle: at(baideng, 45, 22) },
  { id: 'baideng-after', name: '안개 속으로', lines: baidengAfter },
  ...mission('lbFirstYuan', '동원에 남은 한왕 신의 군사', 'tongdi', 'fort', 'strike', '한왕 신의 잔여 병력', '동원 방어대', [
    record(events.lbFirstYuan[4][0], null, '백등산에서 돌아온 뒤에도 북방의 전쟁은 끝나지 않았다. 고조 8년 유방이 한왕 신의 남은 세력을 치러 동원으로 갔다. 이곳에는 몇 해 뒤 다시 오게 된다. 여기서 한왕 신(韓王信)은 유방의 대장군이었던 한신(韓信)과 다른 사람이다.', { scene: 'siege' }),
    adapted('guanying', '북쪽을 등지고도 북쪽에서 싸우던 사람들을 만납니다.'),
    adapted('liubang', '우리가 돌아올 때 저들도 움직였을 테지. 옛 지도대로 적을 찾지 마라.'),
  ], '동원에 남은 방어대를 무너뜨려라.'),
  { id: 'lbZhao', name: '다시 동원으로', lines: zhao },
  { id: 'dongyuan', name: '동원 공성전', battle: at(dongyuan, 47, 45.75, 'lishang caocan xiahouying zhoubo chenping guanying') },
  { id: 'yingbu-before', name: '경포의 반란', lines: yingbuBefore },
  { id: 'yingbu', name: '회추 전투', battle: at(yingbu, 49, 21, 'guanying lishang chenping xiahouying') },
  { id: 'yingbu-after', name: '큰 바람의 노래', lines: yingbuAfter },
  { id: 'epilogue', name: '하늘에 달린 목숨', lines: epilogue },
];
prepareMissions(steps);
