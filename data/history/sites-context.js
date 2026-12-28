// 당시의 사건과 역할을 연결하되, 넓은 전역이나 논쟁이 있는 곳에는 좌표를 주지 않는다.
const sg = (vol,part)=>['삼국지 권'+vol+' · '+part,'https://zh.wikisource.org/wiki/三國志/卷'+String(vol).padStart(2,'0')];
const shi = (vol,part)=>['사기 권'+vol+' · '+part,'https://zh.wikisource.org/wiki/史記/卷'+String(vol).padStart(3,'0')];
const emperor = sg(1,'무제기');
const liu = sg(32,'선주전');
const guan = sg(36,'관장마황조전');
const yu = sg(54,'주유전');
const lu = sg(58,'육손전');
const liao = sg(17,'장료전');
const gao = shi(8,'고조본기');
const xiang = shi(7,'항우본기');
const silla = ['한국민족문화대백과사전 · 태종무열왕','https://encykorea.aks.ac.kr/Article/E0059042'];

function event(name,year,date,place,aliases=[]) {
  return (role,source)=>({
    name,aliases,...(source && {history:[year,date,place,role,source]})
  });
}
const peng = event('팽성 전투',-205,'기원전 205년','팽성 일대');
const gaixia = event('해하 전투',-202,'기원전 202년 무렵','해하 일대',['사면초가']);
const baima = event('백마 전투',200,'200년','백마',['백마의 싸움']);
const guandu = event('관도 대전',200,'200년','관도 일대',['관도 전투']);
const changban = event('장판 전투',208,'208년','당양 장판',['장판파','당양 전투']);
const chibi = event('적벽 대전',208,'208년 겨울','적벽 일대',['적벽 전투','적벽 해전','Red Cliffs']);
const hefei = event('합비 전투',215,'215년','합비 일대',['소요진 전투']);
const yiling = event('이릉 대전',222,'222년','이릉·효정 일대',['효정 전투','이릉 전투']);
const mexico = event('테노치티틀란 포위전',1521,'1521년','테노치티틀란 일대',['테노치틀란','테노치티틀란 전투','Tenochtitlan']);

export const contextSites = {
  'liubang/pengcheng':peng('한왕',gao),
  'xiangyu/pengcheng':peng('서초패왕',xiang),
  'liubang/gaixia':gaixia('한왕',gao),
  'xiangyu/gaixia':gaixia('서초패왕',xiang),
  'hanxin/thirtyMyriad':gaixia('한군의 정면을 지휘한 제왕',gao),
  'caocao/baima':baima('백마 구원군 지휘',emperor),
  'guanyu/baimaYan':baima('조조군 선봉',guan),
  'zhangliao/ep120x0':baima('조조군 선봉',emperor),
  'xuhuang/ep146x2':baima(),
  'caocao/guanduSiege':guandu('원소와 대치한 지휘관',emperor),
  'caocao/wuchao':{...guandu('오소 기습 지휘',emperor),aliases:['관도 전투','오소 전투']},
  'caocao/yuanCamp':guandu('조조군 지휘',emperor),
  'zhanghe/ep142x1':guandu(),
  'caocao/changban':changban('유비를 쫓은 기병대 지휘',liu),
  'liubei/adou':changban('남쪽으로 이동한 유비군 지휘',liu),
  'liubei/zhangfeiBridge':changban('남쪽으로 이동한 유비군 지휘',guan),
  'zhangfei/zfBridge':changban(),
  'zhaoyun/zyChang':changban(),
  'caocao/chibi':chibi('남정에 나선 승상',emperor),
  'liubei/redCliff':chibi('손권과 연합한 지휘관',liu),
  'zhouyu/chibi':chibi('손권군 지휘관',yu),
  'lvmeng/ep143x1':chibi(),
  'zhugeliang/redCliffWind':chibi(),
  'zhangliao/ep120x7':hefei('합비 수비군 지휘관',liao),
  'zhangliao/ep120x8':hefei('합비 수비군 지휘관',liao),
  'zhangliao/ep120x9':hefei('합비 수비군 지휘관',liao),
  'lvmeng/ep143x7':hefei(),
  'liubei/xiaoting':yiling('촉한 황제',liu),
  'liubei/maanshan':yiling('촉한 황제',liu),
  'luxun/ep116x4':yiling('오군 대도독',lu),
  'luxun/ep116x5':yiling('오군 대도독',lu),
  'luxun/ep116x6':yiling('오군 대도독',lu),
  'gimchunchu/ep115x0':{name:'김춘추의 고구려 교섭',aliases:['고구려 사행'],history:[642,'642년 무렵','고구려','원군을 청한 신라 사신',silla]},
  'gimchunchu/ep115x1':{name:'나당 동맹',aliases:['김춘추의 당나라 교섭'],history:[648,'648년','당나라 장안','당 태종을 만난 신라 사신',silla]},
  'cortesC5/ep178x5':mexico(),
  'cortesC5/ep178Canal':{...mexico(),aliases:[...mexico().aliases,'운하의 역습','메우지 못한 수로']},
  'cortesC5/ep178x6':mexico(),
  'cuauhtemoc/ep179x0':mexico(),
  'cuauhtemoc/ep179x1':{...mexico(),aliases:[...mexico().aliases,'운하의 역습','메우지 못한 수로']},
  'cuauhtemoc/ep179x2':mexico(),
  'cuauhtemoc/ep179x3':mexico()
};
