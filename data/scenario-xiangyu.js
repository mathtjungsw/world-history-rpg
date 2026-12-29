import { mission, prepareMissions } from './campaigns/group24-missions.js';
import { adapted, record, disputed } from './stories/lines.js';
import { at } from './battles/army.js';
import { chengyang } from './battles/xiangyu/chengyang.js';
import { dongcheng } from './battles/xiangyu/dongcheng.js';
import { gaixia } from './battles/xiangyu/gaixia.js';
import { guling } from './battles/xiangyu/guling.js';
import { julu } from './battles/xiangyu/julu.js';
import {
  chenggao, donga, guangwu, hangu, kuaiji, waihuang, wujiangLast, wushui, xiangcheng, xingyangEast, yinling,
} from './battles/xiangyu/more.js';
import { pengcheng } from './battles/xiangyu/pengcheng.js';
import { xingyang } from './battles/xiangyu/xingyang.js';
import { yongqiu } from './battles/xiangyu/yongqiu.js';
import { boy, guangwuBefore, hongou, longjuEnd, xingyangAfter, xingyangBefore } from './stories/xiangyu/decline.js';
import { dongchengBefore, epilogue, gaixiaBefore, huai, last, wujiang } from './stories/xiangyu/fall.js';
import { chengyangAfter, division, hongmen, pengchengAfter, pengchengBefore } from './stories/xiangyu/hegemon.js';
import { jiangdong, juluAfter, juluBefore, surrender, together, uprising, xue, yongqiuAfter, youth } from './stories/xiangyu/rise.js';

