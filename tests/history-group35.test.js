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

const books=chronicles.slice(52,57);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('53~57편의 184전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),["baiqi","nurhaci","huoqubing","qijiguang","liuyu"]);
  assert.equal(fields.size,184);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[38,41,27,49,38]);
  assert.deepEqual(books.map(b=>fights(b).length),[33,49,18,49,35]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ["wanForge","longCanal","yilingFire","jinglingMarsh","reliefRoad"],
    ["kalka"],
    ["goldenIdol","junqiFord","juyanLake","twoKings"],
    ["xinheFort","peachPass"],
    ["jumieWater","xiangyangChase"],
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
    assert.equal(general.length,{baiqi:31,nurhaci:30,huoqubing:24,qijiguang:32,liuyu:32}[book.id],book.id);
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


// 직전 배포 cf5db5d34f5804c212151ca38393ba155eb75618, 본편 154전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  baiqi:{
    "xinchengGate":[1,"18daa70f7fee9ca015554a89eabda1d2f7d7352990f2948199a0b5c4bb7ec0f5"],
    "yiqueDecoy":[1,"2e742657712873180e591a67b52b0d13913b96fe2aa8dddf09a78f08c89d495a"],
    "yiqueFlank":[1,"61b742fcf97e26c8554a62282a0187378086193f2f1c7862d1e21a93830e0cd3"],
    "yiqueChase":[1,"20f27104b50d001336ac6ae9dbcfff956864b1e414dd719449eb58bbed2ecf2e"],
    "fiveTowns":[1,"1c4f72330440c4ebe610f3be31f25a85aee28dbb4e57b40e41983e791a9880e4"],
    "anyiEast":[1,"707032afe79a445616808951ca5ca91c921d74443df6ec11a46937cc9d8f9582"],
    "yuanWall":[1,"914cd8c8e7e816b9ddf8ca8cefe51d0888637af20555afbda2437b3f5677c3ec"],
    "sixtyTowns":[1,"503834fb56ddbb85b7759987b487f0d68999ca8932960711d5b75342972b8184"],
    "wanForge":[1,"b65f2d28ef367944dd04d05c29df3f2d6ea667760d14b6e393b3ddcc4908a4c5"],
    "yuanAgain":[1,"cb18f6b6c26ca5efb3b60d2f7abe5e2760304c8005a519231f26620213325ebc"],
    "guanglangHill":[1,"0304da2b62d85d9719820f4057c585105ccc4a7a50a2bfccfe83920725185ba7"],
    "dengTown":[1,"de2842be711437fbff985d2bee0e0fad2668d74767038c3ebd5bceb52393c31d"],
    "longCanal":[1,"275c0dab4c312b457be7c4ced059e13ea386c5f312f8ff591eea16985c6ba316"],
    "yanWater":[1,"a5ad12b484d583ab53e9f0b842bf86035c8f75fbdbf3ee3635098a33e5da684a"],
    "yingGate":[1,"61c6f5597c3301beb57c24b06e08cfaf5ec405ecfe116f2d3cd2786b67f6f581"],
    "yilingFire":[1,"8d8292786333f50ec0cf5ccc67221384e5d8008caaa80dddbbd6d4a91219262f"],
    "jinglingMarsh":[1,"0c6e2ecb5d114b2e44bed8240c96c4334089f0d8411d7026e70972c19d80794d"],
    "wuGorge":[1,"015b9ef19a89a6dcde86a6bce57957c1226036f83835ce44d2997c2250a31f2b"],
    "twoTowns":[1,"e522c830b1feb6058bd2e15886e3121ea86bed9e09f7a7b243680879abd4bb3b"],
    "huayangMarch":[1,"fde6bdb0c331c121f79a86533132298142ff719ebe34626ce97d66c82bb0f4f8"],
    "mangmaoFlight":[0,"74a20a8301813bd1174e015791153eb66b825231ebb5947087f00b6be2d25181"],
    "yellowRiver":[1,"73d638d5551cda2a4f596a1b2b4faccf7da1fc70bba9132c38504c9714346b36"],
    "xingWall":[1,"2a5f1577b8a92489686c8ee9d087f80c39dfb34814945f0c9938a8bfa09aaa3e"],
    "taihangRoad":[1,"beff65207081731eeea5f804b81f082c6d888b374951ecb59c811299b2623490"],
    "yewangSurrender":[1,"9e346960096a9723040f5058cc43301cf3d04d0ead5ac6d3cc30ea5fcde09b45"],
    "falseRetreat":[1,"e23917128495a63b94dd838783d1ea38b98b767582573efe985efd3cdf9e4966"],
    "behindArmy":[1,"5663e9bde5d91d0d2263b2d71f56c5c89f5b4f05441cafd97320f21007dd1d10"],
    "betweenWalls":[1,"cb501d0fcbd60e3e84ffc54ccb2e1083947e26a423a723a8280c1dc380a3fc80"],
    "lightTroops":[1,"a8acdefdd5a4c630133f42f1428d7659584cb93f1370eeff4dcf9e8953cb910b"],
    "reliefRoad":[1,"37997c322584df91ebecabd21f380357493e62b94f6201d8014f8573efdf4aa4"],
    "lastCharge":[1,"ac8d4ef068bb127d0a2d167b9224a0e1c9d3130eab1a584a5c181ebead30a01a"],
  },
  nurhaci:{
    "turun":[1,"c37d3636622188200696e9d291bb55877f1932e3aaac059ee939f42d4081aa4e"],
    "joogiya":[1,"0960f582f9e611a54e4bc40976b400be9862a9a824a75c8e0777f46857abf870"],
    "mardun":[1,"ec78bac2b923c84fbc9dbc2182cfabdade34e77797e6b7a76d876c9bb128da78"],
    "donggo":[1,"c416c915c73d68269f617a5062bc39e0c9041e417c3f4a852a33029854c33a34"],
    "onggoloRoof":[1,"90faa741810ead33f06a538e25ef4a029ca41fc2c15670a3f765cde6cc02d4aa"],
    "onggoloAgain":[1,"95e7862b8e9bb5193812769c6ca1b7879ad203c3ed3f8d43447c62b39cb763a6"],
    "tairan":[1,"06137221f7d4ce0ff382a3468fee3210fba061a224e292ef04093f4294d0b30c"],
    "hunheFour":[1,"3db4899a782b9ef5bf4d03730e22ffd83d4b1705b561f5ff2e341859db4cf65f"],
    "olhon":[1,"96140b204064d7948e9681d8e9d4599d32a1f709aa620e550986d88790f98360"],
    "jecen":[1,"792b067772e62b69809e9fbaba59f4b416a8f1364e2a89a395060e89f39d0c43"],
    "wanggiya":[1,"edb3f375a22fcf30ffc7fafde6ee849968c4f7e1e940141425105321e8195818"],
    "joogiyaAgain":[1,"af94ffe85a923af544ae78a7bdc4f90dc74efb9c6b970523dab4274b6972d3fb"],
    "fulgiyaci":[1,"9fc9b2ec797709081999d87f8b33b0bd63975e5df4a80d38016d2c0d7f5d0150"],
    "gureHill":[1,"f64e3600b0fb108a5007dca26dde64ab1dffb18dbe942991abf30656fa7dbdf1"],
    "gureChase":[1,"2a9788a02ce348378dfd2e3aa3d96f2cac1840995c53d6b3a7e22bea50bcf1f7"],
    "hada":[1,"89668cb924028ab5e3041109bf79a6bb3e89cbafc6297449a224caad0bd05612"],
    "hoifa":[1,"10f27530b5f58a0702fa9f5c4601661b2d1ead27fa61493a4ce9400fd48c102f"],
    "ulaRiver":[1,"da1730de28180e16ee0f03338cc829c5e2fd1aecd52b1da806082248b96159d6"],
    "ulaField":[1,"35793416acbaad5b005ce877cd7d7cde41727cc695e671e9e721c12a02d47be8"],
    "fushun":[1,"1c13e88a24b0d26c5f9d9624675df9d33276e2bae0d98c7c23b13c3826ac81c7"],
    "zhangCamp":[1,"af0e9821638e0f4a44e0b0b0de1dcda436a636426bb9913579a4d8759a6b390a"],
    "qinghe":[1,"c3672355a2953a3b02637e609d08eee58bb5e9dc9efd6c4d5acf47c9484225de"],
    "sarhu":[1,"824f86949be2cc3b335ba88624f6c7046a248ab6346d8beea9172f720cc097ee"],
    "wahunCamp":[1,"80dca7bcefde1036523cad6ccacc0737274543b965678d4fe2b5c12918e3858c"],
    "shanggiyan":[1,"908c41bcfc35e0dde515fd57f0ac9038745aa7d31792d25b9f83074187e153fc"],
    "fiyafun":[1,"9db7aa0037c9c15667e4d6ccf420b0da4a05d349517b3cde391d4c9ed6304314"],
    "kaiyuan":[1,"07bd4ef3ec22f4ff550a7ca4f0ad192eb10beb972ef0cbf52a2d99242e222b77"],
    "tieling":[1,"ede0a69c7a9e8c9109ff5e4f70ebc76dd82d6daa5a4278089da3848e0fec09a1"],
    "jaisaiField":[1,"32055d2e33c7074ca1cc61a19825feba8e8df8394e0a49765b8d80749321c610"],
    "yeheEast":[1,"feb3d6d0c78481eae4fb27a3083588eccce6636bffd607c12ff16da8fe931cd8"],
    "shenyang":[1,"53086c7a15dbf80e6db2e35a9dbbffd824033dca7c4e71ab6d6e9966044cb877"],
    "whitePikes":[1,"533d1e8938cfe1362d4b6257e944d56ebde937fb551f2920fcd7d38bd8d9b88f"],
    "zheCamp":[1,"8e6db1a700e9ef17e1df3fd488ef481f518d010a77c750dab8b028da9cffaccd"],
    "liaoyangField":[1,"57aaf0eaeb032b9671c826c05e61c2510e6339c0873420875b98de89d8c160e4"],
    "liaoyangWall":[1,"ce1d645490425aab044367bc4e04086f44c9e1b9a279156be107e2fd88534ccd"],
    "xiping":[1,"628e75cb343d7e3095837e86feb9748e11d2767f1339a7aa1c682b74c45c9a0d"],
    "pingyang":[1,"45916ef840add1d32495d463d55d317d3012ce95d6223d5a2eff9cf8669e56ff"],
    "ningyuan":[1,"454739ca99a237a7d4a51c97b2806bed439ee6ab8997fd4b94f67d73c70efc5c"],
    "kalka":[1,"79fb5d94ca49d2d48ce4f647bc544578059604a8ff33b9f71d0a2bd02a0f836f"],
  },
  huoqubing:{
    "dingxiang":[1,"cfd319d3fe616f22a5034a88dad1e1864eba7d76aecebad222eec86beff926e4"],
    "eightHundred":[1,"83128dc6542fb5c087e8024194cb3ce833d11f76a2773696a7e18a3d360dd3c3"],
    "wuliPass":[1,"b5f4e23f6ab48b51833417cb5a05b38b6302ba0f45dccfe0dce764731d92d4a5"],
    "fiveRealms":[1,"fd569ffd8cde5c06abcd8969958330646bb16d7219c6e10ec887edfcc432c36f"],
    "sixDays":[1,"4b50528878ca387067ee3f8f978e763ca7c1503b505238292d79284924b73c5b"],
    "gaolanMelee":[1,"a0e013f8cfdc3f29d87b652fd53e9b256b93d6e3928ae0d9610151f7fab2bd6e"],
    "hunyeSon":[1,"55d620d370a137fe515beb81255b09560cc74483aa2cab4cc0263ee1f7da88a9"],
    "goldenIdol":[1,"64447867bfbc2fe1d77657d94fc6c7c3284009ca33e921df6fd6021e571061cf"],
    "junqiFord":[1,"6126befa0e95fe530dce98af759f07ae3c8efb074537c0521f2507f68914c34a"],
    "juyanLake":[1,"bc675c4097464261fe7a0b04fbd5706494a387aea502d9f34a7db554819e8412"],
    "qilianSlope":[1,"db21bbfa1b7e044ad3ccc9b7e8be78a5330c4cd713eb5e02d274c312852392f5"],
    "twoKings":[1,"cb98dfd7d7b097ffd015d6cf275e338eccca2df02bc4cf415c75c83668f3f447"],
    "ludePlain":[1,"883890eac54d9a24bebe7dfb2b3770c633ccff47f61cdd8cfe1a081ca4b85bb5"],
    "hunyeCamp":[1,"18bd524f1839e2ed820cda38db5847cac424c0cddced2c9977d6a661f2250e80"],
    "zhangquCatch":[1,"adc2009d9d6250a6eb8ca957d424e11eb844e73c77e9e97a0dd6ec81654cf121"],
    "bijuqiFight":[1,"0717c116b55abf2616a14be5937c8bb24f7f3c2b8ed20ca59404696339c0432d"],
    "drumAndFlag":[1,"beb134e5af3abbdf117c0e13781d12340942a26aa16873e533d6834c5dae51e1"],
    "gongluRiver":[1,"ff576d994c41e82af022862cb6c688a793e8a76bc369930899bab1492ff62684"],
    "leftWiseKing":[1,"1398cf49a3f193e5ffa18b44d832b6d58a745a88c95db2202c8b6a989248e111"],
  },
  qijiguang:{
    "cenHarbor":[1,"b508e5a5fdbe980931dc8eea6f8d3b503b326c81b6ff22121861f8409bca20cc"],
    "oneMonth":[1,"52129df2919347df047151a01cdf9bd5158a2897bd287ba85cf8c1f35839ce5d"],
    "geBay":[1,"9b7b01edf6f95ad8e5b6902a3275e07c0ef1edecc94cf7ab93563992f4c8078f"],
    "dragonHill":[1,"186b28550a08aafc527e19cbc354f8b781c3b91d1a12ace925e7fdad2bea9e61"],
    "xinheFort":[1,"a7a8dfb00f21f94e77865db9882d10655044aff291b5fdd26f819681e4792113"],
    "flowerStreet":[1,"cad39dcd72f39f5db36f412283f509dcf8b1835a653d5d6761252d7ba89c97ad"],
    "gualingRiver":[1,"5ce196f0f440414eee284b3193c15f50d6a0f5b119576a2640207599bdf74b44"],
    "pineBranch":[1,"d307f6e7bb3de8078b758d0c5830a2749a0948c57a1b6bf704e4b63cd1aa68bf"],
    "oneLane":[1,"89da0435a86dce809de61dcf0dc4f8dc87f2f6ea115ba9ab3b1ed945b123e8ff"],
    "baishuiyang":[0,"c8e3dc421e45f867a98522a1305d6b43d579e9c39e6d5f74a9944c2374224883"],
    "wisteriaPass":[1,"52287e8c0cccc472c251c3f495dea00f486643a68338a60e232cbf1581f6fce3"],
    "longSand":[1,"84651c8477c4307078703bbf6e9a41c8b3ff53d8b55554f4c60808a7e560cacf"],
    "shangfangNest":[1,"92b0b6daa9be4a898b27e100a6fedd8918f60f427686990003d8721e2b056d21"],
    "hengyuMud":[1,"05368874ea7922cb928c1f3c9f667f8e4b2c5e244ec066fa569a414f0316bc3f"],
    "oxField":[1,"03de83be1ae96529640cc401d8a8be24646c3a9c93ea948834e2adbe98402a6b"],
    "lindunCamps":[1,"73ddd848985e317557ad84fbeb8fae1fb225cead6abd70f43d4834c248cae364"],
    "dongyingBay":[1,"fb54e660da90aef5ccc2a436827b7e20d260ea631db11276f28a00fd22ab525f"],
    "pinghaiVan":[1,"c9acc58f4cc1e151d7d2b5360649f126a7f8e8c39938fe924fde5d64b6ce9b52"],
    "pinghaiNest":[1,"917af31cac38e38e376efd0896be90e1b6ee3475d91a4f1f3213cd904a08df1d"],
    "horseNose":[1,"458456733a5e83edeb47761180da0039a90e756947068e0a9d6612feb5bfb6d6"],
    "fishBridge":[1,"1fd9c09e57889de4df21c8809703784fb666eee345f89fd887eb980c3c10fcc2"],
    "stoneHorse":[1,"c78944b6338e59eaa97147c14c242c10c5afd2bc3c41add22da227f579d860aa"],
    "eightTowers":[1,"f4244912516ec8c0717f4b9a42c6eb1c6cc07c20f903276aaf37b4b362ae6dee"],
    "threeNests":[1,"2a465630948df376484e8dbc2f2f57a038aad5a29b04bbd6008503a2fb161c79"],
    "wangcangPing":[1,"ded9d00009d51219c02cf6944fc69e36115f34272b35344c7e8771d32442cce4"],
    "caipiRidge":[1,"35128dcff0e238899099dbae633aef5b63362793fe7607687facca4fcbf1622a"],
    "yongningChase":[1,"eeb120f22765b436c0bd75444f8a4f25265643e5e669a03612d0daecb5187c2c"],
    "nanaoLanding":[1,"c9d515f96455155e571f149793bdb8a36c62ef83222de8905d270f06f9e31762"],
    "wupingHall":[1,"9a82a763c013dacce9bca1e0fd4b2aa1e99c92e0f91669a1f3b14bf72cc74b25"],
    "qingshanMouth":[1,"e4aa5a854a00ad96ed679d4b40eeebbf480d13abce1a51cdfb618050bfc1c5aa"],
    "foxHunt":[1,"8fe8f4e028b500ca29f26fb44345da77c0ce522904caeb7754a469dce1c2c802"],
    "peachPass":[1,"d9c766c66b58c00a0d931111705c1e23999d54cf4671fa9d1aa7029068738bb6"],
    "changtuCatch":[1,"1b238cbfc13196376a8ebe62055d822ef78c20e6063de8f9700f42ac9cb7597d"],
    "liaodongRescue":[1,"925d2ec915e517d2538a825ce675c2ffd7f83ad57a319206e7da7c0af59c49b0"],
  },
  liuyu:{
    "cliffScout":[1,"a8bf44118cb9b7d5a607428658dbc999172887938d79968b4034a62391095c05"],
    "shanyinRoad":[1,"72b4ba69dcfb14bb2102bf5a4f3f1bcd2e00da55c2707e4bf4e3d6121ff96224"],
    "gouzhang":[1,"c1e8829b4c2564a1439fd5570c875d90fbcfc738be6468e80959e5435f47315d"],
    "yuyaoReeds":[1,"8f6c3a0a8143facee3722fbcd8317c8cef56b9e58bb825ae4a05c2803a72358d"],
    "haiyanSortie":[1,"beadc9c2cf42d3e8da2d4ac673f2fc6803768eaefbc8365db2156d02c45d1e9b"],
    "emptyWall":[1,"a3360b2863dc5be7199e9961404829b621bd4885b76ded4c560e086263dbbbfd"],
    "deadMensClothes":[1,"a21a2f4ad255dcf605f44a16aa42a945a5290388b5dfc36c42bd6bb1dd42d4da"],
    "louxianArrow":[1,"b0f917efc610984b3d5ae274f15bc424b9024b74c05670dccaf563b1ce60ac47"],
    "garlicHill":[1,"a15e1a07938471954bd5e94b11419fe4b44ec2867ca4d2f6dbd4c108fabd881f"],
    "yuzhouIsle":[1,"52dabbc63615ba757f52975b2b5d680bc78e93d39522532d4d2ad751ba5e5adc"],
    "huduReturn":[1,"ac5a9e8e38f345bacd30234000a30707f5e1c7ad5ead8bb00e5438f2ed6e360e"],
    "haiyanLast":[1,"a59e095d95464fec9231960f49b24402bc45d230b5e3b6ca56fd3d0629ca7301"],
    "dongyangHills":[1,"92766fe6c2f6f6def554be2488865fe8eacf84bdbfad75a28e1e60e5e2c0216f"],
    "yongjiaRiver":[1,"8345d2086795b9c7f14346f1afe693494a7721ad53e6015ac25583d6cb06fc37"],
    "jinanSea":[1,"0ff9c8c78a3f47abec20ba4e5765d061dc8bfd0d19a0094203cd59301b2df6dc"],
    "jingkouGate":[1,"82a5f5663c9093401827b8bff00542f3f4556c70bb9eedde9e7fdfa44e76b56c"],
    "jiangcheng":[1,"794c2199e517311689f2dc93c0998efce275b084781354ad1c1a2469406ba007"],
    "luoluoBridge":[1,"4150853c7dcac7e179e578a7e1655b85d7b36497a833e7c4bdec42eb852b9e70"],
    "fuzhouFire":[1,"28f186e78e55f577a61b1ad6aee2549c9d87c636bc4955b2ab1e390d47993b49"],
    "jumieWater":[0,"59be77f784b94db4d6d2b868196a20aaba2fa176bb8869670345047ad66b7ccb"],
    "linquWagons":[1,"f9e78cd4d5569597705e6dc11b2a9ee0994d1929465c742b80018c242d4025c8"],
    "linquCity":[1,"e04b8d660028245169bf8b56049a92fb1d1448b4c607a149f6e44500b12d8490"],
    "guangguOuter":[1,"fcfcb39a5d2b13718f68e462d5674cc82105e816cb480adb4e97f57fa0ba283d"],
    "guangguFall":[1,"f550181bb58e488965aecedf2398f0aa2fffa7e5f091707aeb0a3f94c452eec2"],
    "stockadeBows":[1,"5adb778a8cf043498a111c47891dfbc2dd90effbdcfed3bfd12ef1737643de0a"],
    "nantangLine":[1,"487f2787545135b8bf90464ab6b6542fb572dfed16d6180dc5ce399395c89d80"],
    "daleiFire":[1,"6f1a0a122c6d595795ace648bd25b01926110b077a9a1a0ddce8f24459f559b8"],
    "zuoliStaff":[1,"00348ca600e7297941cefedb249ce3dfee1796efd37d3695d7f6a3d350acb27f"],
    "jiangjinCliff":[1,"1930209aa997661931a5502cb0eca66bf12af9a66c91624a794fb8c091750540"],
    "xiangyangChase":[1,"4bf0ed161a7f35c69afaa37dda49c92ba97b16a8f777c5efaf9bff78399dcb30"],
    "crescentMoon":[1,"7f77a22b0e39fd3fa1843ceed90b36c30cdd6cb17f007e84d62d6a1b02e3d579"],
  },
};

