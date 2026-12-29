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

const books=chronicles.slice(48,52);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('49~52편의 126전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),["jayavarman","shapur","yuefei","suvorov"]);
  assert.equal(fields.size,126);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[27,36,56,45]);
  assert.deepEqual(books.map(b=>fights(b).length),[2,14,57,53]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ["chekKatang","thirtyMen","forestAmbush","brokenBorder","vijayaGate"],
    ["gilanMountains","khwarazmPlain","duraMines","caesareaGate","ciliciaShore","ctesiphonWalls"],
    ["zhuxianTown"],
    [],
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
    assert.equal(general.length,{jayavarman:25,shapur:33,yuefei:36,suvorov:29}[book.id],book.id);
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


// 직전 배포 7724feb987b38ac0393eb70979d02a09d90cb984, 본편 99전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  jayavarman:{
    "chekKatang":[1,"ab2b969a5e08bd22b808a5f26c84217f6b33afee5421ae2704a9725488365615"],
    "thirtyMen":[1,"f121c69f4e6c99bf62a71ff9b86500bedc7c5c6cb0493fa50abb6e632069a039"],
    "forestAmbush":[1,"1cbdd6e52f1acac02d8ec2485a03fa3d7fa578c8455de2e9f9085ceea37cc6cf"],
    "tonleSap":[1,"6154b54f8d034b14073c1465750dced5ad84c7154657facc485269930ecd4aa8"],
    "jayashri":[1,"cf571f1282ac720f5e8f3247c6ab96941a3ae672c44ba0862e549f2518cfc7aa"],
    "brokenBorder":[1,"6b1925c258ee9b85c63089842c5a70e5d2117beb8bac58f73aa7edb7b0c11dac"],
    "vijayaGate":[1,"35229995d3c49efdfacbad38e48bd452e9c063c8736fc96b3f0ae215c31811d6"],
  },
  shapur:{
    "hormozdgan":[1,"9f9a698e639fe17d269ff508b3230079b57b8730d83f7b06cb8fb2bfe2f24612"],
    "hatraWalls":[1,"e00f934876f8b2998ded42cc949f44cd84bd70032239976aaa04635ab673afc8"],
    "gilanMountains":[1,"d96259f8c539e01262a363a279e543061682f666e5851a30a967b94dd6ee29e9"],
    "khwarazmPlain":[1,"b8c101203c1d5878a4897551d72f8bd262b1bd19819fd8c07ac30dca4601a58e"],
    "nisibisWall":[1,"0b0f12ae64b3e6e74c2bb9816475f3ba2d010a411f38ee46481e0c4632078857"],
    "resainaRetreat":[1,"be8bad920f402f4028c9ebc44f9766526ce83f12d4ddab4aff0cb1d665ffb92f"],
    "misicheField":[0,"82bcb199ed52ca7dc0f7ab8ae2c8d3bf51cdf45fbfba9cf6395eec245fb62fa6"],
    "barbalissos":[1,"ba86ca4df7a899af92b01a5b5619e215f96b39aae8e86cd01858c8ab55ecbc5d"],
    "antiochStreets":[1,"7fe7ce6d364624ff6fb1ac421bccb5050b82c6f3924ebc3adb5d71fdfb8275ae"],
    "emesaSlingers":[1,"756ee830eb26fbe0c2e49552a6d75de55a31c37217880b173b5c397feffcf866"],
    "duraMines":[1,"20047628feda5f3db0ef1cc13be5a5b3308e80ba97df657b8a54a1c730a26515"],
    "edessaSiege":[1,"ae301bab332219c6fa18ade81287d7fade530776862b588729da2035568fd531"],
    "valerianField":[1,"615dbd3b85125e852594ad0b6ca82891e4f123ae99f5db7d41e3002be84334d0"],
    "caesareaGate":[1,"2e33d350879a2b216e9e6dc48ddf6d2cae37999174f44ef6f281845ae5d62479"],
    "ciliciaShore":[0,"1279c84d622b4da942ce0912353af47f784873f3333dac7967bf7de55f3aaf20"],
    "euphratesFord":[1,"0baae3727543a73343e822165a168c4761ff84eb83e165d77cde7ce2f854c8da"],
    "ctesiphonWalls":[1,"72f9588de357da61a122101a206d35d1160b0877410ddeeb370e5c6a97125f69"],
  },
  yuefei:{
    "taojunAmbush":[0,"9c3507c6ce2a7d28492e72e343bde4767c88801fa412ae457e38184a017891c9"],
    "frozenHua":[1,"e6face2cffc3cb35bed068e185e18cc791657f0ba0b55a9c7eef943b73b948cf"],
    "caozhouCharge":[1,"27bc7031b1fc87d6b58e30c5c9476bcb84050e155de5b406448be3af2715eeda"],
    "xinxiangBanner":[1,"d669e04c136f75c2e4cc52fcf355cb3f7c4aed3e33f1a7598d9458dca028574c"],
    "houzhaoWounds":[1,"cbbc375aad954ab25f54efe058972b9ce97b4007b363655970caa799f6d26dcf"],
    "taihangSpear":[1,"c573f5c0c2afc72cb6be9689c4e726fefa3121edb8b9fe1c0595a5017499f55c"],
    "sishuiArrow":[1,"dfd431517d3f359a8d4c1cb68086dad4ad1e6b6eeec880d432ad535cfe566ce7"],
    "zhuluTorches":[1,"0cf26d82cc6ebc608c7f8a9e9b0c14b68b242e122d3c091ede78bd3d0e497c80"],
    "nanxunGate":[1,"2f05e2801d8b819ff700ba75044081a84a9279addc150e085c226e02486a4a31"],
    "qingheSupply":[1,"0f633cacc04f54db077eb765f0fb242fc481e73a17a1c497f2a2a5aaa0da0b99"],
    "tieluStep":[1,"9b08472df4475ea43d9113be36509c5226130b29de18ae98b8f58d65ca05fb4a"],
    "majiaFerry":[1,"d475446140f04437b82a16027a72d5b83ad5d7c89223a301101c41eb7de3fa6b"],
    "guangdeSix":[1,"d7729266a05fb07e324f536b568e64c20811d09a0bbf7fa20ae34e94be641fa2"],
    "qingshuiPavilion":[1,"6428e8a8de46ad1c18eaa6aa3bc40183922061b4749ab0099b93ef1d7273daa9"],
    "niutouNight":[1,"a164295e04d38fe3098bee1f8493cf1517a4e343d68e9bcc9d4239e84f9747ea"],
    "jiankangReturn":[1,"925a1fe837553895efb8254cb1db2d219a46b254460502cb5a947af8412e9570"],
    "qifangArrow":[1,"30ad40bda0f534414ed38e50cb5181e9ed6358bcc21cceaccbc8fbf3a2490dc6"],
    "chengzhouThree":[1,"c553cf2ccd0584f768144124885b3ae3436ca6642668963c5d0f81b039b8e704"],
    "nanbaRearguard":[1,"37f9b9a96dc4d2c7e12f8059249761435e362fdcf436039376cebd1244401588"],
    "shengmiFord":[1,"8cba1e27ac206097df60bbfd64e8a1b4b3a365f05853967e86073d63361f5c10"],
    "yunzhouBanner":[1,"186bf88b5226ff6fcf97eb0b9bc26efed0a1c5d3749bd1b7915082594e9bae5a"],
    "zhujiaNight":[1,"5f186117a904dccbf1f1e8fd0b1dad51bc5da7e37074ee2be02fde9d52b707f6"],
    "louziField":[0,"ff96ee828caf9870dc685df9bb9af2028eb5537b62bbc1aabb69588ac706c7a1"],
    "taipingDawn":[1,"157507324c8412dae659b041e47f1cfe5dd122b06da053d6afe9e8f73b3c9b2a"],
    "beizangPass":[1,"abab3773b1dde4eb6be48c08df0be7299cd30a5f2fe10cb4c1ae7d343d4fd816"],
    "pengtouRidge":[1,"9b37f2b07c27bba9587f62e13cc0b1982cd88bd7d00eaea6509617234f920073"],
    "yuduRider":[1,"a7befa0e5eb70fe82035a45c035803c8d0ff48ed042a39be325e530305a071ab"],
    "gushiCliff":[1,"7c3a2a1989aea4ec2f4aa9991cd327009fc0d796a8dcbd5e63070ab3c8478dcc"],
    "yingzhouWall":[1,"566b6c7519a06c6d212d821fe62d91556e291bc7b6ce3ba38ddaeedd53ab4ec5"],
    "xiangyangRiver":[1,"52d4b18d806cf876020aa37f4080eb3fe58c6c3b254c770ae0a962bd6d68807a"],
    "xinyeBait":[0,"64a77081a865afaf991d893a42124e22cf0d2285943831c520e92dc16b3e6a8a"],
    "dengchengHammer":[1,"557b2d2468e75731ccb5ed8a1efe61c6928bc94727e0b3b24bc5e6ae9de025a0"],
    "luzhouBanner":[1,"2318fa392286df9992c6067c3c67acada0808ca5ba568f0edad7e842f17164ec"],
    "lakeNight":[1,"9cbc620dea4bddfe3e7050a8f41c009d585c35d2c1930908391453a0f2f525a2"],
    "wheelShips":[1,"dc34485c7ed661929615ddbb958c1d63cd40c4d4c94d4103b77ba7faf2f0db93"],
    "yanchengHorses":[1,"a728492cb5eff31c55c8788a2db1dbb3641fdac2f8073172162f01f2f7e4e25d"],
    "yellowDust":[1,"94c2c982336b085a6b7076f96ea002db0ced3beffae15aa059c94c3f8e21cb26"],
    "zhuxianTown":[1,"ca83844b5c700a3ed12a40813139cb8e9f6a546db145b105a861ffaaa533219c"],
  },
  suvorov:{
    "landsbergGate":[1,"8b3deea139a2ef6c235fe8b598f82e682a35045fe762492299da946613ec484e"],
    "gollnowDoor":[1,"199f6e59918d233fb2e97e10e125a6bbcb2e194f680f435c06f2ecf152e68761"],
    "orzechowoFire":[1,"5bc144662636ae6acb008c35c20fff49002b61c2d97119b1b36917c37a83f446"],
    "klimontowSquares":[1,"b79f30376c11f56ff70ed8e340973eb749b5119d254d8a9027927fcd55db129d"],
    "lanckoronaRidge":[1,"681980329ace33579153f4f9707d8a0b3f0e3fe6e75da9b3d642e56a2a4d908f"],
    "zamoscGate":[1,"8db38abc0fcddb53108e3ca4d1e3a5fc99a332a0c52d04ead84e5d915c19f4ee"],
    "stolowiczeLamp":[1,"c5cb2e3996183252e9608b365e8fb38f08a1f94c388cd8445113eaca969d57c3"],
    "stolowiczeDawn":[1,"c2a087a7d987e5cfbecc7f0a61c3f5668b8a44d0c2d591ace4a90a658590797d"],
    "krakowPetard":[1,"964f38508693023b0333648cba6582f2c87effae526530128b186b52b4d2329a"],
    "oltenitaDawn":[1,"156ff143fb82200f17bbfd96a74c2ca06e1373807175182e3a03dd1a3211813f"],
    "turtukaiNight":[1,"8ab549f9d0fcc0f44d5c97e1adb21b3d132ef718f3f776cc85a7d2d36fe4208e"],
    "turtukaiAgain":[1,"bdccb10ec209cc3e5790aec148c5f18645ab553e9b1ef4b27596457adde45b32"],
    "hirsovaTrap":[1,"282ec7e6c64f17ecbd5a00d9ff2e45dc6c02dfc55ec3d178deca7f3220c8b290"],
    "kozludzhiWood":[1,"94e8a35c19c3f9b03f9cee12ca90fe25e9a53e8ed04f4278b85a0be9320ce243"],
    "kozludzhiRain":[1,"851dd87539f7ea536608d4f5f4400c3391afd6412afaf52aa2aafe806707e36d"],
    "kinburnTrenches":[0,"9cf29acd193aa0a64ed69c048211c26cd38d6eada55e43cf4f451b442cf0406e"],
    "kinburnDusk":[1,"4ed7ca4b5c33a0d4736871072208544877b58ef5481584dc8580b1becfde2738"],
    "ochakovSortie":[1,"e9ddd7cfedc416da34fee9e9f1a6574dd07d2679d16e388e3c92b07c0a873e00"],
    "putnaRiver":[1,"3d5c953b3987fdffb51f1e9881e8d83b3961b18f62510b30e39a48b946731ddb"],
    "focsaniAbbey":[1,"acae99d7350733accac79c2f6a86fa4be094b6a9639941fa35b848582f0abdeb"],
    "tirguCukuli":[1,"1b9f45ca82d793ecd1c43497215088ec61eeeaf2ff0c5323593e5fd80cd325e9"],
    "rymnikForest":[1,"5ee63479dc1e9a4c6ae2ccb02e7a1ef7aaadc41fd673dfe17b8a769704a7f277"],
    "izmailWall":[1,"4e35ad2f279b066f587621f57ab7b86bbcdb766925e2ec506741ce3d06090074"],
    "izmailStreets":[1,"96cd33be85ed65f20e5dfe79ff8c2a3a9e6f59993e576a92f0931975a78b552d"],
    "kobrynDawn":[1,"9093b5fae894556a8ce6c90833b5d382013d6dd9704d47939fa03b527e8faa43"],
    "krupczyceMarsh":[1,"81b222e00328f7fa80bacd532bc419ede2093190908690a454aee5690ba771a5"],
    "brestFords":[0,"01096e306fe811ac0df7cc0e44550050f13abd7bbf7a845210ea3f58ad4f0375"],
    "kobylkaWood":[0,"0942ac7277889e2056daffae1ae8897299e5ed9fa056fecc331c742fe4236e88"],
    "pragaLines":[1,"31cc84f8478c8b7b6b9395683492093d6c5c4e5a1faff0516acc93f50845a3e0"],
    "addaBridge":[1,"9f313becf79a57aeb9bd1c631ad00af0494568b30c64433cf86afd55d151f7e4"],
    "tidoneMarch":[1,"d93c9756edddecf9794644a135691d0bfdb688d577c66cc60821d288c7997bb6"],
    "trebbiaSecond":[1,"9f5d407525bcaa154a28916545f1733ff9be4661eb3b6faa97369dfa61ba3020"],
    "trebbiaStone":[1,"b5787418a56f6cce25122d1a4011263de12c04349eead75255c4380e6be0762f"],
    "sanGiorgioChase":[1,"5a6b5ba9c5d62268b521fb9c68d94f29782d06e0389045d6a4bebf72ffc74d75"],
    "noviHeights":[1,"4c300743c929a7237553afd055641435c4d00fd404291d90bb04eb0b1f80bfa4"],
    "gotthardPass":[1,"679b78617b60b92b24a4887272967b48069334088e378d4ac59cd3fff954aeb8"],
    "devilsBridge":[0,"a77946a5323a822cc24a729ed603ecde1cb740e8fd83e2c4e8fa6d2bcf3cad3c"],
  },
};

