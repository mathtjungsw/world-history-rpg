import { mission, prepareMissions } from './campaigns/group26-missions.js';
import { record, adapted } from './stories/lines.js';
import { at } from './battles/army.js';
import { jiyin, mingshui, mingshuiMound, mingshuiRetake, shijiCamp } from './battles/lishimin/hebei.js';
import { anyi, jiexiu, lvzhou, queshu, snakeRat } from './battles/lishimin/hedong.js';
import { ansiMound, ansiNight, baiyan, liaodong, zhubi } from './battles/lishimin/liaodong.js';
import { gaozhi, qianshui, zhezhi } from './battles/lishimin/longxi.js';
import { cijian, gushui, huanyuan, hulao, hulaoScout, luoyangWall, niukou, xuanjia, xuanwuling } from './battles/lishimin/luoyang.js';
import { linhu, rainNight, wulong, xuanwuGate } from './battles/lishimin/palace.js';
import { changan, fufeng, huoyi, huoyiWall, jingyangTang, lishanfei, openGates, sanwang, xihe, yanmen } from './battles/lishimin/taiyuan.js';
import { ansiFarewell, bowMaker, eastward, godolbalFree, hawk, heavenKhan, ifWeizheng, keepOrFound, lastSpring, locust, oneMirror, prisoners, weiBridge } from './stories/lishimin/emperor.js';
import { acrossRiver, burnChangan, eighteen, freeJingde, luoyangFalls, poisonCup, riverHorses, spearTaken, tortoise, weizhengAnswer, xueshouPlan } from './stories/lishimin/realm.js';
import { barleyRice, breakingSong, hedongLetter, jinyangDawn, ladyArmy, lijingSaved, limiSigh, oneNight, prisonTalk, rainCamp, twoDragons } from './stories/lishimin/rise.js';

