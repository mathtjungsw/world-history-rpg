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

const books=chronicles.slice(0,4);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('1~4편의 155전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['liubang','xiangyu','hannibal','yisunsin']);
  assert.equal(fields.size,155);
  assert.deepEqual(books.map(b=>fights(b).length),[49,31,43,32]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['jeorido']);
  for(const book of books){
    const records=Object.fromEntries(fights(book).map(s=>[s.id,report()]));
    const saved={step:'end',records};
    const before=structuredClone(saved);
    const chapters=reviewArchive(book,saved);
    assert.deepEqual(chapters.map(c=>c.id),book.steps.map(s=>s.id));
    const pages=chapters.map(c=>c.read());
    assert.equal(chapters.at(-1).id,'epilogue');
    let voices=0;
    for(const [i,step] of book.steps.entries()){
      if(!step.battle)continue;
      const {id}=step;
      const moment=eventInfo(book,step);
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
    const general=book.steps.filter(s=>s.lines && !['oath','youth','childhood','epilogue'].includes(s.id) && !fights(book).some(x=>x.id+'Story'===s.id));
    assert.ok(general.length,book.id);
    for(const {id} of general){
      const scene=book.steps.find(s=>s.id===id);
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
    for(const [who,note,id] of data.ties)assert.ok(who && note && book.steps.find(s=>s.id===id)?.lines,id);
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});


// 24묶음 개편 전 102전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={"liubang":{"feng":[1,"0eb7fd2af58f2098df80594c9b00007c214735953da5b3d4287a6b514f5178cb"],"dang":[1,"ebe35ad61e1137d3402a7e173318e2eec47a111ea5ee17adc05524000c22cea7"],"feng-again":[1,"3800635148e7fa0879c258f3501d0d955a1ab7e652fcf540d78e144ae9b4bdc0"],"puyang":[1,"182563bc5c222be25ea5a5bef4549973d793390d5828a16baf22c2be7ab6a9c8"],"changyi":[1,"94653a457c4027ceec4b2228d1c4441ff67f11a709ea588097052a0ba787b823"],"quyu":[1,"14c44ed1510411ad833fdba820c5cfe4beb35ba56957b30dd059c9fc590b2604"],"chou":[1,"08227edff5b92dba7baf3b06a9c37014f98b1828615fbdb7248cc498d7884d32"],"wuguan":[1,"8230ac357a12f1e9f7bd0531fbdad72baf428a52b8a2ebbe2d9d6fd9091ea4d3"],"yaoguan":[1,"d447ef1af0f52d780b09b1ca83a74435adb57cae5c33100eaf91e9ee41fcde53"],"lantian":[1,"f0d6ef72f31b30266d84b1bcc04758a9617b7144f7cad824571ba5048d25782c"],"chencang":[1,"8b245cb1e6fa9522d7ec7cbfc751cacd580e9ef6103f0ffa0fef323adb72cc26"],"haozhi":[1,"5051598d8c61773972162ec986c63823db31d5656bb6dac73fa009a3e85150a5"],"pengcheng":[1,"b38ef7cbd8280e7e6c8373c02e166784794e890cb25c21c7baa6dd4a7afabbb6"],"jingsuo":[1,"5c1a80012eb815262800bc090a9163687ad53c51564c191b8aa14899740abb90"],"feiqiu":[1,"5efc4c3e9c8269c8ed4f25a39359b41a6f721b9a316aac19d28c4ca258dab4e9"],"xingyang":[1,"1a15dfbc13944eb68d569be28f3cb921fe97fb0926de2add4b60e5a3450b478e"],"sishui":[1,"45e2e19461f42e7936e2d45beef301c507003cff43aa8b066536ed023819ad06"],"guling":[1,"474c2b758b20d9e9015641629c2186980e8ed113a6af859069fe1edfcfe0a823"],"gaixia":[1,"130641bd171b55fe1ffe4464ae20a8b2e676a9ad54773ebd2ea6f440461cbcba"],"zangtu":[1,"01fa84738a3b1e9b4ae86c74a4c0fbabb4c36055501646fedee969edc67b91de"],"liji":[0,"48c0044392fd457fcc476750d3a447df4f3d780fcaaa3d343afb96844cfe9d4a"],"tongdi":[1,"88593fe83eaf05c029dfc7861f2f7e5b82a241b46e7d7fc124df03c487db9397"],"baideng":[1,"8e5c42bdcbc566f55e5cab85e4b3d1adfc6198a0ce5250b90652062a61866dc2"],"dongyuan":[1,"01eee90a438baf9c8417c26b9ddd4aae2fba00c58b502d159b5bae8700f1d53f"],"yingbu":[1,"b3219601a2124b1ef337d08ad448c17ebcbeae74e738fb3446f6ffd5ae9ba250"]},"xiangyu":{"kuaiji":[1,"0d0962b23d85bdd71babb4bbb358f66bcd38aeed8193413300cc3d6d228796f4"],"xiangcheng":[1,"dcbfa66f13f59bc1ae727bbfc07abfa0847ea16661d1186f0624db1da00cd07e"],"donga":[1,"e408f8f0ca58aad29ee73932063a5ecbe32653c2d70c558a182e137482509d0b"],"yongqiu":[0,"e164a856ca7142885574eed6127abccb45e4808ed71a3c8c48514c7ac30d3baa"],"julu":[1,"edfdbffae0684a95e84706f34fb39a9966ad5fdf10f7ce3f550c81e999320b83"],"wushui":[1,"4c4e655a09112ca5f9f2673af0f50e9c7adc976b6844e9cde6a8a3369c600475"],"hangu":[0,"5377ebadec97c9bfd74a24224d8fbe72b30485fb226d40c7612deeea38614e7d"],"chengyang":[1,"ec53593e7c19813b9e58d7d61a1e2052e72c6827be09ae912a0b282f0e7a593a"],"pengcheng":[1,"5044f89a8c2985eed93d0ed4a761f1c70e11ff9c0a02ca51001316d5d227e613"],"xingyang":[0,"46fc12c001c9fcccccb9d91efd0f3508c32379ea9e59506b37cb3f478928915c"],"chenggao":[1,"4f88811b5704a950a0dffa39993a45b5bafa568695112e84b571931378ced03c"],"guangwu":[1,"da5acce1db89f04c702999a8ab3c4821eda46922e3878d3c272df49056f32a61"],"waihuang":[1,"e293faf007f057b51eeab84d950de25509a410406179022dbad4e317f40fc627"],"xingyang-east":[1,"55f369a5751453de49d5a0195868c86f642a78de9c8aa349dd663db0e57a9e29"],"guling":[1,"3b97c35883ba21c471ba4cdbcbf6f60ccf56f139bc79e889f46241d687fcf137"],"gaixia":[1,"2d94d60cd3a797d461a76bf4c1cf1b02ad22b6f6a9f061bc5f605c77b3e094df"],"yinling":[1,"f1f03f68f02c0890f1632ba4d3ed3b8d6f63812e9a5f9f18db2134569c138b03"],"dongcheng":[1,"6945fc2a6679c90173ab6e71b3fec069ba5b51d7db7515dea207a9bef27f6d89"],"wujiang-last":[1,"45fe3871b1008a202ea6663b8859d1e23b9cf00b2de8d9554ada24f764dceb91"]},"hannibal":{"althia":[0,"57dc0c6c2960b18316666dbe62151d9d77843b6b0620ee8ea02609a61afd0c6a"],"salmantica":[1,"45e9a9845e7dcfafc78baacab022954202ebeb75555b66d8df57f94b45063eff"],"tagus":[1,"2f627d270b7c71f766b261eb7e127475854433e12a022759405ae4368f1d02cf"],"saguntum-siege":[1,"36c3588c3871ffd823af5b8bf57729206ebd9266ddc5e80e07af446371c09727"],"rhone":[1,"36f41aa3cef33f93ce52612b29f02e8c96929843e8d2a14f1187d82401255efc"],"alps":[1,"3437ee5bcb599b32ea71209ac309a036845423aa9f01dd4d3c07032b083821f3"],"white-rock":[1,"ee1a4f7897136a21f073485198aa63f84c10c6a72c964644fc13fb282ded6c0f"],"ticinus-river":[1,"6e2fcb53904e2ab029056fb47492826e2b5c4f88aa9183cf5acdbc68ba5c6e4c"],"trebia":[1,"26330c4f64de3d49743a061c01ba3731581b82f54785982bee3cac9267733209"],"emporium":[1,"1cecefa866bc8881ec79d5b49ba7cceb8fe95e54bcb547b4f95b767fbb792467"],"victumulae":[1,"01ce6bc57bbb80d108eb7a79f3c7824d02aeca8806ba710269e4b5d9238d4b10"],"placentia":[1,"1d94106743b022dcebe828f01776b2159af4476f977723782b8328cab99e1a2e"],"trasimene":[1,"2093712b5c028543765e7809f3fff05a4d891b03f15911af93ca085d04073b48"],"falernus":[1,"1c065c62dbd68e1df5bb747f74f57e84db2bb949aaa645038ebfb87695993d65"],"geronium":[1,"674e523794334ea3d2c8e92631f7ace52fed69628c5cb198779209d71ded54f6"],"cannae":[1,"2104abcd3c759683d6add5d2065bc549c1674f0af1bf4a887a650268bb8fce8b"],"nola":[1,"0d2aff0aae1b6578caba2b8462b30db55086eb7473155ed8c336aafe426b7718"],"casilinum":[1,"bd313ce246bcde2f91e4dba25bc0575e585a8f50bcec0b69ea9095630195ade9"],"tarentum":[1,"1952a2c19379d16d857c30b5f0ab7fa323d0c421a57c68ef927c81ade85864d2"],"capua":[0,"bfa3b456c09df770c46a95de461046418a3feccbf70b0f607233a9e1c28c5e7f"],"silarus":[1,"1c8176e7839231290ad88f6c91c12c035d1ad2166a45c29d334f58aa5e6de262"],"herdonea":[1,"54a7af256f52b46386f145fc6828a03337d033ebd11aa0bb1d61de10c553df09"],"capua-lines":[1,"3839a27fcc40ca767d016575ec35a4a029b078ac9e36df12787783652d3e6225"],"herdonea-again":[1,"fc6fd59e42afba4055e454ce66d6845ce4a8f2664f739a76b5a0baaff394e2cb"],"numistro":[1,"e159b38b409f5d192027bb3720cd6d72fb812e06d630c003f20405fe806886ce"],"canusium":[1,"6cc679e7eca02f7787edcf341b0203a9e7e32ca009085d8db4caab895bc929bd"],"petelia":[1,"50babb2cf7e458212b6626d66ff93e6ecd6a5c0ed02692742e7bc150b76609cf"],"locri":[1,"624e49e11cc7f9f65b42418b6b71c3484c78551c3d58c9552bbee14898bf50d2"],"grumentum":[1,"f547129aa2b4714faf992164fd61f7cd4967eb30964c55cf4f716e8bef522f20"],"croton":[1,"4c93550b217ea453cc6ab7c66463e41667fd6ea81045a1c6f71fe8660c6ddb1a"],"zama":[1,"66713b0d2cfd444e9475c77197a5830d8d223f3b0247e0de82c4868f1b95821c"],"side":[1,"6c37fe243436045ce0ec5850e518fcd11ab4c256e2e56826e318c58f0ce52a24"],"serpents":[1,"c57e361426f3c82e7509777470147ec7cd6679bbad306b6789a478b8b7e15299"]},"yisunsin":{"geonwon":[1,"34b5bc3c60e31c7fde338d57dda3c23fb061a77e452ff533f57a906be9cbe929"],"noktundo":[1,"19b0f12573bafbdba00aca50ce5178f9f6ba475e0802fba68a873d35bae38f06"],"sijeon":[1,"32b0e681ee0f11620ff810307fadaa86c9f930a784fe689ee75ee4f54f896cdc"],"okpo":[1,"96e9f54ae2067f1ac7319c4e8ad43eea9766f54b2e17692718a8c7cf182f0416"],"happo":[1,"9a964bd09a2020a96cc7f2c5c24d7135df1e97c62cf451b06a34d31c4b1812d0"],"jeokjinpo":[1,"8d0e5da4d5628cf1b992b85155f2b8b7f10231888c076ad0bceeec01dad140d6"],"sacheon":[1,"a3bc67d0396d0a402c031405034f4855e74947fcaaeeca84740df1b37c1fd1cf"],"dangpo-battle":[1,"2ef2a6079d3840011115d63cf2aacde4dc8da10f681c37c8ced9ea356a8c00f4"],"danghangpo":[1,"a631904e937a644acdecb05576dbba2afdea74af5ffbd58c81f4007e0210a9f3"],"yulpo":[1,"4884ffc8d291c7ba27414c5013ed5dc79d6d1cc2252853fcc9d0391352f15427"],"hansando":[1,"828ae1a81369ffd467f4547dd4f1d1a97c4bb21a1fcc202495ae3b45e9226fd9"],"angolpo":[1,"2436ab67990efa03350d518a1090407c60ba60ec646a5430d8d871565d91a631"],"jangnimpo":[1,"ef0a72cdbaeb234d82bbc2a10ef40502ca15fe41d74577c8271178d904a9dede"],"dadaepo":[1,"a3e01d7421f5411f8e2740d66830f5120664b9773b972b71fd73e8be2ac00f53"],"busanpo":[1,"a42030b207b3ca59b33589e08a1058b5b16811bd93238941694058a996258ef7"],"ungpo":[1,"d10ec322bef5fc03fb95b0027fa3bf92c373cd7d52b2ca819845ee92f706e123"],"gyeonnaeryang":[1,"82da6d3fc0465ef8415bafb3ae25266a23ad43b83629f86f1211661333a247c7"],"danghang-again":[1,"23294ddf2fb14a8d9d14cd5e51d3ce6df6ee7d00028ff5597b786e26a1b7c435"],"jangmunpo":[0,"9614164a16917cd7a3abfea3ebb706bd6d1ee2ecff9096c9382cf02d3e9c38a9"],"eoran":[1,"6ce03a4f72af1b8329a0f90d6ce7aa1f77ad56c6efd9c80e55ce75fcc99cd387"],"byeokpajin":[1,"d2d48d0c45dcb54a662d37668b875639a7e667591fbb0ffe7f3a9c2a6791156b"],"myeongnyang":[0,"278beed2bbe831d2d4ec7dfec399037977faa83613a282ccfa23bb43aee20352"],"jeorido":[0,"c7736f821946084b771c347fe3c3da0854ae31ab8800431f7955f724fec9194a"],"yegyo":[1,"c72fd634709757b0b5ed56f36798188f63d60b5444ccfd6210bbec2e46ca7a93"],"noryang":[1,"7374ca9cabe84c40566a9b5c6282efced6fdf743955a22534b462e94d0ac07de"]}};

test('이전 완독 저장 · 102전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.ok(fights(book).some(s=>!records[s.id]),book.id);
    const roster={[book.id]:{level:2,exp:37}};
    const before=copy(records);
    for(const {id,battle} of fights(book)){
      const hero=getUnit(createBattle(battle,officers,roster),book.id);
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
  assert.equal(added,54);
});

test('구판 102전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
  let count=0;
  for(const book of books){
    const steps=[...fights(book),...(book.exercises??[])];
    for(const [id,[version,key]] of Object.entries(old[book.id])){
      const {battle}=steps.find(s=>s.id===id);
      let original=battle;
      while((original.fieldVersion??0)>version)original=original.priorField;
      assert.equal(original.fieldVersion??0,version,id);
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
  assert.equal(count,102);
});

test('2턴의 새 국면은 한 번만 적용하고 기존 명량 전진 명령은 살린다',()=>{
  const targets={
    'liubang/pengcheng':[['chu-cavalry-2'],'confuse','수수'],
    'xiangyu/julu':[['qin-cavalry-2'],'confuse','왕리'],
    'hannibal/capua':[['infantry-1'],'weaken','기병'],
    'yisunsin/myeongnyang':[['seki-4','seki-5'],'order','안위'],
  };
  for(const [id,[affected,type,detail]] of Object.entries(targets)){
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
      else if(type==='order')assert.equal(victim.ai,'advance',id);
      else for(const key of ['attack','defense'])assert.equal(victim[key],Math.round(initial[key]*.8),id);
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
  const added=[...fields].filter(([id,d])=>d.siege && /\/(lb|xy|hb)/.test(id));
  assert.equal(added.length,21);
  for(const [id,data] of added){
    if(!data.siege)continue;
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

test('송여종의 절이도 매복은 파견 이야기와 완독 재현으로 나누고 황세득은 왜교성에 출전한다',()=>{
  const yi=books[3];
  const sent=yi.steps.find(s=>s.id==='jeorido');
  assert.ok(sent.lines && !sent.battle);
  assert.ok(yi.exercises.find(s=>s.id==='jeorido')?.battle);
  assert.match(JSON.stringify(sent.lines),/송여종/);
  assert.ok(fields.get('yisunsin/yiSally').muster.choose.some(u=>u.officer==='hwangsedeuk'));
  assert.equal(fields.get('yisunsin/yegyo').muster.choose.some(u=>u.officer==='hwangsedeuk'),false);
});
