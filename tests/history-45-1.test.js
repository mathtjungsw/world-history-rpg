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

const books=chronicles.slice(182,187);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('당시의 세는나이와 출생 연도 차를 같은 화면에서 구분한다',()=>{
  const age=(book,id)=>eventInfo(book,book.steps.find(s=>s.id===id)).age;
  assert.equal(age(books[2],'nurseNight'),'연 나이 15세 · 세는나이 16세');
  assert.equal(age(books[3],'hundredSong'),'연 나이 4세 · 세는나이 5세');
  assert.equal(age(books[3],'orientalCup'),'연 나이 10세 · 세는나이 11세');
  assert.equal(age(books[3],'threeArrows'),'연 나이 23세 · 세는나이 24세');
  assert.equal(age(books[3],'xingjiao'),'연 나이 41세 · 세는나이 42세');
  assert.equal(age(books[0],'redHat'),'7세');
  assert.match(age(books[4],'vanavasi'),/게임상 가정/);
});

test('183~187편의 76전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['ismail','shershah','tuobatao','licunxu','rajendra']);
  assert.equal(fields.size,76);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[22,26,24,34,26]);
  assert.deepEqual(books.map(b=>fights(b).length),[15,14,14,24,9]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    [],[],[],[],['vanavasi','kandalur']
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
    assert.equal(general.length,{ismail:22,shershah:26,tuobatao:24,licunxu:34,rajendra:26}[book.id],book.id);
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


// 4.5단계 기준판 2b3a21d4의 본편 77전의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  ismail:{
    mantash:[1, "f613fffe379afb2152ccf40eac369684d208ea6cd7dd1e780820938fa2a5ba4d"],
    kurFord:[1, "784f4b63d124d4e09f57478431d3e9c29cc7bd9591ea55427b4e4b909f3489d4"],
    jabani:[1, "64bb20d075b2d3106b9f0e19ed8d141b972ca35aa5c305615600eb65c516b5af"],
    baku:[1, "28ba7dfb05c3844aa0f0f1aa4a1028ef40080b2896608ae8a2042f09f5dfa6cb"],
    sharur:[1, "0c4fb4f7c81619972a23f529e33f11984300ffe15a622dc4472b95dd73e06ac4"],
    almaQulaq:[1, "ef6da85db77e0d164f4ac0a780a31ae47f2729d4d7ef3c4784134bb98ffe6e88"],
    gulkhandan:[1, "dac1c7291a9c7386e76360e399ccc72456c439f61199ab4cd2954863d25a9e10"],
    firuzkuh:[1, "e7ebd12504415eeb6406c2963c00cbbc51d1e008da6e88799aa838310f3b8edb"],
    usta:[1, "c7ba2fdf16e9db4a21505b3c2564afa8fe6c89a7e3348d3886e34faeed300841"],
    yazd:[1, "7e4cd9e9bd8cfe11e890989df725d1ca30d647db478acace359af1236a37e298"],
    kharput:[1, "527bb8840da9ae5bc5f867edcef3bf6f115d00d3cc62e333ac77882808795dec"],
    darband:[1, "2480a65b066bd9c94c64efaea58914534e0e4a06b0fcc3d07b5da5717e40676c"],
    mervGate:[1, "9e805caeab9e2105532114b02a1f91b172e66ec5f4e8a653714c647e9be047f9"],
    mahmudi:[1, "0222d2f0cf43733be29c8a4636b8e8f4d9508d28c1dff67f678e43a4032be8a8"],
    chaldiran:[1, "28e13b2cc03cc7f228892c5a115f41e2e64a5281bd391f6205b31fb23e0b01d2"]
  },
  shershah:{
    groveVillage:[1, "21586b4d802aafbea6d2e8ea7a3cae6274e0efc1fe72fd92f31a815cfa9e0851"],
    kutbBengal:[1, "7d881e715a46a4c241baf28997f2de34aafc77bb43cac5ad9284e6c8e3357af2"],
    surajgarh:[1, "e7f437bcceecdc13bb71dfeb45956d00c88876f1f2bdd4d12b939fa970f4502b"],
    garhiPass:[1, "7f6c87a77d41abc6f34b95bbe97d60e9d521ec9269289b1a8f3049df57ca7c8e"],
    rohtasGate:[1, "360fa0cfc52a4fd6523284f04e2053bca5a208b33831a5895fdccd0611699be2"],
    banaras:[1, "ee2b2f06dfa6e794fa2c50684bc1c9b740ffab8dea1b2d7b295ddd302bcd08e4"],
    jaunpur:[1, "fa1fecafebbc7d6af5a3e9366fd8ab4647a009a19aacefa0e3cb8e001595c919"],
    chausa:[1, "5400e72401de24d6287f25ee4f76246d6f8e5008b448d3e668158806a82fcf65"],
    convoy:[1, "540af085bb2cfa2e0ee606a8a2a419fc5504ddc5c6b65ce4a2eabe7563b66247"],
    bilgram:[1, "cdf2d2ec4471b6573b7ca641bd8379e9d0c25a95ed5480f198fa0c3c69c1ab29"],
    gakkhar:[1, "492c17a0a1b0483f3809f89cdc581964196eeb5484aaafa5aa7ec15798b71912"],
    raisin:[1, "4fe7c036120d2cd0a6778c7f9734b46bbad5d983c394534b4cf9a665df06071f"],
    samel:[1, "f458e02df707fb3a27134fa642786ba0610c6797632a22855174897fe628b26b"],
    kalinjar:[1, "8aad6cbba838276fc94ba2de351408ebf1b12e7f7f85d8e3bd281c120cd00a9d"]
  },
  tuobatao:{
    yunzhong:[1, "9bcd97f6dc2ea3d8c16b6890a222d7e848b9f4ff7682c13535dca2ccefce4070"],
    solstice:[1, "7915c77cc546a169b9c54731c96bd6775b4f0ad82b118ecbb943edc0679a7d09"],
    tongwan:[1, "2a562fbdfc63818a2ad9bbaae761e6a9913dabe3561609021314953762fe0e84"],
    lishui:[1, "e28fa332080a099d74e3c7b58cd050ec55ee097851f93ee76ad291fd7b4a0168"],
    chungu:[1, "de72596ee82df3bc0a4a8d9dfe22cf8bfed43a9f2467b5f3f5a8edd7b6176afd"],
    helong:[1, "75f0f9720f940ad03fea9c9860925b051174278d1b5a83d44b8d5fdf8faf6b78"],
    hugu:[1, "4b805ffcb4219160055dadad82abd08a25a65226beab1221f4ff1031515c625f"],
    bailong:[1, "9f2c38634fc1845e10f8505fa94e586782b7c6e9203dca1c17fb5bd47aead88c"],
    guzang:[1, "c1d7114d5e3d4788351e2eec877ea6f6099111dbbd66cdd47fceea16c0628788"],
    egen:[1, "5766794d6b46b95ee732751cc3e72f727fdd2a029881536d97eb8875af45ed67"],
    fenqu:[1, "28d273bca45f8e94a6747e7decf184595eb81b194d025e8c1410bc03c2ac14a6"],
    xuanhu:[1, "1b03caf3f92a288198e324b7333a809b8352dc3dcf19c49588ac66351ab361f9"],
    huatai:[1, "bec92698393ca9393c5bef1e3139dc82b31f0edf7373c9b6b59205a9a3486dd7"],
    xuyi:[1, "0ea3f2347e5e474c5c2d8e2ce1e53ac5ad696faca3eb963f29e26c4fa8c54536"]
  },
  licunxu:{
    sanchui:[1, "26feccea180f191d52d4b393f8b775df60308ffcf4c21bbba1ab54296fca65ef"],
    baixiang:[1, "0ec27c5bdd2e1092cbc3bd16faace3ce49c66946be0b4438bbc215993474e3a5"],
    weizhou:[1, "f9e3a8bf985056b38cf1c9b4f4467fbdeaa0752bf8005b466ebbc57a52477ab3"],
    pingyang:[1, "2a2d1246db859f0b33da45c6ec4e51d572d8464512844352d3b8ecdc0eb9d860"],
    youzhou:[1, "f748bb533631246ccbe213b30d08fb5b5f9d6122f0c57a7bb9b3aa9f85e6a634"],
    weixian:[1, "6c551991038916eb207d71b12d267dee9ceec623670b37f7a058f3b6eb676540"],
    qingping:[1, "e74108e2b5fe75c1ac1c971e0c7db0927bd8f766493f98420cd71fa27c1cfdf8"],
    yuancheng:[1, "1301d0484b70a47beb187c8e2252aef94d51a25d24493f675bc22cf1874bb50a"],
    liyang:[1, "572fb2a2e77ac647e0d81abfdf394b7a864a89eca62ababa59693382658ae687"],
    yangliu:[1, "b13bad039f24e0779961b48eda421b5e3a9489069ff47711f990137e288e616a"],
    midriver:[1, "8874d12f8a50b7e28712e344e342cffe8a8c794fc93f892cfd8e8658781cd4f7"],
    dikeRing:[1, "30e2518e6f80b4c501766e0efc804f83191757f1cee885573e8a8adde46354d3"],
    huliu:[1, "b7299e880072fd5e87f92873277c5e2dba82f4520f90a7216b534f9e037dda4e"],
    desheng:[1, "7db872cdfbea235d4782c60a654b77089ad328c719dd88d491aa2ce85628dee6"],
    panzhang:[1, "05c915e6f7abc51e92c97319870e5614834977141a557b799c3eb7e301fcc77c"],
    henan:[1, "5106188fe260bf208429613560e38ab6c30248e69cb1ef2702f0b2a0211c3cb0"],
    qicheng:[1, "4cf2ebfee24e8f0573df4a2dd6fda246099badf20e269603e3f2a22de0ce50ed"],
    zhenzhou:[1, "47af6b9634fb708f4982d3f4fdd9bf52efc116ae4aac9c15a2d5727e918b79a1"],
    xincheng:[1, "1f8008385940c6846a3c64262d93cd1239b97cc60e496b2fe75538a6ca82b9c8"],
    wangdu:[1, "d8c305b0c8a5ff2f4fd0a11d5e9dffbf56d762bc64831e06b81912bad2550d6e"],
    yangliuDitch:[1, "4ef4f3c608e8e40d677beacc64e8d8dcb2be5ec421835d5d100013ad4de2646d"],
    zhongdu:[1, "c030c043e032cbebbb07f761e9fb8a86130c4ecf1db4135661cdb9248f08db7d"],
    xingjiao:[1, "f1900875d270a60f3b201c2b43bb82b08dbe6ffcf27e6c50e2a663a3cc4c5ae3"]
  },
  rajendra:{
    tuluva:[1, "f6a605f975633bef8a66f6dde9834c31239f59db50fdf02c3b8c314fe0064626"],
    iditurai:[1, "2219aceead761d5e703f54448241f4e021508ef566ca09d7830a80fba4383d4e"],
    vanavasi:[1, "7969d327fc7e0cc40799d1cff441f11c58cf8a7ac1566687dbf8e41a32c40ffe"],
    kollipakkai:[1, "c55b9861a56dc5f0cf38720e9d974cb176e162dfd443ee5d10c93674936ff9ff"],
    mannai:[1, "1addfaca9866094ea6e0fe8a14a08cb747934f03ff8c95167e4c7ec22340eddd"],
    donur:[1, "c162a643ee2ef9900abba21d2c75cb95a1e246d295fe19b82b895818618e7067"],
    pandya:[1, "a523120045180065460a02c946885c417f10c8e13e7150018c665fed291bd825"],
    kerala:[1, "0c0e60177bcae4eb6c48435c3e7ef639c623ccfef94ff33d69fd6d0e6a3aed28"],
    kandalur:[1, "8b0a8946ba10cfcbf8afe0f51a6a7686e44d2384ada0111fb352adb17e6deddb"],
    musangi:[1, "274052901b68b8e06a28d1ddfdb0866de45a505d7059d019d202ce4e38028a9c"],
    odda:[1, "2091190012099447dd7dbfb0c93495f55355ed4c0817f113ea83bd537d3913f2"]
  }
};

