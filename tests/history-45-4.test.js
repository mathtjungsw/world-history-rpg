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

const books=chronicles.slice(197,202);

const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('198~202편의 86전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['trinring','murongke','ghorid','sonniali','svyatoslav']);
  assert.equal(fields.size,86);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[26,27,30,28,25]);
  assert.deepEqual(books.map(b=>fights(b).length),[6,18,23,21,18]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ['wuhai','yanqi','yinshi'],[],['gardez','lahore'],['bara','djondjo','kunta'],[]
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
    assert.equal(general.length,{trinring:26,murongke:27,ghorid:30,sonniali:28,svyatoslav:25}[book.id],book.id);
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


// 4.5단계 3묶음 배포판 8aacf60c의 본편 91전의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  trinring:{
    wuhai:[1, "5053cb6caaeb30248ad2530f64b8e95c9ee368a03887010d8df133b7e6c65e21"],
    dafei:[1, "7ca2a1c84e9173e175dde05bfcb32cb2a3780b3be9edb00e84ce53e31b1e1130"],
    qinghai:[1, "d332c62a184966072e20dd0f7d28aca1571eefa366666ef94956619b731694a0"],
    songzhou:[1, "d74e5aa699628a0ed93ea1fe4a7865732f40e205cca9b8db0ba380205d6dffe0"],
    yanqi:[1, "84eb3098513f19d64ed0443f77db6fc70ee39ee333087cb837e6100ed2c17bd5"],
    yinshi:[1, "546fa023e3053ce792f8b5e97b0cdb292a80ab140c2b8b834cdb203e3a60b864"],
    lintao:[1, "3d496cffa99977b9b6cd45efd6c82cd3f47d8f3bdee54ff0ec3a5b46664ddbd5"],
    suluohan:[1, "f2b43f9079616577d997f88d53fdfd202b6612968ccb5dc890a75c804290760e"],
    tsongkha:[1, "af1787e370a3d03e8e439d2a99a49034d68a6c855df4e2cf6fae9611cb9cc89b"]
  },
  murongke:{
    jicheng:[1, "1f91a47454d7b6b2f0d342ba8a9385d24a1631edc8b5b7d0b83ef1a789cafd04"],
    sanzang:[1, "f744a48dfd77df463c32317651d4de9f294f0b648e7ff0ba780c754054ba5858"],
    biebu:[1, "0dbf0abf1aa58cb902661e1ae5e720bfbbd2d0804feb83b65cb73cd3e0dbe3ad"],
    pingguo:[1, "cf488eb44d8cfc9d92e176d79f9ddeb259d1f8e3118e06d298e32904b6afe3c1"],
    yuwen:[1, "c70fd3fa35c5a24469183a203a0a05b5c46689fb7a50bb18dfbe120f76019e6a"],
    nansu:[1, "9f1b0a9b66111902751f4a7c7225cbe08d6dd7543853bfc2b47cf0939daf3d25"],
    buyeo:[1, "2c044b695d2459817fbc012a3dab7a246b30ad3d1821ff2f4b1edf202acebf57"],
    ji:[1, "3ebfb34e41249331c81d531c16e7ac01277cd6f4aceb9fed40e2d7a6a9d3b384"],
    zhongshan:[1, "7e5d6b740801702896cc3238506d272d409a26f78f452f227f6fb6deba616c92"],
    liantai:[1, "57322f5e14e4ab3981378b5d1d839f3fa4d3c5af36c3abd4b62c3ea1469b3b70"],
    hutuo:[1, "79751a4c508b6e8bfc467af542e46a3711584ba7aa00d2380960c0809e78afcc"],
    wuji:[1, "6b20cc243cfa5b2e98c4c8846c830141ca7d7925a743fa703abbb91c7341e369"],
    lukou:[1, "8dfb52b1a9dafee8f86a713eb403558bc39b9e268671469a66de724db3b868ec"],
    zishui:[1, "2988fa08345fb631edb8a02e66eceda9a20cd07dc5a1133618c9444a6e82fdc6"],
    guanggu:[1, "8ff43c56aa791ade03f3dcb99fd5ff6bfe2402f06c2ece549b06aa32f90baeb6"],
    wuyang:[1, "85cd3fa8cd33af2d32267e98ff16e41182afd80deb4135e7f091003787bf90fd"],
    yewang:[1, "cd9fd1d64b3c8660e10d890b822847188c8d66041cb6036c643feb52cd1fcbe0"],
    jinyong:[1, "d0fcc0aab71883ae4b71d47da4814bb5fb92501bbb383d7e993345c6361200d3"]
  },
  ghorid:{
    raghzar:[1, "42100656a857e1bbc41504ef77f9a9d568a649cd0569b67855e488d8838b520d"],
    ghazna:[1, "02829ee84494925207bef02d7de9b183b0b3a36c4c4f30088d8bce3d47c9f799"],
    gardez:[1, "10a1cc0de93dd33d6f93885ac85f6aa83daf071168f1d052bfbddaace5fa1a9a"],
    multan:[1, "5e34fbd901d68dc42784e3f28b92c3dd72b168c611ee4ba285182925dd71b58f"],
    uch:[1, "cf9f307365abcb1111204447a2f8686cc42e48b84571578de2e93610e0c9e07a"],
    sankuran:[1, "e4b33034a518d03199cc1a9aea8b44cfeea8852e9fa74d38de461bcf6391ea98"],
    kayadara:[1, "ea808095148248dcf1fb5ecdaaaf1de9ddd7d9772c7ff9076547b32c30e04c15"],
    peshawar:[1, "31c0665e2d0a8c7be62b0da423ce3d97889544cde589fd988d52361a6b44bd00"],
    lahore:[1, "577ebd17d7f1d9f35aa31326f3e68e55846eff7415644712a385e07773d1ef21"],
    debal:[1, "e96375d479049136d95973712bc739690c8e9cb0855b8b43630bd16ca2da3b86"],
    ravi:[1, "202b47a446d5ef04b3403460b85f343d849af696e851459788590bfe0adeaa32"],
    khusrau:[1, "b8679397e6fc3a3e72cea82ab5f81795abab67dee57fe6eed232a58b64777b4f"],
    rudbar:[1, "2a55c18ed72a13242d841ac483bfd324035c4d2b4f543d0a2817f8667343ef9e"],
    tabarhinda:[1, "fb01f62e10ca41ed3067ee7a667a78da72c15eb9224c36ebd31fd3220cc4f70a"],
    tarain:[1, "57629db97bbe122dc1551bdfc655eab049e759b4ddf610bcbe805ca0ba301cc7"],
    tarainAgain:[1, "ad2ab4f59bafc8e781b4c7f0d3d9074984334e9ba14a00cb37bf05821fe1d517"],
    chandwar:[1, "da86c68daa1fe3a40a1191096b06f234688acb5d830bdb8c972f010169ce796c"],
    thangir:[1, "13dca7d12104af2843fc603034ed93a4d4902fdc90fa71f1daafa7be5af533b7"],
    shadyakh:[1, "a13be4a4af1567beaaf20bc333161d1a987f44f72eedb015e00a5e1fd2ad6ff8"],
    quhistan:[1, "026ad4943c64598ed30d6a28be9fcee917d36cea3db8509a7c45989307f4546e"],
    karasu:[1, "aedde380de5b5e543d52e18549a841596b091845f93858dbc7f5f91d79e4b66f"],
    hazarasp:[1, "ebd5f81e87a967d8a1da494b4bdee619164757042fa09b943351f391053c2f02"],
    andkhud:[1, "7ea4364a99e63917b1d573b61d06668f5772dd4b58786cf9f17783ad5c8d7346"],
    jhelum:[1, "da5dea4dd5bcf738d5974f1e05f96ac813af677241a6bb2e5f4af0e8751f2f53"],
    jud:[1, "23c49620226c86498f1f2113301d8bb4102eeb915f283d5bedff3a5152729a68"]
  },
  sonniali:{
    kobi:[1, "25a320242bc0ee8f6362236aaed20b083c5a89605841741cb1c68545b6c5bda9"],
    bisma:[1, "a9275ca7e13db5d1feb618dcc0efdd12797313bfaa29de575ed3bc4a097c7c91"],
    dagha:[1, "dfdf97ce191c9c643818daf254155b6a1216a90d37a2c02a5f80c6055ff5888f"],
    tondi:[1, "58b12ba40f75b33ce585390facdad814ccb17094878e110682186857f95357f9"],
    azawad:[1, "3e1557968ec26b679d4780b7d2a9dd85572920e58ef074f207f25c393d7f6786"],
    barkana:[1, "87da0847e014f69262c36c69e584c3cfaa1eb2b361049d3dd8e02286aa2aced2"],
    chiti:[1, "441070d9a93d29b6ddbb7a383cd58619296d31d6f426a65e0beaefc860c4f08d"],
    kona:[1, "d1c5f9886c0bad731abe4887ede3e9ecc376a4691a8f28864100fd7dc5fbbc66"],
    suriya:[1, "fc0bb809c5bf1111b9b43d70587cbcd01a7371e24743af2d0b9f6c58372a2122"],
    jenne:[1, "1d2bf76714663d38347074776f50960d54ffb2a2df4e2431b91c4f662894e849"],
    mali:[1, "8f9777d684a264483d4ec903afce9f3a77a14e2bf248f7891b6c821546df98c9"],
    fulani:[1, "a0f84626f45a22f54f7cb29e81a9df9d6e979b323047cb25d55997c97e3f2ce3"],
    bara:[1, "9d908a8c5cf0d024cf13ca829b02f0631e629d5ab74b7cafc78438907ab42e67"],
    djondjo:[1, "6186aac79b19ecd6184090086eeb44e5bb898a1789b06bd99506b657e24dcd87"],
    kunta:[1, "7074bb2c318222cf957b56762d90b79841958f58390069c4533f89b4c778890d"],
    du:[1, "cc61081c203a634b1592088c30c5600e8bceae0921b786430246f9985037355c"],
    silla:[1, "1f6be2e04691cd6e45b70d0a8297aca8300b1519b972053b322878537b347152"],
    djiniki:[1, "91e8b7a96b7009e9a55eb2c21651238581e0d649106c5a941060558be76c59f1"],
    dom:[1, "a89d2b15d4161abe091460f300e14dfb410b3573a4ff9431d5aeae114b604870"],
    gurma:[1, "adac85a2a1f979d384897c3e8f85807809b7de16472b8826216c6f9809d28f40"],
    lastGurma:[1, "98ad2850f6b666c67fd00d6cce4b7a78992c2a7c51c261f2200c6434d768f94d"]
  },
  svyatoslav:{
    kagan:[1, "a57bdf93adf709d09fe5df02dd8bcdb28f06fc01fe91b5a7e4534684eecd97ab"],
    sarkel:[1, "c9cc872d6242e025b739b7c1f8b3a723a401b3af1c375253cf235e3cf93cc416"],
    yas:[1, "7e611ecfa7fd01d609f4e7f56fe6762d58b5af420c70abfbe14d163762dea752"],
    kasog:[1, "5d00b726f05cdad8a7066321ca9d9213e2003222929f04cd561c3261b7a9b018"],
    vyatichi:[1, "5c202ae5b4bb3b527e5134544728029ba3b8ba369d4450d30a193021bc6a3b30"],
    landing:[1, "fcec58151748152308f3e12290959d80e7a4303708250509152234447e99bccc"],
    steppe:[1, "45ba65ebab59d796fd2cbcb60ee05de088d28c42d38599784abe49056f1a3c63"],
    pereyaslavets:[1, "e52b21d0c9d02fbd7f0c0dffa15947a0b57de5edc50d3152c04654e21b505f5c"],
    philippopolis:[1, "a9c41b04605ae0af2fdd47c6d16cdb14c01a1d85f0080ebf1e0b1f109fec45dc"],
    thrace:[1, "37c2346c8df980f5faafd4dac60dbcacc404a1fd7829e966d4d589c7d8edaf10"],
    george:[1, "7b37d671ddbf576366da2ae13fa9360df1a55985499f2a10ac2ee89e8b7d73b3"],
    riders:[1, "391ad7453ed7e7580def1232c79ce99090e79c7567d57e1822e1e847c3e6ed40"],
    sphengel:[1, "97d1d3021f2137ca08c8885b86493566eb1aabc3b1f2aca3cb2baeb695e9c817"],
    storm:[1, "c793ececddc3db895656bd0533ada32a16aa9e9a816df17272a0bff35dcefe48"],
    engines:[1, "05cc762b27a269b29b10f1e40705c3737ff565621d14df5b5c857d7f582d2cfb"],
    ikmor:[1, "f3657f1a776d0fc2a383399e5ca77bb413b208d36c3d7e2d34bf9e84e1572205"],
    lastDay:[1, "26ab901e50250b3cfb48938386b7c5208e1a51e02a9694f4ae148a05d7ba9863"],
    rapids:[1, "ace9b49b6ae3182e6c1050521b19d9e733ea96df0621836139cc4fb8df20feda"]
  }
};

