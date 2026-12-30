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
import { startEvents } from '../src/battle/events.js';
import { endTurn } from '../src/battle/actions.js';
import { createHash } from 'node:crypto';
import { relief } from '../data/campaigns/relief.js';
import { drawPortrait } from '../src/art/portraits.js';
import { siteFor } from '../data/history/sites.js';

import { stageLines } from '../data/history/staging.js';
const books=chronicles.slice(207,212);

const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('208~212편의 93전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['alooma','kaloyan','afonso','ranjit','bela']);
  assert.equal(fields.size,93);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[25,18,21,25,24]);
  assert.deepEqual(books.map(b=>fights(b).length),[24,10,17,30,12]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ['ahanama','kerawa','kusuri','kirsila','ikrima'],['relief'],['moura'],[],['rakos','lajta','morva']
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
    assert.equal(general.length,{alooma:25,kaloyan:18,afonso:21,ranjit:25,bela:24}[book.id],book.id);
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


// 4.5단계 5묶음 배포판 7e4d3c10의 본편 89전의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  alooma:{
    thicket:[1, "eede40d3c0528473709ee5e4b95982e28b04cb450f25ac2ceffda32de54774f9"],
    maya:[1, "f5a189b00f1a4ca5e64a819c410fa0c75c7f86f94427a1599d33e29189a660b4"],
    sansana:[1, "19b80747a8968161ca45afb9bdc078be663d6e5bf032af7a2778e26e43000684"],
    yamta:[1, "926ef6343e2f01d5100f9f013bfa6e0b77fc7e8bed93eaeec02d57543d68dbd4"],
    amsaka:[1, "9aa2320fda2768f96a18bc3decc601b947ff5b6914089b43c79b7c20ea198e39"],
    majia:[1, "286f587b32a7ed814fdb0b8518414a093317fffcebbfb17c3cf0f877a11f95f9"],
    gaiawa:[1, "3ec7639fcf7d2c483daf90ef0bc2057c4b69f4e3f5550a334fb2ebf07dac75b6"],
    bitukur:[1, "3614de971bdb34979d019b4ee598e80f5b7397aa720ad5e6c0063712896c51ab"],
    siktala:[1, "f913f7070ff5940e119b3940249dee9c4fb20145318ae86f129d9dbc11999510"],
    dankir:[1, "4fa4ae21947fcdf90b37c2974bb834293de4668fdf6a1df3bc08a4fb1290f799"],
    ahanama:[1, "c75c6e31906def6d154071a2fe646cbaec636c31cf12007f0897d43acaaff769"],
    kerawa:[1, "711e41202d040393454b4f9c0c7af43e5195c0b65eec4c8455de9892fb379434"],
    mawa:[1, "5448da1065cff8dc5e9fbfe726e96183a0b61fe3519479bae0d2cbcf9f0010e7"],
    agham:[1, "ecd8658fc8f299696bc3cb029e2b313faf7e2043a81e7e60787b7f71887bf8d4"],
    bani:[1, "2ee79271a20bf8275fbc773c5c6d35795ed0ea8abf2427c69fd30a262f395b91"],
    ngajim:[1, "986da5df2a1b867d2c2e853d6a9a7f9115a45af9469f2168af38d1399a25a429"],
    kusuri:[1, "5a6964fadf8d33cb78b92f8605f497273edd83f744998e82937f29bb010f09a7"],
    sabal:[1, "375fbab5cd5d16fae2e37b7ea379ba38f094f501a73a54fed6c65cd2869ebf19"],
    kirsila:[1, "811e2cd7d398362d7bf3707c5bc2110d3359c43447a4ff8ec35896ad9c7d64db"],
    tusu:[1, "54e34eacbfc3433c634ebf701006036f0f8fae471b73c26c5bcc5e072b709b44"],
    aghafi:[1, "c5e167f167135ba23150b893b5e02c40962a0aa5b4d7f9a64e5072c70e27c25f"],
    sima:[1, "a59c5cf48e0103bc7963a5d21afd92f637d5b65dcc1bd9c06c096590bac35624"],
    kewal:[1, "a9986f832867c099d5a35b2b11aa86de5d957208b6e4f82f7c9543213ed7cc3e"],
    ikrima:[1, "8725831d7e91e2eb27428b70bb56fbe17c014fbb53dca141c8e6f568c2e1a380"],
    delih:[1, "64fb27701c478f2aa18a069042fce6e42b70743f911b043d3a67e327861d041b"],
    gharkuwa:[1, "fd432ae71ee8e0f7639cb503f4a4a7a49a3c84856c9499e8d05021ebdb07a945"],
    milimilih:[1, "067483d1489c7a764a662a2caddfc18ec2c06194dc1cd2c8e8a65908e5d8a80d"],
    kenaniyya:[1, "af5ff42a0f736c43eeedb91d1a11948a7ecda8095626bbc01fbefbe3ef52f0b2"]
  },
  kaloyan:{
    constantia:[1, "ed34bef067b1d9fdff5aed4e6ab0f5713c4a74e69824f4fa51d1d899566891c9"],
    varna:[1, "fe97c11272bb49b60ddfa2cbed41c3f56f1b71d9968cfa1bf8f33d0cc9ed0a6f"],
    orestias:[1, "1d6d1324fdfcaf7e3eb554388a8b8bfbad5a9b779e0a858eb5c6bfc8af617366"],
    serres:[1, "17c4c1289072981bbd6eb7daaa77d0fac66a7172638d4475dfbb5742a6145f66"],
    relief:[1, "3e1f99875f98e07bc6f46a061a5219e81c518e32b0dba7b099da0240872d8790"],
    philippopolis:[1, "66999e33610586d3cb75cf2fa66233c787414a2699fe5d14fdfef7b4d3612f4a"],
    apros:[1, "5585f87f8f329234031b6c9a444da8f0efb73995ec4a7a9b86f953170107a11e"],
    herakleia:[1, "1d09721180068dc99211b9a3d3f8916b294798d0c55dda52e8d1b298a830ace8"],
    didymo:[1, "e10efa85b3188cb8fd7bd79018bc683f65876ad0d55ff1877e8c0f9df93205ab"],
    breach:[1, "a8194320ebe7bc403a6dbf1fbbb4bad66bd438b71b11ab56ed675d34a0167db0"],
    engines:[1, "a903d99dc575fc1f61134c7c58ccd40ea1eaddf7cd14ea5ea8687c7eb497166f"]
  },
  afonso:{
    sanmamede:[1, "bf481385bde4cc9406fcd423b71ee384672be4c99791d7194830d3dad7d08e58"],
    seia:[1, "1163bf600f7841d5d705de7ccf64d48dc3790b030b929674580986b8b7ce5436"],
    cerneja:[1, "321d8275498363e8fd8876eddc106ffc491464a3996360da00f9b66ae9b498fd"],
    ourique:[1, "326f6fc0f0c523e3a900b8ce305d8622ce8272a36fc8f7ce09742b4bb3b98fc7"],
    allariz:[1, "4d69fdc7045bd81070767c3dba1ff7edbe51d700e39a0b9c7e0f3f4b3553cc5c"],
    valdevez:[1, "bd76c7847e557cb6c0594cc416667fc971c420a46ec0dd147f2b83a0f7ad8d92"],
    trancoso:[1, "8f07ee05b169667270793a8c9a03c7375a10b8948d93ac3a5374a7c177d8b342"],
    vineyard:[1, "baed9ac9487fb874955075b9b311c60e1bee010352389c96fd015f4260f7f2cc"],
    santarem:[1, "fa503df485e5aea88c5cf4ea5d8f67e030825db5131ace118f954eaa9b2f0426"],
    lisboa:[1, "0a349bbdd58ad87d6f11647222d5c601db8ba87c1eb019de44e2386ced0fa0c1"],
    sixty:[1, "79708f53d0dd21fb13209d94077c1f5334f4f390894965304a881ae5b0d2f72e"],
    alcacer:[1, "808ceb2eb127d957ca8b02050f9e121bc270b3eda43cc7f275a2d9d15d12580c"],
    campo:[1, "0c88ac4e7d3681b640f1cacb1b35903df042d89439bd098dddd02e7c5548dca7"],
    moura:[1, "dd412ad0fc587111b17d83aa2563b00e8970cedc1e30e98dfe4840a03cfa3287"],
    tui:[1, "9e8dfacbdf30b9cd564b1669253e978efeb58a4a05278f89dbbfcd6d7acf79d2"],
    badajoz:[1, "84c21c34f1bdd0bce13c7f5c2a9a8e827483aa0b6dae33854df8edad2033a639"]
  },
  ranjit:{
    miani:[1, "16b4087b7f296194a5829d308cec8b67bf35699c047945427a331b2b4b38309e"],
    lahore:[1, "21f00b72be966a687cbf0bafdc1d8944405db7923309e0983c90a7ee3a3f31a7"],
    batala:[1, "614aaba00432b139f9ae08f360e476844ca50be6e9668e673cc1ebcacd64d5e1"],
    akalgarh:[1, "64a80b9e1c87d059857457ea3a7d0e1b15f9896cd5967a8fc8513ffbe11009de"],
    gujrat:[1, "325d1bfaab245147ae32be5cf8df283131d901ef21e8c9bf199bc7c0765f47d9"],
    chiniot:[1, "6f805be670dbb1305e42239dd90a009cf966dfa821861aac3a1d664bf76e6fd1"],
    kasur:[1, "554a309860579ff18d358cbb6415560eb0e831113beafcac8542de9f8b1602d6"],
    amritsar:[1, "e16af071e14b0424f4f72d5243dc443cb1ec9a6add2e7cb0482aadcc9142c1d7"],
    jhang:[1, "ccbebdc1949891290c50ee85d500b507bcbc5fd7081600958dceafdd606dd363"],
    mansurpur:[1, "604f09b85071360cd38a4cd47e7e5892401eedafe4a0d4976404bad05b26eca2"],
    kasurfort:[1, "66e8ed1fef4a4aa892025a08d1bdb2442b221d4a1b4712eda91ce87fd1203f16"],
    naraingarh:[1, "b36c61b6b26020a923a9ee5e9985baeab28f4e47d32968874b3ba0e18f7ea3e8"],
    kangra:[1, "604bca08d3fc0629d68b3c00a560fe18084b54a35c324cab8c696e63d1099902"],
    sahiwal:[1, "809b6286382ac435ca8bb16a6ebe0239978b0c770e1d5e74329a650dfbc7ceb0"],
    multan:[1, "1d3485bc436c968c1287fd7215faad50eaad76e21b50220954382799950dc7f6"],
    daska:[1, "bf74015c3290450c0d064ab1975b1643e068e936908c59e28cea3885b3750d8c"],
    rajauri:[1, "33ee01715e4c5f195ce71f70f44bfb91fba0427139b94c5150818f8d7f7af15f"],
    tosha:[1, "78ff17c9fb760832eb8414f5a8a6dbd9261cc984a099571a97e33462d3a6cf62"],
    mankera:[1, "191ec434efb4a474e4140183eff8d71666e6b1970a90445c93a28fc15a35a626"],
    naushera:[1, "4ed7bf1e090c0d030f3b24cfb2dbe26f8404be156a440f4c5a904ae0fa75ea76"]
  },
  bela:{
    bodon:[1, "1053b5e207181853c3d908a8022846f4fc5d8d3678c17d3ace5085b3fef6e929"],
    halics:[1, "c0e5c5c02cf84c0baafd905c80960a8505c5c4b4591a35def0d9b44f879f6bd7"],
    luck:[1, "a9016c1a80b81d06206886633fd606fa3d5b43ba7a27674f29aa2bd923880c7f"],
    dniester:[1, "42662799294c8ace11e9db4781bfb35f4e8cc8f523e3fb46d2a979468bfd61e8"],
    jaroslav:[1, "4963e0038f8b361c741ec423d957a4856cf1848e41a12ec371e80c2978e86285"],
    rakos:[1, "9189cd323a135afae75e5a9270d6a9cb8246989bfe9c44d0cc770ab0c2b5df6e"],
    mohi:[1, "6aa2404efb1f8b950095d84a025da988f0b5b88e5adce33c4061b6cfb9a036fc"],
    sopron:[1, "5802d82238d6a25092e1b70b7611b1aa19a4ebcbaca47b29708662eb7e40189c"],
    lajta:[1, "114c8d1730b56bed39fc306f3e2a49aef4734575a36c1daae366735552928742"],
    krislo:[1, "c951a1142cc9b1a0babc8913b90033d1710e218ba52bb8cb2944495bd247cb73"],
    olmutz:[1, "72a5619189ba0e4e6c2ea1a2002e09c319a912d31066fbf5463bceb5e72c6c8b"],
    pettau:[1, "827d118b4847d3dfd7e56db9806ee8fc39981c42484f7850c193916f399b20f7"],
    morva:[1, "745a6cbfd6bb4c631acb93eda85cf3ef6fc0627fb562269d433d8d7a32ae4962"],
    vidin:[1, "4920a227eeded7b5c516dcf66df5b2b89b3640d614cfae87399667fe66946c1b"]
  }
};

