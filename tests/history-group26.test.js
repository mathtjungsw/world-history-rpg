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
import { equipment } from '../src/render/equipment.js';

const books=chronicles.slice(9,14);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('10~14편의 259전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['napoleon','lishimin','saladin','jeanne','wanggeon']);
  assert.equal(fields.size,259);
  assert.deepEqual(books.map(b=>fights(b).length),[105,40,67,22,25]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    [],
    ['yanmen','openGates','gaozhi','zhezhi','huanyuan','niukou','wulong','rainNight','xuanwuGate'],
    ['damietta','sicilians','siegeTowers','ambush'],
    ['nightRoad','grainBoats','patayHedge','patay','troyes','melun'],
    ['yangsanRescue','yeomhae','neungchang','najuSiege','hwanseongilRevolt','mariseong','jeosubong','illicheon']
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
    const general=book.steps.slice(1,-1).filter(s=>s.lines && !fights(book).some(x=>x.id+'Story'===s.id));
    assert.equal(general.length,{napoleon:39,lishimin:42,saladin:37,jeanne:37,wanggeon:46}[book.id],book.id);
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


// 직전 배포 cea216f1153180bf47f74c68fbaeffd3eeeacfbe, 본편 233전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  napoleon:{
    'ohara':[0,"3d8db040b8cfbd3038a45b98dac42cf18f4448e786ac921abc5841084360b784"],
    'littleGibraltar':[0,"ab9b19570d5eb3c399bed1204c997ae816957d67032cf81c4c181759946a4821"],
    'vendemiaire':[0,"9ee23e443ba7410e5fd1e3f7c0eddffabb43c95180da0dab5aa68f4668dc428b"],
    'montenotte':[1,"8dff9bd8728bdd89857f3bea1d5dab0fa37fc7d8cd3d98e5b6be43e01fb2af67"],
    'cosseria':[0,"ffa0fe97244df5450f3b8b7182f6fbe60b36ed07074076e7d7ecfdb8a83a637c"],
    'dego':[0,"c849c4f87d1104fbc03ab381d5217525c4433201ce56a922a80c85322c6f892e"],
    'mondovi':[1,"49e3b80b56e2ee9318068cbdde3dbdd05919c7eb90457218cd9f9dcac75ae40f"],
    'fombio':[0,"f1fdd8c794d8077427176fd8d503031f939e4d98c919dd6096f7644361cd6049"],
    'lodi':[0,"49ced893ad38c8c4d1b653c5e5119d656b8dcfbb60c8e9101b39f2f52d4bd0ae"],
    'pavia':[0,"f4095b9bc0f4be22055492910ffe21f087dec83e444fe01bcaca775bf84fe9a6"],
    'borghetto':[0,"5e45aaf6e153a1eccae83eeaab0c0f36127f91c081f4efd8a89d6ae6581f7638"],
    'lonato':[0,"66d6b65c2ff066b73e1f3523d249aca1e4f8f3c4bbf855517b4a31423f32dbe5"],
    'castiglione':[0,"3f55d672a76b8ac77c560761e63136116ac49f1dede248549f2d4aa6ead309b2"],
    'rovereto':[0,"8e5b3fe94d22d1b5cf2e75311767ace704290afd394a90d1783abc6dc7304e97"],
    'bassano':[0,"35f79baab589bfa8acd6768bc511e4b994d0ff0284329dd17f754c83b68a4b4c"],
    'sangiorgio':[1,"3cdc455bcb33390f2a21fec0ed084e6f4c747cce855a5e96a8224cc4883d67fa"],
    'caldiero':[1,"cd946a0b20eb5804417fbb9efeea428f363f58119f2d9b47e644df7e7f8c9ac1"],
    'arcole':[1,"42611f2f7dffcf5911e0481e4a2ba117236608dbcf796f694f947fae5576d0c6"],
    'arcoleThird':[1,"363388c7ad2235351d7322890f3a4e5ebfb96e419dcec4a31a3accdb4af2f21a"],
    'rivoli':[0,"7152e663e8aa42e1688ad7aed35b905a26f271de29c0187186af4ed29c850ce8"],
    'favorita':[0,"f343a8b97058cf31abdb03d937e909ca20eff84e993f8603346eb36016a89a89"],
    'tagliamento':[1,"57aef96870c63f009ae752ec941cbe4bee15a565ab033a2be515f31abaa7a664"],
    'neumarkt':[1,"2ecb4772c88e8d14c6ded25cbfcb9259e14f3ce14c8c5334748ccb06212c4eda"],
    'fortAlexandria':[1,"43882380d5d9f0611ccd3b51dc3f8013408038772d92e78bfde44c865aa4486d"],
    'shubra':[1,"9c6b4c37a5dba6412f857da052bf9274fa8de537d33ca8c74cd136bdb3ebb648"],
    'pyramids':[1,"bff1a5ad91a307223f22e74d6294894ef10cd774b0f7f43c2ff085e79cb6d2c0"],
    'cairo':[1,"8b10eb5d6e0255cea9e0055a4fe6dc9ef8a788953fc771b8a8838c863c4d9ae0"],
    'salahieh':[1,"1f4f84dc877ddc356262a52b4358d38807bb3482ded783b69bc13099dd466ec4"],
    'elarish':[1,"39d1a6ad299e8e60652fc3a3045a1e489fb91d618871f946382bb7c6c81e4c5c"],
    'jaffa':[1,"50937721cff2998803a087576475a8461bd46b3a1e8d21383766af1c765a6468"],
    'tabor':[1,"16199b00624fa299bc3f455fab049fd357276f1553078093eef386f6efe55fd5"],
    'acre':[1,"aa0655138755b0d341dcd4db7416e41a003cc86997fa55534972e731d39f18fe"],
    'aboukir':[1,"3c427383e431b5252f9ac04149bcf70dcde0c7537fd23d30e57993ab356db619"],
    'bard':[1,"2be308201bc41d30fa3967c12301755fe3ea50ef354f10b80c8e1d00c1686390"],
    'marengo':[1,"a40f3dc2f679a68fe222bebca4664c2cdf765c953c04ba51d2bf3831f538b110"],
    'marengoEvening':[1,"d6d394cfa6742f52064b2e91469102918d5243ba5b3cd2862663608a9248f246"],
    'ulm':[1,"2a7f897f835690feee38f3e794293b65e4e6f805941f3dfa784cf3aece2d5295"],
    'austerlitz':[0,"a2bdea13681abed42c009d28a28a707255effe3dab08c5864fabc727a847e64b"],
    'austerlitzGuard':[0,"64bf4f54f5cdf6a5cd60e33e622b9e0d9dc550e1b1b230092ae685b3abc9745f"],
    'jena':[0,"82ad3fc97d4c4cac79c0d1d421a239a161f5c71edac12feb52785ffebefc5bef"],
    'jenaRuchel':[0,"679b66429e7dafb11a4febfcf92647b34c0ac6c708be54092eb8a96191f2398b"],
    'czarnowo':[0,"95ae75c45008dc3225599ef0eda6dc4277cf53de72983a52f876bba3a2febb44"],
    'eylauVillage':[1,"556cea45c8d207206cf29a839ae6535f8db45c08b6f67df31f8ab637cea16337"],
    'eylau':[1,"f92d8ca9163a5ae07758fc83e00113951f6c35bdbaf3cb12aeae308d30669931"],
    'heilsberg':[1,"587baff20abd908767507929d650711cd34634de02f6dd9421691dca12fdcec9"],
    'friedland':[0,"0e4ad4ccb4f98b3c6af45293ee3e0f92a86cf0c409f1cd3b99fca4404491ef11"],
    'somosierra':[0,"b7d24fdcc7bff20de434eeb6c79ebd87a526e1e2c92de721bc76721a8fc5b948"],
    'madrid':[1,"5f861f8dcc38421956dd449f1dac3cd13df79f5545da04896b97faceeed18adf"],
    'abensberg':[1,"cadae03de34a48007aa697ec61189059b7916fdde29ee3714681dc825a2f3935"],
    'landshut':[1,"25596340ae647d429642b27da00337586c165003d015af04d62a91b640fceee7"],
    'eckmuhl':[0,"cba8eaeecd5070ef49b2888997108cf5d7b34a2ab4154c446a142b1ef6d804a3"],
    'ratisbon':[1,"7dfb23ca9e4bf1da41755271c23b85abe16d34ccf37699477d176bcd0e30392d"],
    'aspern':[0,"9f0a701d49ace32aa726ad526c6ab2817924e51aeec6366878844dd8acc8d13b"],
    'essling':[1,"e8f4ce07f0e7feb1bff6d1778d67cd3b23ad3651d23e4e14084d91fbccabd502"],
    'wagram':[0,"07628d63b339e76b9b56bce5fac0692e5aee83d21e9cb75ede97e4ac1a79f17e"],
    'wagramSecond':[1,"b6c24169bf8b5a5c398baf5ed001293b2cd90b888cdd6ed97c361f91f197f692"],
    'znaim':[1,"beac127e5edb39483d0c898894de6bd567d8550175d731a3882161803c29f71e"],
    'smolensk':[1,"22fcc2b06df5ad9001f6bf9e9485b0719c0cb380f9c922eae9d909cfc044a020"],
    'shevardino':[1,"1e03b390870b51f82702b244aff7ddafee69b11ee7931f153509a927537c055f"],
    'fleches':[1,"108f07cf5bd49210b4855f4240b49237f5d010f91f1a5adf9217d695acc44894"],
    'redoubt':[1,"78430631bad10d3719e55d4660a3ed88e7550c2f7834d2b104f79ace0438408d"],
    'gorodnya':[1,"c7ad5d117e205f52d048ba24dc538f1e2cbe674a3120e85f589d79959b7cead2"],
    'krasny':[0,"be8956a3337f99b308ee7d7c6fe5fafe0dc0111b2cc3a6c05963209e1e0b01cf"],
    'berezina':[1,"ce5abcf3e756fd66f28ff75d427c66c19981a0d1de031f05acb712073e5b109d"],
    'lutzen':[1,"4af88975901c550fcf4e346d29d10c875a6b73ebf8ca101d6c4c9ee1c933d9fe"],
    'bautzen':[1,"9b1a58baf58845a57fcb3d8ec339d0bbf10d4438ebaf59ff5445d940b60af887"],
    'reichenbach':[1,"11ce6db341d094fd9ba79e72f3bd4b38493ae5d73e0362f55fdfcf9c8cff93c6"],
    'dresden':[0,"d1644f7259508f4b0e9da7baabf1763cbe92cadb14262a594a7814f1c1f02eee"],
    'wachau':[1,"0f94cef608f217b0318a0dca1c8607d42e06269d0d1fb692139ca50be9faa8ec"],
    'probstheida':[0,"8d17c10ca4d46bad69b96063d09a445cc6b997d1a730503364f38c38c004d331"],
    'elster':[1,"f5d65439b88d512e9183f102ec8d3114d22fba195266f1552c72299a3988cb4a"],
    'hanau':[0,"d4c638ede0d70b9c663511ff173cba756dbf9b54edc7adbaf59e52f3e5208451"],
    'brienne':[1,"33c983ee22cff70e44c98fc73eabea5b2a2b0c3be4ab6316a45458a1cf27a711"],
    'larothiere':[1,"0065de20caba9ba4b75055bc1bfa74c2c2008cffc1500e916391122743184c8a"],
    'champaubert':[1,"18a95ae467b4faccd98d97d203252b2fead4260029ea0b4510d1bd606ffcdd81"],
    'montmirail':[1,"f9d929cda8eba1bdb729497caea7e4ba45b0315cceaef6a820c66eb01d41e0df"],
    'thierry1814':[0,"265a19b339642059139388f74571251a93ed0f3938ea926d778f3bdf3d64225e"],
    'vauchamps':[1,"4b3eb38d0c557952384f84c6f518ab19604edf2d553500c88178c85ea7139d10"],
    'mormant':[0,"1f7fa15a66392b9b68034d23e6c86822d04b3eb5f1e91815027fd19f92c1d730"],
    'montereau':[1,"c61709824d29823f885d6c826b5f0eca4e7d2d70808afe9bce8be1afe80c886a"],
    'craonne':[1,"d659eb997585f7899874e6f2b77209c30dfa5a7ca10facdf0065ff2251ce42ec"],
    'laon':[1,"39ede5020bd2a33142d3bfa9c4b42f6edc2190f39e4ac1a0b0f2b1ce554b05c0"],
    'reims':[0,"51f40e21c81868d9b8c6d8a28fa0dca04f4d36bc79b83949b9dfced2e148209d"],
    'arcis':[0,"1ceec66fbfb36618f8b2a8cdd8f92982f12996ed9ddafd6abf1883355e736c77"],
    'saintdizier':[1,"be4eabef43b5a004b9c0f5afa842756e162cdbf70cbcf56be8adef56145cefdd"],
    'ligny':[0,"ac193f211c6b73765716a4103ee387c3dcca696c730ef3c9ecd5ae9c4cadac4d"],
    'hougoumont':[1,"60f89bae5c6cb11641b5de41ffd82ad42609891069eef13bf842f42db8a1cbd0"],
    'lahaye':[1,"cb481b73101230f8a1b3a5318255808e10e92a808eca6163e5fe11bf2f271d67"],
    'plancenoit':[1,"0af8ec6c0b939e0cc35e6c68f1caee6b1f02b17737ce525258c0f777eec7f09b"],
    'guard':[1,"14d1597daa96cc7275231dc771eed5d46102a959eeb28c0c2ff662c1353c2024"],
  },
  lishimin:{
    'yanmen':[0,"9cc476fcf218bff1e0a2f640b46e065cee21384babc37c0c5a7ea9dc8d632860"],
    'lishanfei':[1,"0a6e8a320a92fe37d7fd2737b571cf4c2d0644005e9d8cdf0972526f2a6a0437"],
    'openGates':[0,"cde86263465d13370b676546a867ea09318639807350691179e5854c5a34eeb7"],
    'xihe':[1,"7c367fc515cb6ca0fea284d66ed9e15fe1a060f35309058c747346df73df50fa"],
    'huoyi':[1,"a69aee1656771fbb4269ee22520f8676bbde5eccb4df601d3ca56789e24c1537"],
    'huoyiWall':[1,"fde9fff53812e5a0adcc0e03fb8580c17d0dd5069cd7ce93a99a5696174141dc"],
    'jingyangTang':[0,"b9a46eb7b4cf5bc5cf966e5536eff464512d3f127c2c8da9014571dd3c22e33c"],
    'changan':[1,"6cdbb9182c08f60c13f445578ccc61b7ea3d360d0222b5a93e84990491360154"],
    'fufeng':[0,"3e679eb8f3140e5b2809d987ca24bd57724a49d43fa19b747a8f7bf08ce1f433"],
    'sanwang':[0,"e41028bb19777bb60f74e42611c93225072277d663a195a05dba4a6e9714e01d"],
    'gaozhi':[1,"b57a8e490b47f1256984bb20b8595acd4ddcc2e176c44c4af1e87da1209e936b"],
    'qianshui':[0,"5c980767e8c4aa817d609d67940355e644b76c0b14fdee23c07599f1560f35de"],
    'zhezhi':[1,"9c247aa2b6eb761d759abcd185aa7c6a6f989cb4f216b49d1d457a1b22a098ca"],
    'snakeRat':[1,"8fbcf9062998ce4ffeb4675845638e790ab7aa20fe88d441bdff44c0e5b3b6c9"],
    'anyi':[1,"a1701ea3864e80b1f78d803f6db131063ba0d10ffc2ed598bc1eb94f411882a2"],
    'lvzhou':[0,"d9aa7b836a0bbeb218b957d010bc47988f0e6cdb4f4d51db05cbc8dba9c980eb"],
    'queshu':[1,"fe5e46ba87aea37c01916d7e47114ae8ad1779f9e05e6ffa441b54182ce4318a"],
    'jiexiu':[0,"bc10a274359ff79652f5343249faabd862bc60d915d1bd96fc316cd9fdf4d603"],
    'cijian':[0,"b3462d0ff100e7c2148471a07b927559403c90b907551a5fed80030ed03072d9"],
    'xuanwuling':[0,"905cde2130a23c6746403259ad39b2e21ae1fcc5b890e3312bdd177a73f51264"],
    'xuanjia':[1,"834d2b6830fd02a13eea57dd5c44fccfc05d3dc787867b579bb1ff1dbe90c07d"],
    'gushui':[1,"88a63efc447359b1305d5fc510c5f3b415b438fd58d730ff131b4fb0cd33d2a8"],
    'huanyuan':[1,"9cec35e54f19bb62b5e8b164688f4202cd34a017a06e6f98443614cffef8edaa"],
    'luoyangWall':[1,"52dcc32f36c3ede1cbc57cc293a8db88b688d30bb5c020f7a64a3cb31fa2462f"],
    'hulaoScout':[1,"2acdf9c11a0fc35b97469b7bc38286a169bee32a825fa50634697d7f42ecec3c"],
    'hulao':[1,"2ec5bf6a7fed21d6408d03589e5cb7f4fa198f21df072a1cb780252e9e2d7db8"],
    'niukou':[1,"04803402eeb985d59e276d6e822793656bb3b065f7769956f634bb4c123d2650"],
    'mingshuiMound':[1,"87aefb9a48cfe7061e09b614a822299e4baf69bdbae7c2cfc51c61f646da19b9"],
    'mingshuiRetake':[1,"2c5158abd7d603c0c753b24c85d2cfd5b64f711f6c06192d0554bb2c11ff209a"],
    'shijiCamp':[1,"87c444e0b09ab996f64e13064c0ba4ff11fa55e47e215bcef8fab0de13b672a6"],
    'mingshui':[1,"c7aa3bb786c50ec0a9a77c923c4e89fc495fabdd5858c4ee7fb6c99cdf3ca9de"],
    'jiyin':[1,"035db45c49039d84f5a7dfcf40182ea58f0be10246f388b9b4f4c0ac73a7d128"],
    'wulong':[0,"c13f11de717e7f745341afa2c0d4dc02b6123a174a8a8d8cb98a2899b9a72134"],
    'rainNight':[1,"a37f4017c50ef9fa84c73f514c2cbd13b366bcdf685a2407eb6e9848f61148b1"],
    'linhu':[1,"cb503946b8d85450c7ae36ed95a184ae80a80615e2d5c6e8711f7e73e83574ed"],
    'xuanwuGate':[1,"efa7db3ed4a64cd43e251162a2ad8dab0ec2e8480e64ee069b565667d718c3f2"],
    'liaodong':[1,"39765fbebdee10fa32b3d79e74fb4faf2451a90ea4afa45ad2523f74a82a2bc3"],
    'baiyan':[1,"37def2c822b1f95fae4bde2625d22acdbef2b2a3ae780cf578c6ad0f9a6b307e"],
    'zhubi':[1,"338a128933695c8b0db44a25bee3e42e3885b3e6f6590fc95bd7a6c4089ed378"],
    'ansiNight':[1,"c97540e8438e356a0d852e7e7fc0066ebc415fdf90f5eb70743b88bf89270419"],
    'ansiMound':[1,"b0e0396f50534675653b981fb5ab44bd1f032bb0aff443b96f8dafc87d0919f7"],
  },
  saladin:{
    'bilbays':[0,"7a8a705149f55242228d5d7f8ddb9e643e59cc6324f2d4c5b8076fabb2bf9526"],
    'babayn':[1,"832a08c50aea95bc0303425a04d0d2b11ac36989957947440c02ff4512bfbdb5"],
    'alexandria1167':[1,"76d014d8ed85db25a8e15c95520e3a6a1fed990eddb5522d654010af9d8f3a78"],
    'twoPalaces':[1,"4af12b42f1930583622feed381ea9c0d41db09e19fc16575b47bf69aeb6c6055"],
    'damietta':[1,"164a94efc12f2c47c36951c6ed2d0297969b84fb3b9544367182b9c12231e868"],
    'gazaTown':[1,"38e03a25b3c6b04a3afd502f2b015e8bf9a5504c7bae985f1e267ee0eda27497"],
    'aila':[1,"5f7db5cd33a2158eac0634601d33f1b441b05b1caca55f48e70211e4e5457b3a"],
    'shawbak':[1,"93fa5ba00bf5ab745b1a3712a63a363dae4532c6d35c2a16c869a3c7366f37ff"],
    'sicilians':[1,"72593b57bbb4478cafb2f7b5a701fad79c9555ce99afd3ba986e755eccfb6d72"],
    'homs':[1,"bd9b40ab1e0186c5117495a5fdd503ea25668bed3778a82c9c87578d5dcc79ca"],
    'aleppoNight':[0,"ba1c41950e1a17103514409ce032b2cbee6beac0e2bca9c0a4e9c3d48ad9a6fb"],
    'hamaHorns':[1,"f7906bf4cca2e5386abd364cf3ccf1cd2605ef2730f4080171abffdcc83b4d9f"],
    'tellSultan':[1,"1649b29cd78d6ecc0a132efa5300b7381e2cef6ccd7bb46661b1c19935ee59ea"],
    'manbij':[1,"ba6f3be85d7901a9797f9cbeb30689ab55ea67a67bc8a224c39dfd1ef819d785"],
    'azaz':[1,"9a9462ac9415595e605767bd864ddf1b30ab6f803c11e43f8b67095fc096b20a"],
    'masyaf':[1,"674d8a1f73b887601bb6352e31925424752c5328b7d96302dc0efc9ecb048da0"],
    'montgisard':[1,"208b8255aa6522e54e13b1294d6279a761f2db37a35c933f85622c74b649a8a1"],
    'marjAyyun':[1,"7b3a72af311ce48e556030c7fdfa15824e2612cebeda43082584897905b5638b"],
    'jacobsFord':[0,"ca175d30505c3f1d23f76428a711b13b64097e16b614617daa95231bca112398"],
    'belvoir':[1,"a3bb36ad5df941895ffc0ff8c6384b9ab95616633d9b201e16ce90be863fef7a"],
    'beirut':[1,"1e4695592b9efb37a99022a6a3e2efb09b79f6c1bcecbd1448a8d261e8d3cf59"],
    'mosul':[1,"142be388b6e1ebeeb5af9ca4238e9e8861729cb1d3f0e862f1db1cf95ecf6352"],
    'sinjar':[0,"e2fdea8defa8afd54d9c03cfe73a35a488ff11dab91ae32000c4fc5cc434ba3b"],
    'amid':[1,"03fe4efa4e8b0c484a3da9956253230708d8e2eb80c1d86e2bc5458ef32148d2"],
    'aleppoGreen':[1,"fb2854852248513e3c6bf6756a72740dd3626b443faa00d1a2843449a75472fe"],
    'fula':[1,"cc31a407f3b599b90c2fd74124aa998f4c4c68f6fe8b12b6e03591e76d5b9a70"],
    'karak':[1,"3b80da721de0515052d70988f2126da705fe6acb3b24a7381453847f62b04ebb"],
    'mayyafariqin':[1,"ca8239f6997e601dfa77ea29e37711aa1791372ded016642be685b740decabd3"],
    'tiberias':[1,"56ba78938119264205cbd6b860d46fdf9f7ddabe8e69d9416278accf1f8f2429"],
    'hattinWells':[1,"a485322d99cd8ac804ec8f5fbaeec76d77bb8a0ffa7001e920d691f0f1a3a1a4"],
    'hattin':[1,"21ddd82a5364edf2f208faddad47ce2f152b2fb2157f6b4028b111f1d98f4d68"],
    'acre1187':[1,"539aff2c6c83034c58fce46808bc24e7e1e5eb25cbd6f1e513170c4418e8d8fa"],
    'tibnin':[1,"836227094a878605c19ffede721e26d68b7bb05537838f5b9ff1f3f13b8bd827"],
    'ascalon':[1,"d97c5348c6a5bc0420953cc6db45d281318a7086f12fa2b1390e4f8b86052bb0"],
    'jerusalem':[0,"f6b63d3641d81f5c8ab1b8c785733f875877fad06a1dd7601989f552257bfecb"],
    'tyre':[1,"f2cd96530e01b13d35602148a2b7f91d646ac3b34d38afc344ce7307193d4790"],
    'latakia':[1,"79c0e1c718dbb81de8fb522106b57ca424bc1d1e71bb9cc65746cf928478bb47"],
    'sahyun':[1,"705bf24a29d5ae1fbd8a9075e59d35615fd5a28e51d9de6b16ff02b214948017"],
    'burzey':[1,"e66d2c41b8d58eb5aa80fc98351f240e49e111cf8bb5011a5b4de04a1628430e"],
    'baghras':[1,"68134f9fd7973b75aa59cc236d913596c6e30dfdb0309e9d2813c38521aa03e3"],
    'safad':[1,"3414d4ad0d8c61d29956809943a225140268179da458d9ee32da853494fcbbc1"],
    'kawkab':[1,"aafcaa2e1bb2861b92775654502feb32a19b49532093c9cc5d8a3875cc26824a"],
    'acreRoad':[1,"a8afc25d420703beec8d58fe6e43fd9fd38dfc52bbcd28c21de7a7b7d5b6a9be"],
    'acreField':[1,"1899eab2a9db86ee0749906dd98b4db32519d1c192427a37134aa3a93f5ffd30"],
    'siegeTowers':[1,"d2d18adf4631628d2afc723a833536e041aa34fd764312e1a4e27b9b10d8720e"],
    'adilTents':[1,"22527070f4b01cbcd0680fd1f12caea00a78647a8487bc65f642ca50f189ac09"],
    'rasMa':[0,"227f2d031e34b0373f46e911c58e0559444f744176c3c0bbb75819b75af84fcf"],
    'ambush':[1,"b0fd9c567c32c06c12e2ed7c6987a366c2a6cb35c8eb37fdbdfc05bd74e16ccc"],
    'acreLast':[1,"36b2bf2f1e008c26a5a7c1bc6afb0bbb4718031613e4eb25bde742cb6aead820"],
    'arsuf':[1,"c3b1e4bb75e432dd2ba59812c791b639e273839ce6c02eee3118fc679f7ce92b"],
    'jaffaWall':[0,"061dd93be55335dbe740f0e0118db277c48036d7f58a9bae4a453b018e75ae30"],
    'jaffaTents':[1,"52702eeb55a32cece379f8660c5ba4c82af8907f91b6fc1e178804a37d984f5d"],
  },
  jeanne:{
    'nightRoad':[0,"deff0f4412ec15b72dffd4c0493aed3b2ab214c3dd6c5603f09c9ca3a719cc44"],
    'grainBoats':[1,"9fee95b6d3fa124e753720f16a9a7d3bfa535f1956c1271a04370b2d150f31a9"],
    'saintLoup':[1,"5687109988489133dae7d6ca25c4f0ea9a7a3521febf5f4f652ad2c5ba0c31b3"],
    'islandRetreat':[1,"41208628754b325898d30c10771177b3bb168b875d95b6c528448acb330426c8"],
    'augustins':[1,"3c49b3d0b63cdfba9c19bc8f25bff32d2ae75baf5b1739df97e10b6a54a2c42c"],
    'boulevard':[0,"4913d98d56d934f40b9203f4439787be84986cd72beb5558f02ce875501c7853"],
    'tourelles':[1,"a9f1fae0291c5d5bb0ff72ed230c3e6756dfdc6351961eb723db1151aac44cf5"],
    'jargeauSuburb':[0,"5627d9a87e905e762047074efe1bb8f82e0f63b6f7da1001b7e1fbd8f5a6f191"],
    'jargeau':[1,"49f45876ce5d8234a6c490c815e1f9383be233695df5225b479c7314bc17d3e2"],
    'meungBridge':[1,"af236eae1db36f29b0c505e6b1b63aa700dcc039398d936b27cb66cf6cca1365"],
    'beaugency':[1,"39b237ef344e42b6da203e05590d01ef1926f6f752af9f292a81a4b89114fcfa"],
    'patayHedge':[1,"f6832aac15ddf52d9602e11950971a9c36b55d63262b3719a6ab7e6c83d8422c"],
    'patay':[1,"ed649cdef68fabad30f89c080d4d168e9bc98859a19e60678a2c8f1163468d8a"],
    'troyes':[1,"e8023816a8f88c9c3dc99152b404d63002f497d48a8a63dff53e6854be05e6e4"],
    'montepilloy':[1,"43280688acad3af8f7b69d451d098c9e5b785edb5c6b31fec8148e36a132eb15"],
    'windmills':[0,"5351bdd7c767d90c58558bf62d3f967c1647a8712b7947c4b78d5f7ba82f9a22"],
    'paris':[1,"d607fdf7fa5ba16476f7138cb02e12bc8cd82a58443e6a1da49c211544faea3b"],
    'saintPierre':[1,"c107878036c58d3af075d517ec6f43f436c5e22cb08be074c44df69da53012e5"],
    'laCharite':[1,"f645e3487ca70585a6534fb03b670e210c3c5653cbed4c8e6183e5f495477c07"],
    'melun':[0,"b966664ec4f50b49b166c134b7e3d9bc9f0a4c37e4124cbddccfc11bfaa9368a"],
    'lagny':[0,"923fac403fa1fa5108e48b063e12423ade0fb4f636eb4235b2753dd66a5682bc"],
    'pontLeveque':[1,"1f1e3f91a6a66e5dff3c340e3629ae851d199f1ea25d3b302f640287b83a024f"],
    'margny':[1,"a5de308ec0cb8f89979d1f9a21ddc6ed06cd46f480e86ec240ea1ea8523ed022"],
    'compiegne':[1,"dcdd18a43be64acbec652fb58ff0be660c3ed1209f07dd4a5d374dd8e0b032ac"],
  },
  wanggeon:{
    'yangju':[0,"8ac7540b399af63c1db663ccbc2ff08370b155609b90ea735c9989126cb13bcb"],
    'cheongju':[1,"97204e514a2fa5d5cc7c4de1a4a8a0949eddf6a95f16dbec1268c0e4bf85e083"],
    'geumseong':[1,"16ebee7aa89df3d34a197adbf8af67c48292debd168d713b131b875f38360736"],
    'yangsanRescue':[1,"48904bf681470e06f40ff90fc11780e7e20b99dd7cfb29f822b4b96a615b5f07"],
    'sahwajin':[1,"b5095d4f89f8338610fda060d596e83f01a9c62f5a16cdb3894a9ace30e96134"],
    'yeomhae':[0,"8141d14e734d0f4175212dc2e4755c401efbb29655edc4132363e60ccca9baeb"],
    'jindo':[0,"ecce54e3dd2b8dfa5ce9523d597e42d4bee7b040e38786232fead26c7f37f696"],
    'deokjinpo':[1,"b75c795148abb1a193ffad4488ef729b46bc4dbd6d2e69f88ab6292a259ce7e1"],
    'neungchang':[1,"000318f54604ac94285d0da76e082bbf63335081b09d7ef56cc487a8dc3635b7"],
    'najuSiege':[0,"2e5efbb4a5a949750536a298f85b71f981560ecf0d428c279b8649f6d26127de"],
    'hwanseongilRevolt':[1,"914a78ff2dcd43fbaa349696484bfbf7547fdb439567c96c58f2ccca9dbe81bf"],
    'jomul2':[1,"1d6d617d058281404834db1c7f96208977baa2f92249d08fce653f214fb858d1"],
    'yongju':[1,"210b436d9a161ce1ccbe3b3c83918e4e9d20c86c5b7279667656f2aab36ccc0d"],
    'unju927':[1,"dfcd8c15d187025fe560f0a7ef9f83ffa05ab71af7c3fb2bc72aa6e485a81e90"],
    'geunpum':[1,"b18dfb5b2f8f1fc7c557e0de5326b6e9e42188890c9d9af8c64edf4924497181"],
    'ungju':[1,"519cb1e79c75bf0d0cad18c3b6efaebccfdc70b06e4bd2374c8590009de58ddb"],
    'mariseong':[1,"ffb80d9d43b287c9899e9e0b5ae72c968f17679ad8836ac8bab354d012b21a02"],
    'gongsan':[1,"6e4d0c012cde35502a1f90d481f1eb7638cb191e7921c18fb06cb201a0289910"],
    'samnyeon':[1,"ee6f591cb962332db54d1e2e377df269c1f4e9a57546fa351ba11738c55c1e41"],
    'jeosubong':[0,"a561613a7aafcec07ed6851c268176efc571644af2faeccd16b9f6b9971eb1a0"],
    'byeongsan':[0,"669f46077a0d69fed4df0e0c87e82f35c3af907b97ad3d1b28a03492f81f10b4"],
    'ilmosan':[1,"8f3a30138890bad294f03d07c91e987b1d4aa1d0a8db377f1806922836610346"],
    'balseong':[1,"14c203d4edd0565a5a602e7c849c2c962febb5001dece83a4f8b9236be723995"],
    'unju934':[0,"a0e097f11d618e21651236578fb5b3058c1162827723359206e4ca59a3763201"],
    'illicheon':[1,"00a2bb703e868d5e78a00935b8d3ac925e8769f136ff1a817c9332911b9b9051"],
    'jungun':[1,"330537a31813403dc0f5e7927fe1e96d1b3f9d60bdc29b12192e2325fe85bd63"],
  },
};

