import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { people } from '../data/people.js';
import { lives } from '../data/history/lives.js';
import { eventInfo } from '../src/history-time.js';
import { reviewArchive } from '../src/review.js';
import { afterBattle } from '../src/aftermath.js';
import { inquiryFor } from '../src/inquiry.js';
import { lifeRecord } from '../src/ui/life-record.js';
import { catchUp, resumeBattle } from '../src/save.js';
import { createBattle, getUnit, canEnter } from '../src/battle/state.js';
import { travelCosts } from '../src/battle/movement.js';
import { startEvents } from '../src/battle/events.js';
import { endTurn } from '../src/battle/actions.js';
import { createHash } from 'node:crypto';
import { relief } from '../data/campaigns/relief.js';
import { drawPortrait } from '../src/art/portraits.js';
import { siteFor } from '../data/history/sites.js';

const books=chronicles.slice(57,62);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('58~62편의 175전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),["guoziyi","liyuanhao","aguda","yangsu","xiuge"]);
  assert.equal(fields.size,175);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[44,59,36,48,44]);
  assert.deepEqual(books.map(b=>fights(b).length),[33,52,25,33,32]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ["seventhousand","lingtaiPlain"],
    ["daierRaid"],
    ["juyongStones"],
    ["pingyangDitch","luonvStockade","jinyangNorth","yePalace","yanzhouBeams"],
    ["yulinValley","mozhouAgain","wallBuilders","mixinThree","jumaFerry","tangheRiders"],
  ]);
  for(const book of books){
    const records=Object.fromEntries(fights(book).map(s=>[s.id,report()]));
    const saved={step:'end',records};
    const before=structuredClone(saved);
    const chapters=reviewArchive(book,saved);
    assert.deepEqual(chapters.map(c=>c.id),book.steps.map(s=>s.id));
    const pages=chapters.map(c=>c.read());
    assert.equal(chapters.at(-1).id,book.steps.at(-1).id);
    let voices=0;
    for(const [i,step] of book.steps.entries()){
      assert.ok(step.history[3].length<=16,book.id+'/'+step.id+' 역할 표시');
      if(!step.battle)continue;
      const {id}=step;
      const moment=eventInfo(book,step);
      assert.ok(step.history && moment,book.id+'/'+id);
      assert.equal(!!moment?.age,Number.isInteger(step.history[0]??moment?.assumedYear),id);
      assert.ok(moment?.date && moment.place && moment.role && moment.source[1].startsWith('https://'),id);
      assert.ok(siteFor(book,step)?.name,id);
      if(book.steps[i-1].id===id+'Story')assert.deepEqual(eventInfo(book,book.steps[i-1]),moment,id);
      const {sections,outcome,inquiry}=pages[i];
      const lines=sections.find(s=>s.title==='전투 뒤')?.lines;
      assert.ok(lines?.length>=2 && lines.length<=3,id);
      for(const line of lines){
        assert.ok(!line.by || people[line.by],id);
        if(!line.voice)continue;
        const [mode,relation,explanation,[name,url]]=line.voice;
        assert.ok(['독백','전언','현장','회상','편지'].includes(mode) && relation && explanation,id);
        assert.ok(name && url.startsWith('https://'),id);
        voices++;
      }
      assert.ok(outcome?.[0] && outcome[1] && inquiry?.question,id);
      assert.equal(inquiry.choices.length,2,id);
      assert.deepEqual(inquiry.result,outcome.slice(0,2),id);
      assert.deepEqual(inquiry.sources[0],outcome[2],id);
      const progress={step:id,records,aftermath:id};
      assert.deepEqual(inquiryFor({...book,progress},step,true),inquiry,id);
      assert.equal(inquiryFor({...book,progress:{...progress,battle:{}}},step,true),null,id);
      assert.equal(reviewArchive(book,{step:id,records}).at(-1)?.id,book.steps[i-1].id,id);
    }
    assert.ok(voices,book.id);
    assert.deepEqual(saved,before,book.id);
  }
});