test('이전 완독 저장 · 99전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {jayavarman:0,shapur:3,yuefei:20,suvorov:16}[book.id],book.id);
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
  assert.equal(added,39);
});

test('구판 99전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,99);
});

test('4편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'jayavarman/tonleSap':[['kwaeseon-3','kwaeseon-4'],'confuse','노잡이'],
    'shapur/hormozdgan':[['horsearcher-1','horsearcher-2'],'weaken','부조',0.9],
    'yuefei/yanchengHorses':[['longhuKing','gaitianKing'],'weaken','언성',0.9],
    'suvorov/svReich':[['musket-1','musket-2'],'weaken','탄약',0.9],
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
      else for(const key of ['attack','defense'])assert.equal(victim[key],Math.round(initial[key]*rate),id);
    }
    const rest=units=>units.filter(u=>!affected.includes(u.id));
    assert.deepEqual(rest(copy(state.units)),rest(before),id);
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    assert.equal(startEvents(resumed,data),null,id);
    assert.deepEqual(copy(resumed),saved,id);
  }
});
test('톤레사프와 동정호에서 모든 함선과 선택 출전 자리가 물 위에 있다',()=>{
  for(const id of ['jayavarman/tonleSap','yuefei/lakeNight','yuefei/wheelShips']){
    const data=fields.get(id);
    assert.ok(data.sea,id);
    const state=createBattle(data,officers);
    const hero=getUnit(state,data.focus);
    for(const unit of state.units)assert.ok(unit.afloat && canEnter(state,unit,unit),id+' '+unit.id);
    for(const [x,y] of data.muster.spots)assert.ok(canEnter(state,hero,{x,y}),id+' '+x+','+y);
  }
});

