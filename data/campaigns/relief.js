// 시기와 전선에 따른 기본 후보. 전투 순번 대신 저장 ID를 써서 새 장을 끼워도 경계가 이동하지 않는다.
// 근거와 판단을 유보한 전역은 docs/history-h3-china.md, docs/history-h3-command.md 참조.
const standIn = { only: [] };
const only = keys => ({ only: keys.split(' ') });
const except = keys => ({ except: keys.split(' ') });
const afterGaegyeong = except('ep131Field ep131East ep131Haeju ep131Haepung ep131Gates ep131x9 ep131x10 ep131x11 ep131x12 ep131x13 ep131x14 ep131x15');
const beforeJingchu = except('ep117x0 ep117x1 ep117x2 ep117x3 ep117x4 ep117x5 ep117Yangping ep117Ruxu ep117Qikou ep117Mian ep117Shoushan ep117Liang');
const yiling = only('ep116x4 ep116Probe ep116x5 ep116x6');
const greece = only('gpDyr gpPha');
const positions = [
  ['charlemagne','카롤루스 대제','karling',[
    ['보급관','fulrad',standIn],['길잡이','martinDeacon',standIn],['기병대장','bernard',only('paviaSiege')],
  ]],
  ['zhuyuanzhang','주원장','ming',[
    ['군량 담당관','mashi',standIn],['화주 부장','dengyu',except('hezhou')],
  ]],
  ['sundiata','순디아타','mali',[
    ['만딩 호위장','kolonkan',standIn],['연합군 전령','nanaTriban',standIn],
  ]],
  ['pachacuti','파차쿠티','inca',[
    ['산길 부장','lloqueYupanqui',except('sorasField vilcasRock')],['고개 수비장','tupacUasco',except('vilcasRock')],
  ]],
  ['ashurbanipal','아슈르바니팔','ashur',[
    ['야전 서기관','balasiA',standIn],['왕실 연락관','adadShum',standIn],['전장 의원','uradNanaya',standIn],
  ]],
  ['timur','티무르','timur',[
    ['천막 수비장','sarayMulk',standIn],['후방 호위장','aljaiT',standIn],['야전 의원','fazlullahT',standIn],
    ['군기 담당관','barakaS',only('kunduzcha')],['전위 지휘관','pirMuhammadJ',except('gangesDay')],['강변 지휘관','sulaymanShahT',except('gangesDay')],
  ]],
  ['tranhungdao','쩐흥다오','daiviet',[
    ['구호 담당관','thienthanh',standIn],['전령관','thikien',standIn],['포구 지휘관','khanhduT',standIn],
    ['산악 정찰장','hatatnang',standIn],['작전 서기','hansieuT',standIn],
  ]],
  ['babur','바부르','babur',[
    ['행군 참모','aisanD',standIn],['기병 장교','waisL',except('marghinan')],['별동대장','ibrahimSaru',except('marghinan')],
    ['예비대장','qasimQ',except('marghinan')],['호위대장','nasirB',except('aishHill hanguValley')],
  ]],
  ['hashiba','도요토미 히데요시','oda',[
    ['보급 담당관','sugiharaI',except('mitsukuriTorch hyShiga')],
    ['후위 무장','shibata',except('hyKaga hyTennoji')],['연락 무장','maeda',except('hyKaga hyTennoji')],
    ['가신단 부장','asanoN',except('mitsukuriTorch hyShiga')],
  ]],
  ['nelson','허레이쇼 넬슨','britain',[
    ['함대 군의관','jeffersonM',only('bastia calvi nileVan orientFire')],
    ['호위함장','troubridgeT',except('nileVan')],
    ['함대 연락관','hintonM',only('turksIsland melpomene caIra nlHyeres alassio nlFinale siegeTrain')],
  ]],
  ['eulji','을지문덕','goguryeo',[
    ['평양 지원대장','geonmu',standIn],
    ['군량 담당관','imunjin',standIn],['산성 수비장','gojeongui',standIn],['선봉장','eulmil',standIn],
    ['기병 대장','gangisik',standIn],['호위 장수','goseung',standIn],['후위 대장','yeontaejo',standIn],
  ]],
  ['ganggamchan','강감찬','goryeo',[
    ['기병 별장','jichaemun',standIn],['호위 낭장','hongyeop',standIn],['별동대장','jowon',standIn],
    ['전령 장교','gimjonghyeon',except('heunghwa yeonwi')],
  ]],
  ['suleiman','술레이만','osman',[
    ['궁정 근위장','kasimP',except('mohacsCharge mohacsKing')],
    ['전위 지휘관','ayasP',except('lowerTown greatTower')],
    ['기병 지휘관','baliBey',except('koszeg')],['지방군 지휘관','behramP',except('koszeg')],
  ]],
  ['gimyusin','김유신','silla',[
    ['군량 담당관','gimchunchu',except('okmun akseong jinrye')],
    ['기마 선봉장','gwanchang',except('hwangsan')],
    ['별동대장','bangul',except('hwangsan')],
    ['군사 참모','wonhyo',except('juryu')],
  ]],
  ['gyebaek','계백','baekje',[
    ['수비대장','heungsu',except('fourVictories twoYouths lastStand')],
  ]],
  ['jiangwei','강유','shu',[
    ['전위대장','zhangyiBoqi',only('ep132x6')],
    ['관문 수비장','wangping',only('ep132x0 ep132x1')],
    ['후위대장','liaohua',except('ep132x12 ep132x13 ep132Chengdu')],
    ['창병 교위','zhangyiBogong',except('ep132x12 ep132x13 ep132Chengdu')],
  ]],
  ['choiyeong','최영','goryeo',[
    ['기병 별장','anu',afterGaegyeong],
    ['군사 참모','gimdeukbae',afterGaegyeong],
    ['호위 별장','yibangsil',afterGaegyeong],
    ['궁수 별장','gimgwi',except('ep131Field ep131East ep131Haeju ep131Haepung ep131Gates ep131x10 ep131x11 ep131x12 ep131x13 ep131x14 ep131x15')],
  ]],
  ['zhangliao','장료','wei',[
    ['선봉대장','yuejin',except('ep120x7 ep120x8 ep120x9 ep120x10 ep120Pei ep120YeFirst ep120Coast ep120Cong ep120Jiangxia ep120Supply ep120Ruxu')],
    ['궁수 대장','lidian',except('ep120x10 ep120Pei ep120YeFirst ep120Nanpi ep120Coast ep120Cong ep120Jiangxia ep120Supply ep120Ruxu')],
    ['전위대장','xuhuang',except('ep120x10 ep120Pei ep120YeFirst ep120Ye ep120Coast ep120Cong ep120Jiangxia ep120Supply ep120Hefei ep120Ruxu')],
    ['호위대장','caoren',except('ep120x10 ep120Pei ep120YeFirst ep120Ye ep120Nanpi ep120Coast ep120Cong ep120Jiangxia ep120Supply ep120Hefei ep120Ruxu')],
  ]],
  ['gimchunchu','김춘추','silla',[
    ['기마 궁수장','beopmin',only('ep115Irye')],
    ['기병 대장','gimyusin',except('ep115Irye ep115South ep115Wang')],
    ['궁수 대장','cheonjon',except('ep115Irye ep115South ep115Wang')],
    ['창병 대장','heumsun',except('ep115Irye ep115South ep115Wang')],
  ]],
  ['simayi','사마의','wei',[
    ['기병 교위','zhanghe',except('ep117x5 ep117x6 ep117x7 ep117x8 ep117Yangping ep117Ruxu ep117Mian ep117Shoushan ep117Liang')],
    ['보병 교위','feiyao',except('ep117Yangping ep117Ruxu ep117Qikou ep117Mian ep117Shoushan ep117Liang')],
    ['호위 기장','simashi',beforeJingchu],
    ['정찰 기장','simazhao',beforeJingchu],
  ]],
  ['luxun','육손','wu',[
    ['기마 궁수장','handang',yiling],
    ['호위대장','xusheng',yiling],
    ['선봉대장','panzhang',only('ep116x4 ep116Probe ep116x5 ep116x6 ep116x7')],
    ['정찰 기장','zhuran',only('ep116x4 ep116Probe ep116x5 ep116x6 ep116x7 ep116x8')],
  ]],
  ['zhaoyun','조운','shu',[
    ['전위대장','liubei',except('zyWest zyJiang zyRide zyJi')],
    ['기병 교위','zhangfei',except('zyJiang zyRide zyJi')],
    ['궁수 대장','huangzhong',only('zyHan')],
    ['행군 참모','zhugeliang',except('zyTian zyBo zyJiang zyRide zyJi')],
  ]],
  ['zhangfei','장비','shu',[
    ['전위대장','liubei',only('zfBack zfBridge zfCheng')],
    ['기병 교위','zhaoyun',except('zfCamp zfFall zfBack zfRoad zfStand')],
    ['행군 참모','zhugeliang',except('zfCamp zfFall zfBack zfStand')],
    ['후위 기장','guanyu',only('zfFall zfBack')],
  ]],
  ['lvbu','여포','lu',[
    ['군사 참모','chengong',except('lbYang lbLuo lbChang lbStreet lbYan lbHao')],
    ['기병 교위','zhangliao',except('lbYang lbLuo lbIntercept lbNight')],
    ['호위 기장','chenglian',except('lbFinal lbNight')],
  ]],
  ['weiqing','위청','han',[
    ['중군 기장','gongsunao',only('wqYou wqFirst wqAgain wqRing wqWing wqNight')],
    ['좌군 기장','gongsunhe',only('wqYou wqFirst wqAgain wqRing wqWing wqNight')],
    ['보병 교위','sujian',only('wqHe wqPu wqFu wqYou wqFirst')],
    ['궁수 교위','liju',only('wqYou wqFirst wqAgain')],
  ]],
  ['shingen','다케다 신겐','takeda',[
    ['선봉 기장','yamagata',except('tsUeh tsSu tsAn tsNag tsKo')],
    ['기마대장','katsuyori',only('tsKura tsMin tsIiya tsSur tsSatta tsOmi tsHachi tsHoj tsOdaw tsMi tsKam tsHana tsToku tsFukaza tsFuta tsMika tsNoda')],
    ['창대장','okabe',only('tsHoj tsOdaw tsMi tsKam tsHana tsToku tsFukaza tsFuta tsMika tsNoda')],
  ]],
  ['lijingTang','이정','tang',[
    ['보병 교위','zhanggongjin',only('ljDing ljYin')],
    ['기마 궁수장','lishimin',only('ljWang')],
    ['기병 교위','yuchijingde',only('ljWang')],
    ['선봉대장','lishiji',only('ljDang ljGu ljScout ljYin')],
  ]],
  ['pompey','폼페이우스','pompey',[
    ['선임 백인대장','ahenobarbus',greece],
    ['보병 지휘관','scipioMetellus',only('gpPha')],
    ['군단 부관','afranius',only('gpLau gpVal gpSuc gpMem gpClu gpOsc gpLyc gpCau gpAba gpJer gpDyr gpPha')],
    ['후위대장','petreius',greece],
  ]],
];

export const relief = positions.flatMap(([book,hero,side,posts]) =>
  posts.map(([name,model,rule]) => ({
    id: book+'Relief_'+model, book, side, name, model, ...rule,
    bio: hero+' 휘하의 '+name+'. 전투 편성을 위해 만든 가상의 지휘관이다.',
  })));

// 예전 저장에서 진행 중인 전투만 원래 편성으로 복원한다. 후보 순서, 병과와 최초 합류 레벨은 그대로 둔다.
export function historicalFormation(book, key, battle) {
  const replacements = relief.filter(r => r.book === book && (r.only ? !r.only.includes(key) : r.except.includes(key)));
  if (!replacements.length) return battle;
  const { choose: former } = battle.muster;
  const choose = former.map(unit => {
    const post = replacements.find(r => r.model === unit.officer);
    return post ? { ...unit, officer: post.id } : unit;
  });
  return { ...battle, muster: { ...battle.muster, former, choose } };
}