test('일반 이야기의 탐구와 훈련·자유 전투의 공개 범위를 구분한다',()=>{
  for(const book of books){
    const general=book.steps.filter(s=>s.lines && !fights(book).some(x=>x.id+'Story'===s.id));
    assert.equal(general.length,{guoziyi:35,liyuanhao:38,aguda:30,yangsu:46,xiuge:37}[book.id],book.id);
    for(const {id} of general){
      const scene=book.steps.find(s=>s.id===id);
      assert.ok(!scene.lines.at(-1).choices,id);
      const inquiry=inquiryFor({...book,progress:{step:id,records:{}}},scene);
      assert.ok(inquiry?.question && inquiry.sources.length,id);
      const event=eventInfo(book,scene);
      assert.ok(event?.date && event.place && event.role && event.source[1].startsWith('https://'),id);
      assert.equal(inquiry.choices.length,2,id);
      assert.equal(inquiry.result,null,id);
      assert.equal(inquiryFor({...book,progress:{step:'end'}},scene),null,id);
    }
    for(const step of [...fights(book),...(book.exercises??[])]){
      const {id}=step;
      const progress={step:id,records:{[id]:report()},aftermath:id};
      const training={...step,battle:{...step.battle,training:true}};
      assert.equal(inquiryFor({...book,progress},training,true),null,id);
      assert.equal(afterBattle(book,training,report()),null,id);
      assert.equal(inquiryFor({...book,progress,isFree:true},step,true),null,id);
    }
  }
});