test('공성전의 성벽은 막히고 출전 후보와 두 통로는 통행할 수 있다',()=>{
  const added=[...fields].filter(([id,d])=>d.siege && !old[id.split('/')[0]][id.split('/')[1]]);
  assert.equal(added.length,4);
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

test('파견과 전승 등 12건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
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
    jayavarman:['srindra','jayamangala','jayakirti','princeIn'],
    shapur:['hormizdScribe','kartir','hamazasp'],
    yuefei:['tanghuai','sunge','jiqian','liruoxu'],
    suvorov:['fuchsE','beloposki']
  };
  for(const [key,data] of fields){
    const party=roster(data);
    const id=key.split('/')[0];
    for(const who of out[id])assert.ok(!party.includes(who),key+' '+who);
    if(id==='yuefei' && !['yanchengHorses','dengchengHammer'].includes(key.split('/')[1]))assert.ok(!party.includes('yueyun'),key);
  }
  for(const [key,who] of [['jayavarman/tonleSap','boatMaster'],['shapur/hormozdgan','ardashirKing'],['yuefei/yanchengHorses','yueyun'],['suvorov/svMarsh','tekely']]){
    assert.ok(roster(fields.get(key)).includes(who),key+' '+who);
  }
});

test('북장령의 적 양재흥은 귀순 뒤의 아군 편성 기준을 적용하지 않는다',()=>{
  const data=fields.get('yuefei/beizangPass');
  const state=createBattle(data,officers);
  const enemy=getUnit(state,'yangzaixing');
  assert.equal(enemy.side,'bandit');
  assert.equal(getUnit(state,'hanshunfu').name,'조성군 부장');
  const taihang=fields.get('yuefei/taihangSpear');
  assert.equal(getUnit(createBattle(taihang,officers),'tuobaYewu').name,'금군 전초대장');
  assert.ok(!state.units.some(unit=>unit.id==='yuefeiRelief_yangzaixing'));
  assert.ok(data.turns.some(t=>t.effects?.some(e=>e.units?.includes('yangzaixing'))));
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

test('소년 시절과 기마전의 가정 나이, 왕이 죽은 뒤 방문과 악비의 복권',()=>{
  const [king,prince,yue]=books;
  const time=(b,id)=>eventInfo(b,b.steps.find(s=>s.id===id));
  assert.equal(time(prince,'hiddenSon').age,'8세 (게임상 가정)');
  assert.equal(time(prince,'hormozdgan').age,'18세 (게임상 가정)');
  assert.equal(time(king,'faceClosing').age,'');
  assert.equal(time(yue,'paintedBoat').age,'');
  assert.match(time(king,'tonleSap').role,/해석/);
  assert.match(time(king,'jayashri').date,/추정/);
});