test('이전 완독 저장 · 154전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {baiqi:7,nurhaci:11,huoqubing:3,qijiguang:17,liuyu:6}[book.id],book.id);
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
  assert.equal(added,44);
});

test('구판 154전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,154);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'baiqi/yiqueFlank':[['chariot-1','chariot-2'],'confuse','위군'],
    'nurhaci/sarhu':[['cavalry-1','cavalry-2'],'order','지린산'],
    'huoqubing/drumAndFlag':[['horsearcher-1','horsearcher-2'],'weaken','이감',0.9],
    'qijiguang/hengyuMud':[['infantry-1','infantry-2'],'order','풀단'],
    'liuyu/fuzhouFire':[['archer-1'],'order','깃대'],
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
  assert.equal(added.length,8);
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

test('파견과 전승 등 14건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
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
    baiqi:['renbi','weiSili','mengwu','mengao'],
    nurhaci:['gongzhenglu','fanwencheng','liyongfang'],
    huoqubing:['zhangqian','mengyi'],
    qijiguang:['jinke','fuyingjia','qijimei'],
    liuyu:[]
  };
  for(const [key,data] of fields){
    const party=roster(data);
    for(const who of out[key.split('/')[0]])assert.ok(!party.includes(who),key+' '+who);
  }
  for(const [key,who] of [['baiqi/yuanAgain','simacuo'],['nurhaci/hoifa','cuyen'],['huoqubing/dingxiang','liguang'],['qijiguang/qiRock','lutang'],['liuyu/fuzhouFire','hewuji']]){
    assert.ok(roster(fields.get(key)).includes(who),key+' '+who);
  }
  for(const key of ['lyShibu','lyDongyang','dongyangHills','yongjiaRiver','jinanSea'])assert.ok(!roster(fields.get('liuyu/'+key)).includes('liujingxuan'));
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

test('백기의 가정 나이와 조나라 원정의 불확실한 시기, 사후 조선의 기록',()=>{
  const [bai,,,qi]=books;
  const time=(b,id)=>eventInfo(b,b.steps.find(s=>s.id===id));
  assert.equal(time(bai,'xinchengGate').age,'32세 (게임상 가정)');
  assert.match(time(bai,'bqLin').date,/미상/);
  assert.equal(time(qi,'koreanGuest').age,'');
});