test('영입 전 잠금과 완독 해설의 관계·복습 장면·연표·자료',()=>{
  for(const book of books){
    assert.equal(lifeRecord(book,null),null);
    assert.equal(lifeRecord(book,{level:1})?.label,'완독 해설');
    const data=lives[book.id];
    assert.ok(data.title && data.impact && data.question && data.reading,book.id);
    assert.ok(data.years.length && data.years.every(([when,what])=>when&&what),book.id);
    assert.ok(data.ties.length>=4 && data.sources.length>=2,book.id);
    assert.equal(new Set(data.ties.map(t=>t[0])).size,data.ties.length,book.id);
    // 관련 장면은 일반 대화 또는 실제로 복습할 수 있는 전투 뒤 장면이다.
    for(const [who,note,id] of data.ties){
      const chapter=book.steps.find(s=>s.id===id);
      assert.ok(who && note && chapter?.name,id);
      if(chapter.battle)assert.ok(afterBattle(book,chapter,report())?.lines.length,id);
      else assert.ok(chapter.lines?.length,id);
    }
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});


// 직전 배포 225fa54b748942ddbad80103bc3114b90901b3c3, 본편 145전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  guoziyi:{
    "zhenwuPost":[1,"c42965b37450f85f230385e922c78f23c52ada512bec58e9011cf18b51a10bdc"],
    "jingbianFort":[1,"d8f6b83b82b8af42ce87b1df00738f6fd7eb67f1ab16cccc9eb48ce120caf30b"],
    "seventhousand":[1,"c95dd9f76d71aadbc566ca6863aebdbf2502435903ad2f366b93d183acf2dcf3"],
    "jiumenField":[1,"de6f221b651c13bdb3ad5aa9243d8b84ac4087ba51bf4754effe3c03a556fbe5"],
    "zhaoCity":[1,"776e7b1355edbb006a657554f54f8dd445af7bb8004aa1ba8354213def090ad7"],
    "xingtangRiders":[1,"8fb0cdd2046ee0b9c59f82322e43134da8054e1ffb6fba3a836bc7d331fdc0e9"],
    "shaheFord":[1,"e4069c5c07565bf523f9f0f02ee9c77700854692501f798d929afef2c4f46283"],
    "sleeplessHengyang":[1,"7fb3033b8a55a441b98958a2374c5ff3926f997527dd3541fe661270adb7e3e8"],
    "jiashanNoon":[1,"fa9916cbbbe11bbe091b1808f470da62f905f276dee5b2874bd5a4187389b1d9"],
    "yulinRiver":[1,"0163cee135879a7f7187eca0b818a9e43c22cf84080b2cdbb1880ba1c32895c0"],
    "hedongNight":[1,"ee8aac7557b34e963b44896e1cf60e9ce4f0ef3ff21f44851a193e5cad29f4ac"],
    "anyiGate":[1,"a704b506f732eb6a0009cde86e4943afe86f8d27ae47498368148130a8dc151e"],
    "twentyThousand":[1,"ed2480afddc537e9beb9ee38a1ac2a420f428d31449e410964284f875e09be2e"],
    "whiteCanal":[1,"c2d35e99642907ea5eca0470f17d3c619a30d14fbeaebfc0372b15ab07edd2fd"],
    "clearCanal":[1,"6823534a0874823dd55812cfe09f0f937cb39b5a26055d5c42ff14806638b3c7"],
    "xiangjiTemple":[1,"12f2c1bc27c1ba0804c71c014ab48745bc2caf8d9855cab2fcd7571f44419ce9"],
    "tongguanRoad":[1,"5465d2d3790034b52784e60262364869ae848c4f71453d3bedb1a44b03f73ce8"],
    "xindianDust":[1,"b20140416872a27e2812de00306c6fa039158f2073f06fe0025a75e77555b15b"],
    "riverbankCaptive":[1,"04a3c68dfe2957bb78b2bbc5ff4a965ef8421511877b4dd3704d259dac9f0022"],
    "huojiaCrossing":[1,"1f7bb691620202ff8e467fe97b5fed262c6009013e9aa57628982bcf65de0974"],
    "wallArchers":[1,"9e064b0849f52e242a0735164efb913d89ec5c404b6fdc60370fae3815bfff7f"],
    "sorrowRidge":[1,"45c005fb27a4be09e174247f2bc143ab00f9730dbc4bdd36061c31ee03712e4e"],
    "anyangWind":[0,"66f266dc0235ace6c82f000d454bfe57f332a973fa798ab234fa5dab112681cb"],
    "jingyangRing":[1,"c9b9966702754c70ef7dccfcb3ff18ed0454b8c39a3b876bd0f7195110b62e6b"],
    "lingtaiPlain":[1,"57c135444d41aab61470d0f455f625a13e6a59a0a477e74455b8ba6ca21ee4b9"],
    "lingzhouRoad":[0,"d533fd81042b1760ca2ab77d79d4d174e18bdcf186e9887f09f3e395082e813a"],
  },
  liyuanhao:{
    "ganzhouRaid":[1,"0336b97164844de82c7fc233ad48e5e24f7ced404f9ce3987d9a27f3e75eedc3"],
    "liangzhouGate":[1,"99e5eabb3d3f0f8bc6583c68c5ae0281df3db3602781a0bd3ff33d9e6b836364"],
    "longmaRidge":[1,"7fd0afc061adbce1ae818f7c60958e40c664b4a8f6615abe255d874090451699"],
    "jieyiPeak":[1,"5e0e2de857590e5bb5890f6bf433dc701a71a4695ff1a1e11845f3b64affca6f"],
    "maoniuCity":[1,"0865ef96ebc54433937e3cdf1a06f2aa4f7b9c1352f94c97804897f3c31ef1f4"],
    "twoHundredDays":[1,"827da5ab9f71077e889acf4e53c9cfa06ba27c52047430c2d1d93175d0ee58a7"],
    "zonggeFlood":[1,"60a752a961f45f0ddbc9981c0567145fb5beb2e93b7a0c2bde519073f7e9775c"],
    "movedFlags":[1,"1297ba487f27ba0d17a8f21df22dd712d35eb8e3a5781f1793ef697c0a2a4cfb"],
    "westernGates":[1,"7f59e73d66bb6bf3472698d6842ca71d904c37b803e6f2691a88780307304518"],
    "maxianMountain":[1,"4c2dae4d87b101514fe284594ef4f4812da29a743d03dee591eddc7448dbac04"],
    "baoanMask":[1,"42659021f53f228cb26693bf81fa9b803020fa2946a63937e94c36df43925ff4"],
    "chengpingSix":[1,"ade91a821eef71ba702e37ae27b2ca5829afa805cff5278db35646663c5a5ea2"],
    "jinmingDawn":[1,"d9152610a798f4b596b8c6f0c5915dd664d0598ebddb4e1d384fa1cf18ef8cc6"],
    "sanchuanSnow":[1,"8f6bcaec060d5633b99273dbed6b728e5e998ec02aef6ba2120fe691714287b6"],
    "sevenPalisades":[1,"f8a0fd292acdfbdb99cc2283016f10f6abf8d44c2d3176f133652abe4f86b087"],
    "saimenFive":[1,"11a85df80a0728e5a36997a2a36901b63ca1683f406329b58482c36c117133c0"],
    "sanchuanFort":[1,"47e86eb12316d0773a737033295dcc56075d697935a9e21466b8960c76d0f95b"],
    "ironWhip":[1,"86bb534cca1999b2e49ebf7bbbc1af6fa1498564277b7061474b1256a76ed84d"],
    "haoshuiDoves":[1,"9b2d3f6372c7468a7432aadbdc1275d450a796e6047ccd40828d2f2d7a7605f9"],
    "longluoWall":[1,"62089876be03b13baa8945ec75ada8a545a49ec7470bed4175367033d9d0db5e"],
    "linzhouSiege":[1,"f39d4d098f9d779c7bf476c47643face0e15af57a026ce831227b414d2dc6774"],
    "ningyuanFort":[1,"ceccbbaf4db1f9c97e8607411846620417185e272640e921bc68d0534bc6cbff"],
    "fuzhouCliff":[1,"96b66f852ba3eaa108e766d966f7d9fb78ec69959473f59d991bb6b2e83e61da"],
    "fengzhouFall":[1,"bbf7f0b1690d331dfeb71bf637a45f6db2b4048c5882c71a0fe82c4859f49a40"],
    "zhaofuFort":[1,"6e294f4462b568ccd190094d9b2d256f409426161a3b5e938ecaf11367b7df79"],
    "dingchuanDitch":[1,"2666a0876c04e3872a1afa1f055bc85f20f6ffaa55288bc8011e5e106cbfcc31"],
    "changchengTrench":[1,"6cdebbbb74ee78a754012a5f3db55cdf7bc188f6459b185ed275e8023a10aaf1"],
    "pengyangHill":[1,"4e99aa1df5ce381f3f2bcec5591ce48239bf27b3de865507b1d1730cb7509553"],
    "daierRaid":[1,"b2f9b5347fe5eb223e2f41238405744a53eb2b0f5478f6bcd57f728a320a7625"],
    "helanNorth":[1,"8f9c8db052c1725d8a4b4bebc3e98b01ac0957f81fdaf0a761a1ca994e6ee92d"],
    "hequSand":[1,"fb5ff818ec661bb7921e61c01c9e2c4012b147b20be0fa03b819ddcc8eb321fe"],
    "deshengTemple":[1,"8fa0fca6f4d29d788587c34de64950c60d36d26e72b9ef1d508e61bcc5177572"],
  },
  aguda:{
    "womuhanWall":[1,"b49c891bceb154ab3fdf4e6073801b7b79a427ab8d8e12470a69f9378b8757c8"],
    "cliffLeap":[1,"97a22eca311ba0e177dee895b1a8b8a200715786f8974897e0b6755e53897f6e"],
    "reedMarsh":[1,"f3b7f10f0646ced2f11e29801e0a545976da167fc1787e22e7288bb55932801e"],
    "shuaiRiver":[1,"e07c8ce9db3f7436468d9ee7a33f190f66a182d3a3853bfd78b6bd884f4523c9"],
    "redOmen":[1,"d033b1717055df2e7efb2a26fba54b63596eca93ee5a2351cf09cc7d14c2b0de"],
    "liukeNight":[1,"5dd22187a9daba31d4d23dcb75c780b8270a1f477e9d9835ce2c3c2c66f4adde"],
    "xiaohailiFall":[1,"d1059d5361d500441b220616a36c430992bdaddc55b9b32726306eec7956670e"],
    "zhaosanRefusal":[1,"8e639c3b9c90f1d3f3011ecacdde9b166a958aa26187f1aec6b907e95ab53eaf"],
    "boundaryDitch":[1,"3568f9396c1fbcc22202645e16b61326fd7b7a752ef07bae9aa85a412f77fbc1"],
    "ningjiangFall":[1,"2c83c509cc043ab8ae1f9d4af654137447b26f8c114c874db018c6cc4be65ccb"],
    "duckRiver":[1,"7f5fde2835c7423f0a3a3bcfef0fc66281e4e9325f8be142f4f80f831df45fe6"],
    "chuhedianWind":[1,"d97980cbfea762be0fb6320f172d8bd0a8d74509f43402212e5e0f2144c95e99"],
    "wolunCamp":[1,"e028b1ed10587a1edc65fa2bf125ef2f1c0d9a861b1e06f3b431d44ba00a7c74"],
    "daluguCity":[1,"b05ac43c161c0ca7eac63a540ac9618f81c5016f1a111044f208819b1c97ed1a"],
    "aluRidge":[1,"67b0e84c72f2fd7361c4a575668f97fdb74570ab5f3dc793fe4b66eec102fa93"],
    "huanglongFall":[1,"6b8c05a36b40058e5510c8e3a78a17ec5ac987999cc7fd6a59a57ec38b35e835"],
    "hubudaRidge":[0,"1141bc3b97f2a658e22ebd74c32ec3a837984c13975bc668d827be80e82f0778"],
    "reliefRoad":[1,"237e4e1086fa7186f30580dbcbdd0264e2aec689d47c898999818d8c0387262b"],
    "linhuangNoon":[1,"9b8f88617e06748dace4e3250ade1827ca73fc2fa90087bba9cbe785fa9463b5"],
    "juyongStones":[1,"12221a28326fe7ef0826db9391fcf77e888ee8f362cb51175cafd6635927f4fb"],
  },
  yangsu:{
    "heyinWall":[1,"8a20ad5d8bf73bcd1c40a0f42e022ec976edc94077ba90aade139c63ec6d1927"],
    "jinzhouNight":[1,"9daf189f54a885300792f34591c5459f651f08f96538d55f86e75a4a05b45561"],
    "henRoost":[1,"4b320877fb0ad097fdcb6c5145ab7762a803e46b257066a8e621073d2ac07944"],
    "pingyangDitch":[1,"30dde789c7e6b93425324e6c34d6ff71036fc08507ffa34556c75a7f8edd5468"],
    "luonvStockade":[1,"1cd584e6f56b1c056192cbd0fe4c236481c2dfff460ac1120381c05e5c5f1da4"],
    "jinyangNorth":[1,"f6763837a91bc432da129c4635eb0e52b4e7a5358cc0c7a24213f6044398c5d6"],
    "yePalace":[1,"a6f77d3deabbbf3f9d5d1fff18458fa09461c256b449653068f6a4916faac30b"],
    "luliangWheels":[1,"ec0855c08341b6b900ecce0ba79e9d617e5c64b4f7ca5fc5d70e6482374f607e"],
    "siMouthWall":[1,"96b5fcae3db8cdb6617aca85b30e18d6cb492e7a692d015f101a98b1160cecb7"],
    "xuyiFall":[1,"000f152ea64cae915f4a6d54dbf000bb36c875df1d1b56deee6f9f33909eb97e"],
    "zhongliFall":[1,"63d58789989a01f10de7c1e3f4ed279a4128afdc7d47133caf145aa40ef62d63"],
    "shijiBank":[1,"52846ee6bb810dcfb23db50047743084c24f1f750242f6089d25e69320618a58"],
    "wolfTailNight":[1,"59a58b87096d634a4588b063b7ecf5806e6c8df1a5c5a7458672d379f1e170ed"],
    "ironChains":[1,"87defef2b12b2dec8cb3ce947e9aba4246eeffed1c696acbcb1a12c08effd3f8"],
    "yanzhouBeams":[1,"86a6fa8339d4e1d64d0a139ae5365ea74146e01eb3ee103de1133e184b43360a"],
    "jingkouLanding":[1,"afb7d8daa45731a589d5d4e3cb7c391aa5bacffdac44951fdaa4fc9cca2e87c6"],
    "jinlingGovernors":[1,"b2d5604c41c04ef34b0620ac1e0b6620ee8bf49e215108119f88ad0a8ec39716"],
    "wuxiYelve":[1,"4844a891a4a51ab3cc7b81594bf687501f975c33f1b9f7e1503042cbe8268995"],
    "suzhouRelief":[1,"7ee595e53f6c3a47c8cb3105ca1fbde851630f65e353979b4bbfca281a432574"],
    "songjiangGreat":[1,"9ee98cb3eea1fdae61272cb3d32632bf189dd67cd0ae22dfa4db693749ea2a9a"],
    "yisheStockade":[1,"7fe11feec3f969c42637fdfcd2e0cae0ab482dc93acdddadb04681edb99e18cd"],
    "zhejiangSmoke":[1,"730b8ed17a46943690909a4e8900a992eb94503d399e0913661a7767717fbfb7"],
    "yongjiaSea":[1,"4fe4147f59f9513abb55229b904f4b2adb2548937ea8fa995b768d3249d3a0fa"],
    "leanValley":[1,"033ddecbef01119deafcbfd6f81c6b0ced4a29672a35616dc8f02f47965bd5a5"],
    "dongyangEmperor":[1,"598d4699f0276206b662993a1b110106dac9c414f28739d8e697a2ebab213c5a"],
    "wenzhouXiaoche":[1,"7fc01017b4f678dbc148587a56eb5fa7b8f73ddd5b41c44d157b21016ab59826"],
    "tiantaiTrail":[1,"cf641bd96b31830ea3b190244f1c47ad1428f833f91846a1e15f341dc3b78e02"],
    "quanzhouSurprise":[0,"8bfd36300cb89b51b2f719d1992e13e63cfc148a83020a3410c9b35986a188bb"],
    "allCavalry":[1,"484e65099591e94d4eaf3e66ad5d3eb84f93ea2bf4e4050280d6cc23f8131117"],
    "sixtyLi":[1,"d31d0e0a479ef2292c814a84168e1ba56011603f84c5c1eaa2227e07381e1d3f"],
    "besideEnemy":[1,"dc41381709b222b4b95ea65c85edfa66a9629f01e719d18da6089b564269649e"],
    "kujieValley":[1,"dba9ae3b8ab145a7afcec3f67d9124318cf1068dfab7807b8556d198c350fb96"],
    "grassBoats":[1,"ca9cee0e704508b6a20a4d34537c7e28f28bad0fd70fba7a3ffde23f7d13b1ee"],
    "huoshanBehind":[1,"b409d59ee01cca7b5ef7fa367e083706d176c6c31fd32d42eae3d690c1a1635d"],
    "qingyuanXiao":[1,"a3b8ed2ee56823da5e24c75841b44639e3f1b15d1f5713124d2b526e3f5a35e1"],
    "jinyangAgain":[1,"dcdf5127c82e5664265ead4201808df18cabe9a769ae22b75a516b2d51fd8f99"],
  },
  xiuge:{
    "yulinValley":[1,"aba6681b9a8cdc1210e4fddd8067fbfca3b5a882a2e26949f7cca4228a829f26"],
    "wuguWinter":[1,"cecc6ddae5ed09ac38be507249426008e45dc290e016cf544995fda60d8189de"],
    "gaolianghe":[0,"57a12f82cfe591734515024ef317b2312ff3dd7d8819b77d75cec9f4098bd7f3"],
    "thirtyLi":[1,"50fccedcd2056dd332db42f26a91f19b56262315a66b134ae9f9c9d3b207aa20"],
    "cartToZhuozhou":[1,"342783a948592277aac5b164f6410dece9a0bce99c309b0c20df30eb312f63f8"],
    "manchengFirst":[1,"f306a5bc509b1d9e31d47a4f25a60160be7d240abf4ca0e3cb68203fc3bf7821"],
    "manchengHill":[1,"3867144ce1d92bdabaea9aca697cec2ce67152d4922681faae81115fa1627c42"],
    "waqiaoEast":[1,"fd1afdcc516b732d52040739d9d8bcaff23af5005d74cbfdd5bab1f8a5867e58"],
    "waqiaoWater":[1,"8b568187192025482db880367d8575915c9801bb9a3c8c4b247b5e2ee0db9f83"],
    "mozhouChase":[1,"f211a577de1faa318d568849bb9b401f554626f954465be4ae964aa7089358f5"],
    "mozhouAgain":[1,"ddd9912246ac327213acc9b814dcf58c73bfd4b5601ad8803f4c1d11230c13b1"],
    "wallBuilders":[1,"cde3f5b6291d1acb62c0fd5ec1aa5e454d0473cbee951753325044388f365966"],
    "betweenCamps":[1,"e2b0d4668a7925252ff99a57f847f1afe74beec400579493c365c6cd840a58ea"],
    "grainAmbush":[1,"723bee1220fc8e9d719c0340e9b7ec8f606a6715613094cb72e4a740f45f8d96"],
    "mixinThree":[1,"b4624e316992cbe27170c736afe06a26fdce29ac2ead17ebb4a8d3ed1e62f65c"],
    "fourDays":[1,"b723fbe95f22459775570e1058d107df28e8c8db47bbe67b55b060f58d9f98d7"],
    "zhuozhouBack":[1,"e8a35ec4ee3aab64f4440eea18ba77a4fb97506ad380104ec709181b1df119d1"],
    "qigouRain":[1,"d24e747271c93dd4608cb54a2fac847a73e72f3e57f6176f81909080b356f38e"],
    "jumaFerry":[1,"2349c2ffa75aa3988b838aa9dea0d55fb875eb7064244988be3611339877201b"],
    "wagonRing":[1,"ae766e7e682b883aae4cbc6438a12d897639523c0919f25211b2d294c119e81d"],
    "shaheSmoke":[1,"38b277380e9d01e292d328921192e1f781a895ed08c1d08fcc07d0ecbf3d877b"],
    "wangduSnow":[1,"33ddb0c435e92d76d33cf9165ae5fbf2f12fb795d469a9eeafd32799ec354bee"],
    "passBeforeJunzi":[1,"16613933d6e9834fdca02d2cbbad2fe312a8241ac7e8b3867f2b60c9b8d2461c"],
    "junziFrozen":[1,"752bbcc4f09734930dabd865af7f82608b1c7640b2b18a10d097680e85ecae50"],
    "yizhouScout":[1,"92b1a2cbd4566499137e65eb6e5fd4a4e9cf489299bb31df468f22461e598165"],
    "longWallPass":[1,"c5a76bf151130cac8ed69b3e962c347c1b131c8c03b364c095003fa5a45877d1"],
    "beaconTower":[1,"fe61be74be648a8a529741753e4f94a5786b846013c9981c952557ad28ebd747"],
    "tangheRiders":[1,"d3967e1dd8e2a50662a4f06f31c4821639efefe2f5d3284f70f5f502b08cf783"],
    "shaheSummer":[1,"ed0a56fc17dab4867266ae845fc65719093ac8875313801645cda507c7feef23"],
    "taizhouJune":[1,"b54aa9c33306999a087dc4af5c5bcac2378fbba467f34d2910f375450d25b042"],
    "xuheBreakfast":[1,"8f5b146a400f2c75eeed269c1799f2437625a5040c733824fcd27ffd29c99c48"],
  },
};