test('이전 완독 저장 · 91전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained,Object.keys(records),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {trinring:0,murongke:0,ghorid:0,sonniali:3,svyatoslav:0}[book.id],book.id);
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
      assert.ok(start>=0 && book.steps[start].id===(id==='yanu'?'tilaWall':id) && book.steps[start-1].battle,id);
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
  assert.equal(added,3);
});

test('구판 91전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,91);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'trinring/qinghai':[['infantry-1','infantry-2'],'weaken','도랑',0.9],
    'murongke/liantai':[['infantry-1','infantry-2'],'confuse','숲'],
    'ghorid/tarainAgain':[['elephant-1','elephant-2'],'weaken','코끼리',0.9],
    'sonniali/jenne':[['archer-1','archer-2'],'confuse','샛길'],
    'svyatoslav/storm':[['archer-1','cavalry-1'],'confuse','우박'],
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

test('현장 지휘 또는 교전 여부가 불분명한 여덟 곳은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});



test('말리와의 두 차례 교전을 나누고 야누의 숲길과 앙쿤드의 물길을 잇는다',()=>{
  const book=books[3];
  assert.deepEqual(fights(book).filter(s=>!old.sonniali[s.id]).map(s=>s.id),['maliAgain','yanu','ankand']);
  assert.deepEqual(fights(book).slice(9,13).map(s=>s.id),['jenne','mali','maliAgain','fulani']);
  assert.deepEqual(fights(book).slice(-4).map(s=>s.id),['gurma','yanu','ankand','lastGurma']);
  assert.deepEqual(fields.get('sonniali/maliAgain').win,[{type:'after',turn:7},{type:'rout',side:'mali'}]);
  const archers=fields.get('sonniali/yanu');
  assert.deepEqual(archers.win,[{type:'defeatAll',units:['archer-1','archer-2']}]);
  assert.ok(archers.win[0].units.every(id=>archers.units.some(u=>u.id===id && u.side!==archers.sides[0])));
  const data=fields.get('sonniali/ankand');
  assert.deepEqual(data.win,[{type:'reach',unit:'sonniali',cells:[[6,1],[7,1],[8,1]]}]);
  const state=createBattle(data,officers), hero=getUnit(state,data.focus);
  for(const [x,y] of data.win[0].cells)assert.ok(canEnter(state,hero,{x,y}));
});

test('가르친링·모용각·손니 알리의 사후 사건과 현대 장면에는 생존 나이가 없다',()=>{
  for(const [i,id,year] of [[0,'yellow',724],[1,'oldLove',370],[3,'askiaCry',1493],[3,'todayGao',null],[4,'todayRiver',null]]){
    const scene=books[i].steps.find(s=>s.id===id);
    assert.equal(scene.history[0],year);
    assert.ok(!eventInfo(books[i],scene).age);
  }
});

test('지휘가 확인된 장수만 남고 같은 병종의 대역이 출전 후보와 고정 배치를 잇는다',()=>{
  const roster=id=>{
    const d=fields.get(id);
    return [...d.units,...d.muster.choose].map(u=>u.officer);
  };
  assert.ok(roster('trinring/dafei').includes('trinringRelief_tsenbaTR'));
  assert.ok(roster('trinring/lintao').includes('tsenbaTR'));
  assert.ok(roster('murongke/liantai').includes('gaokaiMK'));
  assert.ok(roster('ghorid/tarainAgain').includes('ghoridRelief_khaljGH'));
  assert.ok(roster('ghorid/tarain').includes('khaljGH'));
  assert.ok(roster('sonniali/jenne').includes('sonnialiRelief_askiaSN'));
  assert.ok(roster('sonniali/jenne').includes('wankiSN'));
  assert.ok(roster('svyatoslav/storm').includes('svyatoslavRelief_sveneldRU'));
  const seen=new Set();
  for(const {id,book} of relief.filter(r=>books.some(b=>b.id===r.book))){
    assert.ok([...fields.keys()].some(k=>k.startsWith(book+'/')&&roster(k).includes(id)),id);
    const bytes=drawPortrait(id,'han').toRGBA();
    const key=createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(key),id);
    seen.add(key);
  }
  assert.equal(seen.size,51);
});