test('이전 완독 저장 · 89전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained,Object.keys(records),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {alooma:1,kaloyan:0,afonso:2,ranjit:10,bela:1}[book.id],book.id);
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
      assert.ok(start>=0 && book.steps[start].id===({mamuka:'names',tide:'queen',gujratFirst:'coin',sujanpur:'condole',kasurAgain:'pond',doladhi:'guests',sialkot:'kalian',hoflein:'shine'}[id]??id) && book.steps[start-1].battle,id);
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
  assert.equal(added,14);
});

test('구판 89전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,89);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'alooma/milimilih':[['spear-1','spear-2'],'weaken','먼지',0.9],
    'kaloyan/didymo':[['archer-1','archer-2'],'confuse','투석기'],
    'afonso/lisboa':[['spear-1','spear-2'],'weaken','비탈',0.9],
    'ranjit/mankera':[['cavalry-1','cavalry-2'],'confuse','우물'],
    'bela/mohi':[['cavalry-1','cavalry-2'],'confuse','다리'],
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

test('현장 지휘 또는 교전 여부가 불분명한 열 곳은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});



test('새로 복원한 교전 14개와 실패한 두 차례 알카세르 포위를 순서대로 잇는다',()=>{
  const fresh={
    alooma:['mamuka'],afonso:['sails','tide'],
    ranjit:['jassarwal','dilawar','gujratFirst','sujanpur','bandFort','kasurAgain','doladhi','dipalpur','multanTown','sialkot'],
    bela:['hoflein']
  };
  for(const book of books){
    const added=fights(book).filter(s=>!old[book.id][s.id]);
    assert.deepEqual(added.map(s=>s.id),fresh[book.id]??[]);
    for(const {id,battle} of added){
      const line={by:book.id,text:'무슨 소식인가.'};
      stageLines(book.id,id,[line]);
      assert.equal(line.portraitAge,['mamuka','jassarwal','dilawar','hoflein'].includes(id)?'young':'adult',id);
      assert.equal(line.expression,'resolve',id);
      const state=createBattle(battle,officers),hero=getUnit(state,battle.focus);
      for(const goal of battle.win.filter(w=>w.type==='reach')){
        for(const [x,y] of goal.cells)assert.ok(canEnter(state,hero,{x,y}),id);
      }
    }
  }
  assert.equal(fields.get('afonso/sails').win[0].turn,6);
  assert.equal(fields.get('afonso/tide').win[0].type,'reach');
  assert.deepEqual(books[2].steps.filter(s=>['sails','tide','alcacer'].includes(s.id)).map(s=>s.history[0]),[1151,1157,1158]);
  assert.ok(fields.get('afonso/sails').siege && fields.get('afonso/tide').siege);
});

test('칼로얀은 1188년을 기준으로 가정하고 오늘날의 흔적을 찾는 다섯 장면에는 나이를 붙이지 않는다',()=>{
  assert.equal(books[1].years,'?~1207년');
  assert.equal(eventInfo(books[1],books[1].steps[0]).age,'20세 (게임상 가정)');
  for(const [i,id] of ['light','comb','today','today','today'].entries()){
    const scene=books[i].steps.find(s=>s.id===id);
    assert.equal(scene.history[0],null);
    assert.ok(!eventInfo(books[i],scene).age);
  }
});

test('지휘가 확인된 장수만 남고 같은 병종의 대역이 출전 후보와 고정 배치를 잇는다',()=>{
  const roster=id=>{
    const d=fields.get(id);
    return [...d.units,...d.muster.choose].map(u=>u.officer);
  };
  assert.ok(roster('alooma/delih').includes('harunBO'));
  assert.ok(roster('alooma/sabal').includes('aloomaRelief_harunBO'));
  assert.ok(roster('kaloyan/serres').includes('kaloyanRelief_shishmanKL'));
  assert.ok(roster('afonso/santarem').includes('mendoAF'));
  assert.ok(roster('afonso/lisboa').includes('afonsoRelief_mendoAF'));
  for(const id of ['doladhi','mansurpur'])assert.ok(roster('ranjit/'+id).includes('fatehRS'));
  assert.ok(roster('ranjit/multan').includes('nalwaRS'));
  assert.ok(roster('ranjit/kangra').includes('ranjitRelief_nalwaRS'));
  assert.ok(roster('bela/mohi').includes('kalmanBE'));
  assert.ok(roster('bela/mohi').includes('belaRelief_rolandBE'));
  const seen=new Set();
  for(const {id,book} of relief.filter(r=>books.some(b=>b.id===r.book))){
    assert.ok([...fields.keys()].some(k=>k.startsWith(book+'/')&&roster(k).includes(id)),id);
    const bytes=drawPortrait(id,'han').toRGBA();
    const key=createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(key),id);
    seen.add(key);
  }
  assert.equal(seen.size,67);
});