test('이전 완독 저장 · 145전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {guoziyi:9,liyuanhao:21,aguda:6,yangsu:2,xiuge:7}[book.id],book.id);
    const roster={[book.id]:{level:2,exp:37}};
    const before=copy(records);
    for(const {id,battle} of fights(book)){
      // 총지휘관이 전장에 있어도 직접 조작하는 부대는 예하 지휘관일 수 있다.
      const chosen={...roster,[battle.focus]:{level:2,exp:37}};
      const hero=getUnit(createBattle(battle,officers,chosen),battle.focus);
      assert.deepEqual([hero.level,hero.exp],[2,37],id);
      if(records[id])continue;
      added++;
      const saved={step:'end',records,roster};
      const resumed=catchUp(saved,book.steps);
      const start=book.steps.findIndex(s=>s.id===resumed.step);
      assert.ok(start>=0 && book.steps[start].lines,id);
      assert.equal(book.steps.slice(start).find(s=>s.battle).id,id);
      assert.equal(reviewArchive(book,saved).length,start,id);
      assert.equal(catchUp({step:id},book.steps).step,id);
      assert.deepEqual(resumed.roster,roster,id);
      assert.deepEqual(resumed.records,records,id);
      records[id]=report();
    }
    assert.equal(catchUp({step:'end',records},book.steps).step,'end');
    for(const [id,value] of Object.entries(before))assert.deepEqual(records[id],value,id);
  }
  assert.equal(added,45);
});