test('이전 완독 저장 · 77전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained,Object.keys(records),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {ismail:0,shershah:0,tuobatao:0,licunxu:1,rajendra:0}[book.id],book.id);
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
  assert.equal(added,1);
});

test('구판 77전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,77);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'ismail/mahmudi':[['cavalry-3','cavalry-4'],'confuse','아미르 베그'],
    'shershah/bilgram':[['cannon-1','cannon-2'],'confuse','짐수레'],
    'tuobatao/fenqu':[['archer-1','archer-2'],'weaken','북풍',0.9],
    'licunxu/sanchui':[['archer-1','archer-2'],'confuse','안개'],
    'rajendra/musangi':[['spear-1','spear-2'],'confuse','엄니'],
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

test('직접 지휘가 불분명한 바나바시와 칸달루르은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});


test('복양은 성벽을 넘어갈 수 없고 남문 세 칸을 통해 큰길에 닿는다',()=>{
  const data=fields.get('licunxu/puyang');
  const state=createBattle(data,officers);
  const hero=getUnit(state,data.focus);
  const width=state.rows[0].length;
  const {walls,passages}=state.siege;
  assert.equal(walls.length,21);
  const gates=passages.flatMap(p=>p.cells);
  assert.deepEqual(gates,[[5,4],[6,4],[7,4]]);
  for(const i of walls)assert.equal(canEnter(state,hero,{x:i%width,y:Math.floor(i/width)}),false);
  for(const [x,y] of gates)assert.equal(canEnter(state,hero,{x,y}),true);
  assert.deepEqual(data.win,[{type:'reach',unit:'licunxu',cells:[[5,2],[6,2],[7,2]]}]);
  const book=books[3],i=book.steps.findIndex(s=>s.id==='puyang');
  assert.equal(book.steps[i-1].id,'emptyPlace');
  assert.equal(book.steps[i+1].id,'desheng');
});

test('동행이 불확실한 고정 부대와 후보를 구분하고 실명이 확인된 자리만 복원한다',()=>{
  const roster=id=>{
    const d=fields.get(id);
    return [...d.units,...d.muster.choose].map(u=>u.officer);
  };
  assert.ok(roster('ismail/mahmudi').includes('amirBegIS'));
  assert.ok(roster('ismail/kharput').includes('ismailRelief_amirBegIS'));
  assert.ok(roster('shershah/chausa').includes('shujaatSS'));
  assert.ok(roster('shershah/surajgarh').includes('shershahRelief_shujaatSS'));
  assert.ok(roster('tuobatao/fenqu').includes('cuihaoTW'));
  assert.ok(roster('tuobatao/helong').includes('tuobataoRelief_tuobajianTW'));
  assert.ok(roster('licunxu/desheng').includes('jianjiLX'));
  assert.ok(roster('licunxu/puyang').includes('licunxuRelief_sizhaoLX'));
  assert.ok(roster('rajendra/mannai').includes('chandranRJ'));
  assert.ok(roster('rajendra/odda').includes('rajendraRelief_kulutaRJ'));
  assert.equal(getUnit(createBattle(fields.get('rajendra/odda'),officers),'rajendraRelief_kulutaRJ').name,'산길 수비장');
  const phase=fields.get('rajendra/odda').turns.find(t=>t.turn===8);
  assert.ok(phase.effects.some(e=>e.units?.includes('rajendraRelief_kulutaRJ')));
  const seen=new Set();
  for(const {id,book} of relief.filter(r=>books.some(b=>b.id===r.book))){
    assert.ok([...fields.keys()].some(k=>k.startsWith(book+'/')&&roster(k).includes(id)),id);
    const bytes=drawPortrait(id,'han').toRGBA();
    const key=createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(key),id);
    seen.add(key);
  }
});
