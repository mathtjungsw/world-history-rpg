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

const books=chronicles.slice(67,72);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('68~72편의 155전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['baibars','gustav','sobieski','bayinnaung','ieyasu']);
  assert.equal(fields.size,155);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[40,47,62,48,28]);
  assert.deepEqual(books.map(b=>fights(b).length),[22,32,52,30,19]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ['fariskur','baysan'],[],['trembowla','nussdorf','esztergom'],
    ['peguRiver','taungoo','lowTide','phitsanulok','warBoats'],['siege','iga']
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
    assert.equal(general.length,{baibars:35,gustav:36,sobieski:34,bayinnaung:42,ieyasu:20}[book.id],book.id);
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


// 38묶음 작업 전 본편 109전의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  baibars:{
    "mansurah":[0,"2c18280def99aa48ca782cf5aa49284faa2f1284da31ee8dd3cfd1b56d23756e"],
    "fariskur":[1,"76e24123f47e19d40c35814cb02eb1154fe2da5025acfb41a490354fe348204f"],
    "salihiyya":[1,"b37738721335184d30c7a66e55befc471c51376d1b9280ce051c0f5cfd5758af"],
    "gazaVanguard":[1,"b481297ae884bcc459e067acca3bf253df8276dfecd6a3444e17c546a54107e8"],
    "ainJalut":[1,"313993a847f18d6ed430a789f61728d8bb1bf1e433250d19f7d4c578d920c779"],
    "baysan":[1,"3751d0f793997c3127f2b6989238bd0e437cad68b3020a1c4efad0164861bc86"],
    "acreGate":[1,"c5504e5c7f1cf51c14b60e4938082d569120554e9e9906394a87e22e656b12aa"],
    "caesarea":[1,"01c0a884393296b2e4ad7cb93a68de727394acaaea59f129ef47947b663a6e1f"],
    "arsuf":[1,"ad4e4e657828320264aa76e93c1dc3bce7739ef4c6b4c9b630ea944d6b7c2339"],
    "safed":[1,"0bbc0f076db12a1eb35da225f05661df39ece595169366233c52c38c570aee72"],
    "borrowedFlags":[1,"8081a8e5c1dc5239e519c3b54115631293cfa6e7c5f247fad0491143a398fa8a"],
    "beaufort":[1,"86b99c5a40a3e4aba8535f462dcb7c3d3697eb86a530642d415b692f81e1a227"],
    "antioch":[1,"ab2d9b970713033c3d2e47956dfadb517ee8935d720518cf1edea16247466daf"],
    "meadow":[1,"ffea906a40efb168fae3df3da45623c74c2e4ccda716c9b9bbfda6b2aa581959"],
    "krak":[1,"9d8e04ca4d7f18b2ca4a4fbcf81428d2121f50606ac32cbe1495d8d863b99582"],
    "montfort":[1,"a9d35b488e2c66e8e5c374f08c9d1bfa26e42c52928c415fe689aada6d3de1d7"],
    "euphrates":[1,"c50c402b2d9971c68ec79cb1a301c6733a8903091383162c673de89279275dc2"],
    "sisRoad":[1,"9065e51ce30a6ceec68e07cecefe7f4622f9c0ce314cbefc64e4d9e38ab72632"],
    "elbistan":[1,"1198da4c2effb85f44f082f051cc0abe6830e4f75e7c1d95a36019b0d0481633"],
  },
  gustav:{
    "oland":[1,"2d70842b2a0121f5614c9670ef95cf9aa34eec9f79e7612010ec13206214f0ff"],
    "christianopel":[1,"50cfb3871646074c71ad84a037dd19be869e691b9e0f8700c7aed7a3f04f8d60"],
    "vittsjo":[1,"68994c76b0e6ff538ce912d4f5514dde2697a173d384308b0eb39f1f06ea9745"],
    "gdov":[1,"39a2cddd71ac31eb8b7f3d5db787278953802097131e7453ef420a34298bd49b"],
    "riga":[1,"aa92bd523cf8140aedd3f2072b220c8cd873c80bc1dae702f4d1490a4c30ed54"],
    "wallhof":[1,"1f57adb3fd4eff8b20f14954fce18d465af065fd67a464f56ad446d6f2441a0f"],
    "mewe":[1,"bfe2c6d1457384ddad95a0006d7d758aa3726d1d5da635ddb99a533a1abf7228"],
    "dirschau":[1,"1d3f26127f6eb125a0d62833c241630469facee7e8631ab837cd119054b2dbfe"],
    "stuhm":[1,"b76e200927e808a7e08d2c7b50b52e121926cd76bdd2ed7e9218d5910dbaf26e"],
    "gollnow":[1,"189cf991f726132da07af83a01fc238b1881818f8146597a774382dcb9681ae7"],
    "greifenhagen":[1,"0dca6a7c377316fafe8c1648acaf211e3125bcf520bf0609dda0305bf8b83e31"],
    "frankfurt":[1,"54fee45a09a19835034d7fb8ba2da08fab3e2656c6b7d24324aba8d3d2a4bf8a"],
    "burgstall":[1,"95f4ced8a4b18d795e57aacfdf41e366e234bbef32bf71d118c1d30681b7e9e5"],
    "werben":[0,"9bff78da37ea3dd9053b2c21a73bb354c2cfc8efe76be30075f32c7656f48177"],
    "breitenfeld":[1,"3ab07897156aa61ffeef56b7c7e188a4d8dd366f61e8ff1aaad629b9ea16e481"],
    "wurzburg":[1,"fc33f0c1c24fe1d585138722e7484615a4ac6943ac4c5c6dbc52d8760b501911"],
    "oppenheim":[1,"3869d4e00a0510183f3ff3445e9c315b4e19dfdddfab7d8497d713c7cda87b9e"],
    "lech":[1,"23bb13850b6e5d3af5647b04e7541dbfec390f95d3eabd54fc41b3dc4fbb135e"],
    "freystadt":[1,"b9210a95461ff76b812ec7b5a17ed42409795a44de4ec1b5db0b5d9707ff0129"],
    "alteveste":[1,"02d939e4e3581b2b38fa2e42abf2d90b0c40888e340ab838102609ed2d0ff6b7"],
    "lutzen":[1,"c5dc2e9acb68a4cf0c526c69985c28585f8dec333d26fe7404d6000974223f1d"],
  },
  sobieski:{
    "beresteczko":[1,"62e7c74c1768b2431d7f82419f72c72b27cc7910b3be8b851afa9cad928a1f1a"],
    "warsaw":[1,"afb3a423967dcd8498e58ed57a0b6ce29968ebf44a4931aa4bb771d6d9d95ffa"],
    "slobodyszcza":[1,"f2a92882b76f9deb106c0068aa9d116bbce02d7a3ba53209ecd6b9578236bb77"],
    "cudnow":[1,"3ebfbfacd695d31fd5d2948bb21e11a9f1c0f4d39463c6ecfebefda22b85b478"],
    "podhajce":[1,"68a69ffe450676571d82580f65edef6cd4b4267d49472bcfe4cc76722f64e65e"],
    "podhajceNight":[1,"ed6e54b92158a833f7de8480f4225bddb78856dbd6e23cca20d83a2b236839ad"],
    "braclaw":[1,"efa37d180f4ee4b74df34a45401ef9438c7cf824b5e88d325a811ea635edb1a0"],
    "kalnik":[1,"157070028b21b289386d02ada24bb98f3c5d9518d9faa137bc42db25c85a7b7b"],
    "niemirow":[1,"29eae44bb14fd6127f01a09aa61bd00cdbe5faa932f4c6047577c3624b1f4e51"],
    "komarno":[1,"fbb55723e0b5f007e4167f32c3366b6210248ccc7e6c4f758e3a7596fab608e0"],
    "kalusz":[1,"b3d9bf9bc9085cad2aabc8a8f6bf8dabcd43cd5e72c9456af6d72e410b50ed20"],
    "chocim":[1,"20e24fb9dce00e83aae5ae56e52e017f33ac11510a5d1357d4c371701bacdbed"],
    "chocimBridge":[1,"8be4e60b184bd9c7b2349fe7c0548be7bfb86c6dc64204921cbbc917d7787501"],
    "bar":[1,"50ff0ec636978982d447a9b07eb11efde49cb2dcca920e96e823c665462ff0aa"],
    "leopol":[1,"198f8f51a53aea4731287f1cb884828a0faf51960b709ad4ab0c555da22f5c9a"],
    "trembowla":[1,"56836d857539595a33f566375fb49a20b5ec9e64b4751e3e17a03e52323d5a18"],
    "zurawno":[1,"9442b6c0539ee6369d431972c39215c951aca41f35cd4a339ef4501e9332b6ee"],
    "zurawnoRiver":[1,"3ff7b874e371a9f8cade7123ca282301bcd3a376571b73859fa89518daf54adf"],
    "nussdorf":[1,"001982f8b434d7ffc6daa8d7296e78346e3b21fce04d698628935f8935712995"],
    "vienna":[1,"1cd68d0eaab8d3794aeb77bf0d6e1a535a6c4e80f36ff8bf14871c958ad70cc3"],
    "parkanyFirst":[1,"7f183d9dac023f66b9be5f7585f94df82031e6612b6a0f3e3e6178ce56019942"],
    "parkany":[1,"76efd3bfe5b646247315c678a485c56aca6fb6d91d58bfebb62963d5167e4f5c"],
    "esztergom":[1,"440885c9401ca7c42892a764e10f5709c47edea92e171357d7a1ec4fad08cb39"],
    "szecseny":[1,"d39a0144f501759f86bb923f290ebd613b49618bad85cce00844aad231d298fd"],
    "jazlowiec":[1,"f3d558289757e0107a2d363ccd566c29b3a0de9bfd59e389f004392d9576ce32"],
    "steppe":[1,"4eff3219ae109d76107e7f00d7a41ca26f1be7a71a0caea0c2c3491a6e594a7b"],
    "pererita":[1,"bdb8e32b814ddfef03ab9c7e8f7a36b9f6311abd333ed0acdead7f5c956b05ba"],
  },
  bayinnaung:{
    "peguRiver":[1,"982a6af24d112f290620897d8c5d3e8a195fc9be9a49b4f2c65cdaece8a799bf"],
    "naungyo":[1,"ac46bdfbc2391a21bb67c03785aa0cf28c5af37c798323938d9bbeec551d1804"],
    "martaban":[1,"961be53eb26fe816f03c5cb3d9460e64364a86363e14258b3ce8465541fb029b"],
    "promeNorth":[1,"ad44d455f066a7fbea8cf475569bad11f01771e3dd7f706c9d4398d992c489a7"],
    "padaung":[1,"3f807ab8b06655a0461b7b8a3bf88c79d1e035ee4f2bc77cadce263e15fa5ee5"],
    "sevenLords":[1,"f494192e6c1a29de3d1ba2cac2a190aac3e16f4c142481323f59131a1dfcb872"],
    "mrohaung":[1,"c9b05a485828c9a08632f07ad3fc64b5dbe97e0e97c94475d1208125bba1aafe"],
    "yazathein":[1,"e16257dcd2a9ea09fc234f1d92b93d37a5d0f4417d98fa9448ac47ad2bdc0dfb"],
    "lakeElephant":[1,"8caecd1d7734039184045f964063719829d9cb1dc0165e31d597605175bd193c"],
    "delta":[1,"96e266a835eae28669320cad270d3c303b45e91b538f7a232961c9a5bb4a58ed"],
    "taungoo":[1,"dbb5ff0aa6b52496cbc1acc6720bb19d4233fe726ccd7bacd0cead324441181a"],
    "prome":[1,"cf0f36c5b367d433a7b8821aaaf31a814f547957aa0cea4d388a3d85fd34bbab"],
    "duel":[1,"d61c5556316b57ad4b7959b4c6ef13949352c22f38ab8d57fda3ef2a0aec2619"],
    "lowTide":[1,"59ef57f09e3056f48c773a41292750d3a4195bee07359d6cd44f96e38ff531a0"],
    "ava":[1,"341b5ef698114a1476fc7de57d9acb0b7c83cc7b9d9dfb632c0b1a19d7a8554d"],
    "hsipaw":[1,"ec7d37b5aab3c0d9d8b37ef698c86abd2cd96b08b19db1e26dfd4d09705c616b"],
    "snowPass":[1,"1970c676d3f151a459a813b65e5e2c65a3ab37f79a7b6f90ee0ec597997283b6"],
    "chiangmai":[1,"ccd5b26604b732f4cdcd014176c1b4a07c2c563af6c0d1d16779584dc69588b5"],
    "salween":[1,"d39db7642e29c7aca1b6471039a1ce0a844fd6de3f6cdcad0310cd7f1ebe3620"],
    "kamphaeng":[1,"0a157c20aadff01b6ba83e92a582475d5f3afa2359684b39495d2ffc61b979f2"],
    "phitsanulok":[1,"fed1f089119602cb9d26447aee1925704dba0321f0dfb77a51ece39f227da08a"],
    "warBoats":[1,"f674c274276520934fe7f04e39fdf9075e7d50db8bfc356a8078cfa3d7182c82"],
    "longkali":[1,"2f3c5ca7dfe3edd9e5c9ea7a02c4af6e711cb66198e43407f055752060eedaba"],
    "dalla":[1,"13e96cac982f9069791592e2a16503e7c07e240362023d15983cf1f54d74be15"],
    "mound":[1,"570ee6d0bfebc687373e591509c3c97dbab3ecff4f54ad7cb683793dacf6ed6a"],
    "bends":[1,"3724eff1cdeeeb9cb2fb47f322feca207053032ca0c67012b1ccbe61b8c5177e"],
    "openGate":[1,"2371a47a3d7037ad9020d808798a1faf3121a836f9afe2c650f08e3d020e610b"],
    "mekong":[1,"f71e5e4098feca0cb9dc54428a9594a93c329483125924e49134a7862e8e4f68"],
    "lastSnow":[1,"15965c2ace02ecba9042c65f53b39a44ee8ac410b8d9706afc74fedba1b1c992"],
  },
  ieyasu:{
    "otaka":[0,"ba30b2f8a0e784619cd21753b0fbbc2d2a694087cae8f5088e3e5c573ba752a7"],
    "fortRaid":[0,"666439ae42c8f54cfa4006d175d6964d2111ccf9895172ce7e6f9b53a043a838"],
    "mikawa":[0,"018a9b4c172f01820785b3c56abd591ed194999f2083fd36a9dfe20c7b937659"],
    "kakegawa":[0,"0bcb4bae2140c06627c4844908e5d2a67b70f1bdc80375027ba6832da288eac5"],
    "ane":[0,"09691f52aa1b8e2f1f99162c46c0b2213abb6c23066888f13f263c30168e5983"],
    "retreat":[0,"a862450725e6872477a81e6a82206d2ef6d25fa735a8cbc2aa5f7f364a1e30f6"],
    "nagashino":[0,"7cbaf99f81baae6682a9b5c12a33505b213fd56bde48121a01c8561c96dbb568"],
    "siege":[0,"3f31ac5655bba7743e4928865cb752bb493d18af0a252f7bceff161afdb3ffc5"],
    "iga":[0,"aac932c5be27a6fd638311b3f8e6f02c4a3699ac88ab850dc93a4afac1abb90c"],
    "nagakute":[0,"bd6366c523960a632d8c5924c11377df49cb09f60adb631da62a6160e805272b"],
    "sekigahara":[0,"8c673353fde55f4393ab9f4fad6cbd532069961d719cc9632ff908531ef03e43"],
    "winter":[0,"7bb045a045b8eb70918ed9941051323e16dae8a65790f2daffe4ffca09092ba4"],
    "summer":[0,"b12b13ec24f5b4ed03f7bc87958a884ea5031587fbb709d60921aefa88b92457"],
  },
};