test('구판 145전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
  let count=0;
  for(const book of books){
    const steps=[...fights(book),...(book.exercises??[])];
    for(const [id,[version,key]] of Object.entries(old[book.id])){
      const {battle}=steps.find(s=>s.id===id);
      let original=battle;
      while((original.fieldVersion??0)>version)original=original.priorField;
      assert.equal(original.fieldVersion??0,version,id);
      if (original.muster.former) {
        const {former,...muster}=original.muster;
        original={...original,muster:{...muster,choose:former}};
      }
      assert.equal(fieldKey(original),key,id);
      const state=createBattle(original,officers);
      for(const turn of [1,2]){
        if(turn===2){endTurn(state);endTurn(state);}
        startEvents(state,original);
        assert.equal(state.turn,turn,id);
        const saved=copy(state);
        const resumed=resumeBattle(copy(saved),battle,officers,{});
        assert.deepEqual(copy(resumed),saved,id);
        assert.equal(resumed.fieldVersion??0,version,id);
      }
      count++;
    }
  }
  assert.equal(count,145);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'guoziyi/wallArchers':[['spear-1','spear-2'],'confuse','담장'],
    'liyuanhao/hequSand':[['cavalry-4','cavalry-5'],'weaken','여물',0.9],
    'aguda/chuhedianWind':[['archer-1','archer-2'],'weaken','바람',0.9],
    'yangsu/ironChains':[['archer-1','archer-2'],'order','여중숙'],
    'xiuge/waqiaoWater':[['archer-1','archer-2'],'confuse','흰 말'],
  };
  for(const [id,[affected,type,detail,rate]] of Object.entries(targets)){
    const data=fields.get(id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    endTurn(state);
    endTurn(state);
    assert.equal(state.turn,2,id);
    for(let n=1;n<=affected.length;n++){
      const absent=structuredClone(state);
      for(const target of affected.slice(0,n))getUnit(absent,target).troops=0;
      startEvents(absent,data);
      assert.deepEqual(absent.phase.active,affected.slice(n),id);
      for(const target of affected.slice(0,n))assert.equal(getUnit(absent,target).troops,0,id);
    }
    const before=copy(state.units);
    const phase=startEvents(state,data);
    assert.ok(phase.title && phase.detail && phase.source[1].startsWith('https://'),id);
    assert.deepEqual(state.phase,{turn:2,active:affected,total:affected.length},id);
    assert.ok(phase.talk[0].text.includes(detail) && phase.talk[0].from[0]==='해설',id);
    assert.equal(phase.effects[0].type,type,id);
    for(const target of affected){
      const initial=before.find(u=>u.id===target);
      const victim=getUnit(state,target);
      if(type==='confuse')assert.equal(victim.confused,true,id);
      else if(type==='order'){
        assert.notEqual(initial.ai,'advance',id);
        assert.equal(victim.ai,'advance',id);
      }else for(const key of ['attack','defense'])assert.equal(victim[key],Math.round(initial[key]*rate),id);
    }
    const rest=units=>units.filter(u=>!affected.includes(u.id));
    assert.deepEqual(rest(copy(state.units)),rest(before),id);
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(resumed,data),null,id);
    assert.deepEqual(copy(resumed),saved,id);
  }
});
test('새 전장에 최대 인원까지 놓을 수 있으며 시작 지점에 겹치는 부대가 없다',()=>{
  for(const [key,battle] of fields){
    const [book,id]=key.split('/');
    if(old[book][id])continue;
    const allies=battle.units.filter(u=>u.side===battle.sides[0]);
    assert.ok(battle.muster.spots.length+allies.length>=battle.muster.size[1],key);
    const starts=battle.muster.spots.concat(battle.units.map(u=>[u.x,u.y]));
    assert.equal(new Set(starts.map(([x,y])=>x+','+y)).size,starts.length,key);
    for(const [x,y] of starts)assert.ok(battle.rows[y]?.[x] && !'mrc'.includes(battle.rows[y][x]),key+' '+x+','+y);
  }
});

