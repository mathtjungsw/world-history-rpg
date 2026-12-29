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
import { lineupForSave, withGuests } from '../src/battle/muster.js';
import { originalLevels } from '../data/campaigns/levels-after-reenactments.js';

import { equipment } from '../src/render/equipment.js';

const books=chronicles.slice(4,9);

test('재현 분리 전후에 시작한 칭기즈 칸 열전에서 42전 모두 당시의 적 병력으로 재개된다',()=>{
  const book=books[0];
  for(const {id,battle} of book.steps.filter(step=>step.battle)){
    for(const plan of ['original','separated']){
      const lineup=saved=>{
        const field=lineupForSave(battle,saved);
        const data=plan==='original'?originalLevels(book,field):field;
        return withGuests(lineupForSave(data,saved),officers,{});
      };
      const first=lineup();
      const saved=JSON.parse(JSON.stringify(createBattle(first,officers,{})));
      const restored=lineup(saved);
      const troops=d=>d.units.map(u=>[u.officer,u.level,u.troops]);
      assert.deepEqual(troops(restored),troops(first),id+' '+plan);
      assert.ok(resumeBattle(saved,restored,officers,{}),id+' '+plan);
    }
  }
});
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('5~9편의 260전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['genghis','alexander','caesar','yiseonggye','caocao']);
  assert.equal(fields.size,260);
  assert.deepEqual(books.map(b=>fights(b).length),[42,51,64,33,70]);
  assert.deepEqual(books.flatMap(b=>b.exercises?.map(s=>s.id)??[]),['hulaan','otrar','veneti','bellovaci','yadun','namsan','yuanCamp']);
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
    assert.equal(general.length,{genghis:36,alexander:49,caesar:66,yiseonggye:37,caocao:38}[book.id],book.id);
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


// 직전 배포 82283f4177e79beb9218045d265777582da4c8b0, 187전과 기존 재현 2건. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  genghis:{
    'merkit':[0,"2591710dfc63c185b36409682194f3f76ca9ab84a974d1f4be6f24ca119470e5"],
    'dalan':[0,"31b7585630a75e081a70a85ffff7b1e1485b0776cec8de0ae2fec337a38cd62d"],
    'ulja':[0,"1160b5aef0fda91a91a841eb97ae32054b6f85c04e7fccc45e67043c82182e57"],
    'jurkin':[0,"f4c171691784627a342a3fbc085a9a57841c696a8fc9eb8cbfcc96742f229c67"],
    'koiten':[0,"40aee88116065f5796e1d7017b215213e61a526129eb20de6f81461d97fa1b80"],
    'onan':[0,"a15abf81c472e1e532dc6f2999131980198f40b2ac9c65415ba3848eb32d051f"],
    'nemurges':[0,"39e86c725c78592484e8e3cdb3772d780e75918e29928557fd1754245fac4c32"],
    'buyiruk':[0,"c1405064b7145c8027a1623e18e497b6ea7538cdf12683806ebe866ec2525653"],
    'kharakhaljid':[0,"84340dcbd0828aa8d92ea980b0cc666bb3a2fab93c9205194330feedc99fafe5"],
    'jejeer':[0,"58d737b9c6bc8530cdd08adb885dbfb0572808f729a54cddd93f42e875f9881a"],
    'naqu':[0,"9dc12217657411971f6172a934223bb1ca712196eaa3673b2e887f090c04e95a"],
    'karadal':[0,"fd2a4d4c9162b98d6b2d19222e0b64b40e6e98e0143c3a38654527f039923ba4"],
    'irtysh':[0,"4b8dc2ef78dda9d24189bd004a60bda11ec0a27e51aa2da26987ac3667ac2da6"],
    'keyimen':[0,"0a1a45e2402b607b16c90e35baf682dc6c46931af85723cea815e3251a0a0e8d"],
    'yehuling':[0,"177279b2a1110eb15eeee9b7d35f2cff7064da5de66d644afcc50cab333d8d67"],
    'huihepu':[0,"a64020e6756b011bfe1cfce2b9b34af88f1fb1b3bca7756854bfce27eec2e378"],
    'huailai':[0,"e5789264abfb3387eb83e7d0560d6ae460487b3982d27b3685b1e01b24b2e3d1"],
    'juyong':[0,"20d08e156df958e759b1fbef02361f66e6900e59c286b09ba7b49651dcbba7cf"],
    'bukhara':[0,"52c26b46be25547822f637347be1c6db6a64b3a809f84448a2d0bdbd48e8e211"],
    'samarkand':[0,"3b351ce573d722ff0d360fa606c0adbf0503083c5330d10625d84b73cab1539d"],
    'termez':[0,"a6e16b428419525f6dcf4d0506a0422c05b81343cf8a097307d9df7719404d60"],
    'taliqan':[0,"7857d30fccd5624d82a810539f5f70cd9c7e2175d3266bc36d89f5b392a11afd"],
    'bamiyan':[0,"8795f4cfc51b55e3f3adf3fff9bf5fb1d9e5ee44fd17df83508f564618e8cdd2"],
    'indus':[0,"05b8ac89946fa1afe3ba7d20d439bf0dbcfc90dbca02d7a5cea93b42c29fdab7"],
    'alashai':[0,"1661cd9ce4f7a110acbf14ea07607050fe105270244d74dd0ea17a92742b6584"],
    'lingzhou':[0,"3543767784da819a3cf27a7882f6625622710636c6624ea3832c1c5dcd039420"],
    'hulaan':[0,"6b2095ab1ac42209605777c3026b90c717ee748086d01b7bc6666285fe58df9e"],
    'otrar':[0,"a24d0103eb056050686dc9399f25ef71f889043aec530eb1f74aed49b58294e7"],
  },
  alexander:{
    'maidoi':[0,"471032b52f065db469a6b8859395b148116612e87c3b38cf27a8bec85094a3d8"],
    'chaeroneia':[0,"e8c4615e132643f2a6bc06e97ce808ddc3569eb09725d4cdebdef27ca733bb25"],
    'haimos':[0,"f92515248ebb1457652f968b5ada5bc9a3e8353be2743d3cc985d381d4c28473"],
    'lyginos':[1,"e41c7699acec38c54994bc7894d897bcacffdbce1d1d1e6c3d611b9e388d011f"],
    'istros':[1,"02fa2de951b3b374dd829f5d6c921217faf0ddd7562dd19e47c2048190d477fa"],
    'pelion':[1,"ac053f7287dd3346f77586107a5746a91c157493ee2666295f3d5c3898c4fb65"],
    'thebai':[1,"a19969e4968746a385325d8eec3aba9faaddc46ab6e7f88df4ede45b96aed0ff"],
    'granikos':[1,"112b9b0ab3c7f79766018b1a891c4a9d47ab18cc6a8eb046d64b64d5f7c36ba9"],
    'miletos':[1,"b42cd79711ecd68ce7e6137535c07ddb22aeae0844bc328e578ada2415354293"],
    'halikarnassos':[1,"ee52cee0d366533245de8c78b0d0812c6b719e8c97e8f4bd70e9453139756d47"],
    'sagalassos':[1,"82fc8039737e07d8ccc8cc88b583cdfcda415ef5e158d48357246d70936eff43"],
    'issos':[1,"a13ace8f876232e383a290808255835a58fcd4bf1ea2de9f36818fe2ebc91383"],
    'antilibanos':[0,"07b84c6f3b994d2ec8465485e8f85efa4c325b915a42e528204ab61191fcee23"],
    'tyros-sea':[1,"ee02e447e1f322fc26849b053c8d15c10eca78ace1451168efde9b5f1c9fe1ce"],
    'tyros':[1,"583c9d899e14631004c372f9d99cbf6c2e2017e1776021c39a434711250cb299"],
    'gaza':[1,"0a9edf42fea33f9618a9cdf8c319651e207c0072b9e532ea04578d8d92f3d57a"],
    'gaugamela':[1,"7a12715f4e88ebe6b65c954e1674985ca6b0f5c30c00aba4b1d2b69e709f3760"],
    'uxioi':[1,"551b3aec5056fdb368dbed7a56edd6acb320cfdcf884aace862c1f48be96c54d"],
    'gates':[1,"e2daa0bdeabfa56798bce427640c6a82b9d8079082c37ad1375d9b36aec6b346"],
    'chase':[0,"2b708be4ea969e58ed8be2c29c269e98052c6b929ba0f63048111f5a5e867d0f"],
    'artakoana':[1,"5ca3d90bbfc8562303060dfc8374a5278d145779c9383c3240a5378f4127c755"],
    'kyropolis':[1,"a5c59ba3fe252e63cc2e214a4408b7b6bf59532bf6c1ceaeb68d95372b162426"],
    'iaxartes':[1,"de204e3a606e55b1a7d1be3f1855f688ef456fa5fda718e0e66fa28bfd3c85bf"],
    'aspasioi':[1,"34b4bbf592fee6a92228f42ff9c853a38219c66ab46dcbfc57f1c48c5897f61d"],
    'massaga':[0,"84646593eddbebd53202f4b7537a33be6e3e265a03b95abeaaa549a06d2c8dfd"],
    'aornos':[0,"59ce39fabb19c28298c863153f983bbc3caeb7b85619d0de75cc850737e601be"],
    'hydaspes':[1,"05f5d251044f5a3a93117b2ca69aac621febd4fc8b685ee3d761de07683138cf"],
    'sangala':[1,"39144983ba30735a01c4fd6484cb258ca1566e16c0c58a603973747e5651f3b4"],
    'malloi':[1,"3a39f15f2387fefc2cec97b5b973b570e2f029bcc240e0e8a51bbad3bfc6638e"],
    'kossaioi':[1,"9ca9befb98a0bc6e69c7a57e9f88c8b0fd676531322fb7b81b54aca57fbf7a2c"],
  },
  caesar:{
    'mytilene':[1,"f2741222f9e662435e2d9cdee841dabb77bf56d57e7e0ea3064fdf56f2a50198"],
    'pirates':[1,"3046d44defe372492d1cd169621d5154e52da62527a71cd57719b4e682466fc6"],
    'lusitania':[0,"22968c436686d355c4abc417db5370774fab33682495338785415d6cbd532574"],
    'arar':[1,"92980f1125916d46e2f7c61f3ba8bb60bc7da035adacbcc1cd68e25b4167e1d6"],
    'bibracte':[1,"dce0c3657c70aa35acfef101644ef77a4dde3d03a0bb6e037e43a2c6c4150f20"],
    'vosges':[1,"be0dd6e3a01f92855cd80724a8aa4e3b08e86822e9a8e089bf14a220c6765d34"],
    'axona':[0,"ac886edae67bd9d21843d7ec25f651adb7c6b8f7271fb505e62ea18a4404f7f3"],
    'sabis':[1,"9bd59f3de3b3e7086e66258f85e81f1130be3559b7854c0cc1bc9049ea234987"],
    'aduatuci':[1,"18f16c4a81ed6f8f31fc7f696f7a1e5bfea9cb3c6308f90d3643121842e25d2d"],
    'veneti':[1,"a8ba8169430055e63d21e6e4e9ac44bb9fefe397cd88d0ca4cbaa7f9714bc5d7"],
    'mosa':[1,"56c4bd4f0608a1f8efda35b4388466dc8df0ab7fff29554889d19c07908cb5ee"],
    'britannia':[1,"5cbe572bb310b9a430bf5eb21c8b48a1d7e05b9b2ac548c8d9ce8ef3b7f5ba25"],
    'chariots':[1,"80b86ef85694ccfdf2de0e5a919d141eac944a32405e2ab11b0e7943e660895c"],
    'tamesis':[1,"8b40ad0ebe6ad997a02d1a59edfd0ae681fb65e62e230e32dcfa2a1e9b5fba17"],
    'stronghold':[1,"d7cafc9e5ac5a65868b2366104c344173373fcabc1bd11af7cef87bd84ab23af"],
    'relief':[1,"4769cd3f190d09cff9c114d0613bc1593939b5aa10de25ed1256c548e1388a4a"],
    'noviodunum':[1,"74e8c8d17d88b2d06ab9eca2f68ba388ba2f268c42414f8e055ab9495ada670b"],
    'avaricum':[1,"9496f2f7721f134b7de9efabe115c31643616e729c5e32535af3835ecae3f372"],
    'gergovia':[0,"84e7c20482a396493810b540152adde3708f68c7147ad2d99215e92fcddeb73b"],
    'vingeanne':[1,"adc3dd6290ab9c1be011d43068d947d50f4dfd681ee98e54d1b86b468dec5e39"],
    'alesia-night':[0,"7a6fc66062fa9d2aa4d50917cf8a660d6a1a2d401f232d83ebf3c454c7b72a90"],
    'alesia':[1,"20dce2684deb8aef3241e14e93a394a7355d9811ee21d897763e7810341dd8f1"],
    'bellovaci':[1,"0ca4160aac517c57c1ba1c86fab6bb65805a2e4335cb22d56fb6f9f893837eb4"],
    'uxellodunum':[1,"2fbf57cfe2d5c1fed3666b5ea3c3210096a0cbeec2e06fbfc9c70df8aa22235e"],
    'brundisium':[1,"f55ee9f21b2fcb08db547a4831ab051f41f92c7795d7a0b4e2d8de6a4113086c"],
    'ilerda':[0,"cef6339dd8287eadf7401753401e079d87ff87157ef15619285de5680a4605bc"],
    'sicoris':[0,"3e7e2c5dd2b68bb7c8375bb0eeda6b4c7648e99ada9091f78c7960b4ccbd9718"],
    'dyrrhachium-hill':[0,"7fb1f491c76978d9064b3ef23b5cfe189400a57d775e575f24ad9c6c04afb493"],
    'dyrrhachium':[1,"f8f6a64682d8de8fd05736f8c84661287d7ce38e95795e1b742cdb661143e14c"],
    'gomphi':[1,"2668a8a42f76b41f4c85af06f30d73839e8f079e312fec5e2845fa9d05f2c42c"],
    'pharsalus':[1,"b71a8d950187319bb08b75d25a99384d9b0b0affbf4774b33ea6c418b0330c31"],
    'alexandria':[1,"2f338d6b07a11ce89cce957530b3d41a246e61ac3b2e1320b1e1a96c557e8443"],
    'eunostos':[1,"f5215760cb42696b8a9fda9389b26f0c98c9ebd949ab8c727436b9c57c452748"],
    'heptastadion':[1,"7dda34e028b7d6c8d99f3eeaf4e1c9b4423d68e2413f607674ef5840ee8ac6cc"],
    'nile':[1,"f88a9045fe80ee7f18c6c3fe29f6e380c066faa6d79956530521e753b55e4492"],
    'zela':[1,"be62586b51e2229bc894586edf4230abdb7b937cabbaae2efcb87f59866be093"],
    'ruspina':[1,"527b6814ab9ddf27a954e41d0f5d493654f2a46e13fd8e75c20d8d87c44211c4"],
    'uzitta':[1,"cc0b140b0d3165775c80af9675da1af686d1048babb9e85c7197a19b95468e79"],
    'thapsus':[1,"2d838416cbf5d4d947baa04de291973b364d316187e015fdb851ad94c001afe2"],
    'ategua':[1,"8df9858319d7ff2d7c467d7119d75eb79c835f776d759ba69ee74fee1a5daeb8"],
    'soricaria':[1,"3d42152ee4122808bb054be880b5522da03d3a15414a291b9ff4b31e2f460aa1"],
    'munda':[1,"caa39c9dcd2d26d91ef91f7cb2c70b3455bee1a221bac8a6a802856033c3293f"],
  },
  yiseonggye:{
    'ssangseong':[0,"9b0d077f597a9a98c0d51d95c1964a5c89391f7f50f4b623142236cd830da886"],
    'dongnogang':[1,"6593aa07d3701e4a896c8bd058e86975c9d61e202ac09e9a087ba337a8e66b97"],
    'amnok':[1,"92d93533ff074b4a490b36d3d65b944d5fa7160871ba63ae1fa7bedfa67959ef"],
    'gaegyeong':[1,"18feeed22e4aa2fa9fdc4f3dda326a35da7ca2aac124525f5d54061c83762cb8"],
    'dongmun':[1,"f9ec0823c8b0c99ab5e74fe2f4704ad96cb18c3c74444cfafa6d34f355d1c8ee"],
    'deoksan':[1,"33a02469e50375ce750dafa780337a53102c9c1dc1b3391727ddf4eaca7e5d48"],
    'hamgwan':[1,"9a03d576cd47153bdc2ca6897dfb3a6b54d14ca437df189a2c6e3aba65cd410c"],
    'nightRaid':[1,"b3ecf2d538bf0b6933aa6063859d3d29942a3e270df85ea9b65b6d3a0fa45b95"],
    'charyu':[1,"0b69baf59da73f4f163ec09ed16f8d9f9dde26f14be6d520a735c3cfc186d83c"],
    'daldan':[1,"ee3e8991a947f54e30d7483ba0670f2cb74a8dd6a0cdfa1ef0c87b35f0835016"],
    'ridge':[0,"5f6d3f9230eb2b460849af2ee9f10e42d7ecc135c25831f2455570dc400f6a34"],
    'hamheung':[1,"d115a4daa455809e33e10c3a6a03fb05eb0f306da98f53991a9d412ce0e4370a"],
    'dalcheon':[1,"2c43d83d299703fbcb575645e77655a33096f9c4e1dd363b27774b288779fff0"],
    'cheolgwan':[1,"2c5497e3c8540465ae0c1f201e6705a670ce4918f9995c1e00ae2d0442c12d89"],
    'hamju':[1,"009bd19bcff579d277b5989c6f743e1e61c62b6c1f3b447af11cdce2c3e06881"],
    'gongju':[0,"8336ba939aee926c228ce72b3f85704e4d1048dcd53066b3404d86c85dc1969a"],
    'yadun':[1,"e1844e81a6f3683f5ca3938eb9d7fbeff070e90faef7f47f078baa16bc774eb0"],
    'urasan':[1,"3e4789f8be0f6faaec729a585fb8914c5563c7e2f8cbdd24e3c2f98f003df8ab"],
    'yoseongField':[1,"88d686e590abe634ca9412731e202b556f49d02d13df83a840d9692f04f56f7b"],
    'yoseong':[1,"0dc6bd3f8a620cf8f80d8c7be1b4c31e9581dc75886f792040f061ae2d3b0c95"],
    'jirisan':[1,"96ffbb6e332b217cb33abd5a22dc0062114795491b696604cb417e9e4346325f"],
    'cliff':[1,"1c0e4a61b8f3dcecd1f46fc13f1abe23dc038d3bffd0ef1fef5e225f34094d31"],
    'haeju':[1,"6a916074f66f6b0cecd905f672522b847bee271304f1f4b117dc4c196947049b"],
    'hurdle':[1,"fea4fe4e8fbdd7ca185befd090b0bf96c3730fd13704d09575cfb8c3bab63c17"],
    'haepung':[0,"dcd637c4a73116178cc335a94c9b2cc1353dec856fdf109b437a25215bd3cc5d"],
    'jeongsan':[0,"51edc947e99064ddfa971168a77cf10dfced3772d6c5301d7bb545ba96bef079"],
    'hwangsan':[1,"a0f50566241114bd233b116ef260d0f125959a5d8ed6e81ae764947e47eabc36"],
    'ajibaldoFight':[1,"0f3274a1ca6e7d3ad6bb57c04839b10e142157ba29b85593e64dc3a7b4ca9f4a"],
    'summit':[1,"3e285c03eb75dcf33707733939981c388f77deebb742cf5fd4b18379cf83373e"],
    'gilju':[0,"479d082c4c7b01b6daf280b52c7935a61da8a41b83751b55d832337e207f95f8"],
    'togdong':[1,"285892f8faa8703524b25cd58136316e7d30d55eb9379d8ff373cb7aaf58385f"],
    'cheonbul':[1,"5b87681386be53a2458dbc19f359dafdbf0f26e1ab7628cde9631ec90a37842a"],
    'sungin':[1,"94f7cca8a9102ed713742233e094c4b91c2295d4e30109146adc4dc1ce3dfc0e"],
    'namsan':[1,"4044d05da59067375fd367a66c5411245ccd96d49aa58026168af508d660c8f1"],
    'hwawon':[1,"0bc56a099959bfc7ae318fe46c16c7b677d9fd0d2e5c3f94c3072b2ab72b419b"],
  },
  caocao:{
    'yingchuan':[1,"8a7df90bf2da4b141855477b9b1e8a0a69307253cb649f72f37ae03a4cb9aab0"],
    'bianshui':[0,"a4e4ead40389e2f841a8209ca93424412408b5147637bd2547a3a848e0fed029"],
    'longkang':[1,"7b6a4d3c94796b819fa96f7710e1e64bad69e63f4fa13fda46b7468e609e2b2b"],
    'baiyao':[1,"b69516b0af6f409df601541d42d54d97d46b966148c5bcba36ddc93a38f172fe"],
    'heishan':[0,"5025d56fda4e2604eb3933e00dd3fe17bad07cf9b772ff6f87e8b2e5ae3e8e4a"],
    'neihuang':[0,"ff1e70ec58a9fd076e17ce9a30e4239637e5741734104a70c50e8f0c62adf674"],
    'shouzhang':[1,"469a97e8644b6aecfcd839ecbad24c23fff927b96d92ad2c98eaa145bd482afc"],
    'kuangting':[0,"39d1768b9361aa96fc61339b575c6f38978bbe4c002220107826db11fa9cfd5b"],
    'taishou':[1,"afe2510e94a97fb5fa18a7dc7ba9fe648c51f322a582a102de8b27d74452540c"],
    'pengchengTao':[1,"1353b3e11232bf31d99538dcc560d11c61c6ab14aa2b617ed83dcb4aa30070b0"],
    'tandong':[0,"6aa80942622b4c437f00969a3ac9a5706d615120242962b6c25fa03cb4a8b84f"],
    'biedun':[1,"e0a66c0d47feee77d9318db6965ed929907319756cb140af6e28422b886fd124"],
    'puyang':[0,"8e8ff5e9b8ca119f1a324e5c5a03ee1ce27d31e3972988300bf299ecf5113206"],
    'dingtao':[1,"4b45f608a26de7456093a25a35db66ac0d2cd9cc358c62afd7fb47c4ba4e1525"],
    'juye':[1,"6d62feac48b57602636e7afa0478b06c5dc1cb956eb23347fe67b934add2ffb3"],
    'dike':[1,"4812825942d966495add314a8872c54d62059db7417efdfeeaf9fe02d836a891"],
    'yongqiu':[1,"d78fc1ff63f3689332ab35f9e3bf3b37dcc25248ce18709ee0350ead07f768f9"],
    'banliang':[0,"761554b6facf5b1bd722cbb31cb35d613330f8a3dcddbb7b6fb5dc29e654c5e9"],
    'liangField':[1,"d542b1acf45410829d7a8f3143e34bba05c4383cf14d0fab39a20f71f7bd2d2b"],
    'wancheng':[1,"f23129dd1c44fd200d404f39ebcc8b91a7ecec8698f16c93b9e1acea3e262c52"],
    'wuyin':[1,"82d9c58598221c427540a9efb4cb7714885847f3662eda15c6495d1a200941d3"],
    'qiyang':[0,"a56d64d1ee8ec2c33f6d837243692315b54ab3ff85e8ea995b4d3ffc1ab5fc98"],
    'huyang':[1,"870971c050cc5612156cac0253b7eaa1589236ffb5044b5b7740464e67eed019"],
    'anzhong':[1,"02fb337c59e80920a6d1c64a50e54604e6d06cbabaea1e2d1e73915e1e99c78a"],
    'pengcheng':[1,"1024c2882f2ab8d53a288436623a9533e7a6945d69b717741b3584ecb82a2dd3"],
    'xiapiField':[1,"ad8d5b417d6eb155c69c9861fce9065130f0553836a9658c8ff49796b99ec1d6"],
    'xiapi':[0,"16bffe15041b675b5393494151482d805e97346513ae8f55d902179a6fa31c72"],
    'xiaopei':[1,"c89255cda881c9f0f1b0e8bafccae61b9476f06d84dc335c7083a607ee572334"],
    'xiapiGuan':[0,"cf17cad35cbc5aced247dc1ea5f52fc36917e5f17d2b26c6018e9d19aa09bb3c"],
    'baima':[1,"09724a03f70a6274f32ac2529ff9e8414938346c6643fa342bef1d0e779414e6"],
    'yanjin':[1,"6075c574923a5d858fa79b333df44a47d6be35443da6290561535f790cd0d60a"],
    'guanduSiege':[1,"15638dd8a0eb6a087c08ce03fb15a2716ac822cc0d7c03b5e11b720b768519ab"],
    'wuchao':[1,"701fe6f03f07aa5b615b3c44015b0e845ee233edf6cee5aedd1a6406b40fe45d"],
    'yuanCamp':[1,"3493617a9105ef9cc8e807c7f6af095d7c66d98003c3470a461ebf72281da3c4"],
    'cangting':[1,"3331916c9c814ed0d018513fb27856c14bc5487a13a44c57c814cd0411c46269"],
    'liyang':[1,"c287f41c23047462e379dce31a3da051f044d151d0b05d844bdee905a942c079"],
    'maocheng':[1,"c751b4d640bc32cf86ce7ececc7a2c6ed8b509fe40fdcffc224ebf0753ff4b6a"],
    'fushui':[0,"511ad47de152b8b71a1de7820ed246cfa521836ea4108a75ca281c400924e460"],
    'ye':[1,"53a75247a143fb52a74ca69ca951f2ec6c701f277a19fadce5674494ca7e0550"],
    'nanpi':[1,"0866df5cb1be338c5bcf62db31e3b4ea8e855e997ec6174a1379d17b596c2c90"],
    'zhuojun':[0,"e9bb59d79b68aee5554eb8bf9e287f5894c3e316e612a1761482197699ce297c"],
    'huguan':[1,"e2e95052622f8f12b7a2637b68e07d6cedec151781bf07c131171ed971be71f7"],
    'bailang':[1,"fa93e2c1bf141939ebb3589ab055771c2332edad5a778a0812efd22c6d48ee7b"],
    'changban':[0,"3f09243ed5fddc10ac5e3d397537ef4c2e9abf9de9fc6b8b1292469ea801c488"],
    'chibi':[1,"e687a18b5224266b114df0ce4cbe20d4feaa3323a9fd8ee63ae105f319b5a795"],
    'huarong':[1,"ad36239b18c81b6516a4fe27a481c18d9e77a7412c94ec1fba3268f040aebaac"],
    'tongguan':[1,"73d07317dbe724fc04d35bbea38d42b56b4a492afc1cb26ba9e01f9fa70d2f29"],
    'sandcity':[1,"f81254905a2914f8d35da758206ed3f23ba462ae50c49192fed8fca221e0b337"],
    'weinan':[1,"15de3ac646ead8d73a2ba42cc628d97b7146c819954f42f7b2f1bc6245924d07"],
    'ruxu':[1,"e6b2e81750201a09b9f9a27f43688c40e6044f804d1b712e23f1c0829026ae0f"],
    'hechi':[0,"2735853e381344cb98050d7b2330725522d0abc89218996302f7f9f172ed9ddd"],
    'yangping':[0,"f6e8f50304f6fecbd27ee5700a3edd46ff103409d6300db3f341c7214929ce9c"],
    'ruxuAgain':[0,"d9e46aecdb2c4eaa400beda6c51cfeaeadfab2ef9659ac63f192a5243c3aeb48"],
    'hanshui':[1,"73a4eb281d3bf4bdf39f335ea33002ccc4853e5b3a7a63fc33b916699db82ca1"],
  },
};

