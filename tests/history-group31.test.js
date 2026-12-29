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
import { siteFor } from '../data/history/sites.js';

const books=chronicles.slice(33,38);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('34~38편의 169전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),["timur","tranhungdao","babur","hashiba","nelson"]);
  assert.equal(fields.size,169);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[53,37,57,57,30]);
  assert.deepEqual(books.map(b=>fights(b).length),[41,14,44,43,27]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[["thunderHill"],["dongBan","namSach","maoLa","phuSon","trucDong","noiBangReturn","nuNhi"],["hupianPass","kabulGate","hisarStreets"],["sunomata","backPath","ryusenji","yamanaka"],[]]);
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
    assert.equal(general.length,{timur:40,tranhungdao:35,babur:40,hashiba:37,nelson:25}[book.id],book.id);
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


// 직전 배포 e240b68ef614d47aa18f023a55b39bdf332d677a, 본편 127전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  timur:{
    "sixtyRiders":[1,"ba20a277cd830e825c094ba5ba53af12d55b8d5ca0c2c66081c8bc9d4e9852a4"],
    "sistanArrow":[1,"8f59200b6ec3dbdcc1cfca7ba82e653a9f86cfcbb109e8f5842c6a42d50f7249"],
    "stoneBridge":[1,"f472ac0ba4f85fb06563305be7fbac48c0782b88605011bc585a1feaf058c910"],
    "mireBattle":[1,"f8f03f8fd9e56859b32a543cd6d6428eaf406835eda4c1f0a4e05f83ae7bc8c3"],
    "karshiNight":[1,"3fd2252897a1ad063639a8555052f290104558ef297108c1a7372760da3f3dee"],
    "balkhFall":[1,"824568888578163c9afde7bdbdec1ebe0275873f20e10f30ca61f67c44c5981f"],
    "qamarAmbush":[1,"21960cd9e15ff0c04ce513b012881394ff358075b95314b8dae9a66294ddb083"],
    "urganchSiege":[1,"c22ac26227009e662be4afa37ae7c11fe4ab2d3b0634365129631549a13ff5da"],
    "heratGates":[1,"8c283fd04e2ee6e6d5c10bd30a1ea7dbe554788721db072641f7e6b7474b6d53"],
    "zaranjTrap":[1,"4d63b39eb73edb14ad76aa33cb96f7d166132ad0241a52a57d0ce4136c2ccf2d"],
    "astarabadNight":[1,"cb3d09673ba66e95af2de30f4663d1a07bea9c7eedf4fdfd57b7fd32ea552703"],
    "tiflisWinter":[1,"471a96896b406ef356f1d1325d4684ef75cdbf716c4f2492aa8147cdeed05c3a"],
    "kunduzcha":[1,"266d66f20c98340da35868d1b54c821b6561c1d30a5865b71473e03c7ec57cbe"],
    "whiteCastle":[1,"907eaeb13fa1b556df4743fbc1f5eeb2b00ed6d87e351991c103b7110f0f357f"],
    "shahMansurCharge":[1,"dc8d76d298f3fc264f0642d2f70791e125a4ab647a84d5b22e7a1e99daecd4da"],
    "tikritRock":[1,"d83aea6863867b994777f708e74680695696b9d48b714086a41f24d3aafba829"],
    "terekRiver":[1,"c0c4ec3fd7dd6eb149f0e728c12cc7f56a2f41ac03c7a0cdbc33d17ac24b76a7"],
    "katorSnow":[1,"4178502176c755baa40ca496f610e8532c9b7a2cb7f228051f4761f7a97ed7c9"],
    "bhatnirWalls":[1,"e713fb5fb3eaa72910510c9fe784bd9844bc8b02c7bfc3ecf000ef9e48338811"],
    "delhiElephants":[1,"6c291587c5d850931926e87d87fbbc0660a95c044b832adf123262d3b4ad7c90"],
    "gangesDay":[1,"54eddecabcb6b330bbaf8c2ab3c82645b0e52ea4ac8d5c7e5ec514268fa4fe36"],
    "sivasTowers":[1,"19528291d7d08b100bc7f9d1d23f6632a9eb570142cbc02a638e5d07f2d368f1"],
    "aleppoField":[1,"f48c5da3f3d3f5af00b00b8217f59a4591ddc300a3283cb8d6626e314e48ec1e"],
    "damascusRear":[1,"85a3f891e5abaf712b9e1bfe75fe1230bd9440cd32a43c13f2b23053a0d738e5"],
    "baghdadHeat":[1,"14ead475d445e69e09b5df8961ba6ae9f71511094c28c32e21931fc66cdacd13"],
    "ankaraField":[1,"8a48db70af7bdcbe82f6be93466bf052177a4ae0cf11ef5800e671fb6c88fa44"],
    "thunderHill":[1,"efd1eac731ac9632d94e56582c1f9c4ab682bf92eb42b63935430636c23c0a85"],
    "smyrnaCastle":[1,"65715da10971bfd01a58d0184da59965b2f8d685790b33726b7b93bb4a6745cf"],
    "kurtinRock":[1,"dcf0aac8b2b14bfcb5a423d47662017cb6036c230d7bf488f30b1dd6e7afd202"],
  },
  tranhungdao:{
    "khaLy":[1,"4601d5c4f3817a636eb97a5be2358215f1dbde1b7add23ddd949e4adfd938c98"],
    "dongBan":[1,"64c36440bfd03521978ab3b3e20b5e6a595998b4e240755d5216541b542cdf1a"],
    "noiBang":[1,"2f8e365119e5ba3816b8e045268224a1cb2efe2cb5794cf20425a27c67c225a1"],
    "baiTan":[1,"589a644966c1a226d48586e592f5d8b359ef03f191778ea5354a3bf61cb26cb2"],
    "luuThon":[1,"f69de5c940f52af7767b34a97ec5df51f2e3618eadb499cb922125ad25f9250f"],
    "vanKiep":[1,"13f7dfc866a9d3691a504384d34af2fcade3a8b4c8087b8a208c51411f0ad1ab"],
    "baiThan":[1,"b99b4ec8bd150bc31823dacca95955aac7d1822eb9ad279d1d2765fda2d32ba7"],
    "tamTri":[1,"d67b2fc8c84a4b692b9d36a05f955ce3cf3f7085030f98f3cf3e34fbe9319c25"],
    "nhiNgan":[1,"d97cfbb496f5887a6766b3e6a2b1ca95efa7eef287bc76e5c8001fb093b671a4"],
    "namSach":[1,"6aad0fe05f1bb44d7171ad8fc417c23c3cf72156ae245f9b9d8cc5f4b216e7a1"],
    "phucBinh":[1,"0f04565bcf74b618e4774f5132ad979b4f974fe32c6e1af29fe4aa367447b46a"],
    "maoLa":[1,"37cd9739a9a33f82321206f0dc1432b3b0f30de010a266409af0ec34a365c22a"],
    "phuSon":[1,"e424e772e0ee26037e990b3ee7120bbecc74b344c03640ffff30e89bc52316b8"],
    "daiThan":[1,"5a8eb92ba52bbdbf92029d060ce8e56358c1d09096c7feeac4f3ae4b3e74231f"],
    "trucDong":[1,"b73b0cb2107f1b2ca20785579f93c2167daae7a955026206b37592568733fded"],
    "thuyTrieu":[1,"0a6bb27c5e0e850e423967dd94a545a2776389c24770a3efef601ed133e43fc3"],
    "bachDang":[1,"73037774ae565147e69262c17cb2cab9b3f3943b4a0a05dddb373c30ac523da8"],
    "noiBangReturn":[1,"b6b13602cabb6d2fac41151ed93b571a16e6846c31f6a6468b9aedc40a38d1e1"],
    "nuNhi":[1,"85e91d7a8bf0cb0ee53550eb749bde98522efe1b2bbe898fbfd6a7389da4b642"],
  },
  babur:{
    "asfara":[1,"b75bae0fd18f2be3e75c04c1c35e2c29654ee75e0bcf58ec6fa6d73cc5e6942f"],
    "avenueBridge":[1,"0150a157bc512133f07c96738195b7de86cedd4806ba9615676a48564e487875"],
    "marghinan":[1,"4586397aba7c050e635f7d13c0af401561b38364e0a8cf160bef76380834bd62"],
    "madu":[1,"6b3d14f13a58cde9b73441ad4a1ad03a358ff012e36af2c2d0c428b378122168"],
    "khuban":[1,"064739ae810d1ae76b402f27e1d5f27c0a03999d90939a39f4dd40fc8afd9041"],
    "ladderNight":[1,"27c6308f637c3256118501b7e5c0864125763d02310a0e35ad2a0812338796ee"],
    "sarIPul":[1,"a2c1c5efc37810385a17d008373628cf9065276bf9bbe649a766eb3e0527a833"],
    "samarkandSiege":[1,"b5c8ad3a0db7cfe1bbea00f01b9171fdd6f81c34f888585b67287ae6d54467a6"],
    "aishHill":[1,"a8a6335d541c58e5571362a13b2d5fd48e5ec52675d63be12c86969d98568d7b"],
    "tambalDawn":[1,"026f50a1787c7bcfcbbb6c0a8381f26d4bfd33036c247e9f5b3ad409f939a64d"],
    "akhsiFlight":[1,"c28e2af5b642a23895081e8db52b26bf981012cc13b46bd38782e7c3a063d1e8"],
    "hupianPass":[1,"0159c87bec3e40f9cd933b086e4cbbba645fdf8f7000b8d0a6f600e4d72f1431"],
    "kabulGate":[1,"a777a856c8c648f472b44abc4af93aecde00ce1834c7d64782c9ba52e96e7d9b"],
    "hanguValley":[1,"be21462aff0eade8560db12e573073e5a98b73c4fd5dad4b29c111f0bb85ce39"],
    "qalatWall":[1,"fc1ff3a4e044a1d0af9655469dad4088c4faecb1339b834503c430e8b0a6cca2"],
    "hazaraHill":[1,"86959cf0df5c14e6a6828c50c492959e0e714ee07fa8cfc55acaccf3ffcd7eb8"],
    "kabulSnow":[1,"370031e0db6766d107c6a7913c3b6ac4f03f2ad6065d57c4dd613a0cebe7c099"],
    "qandahar":[1,"197eddeaec3742d342afaee3c4bea3333e5f5f15a5e8eb01c3665b2c0a4a087f"],
    "fiveDuels":[1,"72c5ec7316fed77d8ead30028a2f7e68498dd516992c99ccdf8d8bfc33a5440d"],
    "stoneBridge":[1,"ad768a58d1af1b5d1a9b84666c9f793cfc09f441061bc7a3ec84689c1c80b00f"],
    "kulMalik":[1,"f9bf28ad4fa1fbec82ceefbb6f2d94f05a7c5cbac02a2116cb4fa974c593396d"],
    "hisarStreets":[1,"8a0c8c2579fb615ce13e80ff35d15d416d596211eb7af674b7e3b7692a52bfb6"],
    "bajaur":[1,"f93b57aaa4ddba57a20160a3ea342ca99fda5b4ae0db80f7f52d3b75c8ff95c3"],
    "parhala":[1,"cd3bc39f21b0d4df2c23d8a7908ecb709d8e2db1e97cc436530bf4deb9e6e02d"],
    "lahoreField":[1,"d54e02cd939aba7c82cd358269f29ea5aafeac473bcc9a87d3dd4afd29a3a7e3"],
    "panipat":[1,"33170f03ce14fffa2150c0a779cb815b8550f4eb65678a9993cf7258ec831298"],
    "khanwa":[1,"7479089f52e17a40745b96b5c9a45e2890b5bb570d0d6729e1f08fecd2d9181e"],
    "chanderi":[1,"dc90de11c666c1ad29dcd01a84f8496e0ba05a3da61864aa18bc0032c6d2831d"],
    "gangesBridge":[1,"fcde69a14daeed38c1f8783254f58f694ec97f56966e8038480a76d0b4ed1d27"],
    "ghaghra":[1,"b13b103ea950ed26f91c0db10ba20cc24ced3f44b0a70e37d7aa8703d5eebc21"],
  },
  hashiba:{
    "sunomata":[1,"5f113d38db64a5f4722c54f3d34bdfad4abc466a34fa021dcbcbc6dfff18ae81"],
    "backPath":[1,"9d9615e1a62c37bdb31d8d4ae4c41fb165762ad4a253a59fc7ae8ca5179c73f7"],
    "mitsukuriTorch":[0,"6eeade120301f7dcde0fd7089e9c473d69e68d0ca3293f705615705584052269"],
    "azaka":[1,"79c97d7f0a29628805b83088b498f0519611251e9d5932b4010c0cf725c14e74"],
    "kanegasaki":[1,"58d6ee3bed51daa31d2f8346b331ced0fcf0bd4b4a30f529eb60cb2e3dc874b1"],
    "minoura":[1,"8ca71c55d5f6d72d5aec3868d5935d11d811cfe40c7d3cf518284987dabddaa9"],
    "toragoze":[1,"93577d0ec82d6d2a9c12acccd9800f02cf6a5e9f3b8fafc07e4ece1b7466ef5b"],
    "odani":[0,"698a36701fa8abe82d61d8751f2ba0c89bcd3cd0bbc4ffea929addee05a95bf9"],
    "fuchu":[1,"824b45a3c7a31f87d10e104c53a906cfa1aa479eb1e10d7b3dd2cf82fb9611a4"],
    "kozuki":[1,"65650b013ea80b6fd63caf801152d5e8ea318e531614246da3db4e35592d8e68"],
    "hiraiyama":[0,"6028e35f539d5cbd05a26c02023f3a4361de00f50bdc9b45dce56737ea5183d6"],
    "hirata":[1,"406e8fc4924bfac5855d77d9e6f0d9f33b378df0e4436aa3de2eeb9c645e1c6c"],
    "kanmuriyama":[1,"733c361129e98aa9c59bf96ceb83538d642393e62769f84ce60a1b30b4e2ed22"],
    "takamatsuDam":[1,"ff40363fa0f635da540404a6a3b7be99bc3abeb921e97a2031a301f7eb512b64"],
    "yamazaki":[1,"d54a0b0605079ed180ea719815e8214e35304a09a8419f74c6e68240c12a2dda"],
    "enmyoji":[1,"3285ada6b72c3dd2f5477ca9e15f081794bca02abd692e28b276272c35c2fc07"],
    "kameyama":[0,"eabc083f49b8fe0ae5f45dee79c62f21c3312f05e0997663e256f137efae1028"],
    "shizugatake":[1,"cf2cedc97c8e4aa8b1d3b9d6800fe95bf0f277675af32ea59096fad51315b5ce"],
    "yanagase":[1,"a305d6c4e4d4a791fad244c3027545354ea1990987f22202d9c9f0ebacdc031a"],
    "kitanosho":[1,"3ab74f1db38614d88563191350214f71ecd5f2bf8427abead2d4505dff0e01ee"],
    "ryusenji":[1,"5744c245589665bcc6bc171001f93e07636bfa2de03f87869d78a305bbeee79f"],
    "kaganoi":[1,"6a3c7fb098d3169353a8a28fc352ffcc75b8b351e6aef20b2ec5f691f433a97d"],
    "sengokubori":[1,"44efd036799038dfa14bc27ba0a43960477133b889c7f0b245470afd7fbb335a"],
    "otaCastle":[0,"69ee3c591ddbdbce23c5e97ca613678e19462342ecc85adca5fdc2a943473b29"],
    "ganjaku":[1,"577e8a982e11a5d6aec914d371794b725e3b936290c74dffd913294c799a204a"],
    "yamanaka":[1,"e7dc54dc4fce219497a88b4c24a693ba1ff588d498ca85ba6f3a5db5063a7983"],
    "odawara":[1,"649a71ffd0f7a3ca4a63d3b6190f6ad2a5c4d21f2e3a126850aea48770241003"],
  },
  nelson:{
    "sanBartolome":[1,"b1b43bdb0aab8d738a37d85f1910fa3c8f48a377637811d618b96166041e5626"],
    "castleSanJuan":[1,"0a22386c155eaba7dd46048df6d9dd6528a27fcdad02a947f3888d1b083b51a0"],
    "turksIsland":[1,"0cbde475bfb8c91b8df7eba2f5b607db8e6880fcde25ae60086dfacdcab20c9b"],
    "melpomene":[1,"7a5301197e255a07f43a0fab422ea8a2f98372de830fcc3aca97d15ab8198c16"],
    "bastia":[1,"d40956d011c27c9ca7c458c061915c9b2eee748c47edaf8df3ac1fd35aed6293"],
    "calvi":[1,"45ac3430bf10b3164797afadacd86a14fc2e2409b58fa5b3f8df1b69ae9f0b55"],
    "caIra":[1,"a0a5ff9b827da85af4580890249e22fe4fab45bac11ee99a2ede0785953ed44c"],
    "alassio":[1,"ecd8bc1ce75cb4168ac43e60c92cc691c8defd84c1ebbf41e82833c024597c94"],
    "siegeTrain":[1,"bdeccd983cbe8f22bf0418ceba88e576a3d96eb710aef6092c6e4147933d2e05"],
    "sabina":[1,"27790c231d887564bcfc2f57df31827f97dc990b8478fcf9b7c2363f4ecd7153"],
    "stVincent":[1,"b7112389f681a6646815fb3db28c23ce259960c92f42fe817b5e2066b9144fa9"],
    "patentBridge":[1,"2719c2a18c10e2c27d9234841c7da991fbe0cc85900bb0370e1fe6df904be6e0"],
    "cadizBoats":[1,"b62cac817161ff2b098506ee83c05bdba834176d787c70a01886abc7882ed9d4"],
    "tenerife":[1,"631e3f1bc295a9b6d62e38cf3bc19941dd8791cf6462ad6e9dd40b5529412df9"],
    "nileVan":[1,"d94ec6dd840f25f7c62296426ec4115115b283815b6ff2ec359c14b7ca0e88de"],
    "orientFire":[1,"acf0655bfc493c171605c5f968f2a196aca5d78396ea46e3b9794b332f0804dc"],
    "genereux":[1,"493993b92b43d5f3eccdd5a43e3597831f7729d4ef56f1d825a13e033d16a79d"],
    "copenhagen":[1,"6bed6d03ee6621cdc100329664bc4a87928d70bdbd57f6749f85b6a194ddc477"],
    "blindEye":[1,"e07271ef314ff558f88dd446e698c13a655a52226c63193c6eb69d71f3d6b5d1"],
    "boulogneBoats":[1,"3c95b470ba9bc6d4cf11b20d3b1c250fabc6920df28a2f9e972d08cc3b583950"],
    "trafalgar":[1,"7221ad3a3c510e85e10b56a4bc8a814fbc5abbe1bd3e2a1da92bb2cb3e04a980"],
    "redoutable":[1,"92de0e88f61367114e73f3dece6b1004b1c43b43c7dbf49767085d8304dcd871"],
  },
};