test('이전 완독 저장 · 109전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained,Object.keys(records),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {baibars:5,gustav:11,sobieski:28,bayinnaung:6,ieyasu:8}[book.id],book.id);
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
  assert.equal(added,58);
});

test('구판 109전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,109);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'baibars/arsuf':[['infantry-1','infantry-2'],'confuse','곡괭이'],
    'gustav/lech':[['musket-1','musket-2'],'confuse','연기'],
    'sobieski/chocim':[['infantry-1','infantry-2'],'confuse','진눈깨비'],
    'bayinnaung/naungyo':[['infantry-1','infantry-2'],'confuse','뗏목'],
    'ieyasu/nagashino':[['cavalry-1','cavalry-2'],'weaken','울타리',0.9],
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
  assert.equal(added.length,19);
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
    baibars:['aidekinBB','atabegBB','nafisBB','abdzahirBB','khadirBB','hannaBB','isaBB'],
    gustav:['skytteGA','gyllenGA','sadlerGA','fabriciusGA'],
    sobieski:['orchowskiSO','jonasSO','starhemSO','sirkoSO'],
    bayinnaung:['tihathuBN','mobyeBN','nawadeBN','sithuBN'],
    ieyasu:['hirateN','okudaira']
  };
  for(const [key,data] of fields){
    const party=roster(data);
    for(const who of out[key.split('/')[0]])assert.ok(!party.includes(who),key+' '+who);
  }
  for(const [key,who] of [
    ['baibars/ainJalut','mansurBB'],['gustav/vittsjo','larssonGA'],['gustav/gaDuna','axelGA'],
    ['sobieski/soWarka','czarnieckiSO'],['sobieski/kalnik','hanenkoSO'],['sobieski/chocim','katskiSO'],
    ['bayinnaung/bnTimber','kamaniBN'],['bayinnaung/bnMartabanDitch','payuBN'],
    ['ieyasu/nagakute','iiN'],['ieyasu/sekigahara','kurodaN']
  ]){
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

test('즈바라시의 형, 고웡프의 적장, 몬트비의 내전과 출생일을 구분한다',()=>{
  const book=books[2];
  const scene=id=>book.steps.find(s=>s.id===id);
  const present=(id,who)=>{
    const d=scene(id).battle;
    return [...d.units,...d.muster.choose].some(u=>u.officer===who);
  };
  assert.equal(present('soZborow','marekSO'),false);
  assert.equal(present('beresteczko','marekSO'),true);
  assert.equal(present('soGolab','czarnieckiSO'),false);
  assert.match(scene('soGolab').battle.sideNames.rzecz,/스웨덴/);
  assert.match(scene('soMatwy').battle.sideNames.poland,/루보미르스키/);
  assert.match(eventInfo(book,scene('storm')).date,/8월 17일/);
  assert.match(eventInfo(book,scene('stavaBene')).date,/6월 17일/);
});