test('이전 완독 저장 · 187전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).filter(id=>!['hulaan','otrar'].includes(id)).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {genghis:16,alexander:21,caesar:24,yiseonggye:0,caocao:17}[book.id],book.id);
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
  assert.equal(added,78);
});

test('구판 189전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,189);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'genghis/yehuling':[['spear-2'],'confuse','목화리'],
    'alexander/granikos':[['cavalry-1','cavalry-2'],'order','기병'],
    'caesar/alesia':[['spear-1'],'weaken','기병',.8],
    'yiseonggye/hwangsan':[['yiseonggye'],'weaken','갈아타',.9],
    'caocao/wuchao':[['spear-1'],'confuse','깃발'],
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
  assert.equal(added.length,36);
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

test('파견과 비전투 장면 7건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});

test('궁기병·장창·투창·투석구·노선·쇠뇌와 고유 병종 연출을 구분한다',()=>{
  const examples=[
    ['genghis/merkit','genghis','bow','arrows'],
    ['genghis/samarkand','elephant-1','elephant','ram'],
    ['alexander/chaeroneia','philip','pike','thrust'],
    ['alexander/haimos','langaros','javelin','thrust'],
    ['alexander/miletos','alexander','trireme','ram'],
    ['caesar/pirates','quinquereme-1','quinquereme','boulder'],
    ['caesar/axona','archer-1','sling','stones'],
    ['caesar/lusitania','archer-1','javelin','arrows'],
    ['yiseonggye/ssangseong','yiseonggye','bow','arrows'],
    ['caocao/ye','shenpei','cross','arrows'],
    ['caocao/bailang','caochun','horse','rush'],
  ];
  for(const [id,name,weapon,effect] of examples){
    const field=fields.get(id);
    const state=createBattle(field,officers);
    const u=getUnit(state,name);
    const [book,chapter]=id.split('/');
    const kit=equipment(book,chapter,u,u.side===state.sides[0]);
    assert.ok(kit?.label,id);
    assert.deepEqual([kit.book,kit.weapon,kit.effect],[book,weapon,effect],id);
  }
});