test('이전 완독 저장 · 233전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {napoleon:15,lishimin:8,saladin:19,jeanne:4,wanggeon:7}[book.id],book.id);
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
  assert.equal(added,53);
});

test('구판 233전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,233);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'napoleon/austerlitz':[['infantry-1'],'weaken','프라첸',.85],
    'lishimin/gushui':[['spear-1'],'confuse','곡수'],
    'saladin/hattin':[['spear-1','spear-2'],'weaken','낙타',.9],
    'jeanne/tourelles':[['spear-1'],'confuse','깃발'],
    'wanggeon/gongsan':[['cavalry-1'],'confuse','신숭겸'],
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
      else if(type==='order')assert.equal(victim.ai,'advance',id);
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
  assert.equal(added.length,18);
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

test('파견과 비전투 장면 27건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});

test('총검과 기병도, 당의 기마궁수, 잉글랜드 장궁과 고려 누선을 구별한다',()=>{
  for(const [id,name,weapon,effect] of [
    ['napoleon/austerlitz','infantry-1','bayonet','thrust'],
    ['napoleon/austerlitz','cavalry-1','sabre','slash'],
    ['lishimin/gushui','lishimin','bow','arrows'],
    ['saladin/hattin','saladin','horse','thrust'],
    ['jeanne/tourelles','archer-1','bow','arrows'],
    ['saladin/acreLast','richard','horse','thrust'],
    ['wanggeon/gongsan','gyeonhwon','horse','thrust'],
    ['wanggeon/wgPorts','wanggeon','towerShip','arrows'],
    ['wanggeon/deokjinpo','wanggeon','towerShip','arrows'],
    ['wanggeon/deokjinpo','kwaeseon-1','cutter','arrows'],
  ]){
    const [book,chapter]=id.split('/');
    const state=createBattle(fields.get(id),officers);
    const u=getUnit(state,name);
    const kit=equipment(book,chapter,u,u.side===state.sides[0]);
    assert.deepEqual([kit.book,kit.weapon,kit.effect],[book,weapon,effect],id);
    if(book==='jeanne')assert.equal(kit.label,'잉글랜드 장궁');
  }
  for(const [id,side] of [['npMadd','sardinia'],['npRippach','russia'],['npBobr','prussia'],['npPeters','prussia']]){
    assert.equal(fields.get('napoleon/'+id).sides[1],side,id);
  }
});