test('공성전의 성벽은 막히고 출전 후보와 두 통로는 통행할 수 있다',()=>{
  const added=[...fields].filter(([id,d])=>d.siege && !old[id.split('/')[0]][id.split('/')[1]]);
  assert.equal(added.length,13);
  for(const [id,data] of added){
    assert.ok(data.siege,id);
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    const width=state.rows[0].length;
    const {walls,passages}=state.siege;
    assert.ok(walls.length,id);
    const gates=passages.flatMap(p=>p.cells);
    assert.deepEqual(gates,[[8,3],[8,5]],id);
    for(const [a,b] of data.muster.spots)assert.ok(!walls.includes(b*width+a),id);
    for(const i of walls)assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false,id);
    startEvents(state,data);

    for(const [x,y] of gates){
      assert.ok(canEnter(state,hero,{x,y}),id);
      assert.ok(travelCosts(state,hero,{x,y},4).has(hero.x+','+hero.y),id);
    }
  }
});

test('파견과 전승 등 15건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});

test('병력 목록은 전투별 파견·불참과 뒤늦은 합류를 구분한다',()=>{
  const roster=data=>[...data.units.filter(u=>u.side===data.sides[0]),...data.muster.choose].map(u=>u.officer);
  const out={
    guoziyi:['gaojun','gongsunqiongyan','zhangyongji'],
    liyuanhao:['yeliyuqi','yeliwangrong','yelirenrong'],
    aguda:['pujianu','zongwang','xiyin'],
    yangsu:['yangxuangan','licheSui','zhangxutuo'],
    xiuge:['yelvxidi','talin','gaobaXg']
  };
  for(const [key,data] of fields){
    const party=roster(data);
    for(const who of out[key.split('/')[0]])assert.ok(!party.includes(who),key+' '+who);
  }
  for(const [key,who] of [['guoziyi/whiteCanal','wangzhongsheng'],['guoziyi/xiangjiTemple','wangnande'],['liyuanhao/linzhouSiege','mieluo'],['aguda/reedMarsh','huandu'],['aguda/hubudaRidge','menggua'],['yangsu/wolfTailNight','wangchangxi'],['xiuge/gaolianghe','handerang']]){
    assert.ok(roster(fields.get(key)).includes(who),key+' '+who);
  }
});

test('대역 장교의 초상화는 열전 경계를 넘어도 서로 구분된다',()=>{
  const seen=new Map();
  for(const {id} of relief){
    const bytes=drawPortrait(id,'han').toRGBA();
    const key=createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(key),id+' / '+seen.get(key));
    seen.set(key,id);
  }
});

test('야율휴가의 생전 가정 나이와 사후 조약, 곽자의의 사후 소식',()=>{
  const [guo,,,,xiu]=books;
  const time=(b,id)=>eventInfo(b,b.steps.find(s=>s.id===id));
  assert.equal(time(xiu,'gaolianghe').age,'36세 (게임상 가정)');
  assert.equal(time(xiu,'morningWords').age,'');
  assert.match(time(xiu,'morningWords').date,/1004/);
  assert.equal(time(guo,'farWest').age,'');
});