// 항우 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'youth', name: '만 사람을 상대하는 법', lines: youth },
  { id: 'uprising', name: '회계 군수의 부름', lines: uprising },
  { id: 'kuaiji', name: '회계 관아', battle: at(kuaiji, 1, 0.25) },
  { id: 'jiangdong', name: '강동의 8천 명', lines: jiangdong },
  { id: 'xiangcheng', name: '양성 공성전', battle: at(xiangcheng, 2, 2.25, 'xiangbo zhonglimo jibu xiangzhuang') },
  { id: 'xue', name: '다시 선 초나라', lines: xue },
  { id: 'donga', name: '동아 전투', battle: at(donga, 4, 1.5, 'zhonglimo jibu xiangzhuang xiangbo longju huanchu pujiangjun fanzeng') },
  { id: 'together', name: '항우와 유방', lines: together },
  ...mission('xyCheng','서쪽 길의 성양','yongqiu','fort','strike','진군','성양 수비대',[
    record('항우본기',null,'항량은 항우와 유방에게 별동대를 맡겨 성양을 치게 했다. 얼마 전 항우가 혼자 군대를 거느리고 쳤던 양성과 이름이 비슷하다.',{scene:'siege'}),
    adapted('liubang','항 장군, 성을 취하면 두 군대 중 어느 쪽이 성문을 맡겠소?'),
    adapted('xiangyu','그보다 성문이 열리면 들어갈 병사를 누가 거느릴지 정합시다.'),
  ],'양쪽 대열이 뒤엉키기 전에 성양 수비대를 무너뜨려라.'),
  ...mission('xyPu','복양 동쪽의 들','yongqiu','plain','pair','진군','복양 지휘대',[
    record('고조본기',null,'두 장수는 복양 동쪽에 군대를 주둔시켰다. 진군을 상대로 넓은 들판에서 싸움을 벌이게 됐다.',{scene:'camp'}),
    adapted('liubang','저자들 등 뒤에 성문이 보이오. 우리가 달려가면 성으로 들어가겠지.'),
    adapted('xiangyu','그러면 우선 문 밖의 대열부터 가릅시다.'),
  ],'들판의 선봉대와 지휘대를 노려라. 성문 안의 적은 뒤에 생각한다.'),
  ...mission('xyDing','정도 성 아래','yongqiu','fort','hold','진군','정도 수비대',[
    record('고조본기',null,'진군은 복양을 지키고 물을 둘러 방어를 굳혔다. 항우와 유방은 공격할 곳을 바꿔 정도로 향했다.',{scene:'siege'}),
    adapted('liubang','성벽 높이를 쟀더니 또 사다리를 만들어야겠소. 뒤따라오는 수레가 얼마나 됩니까?'),
    adapted('xiangyu','우리 군사 중 쉴 수 있는 자를 세는 편이 빠르겠소.'),
  ],'성 아래서 네 턴을 견뎌 양쪽 대열을 추스를 시간을 벌어라.'),
  { id: 'yongqiu', name: '옹구 전투', battle: at(yongqiu, 5, 3.75) },
  ...mission('xyHuang','처음 마주한 외황','yongqiu','fort','hold','진군','외황 수비대',[
    record('항우본기',null,'옹구에서 진군을 격파하고 이유를 벤 두 장수는 돌아오는 길에 외황을 공격했다. 정도를 지난 지 오래지 않았다.',{scene:'siege'}),
    adapted('liubang','옹구 소식을 저 사람들이 먼저 들었을 텐데도 성문은 닫혔구려.'),
    adapted('xiangyu','문을 여는 일은 성안 사람들 몫이라는 말이오?'),
  ],'외황 성 아래서 네 턴을 버텨라. 뒤에 오는 군사가 길을 잃지 않게 하라.'),
  ...mission('xyChen','진류에서 기다린 전령','yongqiu','plain','strike','진군','진류의 앞 부대',[
    record('고조본기',null,'외황이 함락되지 않자 이번에는 진류를 쳤다. 본대를 이끄는 항량은 멀리 정도에서 진군과 대치하고 있었다.',{scene:'camp'}),
    adapted('liubang','진류에서 식량을 얻으면 어느 쪽으로 보내야 할지 먼저 정해 두십시다.'),
    adapted('xiangyu','정도로 보낼 겁니다. 작은아버지께 먼저 보내야지요.'),
  ],'진류의 앞 부대를 밀어내 정도 방향의 길을 살펴라.'),
  { id: 'yongqiu-after', name: '항량의 죽음', lines: yongqiuAfter },
  { id: 'julu-before', name: '솥을 깨고 배를 가라앉히다', lines: juluBefore },
  { id: 'julu', name: '거록 전투', battle: at(julu, 6, 2, 'longju fanzeng huanchu jibu xiangbo zhonglimo xiangzhuang') },
  { id: 'julu-after', name: '제후들의 상장군', lines: juluAfter },
  ...mission('xyZhang','장수 남쪽의 대치','wushui','river','pair','진군','장한의 전위대',[
    record('항우본기·진초지제월표',null,'거록의 포위는 풀렸지만 진나라 장수 장한의 군대가 남았다. 항우는 장수 남쪽에 군대를 두고 장한과 맞섰다.',{scene:'river'}),
    adapted('pujiangjun','제후들의 깃발이 늘었습니다. 제가 먼저 건널 때에는 저만큼의 배도 없었습니다.'),
    adapted('xiangyu','함께 싸우리라 해도 아직 낯선 얼굴들이다. 강에서 우리 깃발이 보이게 하라.'),
  ],'강가에서 선봉대와 장한의 전위대를 밀어내라.'),
  { id: 'wushui', name: '오수 전투', battle: at(wushui, 8, 9, 'zhonglimo huanchu xiangzhuang fanzeng xiangbo longju jibu') },
  { id: 'surrender', name: '장한의 눈물', lines: surrender },
  { id: 'hangu', name: '함곡관 돌파', battle: at(hangu, 10, 8.75) },
  { id: 'hongmen', name: '홍문연', lines: hongmen },
  { id: 'division', name: '서초패왕', lines: division },
  { id: 'chengyang', name: '성양 전투', battle: at(chengyang, 12, 3.5, 'fanzeng huanchu xiangbo zhonglimo jibu xiangzhuang') },
  { id: 'chengyang-after', name: '돌아서는 제나라', lines: chengyangAfter },
  ...mission('xyHeng','성양에 돌아온 전횡','chengyang','grove','hold','제군','전횡의 군사',[
    record('항우본기',null,'전영이 죽은 뒤 살아남은 제나라 군사들이 전횡에게 모였다. 항우는 성양으로 돌아온 이들과 거듭 맞섰다.',{scene:'camp'}),
    adapted('longju','나무 사이로 사람이 드나듭니다. 며칠 전엔 저 너머에 집이 있었지요.'),
    adapted('xiangyu','불을 놓으라던 내 말은 금방 전해졌는데, 저자가 왜 돌아왔는지 말해 줄 사람이 없구나.'),
  ],'숲 가장자리에서 네 턴을 버텨라. 뒤쪽 길을 지켜라.'),
  { id: 'pengcheng-before', name: '3만과 56만', lines: pengchengBefore },
  { id: 'pengcheng', name: '팽성 전투', battle: at(pengcheng, 13, 4.25) },
  { id: 'pengcheng-after', name: '큰 바람', lines: pengchengAfter },
  ...mission('xyJing','경과 삭 사이','pengcheng','plain','hold','한군','한군의 반격대',[
    record('항우본기',null,'팽성에서 빠져나간 유방이 흩어진 군사를 모았다. 소하가 관중에서 보낸 병사들도 형양으로 속속 모여들었다. 항우는 추격을 계속했다.',{scene:'camp'}),
    adapted('jibu','팽성에서 놓친 깃발보다 새로 세운 깃발이 더 많습니다.'),
    adapted('xiangyu','한번 무너뜨리면 끝날 줄 알았더니, 쫓을수록 숫자가 늘어나는구나.'),
  ],'들판에서 네 턴을 버텨 추격대가 흩어지지 않게 하라.'),
  ...mission('xyYong','형양의 군량 수레','xingyang','river','pair','한군','운송로 경비대',[
    record('항우본기',null,'한군은 형양에서 황하까지 양쪽을 막은 길을 내고 오창의 곡식을 날랐다. 거록에서 진군이 지키려던 것과 같은 길이었다.',{scene:'river'}),
    adapted('zhonglimo','성 위의 횃불은 줄어도 길 위의 횃불은 한밤중까지 이어집니다.'),
    adapted('xiangyu','저 수레들이 도착하는 한 성안에서는 날마다 솥을 걸겠지.'),
  ],'운송로 경비대와 선봉대를 꺾어 수레를 막아라.'),
  { id: 'xingyang-before', name: '떠나는 범증', lines: xingyangBefore },
  { id: 'xingyang', name: '형양 공성', battle: at(xingyang, 16, 2.25) },
  { id: 'xingyang-after', name: '주가의 대답', lines: xingyangAfter },
  { id: 'chenggao', name: '성고 공성전', battle: at(chenggao, 17, 15.75) },
  ...mission('xyPeng','팽월을 쫓아 동쪽으로','chenggao','grove','strike','한과 손잡은 팽월군','팽월의 엄호대',[
    disputed('항우본기·고조본기',null,'팽월이 초나라의 후방을 공격했다. 항우는 직접 군사를 돌려 팽월을 치러 동쪽으로 향했다. 이 동진과 성고 함락의 순서는 두 본기에서 엇갈린다.',{scene:'camp'}),
    adapted('zhonglimo','한군은 서쪽에 있습니다. 이쪽을 비웠다는 소식을 바로 들을 텐데요.'),
    adapted('xiangyu','뒤에서 곡식이 올라오지 않으면 서쪽에 머물 수도 없다.'),
  ],'숲길을 가로막는 엄호대를 물리쳐라. 깊이 들어가지는 마라.'),
  { id: 'guangwu-before', name: '광무에서 맞서다', lines: guangwuBefore },
  { id: 'guangwu', name: '광무의 활잡이', battle: at(guangwu, 19, 16.5, 'jibu huanchu xiangbo xiangzhuang dinggong') },
  { id: 'longju-end', name: '유수의 큰물', lines: longjuEnd },
  ...mission('xyLiang','다시 돌아온 진류','waihuang','fort','strike','팽월 쪽 양나라 군사','진류의 수비대',[
    record('항우본기',null,'항우가 성고에 조구를 남겨 두고 다시 동쪽으로 달렸다. 첫 목표는 진류였다. 오래전에는 유방과 함께 이곳을 공격했다.',{scene:'siege'}),
    adapted('jibu','외황으로 가려면 저 성벽을 지나야 합니다. 그때도 이 길로 오셨습니까?'),
    adapted('xiangyu','그때는 외황에서 왔지. 저쪽에서 나를 기다리던 사람도 있었고.'),
  ],'진류의 수비대를 제압하고 외황으로 나아가라.'),
  { id: 'waihuang', name: '외황 전투', battle: at(waihuang, 20, 17.75, 'huanchu xiangzhuang xiangbo dinggong') },
  { id: 'boy', name: '열세 살 아이', lines: boy },
  { id: 'xingyang-east', name: '종리매 구원', battle: at(xingyangEast, 21, 20.25, 'jibu huanchu xiangzhuang xiangbo dinggong') },
  { id: 'hongou', name: '홍구의 약속', lines: hongou },
  { id: 'guling', name: '고릉 전투', battle: at(guling, 22, 3.75) },
  ...mission('xyLine','해하의 첫 맞부딪침','guling','plain','strike','한나라 연합군','한신의 중앙 선봉',[
    record('고조본기',null,'고릉에서 패한 유방이 제후들에게 땅을 나눠 주기로 했다. 한신과 팽월이 군사를 움직이고 초나라의 주은까지 이탈했다. 해하에서 한신은 정면에, 공 장군과 비 장군은 양쪽에 섰다.',{scene:'camp'}),
    adapted('jibu','제왕 한신의 깃발이 가운데 있습니다. 그 옆의 두 깃발은 아직 움직이지 않습니다.'),
    adapted('xiangyu','가운데가 밀리면 옆도 따라 움직일 것이다. 눈을 떼지 마라.'),
  ],'한신의 중앙 선봉을 꺾어라. 양쪽에 선 군대도 살펴라.'),
  { id: 'gaixia-before', name: '사방의 초나라 노래', lines: gaixiaBefore },
  { id: 'gaixia', name: '해하 탈출', battle: at(gaixia, 24, 4.25, 'huanchu zhonglimo dinggong xiangzhuang') },
  { id: 'huai', name: '회수를 건너', lines: huai },
  { id: 'yinling', name: '음릉의 늪', battle: at(yinling, 25, 22.25) },
  { id: 'dongcheng-before', name: '스물여덟 기', lines: dongchengBefore },
  { id: 'dongcheng', name: '동성 전투', battle: at(dongcheng, 26, 4, 'xiangzhuang huanchu zhonglimo jibu') },
  { id: 'wujiang', name: '오강', lines: wujiang },
  { id: 'wujiang-last', name: '오강의 마지막 싸움', battle: at(wujiangLast, 27, 25) },
  { id: 'last', name: '옛 친구의 얼굴', lines: last },
  { id: 'epilogue', name: '패왕이 떠난 뒤', lines: epilogue },
];

prepareMissions(steps);