// 이세민 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'twoDragons', name: '무공 별장의 아이', lines: twoDragons },
  { id: 'yanmen', name: '안문의 깃발', battle: at(yanmen, 1, -1.75) },
  { id: 'lishanfei', name: '작서곡의 역산비', battle: at(lishanfei, 2, -54) },
  { id: 'prisonTalk', name: '감옥에서 나눈 이야기', lines: prisonTalk },
  { id: 'oneNight', name: '진양궁의 하룻밤', lines: oneNight },
  { id: 'jinyangDawn', name: '새벽의 두 사람', lines: jinyangDawn },
  { id: 'openGates', name: '성문을 연 진양', battle: at(openGates, 4, 3.5) },
  { id: 'xihe', name: '서하의 고덕유', battle: at(xihe, 6, 3) },
  { id: 'rainCamp', name: '비 오는 가호보', lines: rainCamp },
  { id: 'huoyi', name: '곽읍의 송로생', battle: at(huoyi, 7, 6.5) },
  { id: 'huoyiWall', name: '해 질 녘의 곽읍 성벽', battle: at(huoyiWall, 9, 11, 'yinkaishan zhangsunshunde liuwenjing wendayou duanzhixuan lijiancheng') },
  ...mission('tqFord','나루의 밤습격','huoyiWall','river','strike','수나라','상현화의 야습대',[
    record('구당서 고조본기',null,'황하를 먼저 건넌 왕장해 등의 진영으로 굴돌통의 장수 상현화가 밤에 달려왔다. 흩어지는 군대 뒤로 기병이 움직였다.',{scene:'tangCamp'}),
    adapted('liuhongji','불을 더 밝히면 우리 수가 적은 것도 보일 텐데요.'),
    adapted('lishimin','불은 거기만 밝혀 두게. 돌아가는 기병에게는 어둠이 필요해.'),
  ],'나루를 덮친 야습대를 막아라.'),
  ...mission('tqEast','비에 젖은 하동성','huoyiWall','fort','hold','수나라','하동 수비대',[
    record('대당창업기거주 권2',null,'이연은 하동군을 에워싸고 두 아들과 배적에게 한 면씩 맡겼다. 굴돌통은 성문을 닫고 버텼다. 시험 삼아 남쪽 성벽에 오르라는 명이 떨어졌다.',{scene:'tangRainCamp'}),
    adapted('lijiancheng','이 비에 오를 수 있겠느냐?'),
    adapted('lishimin','오른 사람들을 다시 데려올 수 있는지부터 보겠습니다.'),
  ],'성을 살피는 병사들이 돌아올 때까지 맡은 길을 지켜라.'),
  { id: 'ladyArmy', name: '낭자군', lines: ladyArmy },
  { id: 'jingyangTang', name: '경양의 유요자', battle: at(jingyangTang, 12, 11.5) },
  { id: 'changan', name: '장안 함락', battle: at(changan, 13, 13.25) },
  { id: 'lijingSaved', name: '목소리 하나로', lines: lijingSaved },
  { id: 'fufeng', name: '부풍의 설인고', battle: at(fufeng, 17, 16, 'liuhongji fangxuanling zhangsunwuji houjunji dougui duanzhixuan chaishao') },
  ...mission('tqJade','영락문 밖의 두 군대','sanwang','plain','strike','동도 일대의 군대','성문 밖 선봉대',[
    record('구당서 유홍기전·자치통감 권185',null,'장안을 얻은 형제는 동쪽 도읍 낙양으로 향했다. 동도의 성문은 닫혀 있었고, 성 밖에는 역시 낙양을 노리던 이밀의 군대까지 나와 있었다.',{scene:'luoRiver'}),
    adapted('liuhongji','저쪽에서도 사자를 보냈습니다. 성문 앞에서 우리와 마주쳤답니다.'),
    adapted('lishimin','성이 열리기도 전에 주인이 되겠다는 자들끼리 먼저 다투는군.'),
  ],'성문 밖의 선봉대를 저지하라.'),
  { id: 'sanwang', name: '삼왕릉의 세 복병', battle: at(sanwang, 19, 19.5) },
  { id: 'gaozhi', name: '고척성에서 물러나다', battle: at(gaozhi, 21, 21.25, 'dougui duanzhixuan houjunji zhangsunwuji liuhongji pangyu fangxuanling') },
  { id: 'qianshui', name: '천수원의 종나후', battle: at(qianshui, 23, 22.25) },
  { id: 'zhezhi', name: '절척성 아래', battle: at(zhezhi, 24, 23, 'qututong fangxuanling yinkaishan dougui duruhui pangyu duanzhixuan houjunji') },
  { id: 'limiSigh', name: '이밀의 한숨', lines: limiSigh },
  { id: 'hedongLetter', name: '버리라는 편지', lines: hedongLetter },
  { id: 'snakeRat', name: '뱀과 쥐', battle: at(snakeRat, 27, 27) },
  { id: 'anyi', name: '안읍의 밤길', battle: at(anyi, 28, 29.5, 'fangxuanling qututong zhangsunwuji houjunji zhaizhangsun duanzhixuan chengzhijie qinwutong') },
  ...mission('tqWhite','백벽의 빈 군량 자루','lvzhou','plain','strike','송금강군','백벽 앞 부대',[
    record('신당서 태종본기·자치통감 권188',null,'황하의 얼음 위로 군사를 건넨 뒤 계절이 바뀌었다. 백벽에서 당군과 마주 선 송금강은 더 이상 군량을 구하지 못했다.',{scene:'tangTent'}),
    adapted('liuhongji','아침마다 저쪽 솥에서 올라오던 김이 끊긴 지 오래입니다.'),
    adapted('lishimin','솥을 챙기고 있는지 버리고 있는지 보게. 다음에 갈 곳이 달라지네.'),
  ],'백벽 앞의 부대를 밀어내라.'),
  { id: 'lvzhou', name: '여주의 심상', battle: at(lvzhou, 31, 29.5) },
  { id: 'queshu', name: '작서곡의 여덟 싸움', battle: at(queshu, 33, 31.75) },
  { id: 'jiexiu', name: '개휴의 칠 리 진', battle: at(jiexiu, 34, 33.5, 'chengzhijie fangxuanling yinkaishan duanzhixuan duruhui qinshubao zhaizhangsun liuhongji qututong') },
  { id: 'barleyRice', name: '작은 보루의 조밥', lines: barleyRice },
  ...mission('tqXia','돌아가는 길의 하현','jiexiu','fort','strike','여숭무의 옛 부대','하현 수비대',[
    record('자치통감 권188',null,'여숭무는 죽고 위지경덕도 당에 항복했다. 하현에 남은 사람들은 여전히 성을 지켰다. 진주에서 돌아가던 세민은 이 성으로 군사를 돌렸다.',{scene:'tangCamp'}),
    adapted('qinshubao','저들도 송금강이 달아난 걸 알고 있습니다. 문을 열면 살 수 있다는 말을 믿지 못하는 겁니다.'),
    adapted('lishimin','무기를 들고 버티는 자와 성안에 사는 사람을 어떻게 가려내지?'),
  ],'성문을 지키는 부대를 돌파하라.'),
  { id: 'breakingSong', name: '진왕파진악', lines: breakingSong },
  { id: 'cijian', name: '자간의 포위', battle: at(cijian, 37, 38.5, 'fangxuanling chengzhijie qututong duanzhixuan duruhui qinshubao yuchijingde lijunxian zhaizhangsun') },
  { id: 'acrossRiver', name: '물을 사이에 두고', lines: acrossRiver },
  { id: 'freeJingde', name: '갇힌 위지경덕', lines: freeJingde },
  { id: 'xuanwuling', name: '선무릉의 단웅신', battle: at(xuanwuling, 38, 36.75) },
  { id: 'spearTaken', name: '세 번 빼앗은 창', lines: spearTaken },
  { id: 'xuanjia', name: '검은 갑옷 천 기', battle: at(xuanjia, 40, 38.25, 'chengzhijie yuchijingde fangxuanling qiuxinggong duruhui qinshubao zhaizhangsun luoshixin lijunxian') },
  { id: 'gushui', name: '곡수의 연기', battle: at(gushui, 41, 41, 'duanzhixuan fangxuanling chengzhijie luoshixin duruhui qinshubao yuchijingde zhaizhangsun lijunxian') },
  { id: 'huanyuan', name: '환원 고갯길', battle: at(huanyuan, 44, 43, 'fangxuanling lishiji luoshixin lijunxian duruhui yuchijingde qinshubao chengzhijie zhaizhangsun') },
  { id: 'luoyangWall', name: '떨어지지 않는 낙양 궁성', battle: at(luoyangWall, 45, 39.5, 'yuchijingde qinshubao fangxuanling zhaizhangsun lishiji chengzhijie luoshixin yuwenshiji duruhui') },
  { id: 'xueshouPlan', name: '설수의 계책', lines: xueshouPlan },
  { id: 'hulaoScout', name: '네 기병의 정찰', battle: at(hulaoScout, 47, 42.5, 'qinshubao chengzhijie fangxuanling xueshou zhaizhangsun lijunxian wangjunguo houjunji duruhui') },
  { id: 'riverHorses', name: '강가에 풀어놓은 말', lines: riverHorses },
  { id: 'hulao', name: '호뢰관', battle: at(hulao, 48, 47.75, 'yuchijingde qinshubao fangxuanling lidaoxuan duruhui chengzhijie zhaizhangsun lishiji wangjunguo') },
  { id: 'niukou', name: '우구저의 두건덕', battle: at(niukou, 51, 53.25) },
  { id: 'luoyangFalls', name: '낙양의 궁궐', lines: luoyangFalls },
  { id: 'eighteen', name: '열여덟 학사', lines: eighteen },
  ...mission('tqXing','명수로 가는 길의 형주','mingshuiMound','fort','strike','유흑달군','형주 수비대',[
    record('신당서 고조본기·자치통감 권190',null,'두건덕이 처형되자 옛 장수들이 유흑달 아래 다시 모였다. 상주에서 물러난 그들은 명주를 지켰고, 앞서 빼앗은 형주도 여전히 쥐고 있었다.',{scene:'tangTent'}),
    adapted('luoshixin','낙양에서 돌아올 때 저 길을 따라 집으로 가던 포로들을 보았습니다.'),
    adapted('lishimin','그중 몇이나 다시 창을 잡았을까. 돌아갈 집이 있었던 사람은 또 몇이고.'),
  ],'형주를 지키는 부대를 밀어내라.'),
  { id: 'mingshuiMound', name: '명수성의 깃발', battle: at(mingshuiMound, 55, 52.75, 'yuchijingde fangxuanling lishiji lidaozong duruhui qinshubao chengzhijie zhaizhangsun lijunxian') },
  { id: 'mingshuiRetake', name: '명수성을 되찾다', battle: at(mingshuiRetake, 56, 56.25) },
  { id: 'shijiCamp', name: '이세적의 진영을 구하다', battle: at(shijiCamp, 59, 57.5) },
  { id: 'mingshui', name: '명수의 둑', battle: at(mingshui, 61, 59.25) },
  { id: 'jiyin', name: '서원랑의 열 성', battle: at(jiyin, 62, 60.25) },
  ...mission('tqNorth','북방으로 갈라진 두 길','rainNight','gorge','hold','동돌궐','힐리의 전위',[
    record('구당서 고조본기·자치통감 권190',null,'622년 가을, 힐리 카간이 안문으로 밀고 들어왔다. 조정은 태자와 진왕에게 각각 다른 길을 맡겼다. 세민에게 내려온 명령은 진주 방면으로 나가라는 것이었다.',{scene:'tangCamp'}),
    adapted('qinshubao','태자의 군대는 보이지 않습니다. 어느 쪽에서 맞설까요?'),
    adapted('lishimin','형님 쪽에서 일어나는 먼지를 기다리다 이쪽 길을 내줄 수는 없네.'),
  ],'아군이 자리 잡을 때까지 고갯길을 지켜라.'),
  { id: 'burnChangan', name: '장안을 불태우자는 말', lines: burnChangan },
  { id: 'wulong', name: '오롱판의 백 기병', battle: at(wulong, 64, 65.25, 'qinshubao fangxuanling qiuxinggong lidaozong duanzhixuan duruhui chengzhijie lijunxian zhaizhangsun') },
  { id: 'rainNight', name: '비 오는 밤의 진군', battle: at(rainNight, 65, 62.75, 'chengzhijie fangxuanling zhaizhangsun lidaozong duanzhixuan duruhui yuchijingde lijunxian qiuxinggong') },
  { id: 'poisonCup', name: '밤에 마신 술', lines: poisonCup },
  { id: 'tortoise', name: '땅에 던진 거북 껍데기', lines: tortoise },
  { id: 'linhu', name: '임호전의 아침', battle: at(linhu, 66, 64.5) },
  { id: 'xuanwuGate', name: '현무문 지키기', battle: at(xuanwuGate, 68, 64, 'zhangsunwuji fangxuanling duruhui duanzhixuan chengzhijie houjunji qututong yuwenshiji qinshubao') },
  { id: 'weizhengAnswer', name: '위징의 대답', lines: weizhengAnswer },
  { id: 'weiBridge', name: '위수의 편교', lines: weiBridge },
  { id: 'locust', name: '메뚜기를 삼키다', lines: locust },
  { id: 'bowMaker', name: '활 만드는 장인', lines: bowMaker },
  { id: 'hawk', name: '품속의 새매', lines: hawk },
  { id: 'heavenKhan', name: '천카간', lines: heavenKhan },
  { id: 'prisoners', name: '돌아온 죄수들', lines: prisoners },
  { id: 'keepOrFound', name: '세우기와 지키기', lines: keepOrFound },
  { id: 'oneMirror', name: '거울 하나를 잃다', lines: oneMirror },
  { id: 'eastward', name: '말리는 사람들', lines: eastward },
  { id: 'liaodong', name: '요동성의 남풍', battle: at(liaodong, 69, 68, 'zhangsunwuji jiangxingben ashinashier xuewanbei qiuxinggong qibiheli mawenju xuewanche xuerengui') },
  { id: 'baiyan', name: '백암성의 깃발', battle: at(baiyan, 71, 70.5) },
  { id: 'godolbalFree', name: '풀려난 고돌발', lines: godolbalFree },
  ...mission('tqAnsi','안시성 아래 첫 공세','ansiNight','fort','hold','고구려','안시성 수비대',[
    record('자치통감 권198',null,'건안성을 먼저 공격하자던 황제에게 이세적이 반대했다. 안시성을 지나쳐 버리면 군량을 나르는 길을 지킬 수 없다는 이유였다. 당군이 성 아래에 이르렀다.',{scene:'ansiFortress'}),
    adapted('lishiji','지금까지 보급 수레를 지키느라 군사를 얼마나 남겨 두셨는지 아십니까?'),
    adapted('lishimin','장군의 말대로 왔소. 저 성 뒤편에서 먼지가 일면 곧장 내게 알려 주시오.'),
  ],'안시성 앞의 공격 진지를 지켜라.'),
  { id: 'zhubi', name: '주필산의 벼락', battle: at(zhubi, 72, 65, 'xuerengui ashinashier lidaozong mawenju xuewanbei qibiheli xuewanche jiangxingben qiuxinggong') },
  { id: 'ansiNight', name: '안시성의 닭 울음', battle: at(ansiNight, 73, 74) },
  { id: 'ansiMound', name: '안시성의 토산', battle: at(ansiMound, 77, 76.75) },
  { id: 'ansiFarewell', name: '성 위의 인사', lines: ansiFarewell },
  { id: 'ifWeizheng', name: '위징이 있었다면', lines: ifWeizheng },
  { id: 'lastSpring', name: '마지막 봄', lines: lastSpring },
];
prepareMissions(steps);