test('이전 완독 저장 · 127전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {timur:13,tranhungdao:2,babur:17,hashiba:20,nelson:5}[book.id],book.id);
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
  assert.equal(added,57);
});

test('구판 127전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,127);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'timur/ankaraField':[['horsearcher-1','horsearcher-2'],'confuse','타타르'],
    'tranhungdao/bachDang':[['nuseon-1','nuseon-2'],'confuse','말뚝'],
    'babur/panipat':[['infantry-1','infantry-2'],'confuse','수레'],
    'hashiba/odani':[['infantry-1','infantry-2'],'weaken','히사마사',0.9],
    'nelson/trafalgar':[['liner-1','liner-2'],'confuse','로열 소버린'],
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
test('공성전의 성벽은 막히고 출전 후보와 두 통로는 통행할 수 있다',()=>{
  const added=[...fields].filter(([id,d])=>d.siege && !old[id.split('/')[0]][id.split('/')[1]]);
  assert.equal(added.length,21);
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

test('파견과 중복 교전 등 15건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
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
    timur:['sarayMulk','aljaiT','fazlullahT'],
    tranhungdao:['thienthanh','thikien','khanhduT','hatatnang','hansieuT'],
    babur:['aisanD']
  };
  const sent={
    'timur/gangesDay':['pirMuhammadJ','sulaymanShahT'],
    'babur/marghinan':['waisL','ibrahimSaru','qasimQ'],
    'babur/ghaghra':['malikQasimB'],
    'hashiba/mitsukuriTorch':['sugiharaI','asanoN'],
    'hashiba/hyShiga':['sugiharaI','asanoN'],
    'hashiba/hyKaga':['shibata','maeda'],
    'hashiba/hyTennoji':['shibata','maeda'],
    'nelson/nileVan':['troubridgeT'],
    'nelson/orientFire':['troubridgeT'],
    'nelson/nlTow':['hardyT']
  };
  for(const [key,data] of fields){
    const party=roster(data);
    const id=key.split('/')[0];
    for(const who of [...(out[id]??[]),...(sent[key]??[])])assert.ok(!party.includes(who),key+' '+who);
    if(id==='timur' && key!=='timur/kunduzcha')assert.ok(!party.includes('barakaS'),key);
  }
  for(const [key,who] of [['timur/kunduzcha','barakaS'],['timur/tmBahruz','pirMuhammadJ'],['nelson/nileVan','jeffersonM']]){
    assert.ok(roster(fields.get(key)).includes(who),key+' '+who);
  }
});
