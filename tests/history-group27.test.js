import test from 'node:test';
import assert from 'node:assert/strict';
import { equipment } from '../src/render/equipment.js';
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

const books=chronicles.slice(14,19);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('15~19편의 289전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['nobunaga','washington','liubei','wellington','richard']);
  assert.equal(fields.size,289);
  assert.deepEqual(books.map(b=>fights(b).length),[42,21,40,91,95]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ['shoryuji','kanegasaki','hachiso','kasugai','otaguchi','odani','fuchu'],
    ['longIsland','brooklyn','whitemarsh','redoubt9','redoubt10','yorkSortie'],
    ['duchang','yangfengRoad','chezhouGate','adou','zhangfeiBridge','lingling','baishui','mianzhuYan','rearguard'],
    ['obidos','sobral','majadahonda','ventaPozo','saintPierreHill','genappe','cambrai'],
    ['daxAgain','pierreBuffiere','brothersRaid','didemus','squiresTower','baggageTrain','arsufJacques','figCastle','nottinghamKeep','verneuil','issoudun','andely','dangu']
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
    assert.equal(general.length,{nobunaga:54,washington:53,liubei:44,wellington:48,richard:58}[book.id],book.id);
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


// 직전 배포 09a2d375e3ee9ad9b29ef22d46ea535ae55abe41, 본편 278전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  nobunaga:{
    'akatsuka':[1,'72d572bee6807787240660c5b8d08959d8b48ecd743064693b3931feb5a646f5'],
    'kaizu':[1,'313f3f9ed3fa1c27a9f35cc0441c5fc787d392e16036929924acf73235eb79b7'],
    'muraki':[1,'3b99fadf197da52befefea471ea8992520fe30a34123e490829005a1f0a5a2ef'],
    'oura':[1,'64129184dc9b58c066eb5a4a088274dc76aef5145b9b251224b2ef1f5e2d9ebe'],
    'ino':[1,'c9c9bedc786a09235dfd5966665454f6fbe063d5944bf32f20c954098fa56e62'],
    'ukino':[0,'03a4a2e01aa4c97c23bc2f7d35c44451404b227cb6444d926026aa92b2bde4ab'],
    'okehazama':[1,'c1f8c2cc979aa32ab533f1908ffefbbc4ece143755fe252af5c688bbf25f973b'],
    'umegatsubo':[1,'b640a1389bc8b52ef7b05b94570b51360300898972f0e10d8e0f4f7d108ec021'],
    'moribe':[1,'13076bebdd9c61b82aeab8a7e876568c340a192e585aa19b9668cafd20c7aa9c'],
    'jushijo':[1,'ffe68e286e27930cd8769ff4c2cf10a38453a5a70af93e1ac9fa7c32d9e21adc'],
    'sarubami':[1,'31f745c9c0f73758bbebe53c38f31c9ed645b503e15154c465580d6aba142416'],
    'dohora':[1,'9d597d16351e84bb0a319a1360297e63ef9ba942a2277e595946cb60237cbe60'],
    'inabayama':[1,'79d45fd43eb5775c3d3769beaf4c214ceeadec0347d4b39d0d3c2a1af0b873e6'],
    'mitsukuri':[1,'eb7ea32220149a66ec46c4f6fde2d3a35f5263502c6e8d1432a5a52be621a4ae'],
    'shoryuji':[0,'797de0214a768ea09c7121ae4a00871f6e2fdb003bf39308a5b709557b94e924'],
    'ikedaCastle':[1,'c7cbde88a399d8c269dcfaf6230d08e58dd304a1c8d79831d961834bfed4f63e'],
    'okawachi':[1,'9d3916eb9a42edcf9c205091d8dd0677eb8660b7dd9aee32b5ba494db711602e'],
    'tezutsu':[1,'2e983a60e49a19a8f8c680b35eb4df3138d36120ae42cc4ba82bf9852c70e88a'],
    'kanegasaki':[1,'12bfef28ce4ebe61b0e25cb62e2042bfbf3df9c913cc6fffb203116b053c7a34'],
    'hachiso':[0,'42d116972d500b2ff70ce67665340f5ef89669acf9ff4b7900ccddc7476156e4'],
    'anegawa':[1,'00926f02e4e49543eb9a6de59a4033a20d0847824a6d3e861cbd42b0bc4923e4'],
    'noda':[1,'342c3a1a59e2e807cd7f8000184dba50680a7b9e996a2000d84c16549e7cd030'],
    'kasugai':[1,'c95040bf5b5e6d32c71deb66808d3ab3918197966adf1e54cf235d92292c01d3'],
    'otaguchi':[0,'45e2956dbd26f3fa3160666867446945cf3919592430464f0b395c34d6b7721f'],
    'shimura':[1,'fe28f20d095bf40090f0f9bfd22ef0d320e3459c4c25dc43457adb48174a384a'],
    'makishima':[1,'fbc9d06ee27786e2d1a050cf09bb176f8e6bf2f3d7067983ef3bae6a49191f7b'],
    'ozuku':[1,'2789001bc4655c6854b5f74c4c964b7bda3388ce501add2bde8af9ac57e8bb50'],
    'tonezaka':[1,'310271baafa17044174d79b0ec1532f13dba0913f05f5de7e5658f571189b9a4'],
    'odani':[1,'5a6f49b2701c3393e95b81ac3c7facfc88e3ea4ea6da230190e75d796ab9f579'],
    'tado':[1,'ea8d8aca414743c23844df5484ea6e82c770b1f4f61b223e88dc90c00271a003'],
    'nagashima':[1,'635d2bb52b33978581e54c646079f7ad7555633f66a4820695cdff78e16e1262'],
    'shinbori':[1,'bbdd93b07c9b20e0d08d5807d1fe7a19edc4edcea3f6de3688f0fbdba9276374'],
    'nagashino':[1,'ead63787a40f5d2d929ffc6fcef26a45e87e38e5409ae245ea1692f53eef97c4'],
    'fuchu':[1,'e117fc94115d9e5da56a6b68a317f3b52cc918c8a2d0753295e5fb6fe61a5fef'],
    'tennoji':[1,'aa1f21a14432d7589494b52cbd6964f84b0215bc360fd1696de495e65cabf9e1'],
    'saika':[1,'9fa5346f19f240e41901b093f33a5a28b39dbe46dbe21fd4546314b7d90e3bce'],
    'itami':[1,'d7ca7ef45979ed6afc8bdfe1cc51dcb8903cc9c320818dce81d3a5910e09d193'],
    'honnoji':[1,'bf8778775fc576d86645ac9f93456f045f842cec789374fa2172a98f25fbebb0'],
  },
  washington:{
    'glen':[1,'bbe6e17efe60a1d490e3093e1df1a2e6d7e438ef8950d38c70278e588b76bf6d'],
    'necessity':[1,'e972f5c32aa801a2935bb95b09f4ff0a566c275f9bf776df3d393412056d1f46'],
    'monongahela':[1,'b96181bcfffa32c2b8dfc96972e00f038149dca99602b3d0860e2089783e9c8b'],
    'longIsland':[1,'1286838731b9b6f1fd19aa104fb249d343f039fce4548f7a1a637b2b8e766090'],
    'brooklyn':[0,'ef94a24265fce35ac227227d0beb4776c770bed4f50ea80f70392a39e959dd2f'],
    'kipsBay':[1,'b3bde9a6ea509c9d626cc00e20167b1868193ac46c34e39cd45a77a8afcc4f98'],
    'harlem':[1,'4c3f9a28a832367c48188768bdf3d81bbd050177e7b46c0ec92060a184d27011'],
    'whitePlains':[1,'3954e2686ffa6292a6df5fe553e8796ef70f61eb85b2c8f9c16cae1f2ef0caa2'],
    'trenton':[1,'d46e09491bd390e6acfca6b9e80c5574b7c4bd76c8ce51c410557d2bd5c716ab'],
    'assunpink':[1,'376dce9afd78bf830c85bf25a312d5e3be2ca4c7f3a5ba06bd0f8e67dc46631d'],
    'princeton':[0,'8c556dafa5744de4d5f68877a4ccea8aba1b65d1f3bb1548ea8d6a556b4c05d5'],
    'chaddsFord':[0,'7a1e18555c02a2485d52baccfcbf1f68b6701d0ca65ab5df0f79bccc7c827723'],
    'brandywine':[1,'638b2381a204741a6efbe5ff2f2882112a9d81426a12c3e9ff998c79f696cdf2'],
    'germantown':[1,'d9d9f3f5c17736822903b4f3dc52dbc735a6b3a66bba61c092034b25e824387d'],
    'whitemarsh':[1,'61fee9d136ed70c292a2dd8672485b1132ff412be9839cc7895f8367e999f3db'],
    'monmouth':[1,'f4f87e0c2bd9801540aab9cbced8f552b7ba51220c355df9d5d4bb36200a6487'],
    'redoubt9':[1,'a2e153b26483b92d203f4d0394afc2327e62b5914423212826fef78090908ef2'],
    'redoubt10':[1,'6e9729294626b00fae7b9b7ca2021031c2905c97f8b516d2c1c1bc1a15ce7e75'],
    'yorkSortie':[1,'9be72967d6686124c325c5ed3a76a0e050dd849042782ba1b41eaa88ebad8b8b'],
    'yorktown':[1,'4f00b0ffd57f31a286d5dc2e259d14833979bc6dc5a03cf2f46e89efc1e43ff7'],
  },
  liubei:{
    'daxing':[1,'5da73aac05442a36b5988610b760dcd8b7222bfd1126030aed721cd87fecadaa'],
    'deadField':[1,'878c04cb9bfa40eac23ef62f3405760a2d3c6c61463fe2860d49b9fde713881c'],
    'danyangRoad':[1,'3f56c3378f44ee0886e560d5d3519a9bf76c61cab9ad7abd170201c551f6a9cc'],
    'gaotang':[0,'8878dccb71c8ad2cef5dd3232dfb0e59788d649d00a984bea01bb42eb88f69f0'],
    'qizhou':[1,'2d7013da401f87b07bafb8ad928fad9cfc9f82552e5c5e30c25c5945a2d63df1'],
    'duchang':[1,'33e35da927b1fb45bb023c90aaeaf9968a85d6d15d21e6c47d9d8d0404e2470b'],
    'tanEast':[1,'d42889e494e9c1eefbcd11fe43df00735a4d22dbebaf9fa4d3eeba31e58a3493'],
    'xuyi':[1,'e22fa0920255155f51ef006cf48bece6d5caac1f377a09b9343c1d36841cca1d'],
    'shiting':[1,'857ce76ce32b0ececeefbcdff99f72073c35c0e53d83922a4759cad5491d6be1'],
    'guangling':[1,'2121d42edf3882a0370d6c706c57ed06ede69975e5bf944860686329f7b97792'],
    'yangfengRoad':[1,'bec5fb4150a6362b9f9be7c4d16a502a2803cf0d5c252be15e1e90e49c3b1061'],
    'xiaopeiWall':[1,'ad8e852ecb5d8e86263a6f58df1765c859cdc34179d017076649a8c393e0c1d8'],
    'gaoshunSiege':[1,'f4b350d7d2f960e6820873f75132295488a6484f6b89a6d371787554b3086e84'],
    'xiapiFlood':[1,'9fd1cbdc2692ddeead997beff21a32fee340ec7e2a2b9e88001649e87d613307'],
    'chezhouGate':[1,'070bc01b741691df77fa1cbb9badfa7611f4063c179c4cd59eac95799d7eeb10'],
    'daiZhong':[1,'e6e9d6249f0318a021d67ee26f9abe5545c400aad408d6ccc07a87aaa8e15ad6'],
    'xiaopeiFlag':[0,'f1449c5efdb7579ce715467eda39de0f6f8b9be60c9b6b5d0002eac01402ba18'],
    'yanjinLiu':[1,'10c2be5a91b705aaab4c2645ea0235d351c3bcf62ef88ec8b963c4380e5fa207'],
    'yinqiang':[1,'3141a148ca005d7433ef28f63920c424f8adb9a7715ffa45711effc7149ce5d0'],
    'caiyangFord':[1,'da456e1c35e5dc0ad08dc25f99735e267824bd43aaa702b91b731ac62405c66c'],
    'runanFlight':[1,'14efcf50c7bdb082d914a08e4f5ff387ff81df4fc9e2f4ddc332e3721b4fe3b6'],
    'bowang':[1,'360881c6feba7e4c5151077070be79efc85e9420cb96744092186e1c71d39f06'],
    'adou':[1,'3415ccc667e15b2c7f19772f285e68d0b1cfa4db3c5b91fb37d68ed1af2555cd'],
    'zhangfeiBridge':[1,'3b49b0d57270f64b968d966788edb1162cb79566bfae199eccd87b7ada33f13a'],
    'redCliff':[1,'7753a4a07aad7153f3ee6f70efce9072baed848ade8db313c420d6fd1809d0ff'],
    'huarongChase':[1,'c808d5f0ce42046e6da5e6c030616fa02dbb701fb4aa5b1287eef233ac0c8198'],
    'wuling':[1,'79979a970bb65bd2ce9513b0782a2038ee7f30a8907873915690c947b2dda4fb'],
    'lingling':[1,'8f78df9469eb927a08b7f0b284af710684f5cd3ef94ca6712624ac6531dafc95'],
    'baishui':[0,'4a6eeb6d6eb2f2eb09abbf66f2d6e72a998fe31ebe369b82ece7ec5379b04d0d'],
    'fucheng':[1,'15bca3e643ecec0501d24bb5c6f55425005e6afbb7f42dc04e96a29738ea2744'],
    'mianzhuYan':[0,'00694a030baf383e9f82cdc2eead3128dd86d82b03b6d4705e600dbaf605f51a'],
    'luocheng':[1,'f63bb789281ed52e86a2d0b7b618d4097f4f3d57c223a39958110cf9791c4f06'],
    'yanqiao':[1,'5c4291017ac0011c1ccf8aeb9bbcf240e24347e4845c2e2492581241311c03d6'],
    'luochengFall':[1,'2ef674e66681526c3946924b2b94a476ce2b9a1eba14b56b9054894e5c8a7aa2'],
    'chengduSiege':[1,'62192afd941cb5754088c14874cd884124c4d9c58a7cea4e9382bc54c956c9c4'],
    'guangshi':[1,'953e99e9b5aaf877a7d07355543c929beab2271516318c24ca1a1241adb099e0'],
    'lujiao':[1,'06b8d673fd17ecedb40477fd87d6754ade4179a891eef5174c564e5bb00ea9b2'],
    'dingjun':[1,'ce51db52c49fbd5079ac1350e11bceac00bcc7e7e4b4038fd9ae07a65e59a63e'],
    'arrowRain':[1,'c22c4c8cf1f1acb0445d027ebf700d97e6b828cb62a87f1292d70906e134f524'],
    'xiaoting':[1,'8e639b7ae6ee17875790ea7c6d30f416635f25590c24f31605ffad8e5ada4e23'],
    'yiling':[0,'cdea62de8a8e28bb889e85fffd253117d4bf3dfa6aa2d69f31c0a3d6260ef126'],
    'maanshan':[1,'686b646443cf562d97f0fe34f16554623672d9823f517e7d37970c48283769fc'],
    'rearguard':[1,'a9c4eab806d39dd127d403f26f3331a4a4e145197691e7b89777fb924805f69f'],
  },
  wellington:{
    'boxtel':[1,'d1990a72ded1111cdb06d7f1820e2a6b1db4408bf1d1a1bc2ce74976a173ce10'],
    'geldermalsen':[1,'130ed0afa46cb4aed7c3f2995ec46a9bcfdea139a85aee66ea753fa38d09c4f8'],
    'malavelly':[1,'52f059835e40b1ba3538ad4b032b89335f37b05d385ebecb4b7d60a3174c0267'],
    'sultanpetNight':[1,'12d7b7b286e623fa604d6273bd15656f0445c96f74a4a89529c01de85e9c1eb4'],
    'sultanpetDay':[1,'f6ac0dd98f0e2cea40b737206835860802a699b4247999705dd063de8011b2b5'],
    'seringapatam':[1,'eb1ef61cfa526d986bc6608b488caa8ae2de8fe2a04ec21757f9c61038553ac2'],
    'malpurda':[1,'8e98e6869c4171004bfd3a2d6cb3f9f6f04ea36d32d3c71aeed4d699a9c8307e'],
    'conagull':[1,'ce30e32a22381238e4e1c9e059c34a8d2e73e5afcd446fd5f2afe085d9d178ac'],
    'ahmednuggur':[1,'ace231b961cd6d1c835813779ceb59b93e78c72911b29f3ff03021da899f1cc8'],
    'assayeFord':[1,'9c5a31c0a3a6655ea48b05c93a89ee918cf4213698d6d7a1fe5e3fd1d46bcd5f'],
    'assaye':[1,'5f2e2e1f80bbea6c6f2d11d97d53c121a31b02edcd0c5f9eb963bc0b1e31c43a'],
    'argaum':[1,'97aa2ea6c65fc93258438572e196782d2762c1ab1f2245cbd1e054c94b2222da'],
    'gawilghur':[1,'5b294b725e7c95f13b7332d311d1962b7b26e79f8d593fa033c7e39285af674b'],
    'longMarch':[1,'21a1c292888c48e3798ec4c0fb6e89e1646bd50cc57cbb98fa770d510bdfb63b'],
    'kioge':[1,'aba73e0a64eeea5890bbf5d6459a4e3fdfb3d7b5cf51efafd46bfe59f473a448'],
    'obidos':[1,'bf9281caa05b3d46aca905becb1365c59bb9199a2ab5b4c3e4f8050885dd36ce'],
    'rolica':[1,'b14f639201c8a76b45a70e408a01d20698b6502f9e202870f2f764c67fa5d6f8'],
    'vimeiro':[1,'5c0eff9e92e08e828b23835fbd3ffa58ebea87f53312e7d4a4781b8840a64377'],
    'vimeiroRidge':[1,'2673d33b12a4320f614c448d75b479d7df519dafd87111c2dab4522a0d9e1a9f'],
    'grijo':[1,'8ca8adcc1c74f69523230112e8592e6973001761123859ba962135385c8ce13e'],
    'douro':[1,'30d2db583dd25a6cc5a4f2b3074fc7ceadf5d40b2e2392fb0d01936e0fe33af3'],
    'misarella':[1,'02841d6dc38e4d98b657a7a11773bac517ec658c85e6cb8daf78157f2b3ae2c3'],
    'salinas':[1,'4ec7c74b4f3306147f6df4fdf845785dceab24a4b83941406e31ac7ce8ec55a1'],
    'medellinNight':[1,'642b02dbd2ce1928f12b5c9d6211dbc33d8f9bdf50e63549045f3a660cb4d48f'],
    'talavera':[1,'1a9b4d9738ab84b10d59b1de2dd6fdedf949c676a0abc411e75e0770e89efb1b'],
    'bussacoPicton':[1,'3849202ebf4fc654205c38a0db70c452135606ca59b5721dd32d584e394eca0b'],
    'bussacoSula':[1,'43bc66bc52f403b4ab5a6951c0f9c3b38d251b97f8e5cd882b543ef6d6ae081a'],
    'sobral':[1,'353e97549a57e20b3a5561dcbaf66bf24e94a82eaafcd3368c8b3442afd24092'],
    'pombal':[1,'326236d4648dab5fb9b75588baea414aa5e4b859585ea34e5888d8e94287a4a1'],
    'redinha':[1,'a5d7992fbc7e66fe0b1d3a8f878d40a85571c942673f18cae55a39609d8a3a84'],
    'cazalNova':[1,'874fba146b391efd8b6e24baefac76e4088e49fe19e227b9ba2b4a225b0dd460'],
    'fozArouce':[1,'8526b4e8f958e79f59e30d162795401cefa75cd11fe012a614f9ba95df691340'],
    'sabugal':[1,'4a71f094cee05a292bc93faeda9cd1271570ed95f78a5acf837fe7f7174cd8d7'],
    'fuentesVillage':[1,'b5a721e89ee8a100a0a59cefd363e88c94af88d5ab1736f1c914273b418decb7'],
    'fuentesPlain':[0,'c8d30dca21f0cbf4afabff4e604bcb740497270dce2762f53d945a982f628b64'],
    'fuentesChurch':[1,'028a432d206022c4a8fc2ce2d1ec5861e80aca82df8b181309e5a9ad1d45ed91'],
    'elBodon':[1,'b634c2aa24ba7373fb86d886ee484fb5d7560e2800f1b729973e3c9600216cca'],
    'aldea':[0,'aa067b3659621272a9a61aad266e3bf388f4874f8f33416ab85b32e0feda6884'],
    'renaud':[0,'ce5cf64029f3ca456e786f06689e5c4bef8a02055c1dc5a7d013c67e78e50aea'],
    'rodrigo':[0,'fd205dbf2872b1981dbb4b03462f3394cab5238eed4d32e8bbb202c72cca8ddf'],
    'picurina':[0,'aeb4203a21e46ab2957d496fcff5b088a12c4a1c7f2781ac27d21c596ca6d811'],
    'badajozCastle':[1,'5cfc93d5072e50e20db45f5484508a3c785f8d5b593cf511d5aff353c99fde25'],
    'badajozBreach':[1,'0efb9c70cba0e1926f089195cfedca4747099c13b1d528d6a1c56ff2a6dc23e2'],
    'sanVicente':[1,'24e4ef067f3a87820ad317728823cf7290ba512196a85d12b6f80b6c0f8e4af4'],
    'salamancaForts':[1,'3d64a5af3691162f39026ecb6229dfbe2975cd75f578f4e88ca8e3f2b6261699'],
    'castrejon':[0,'be3266b952ca2a6cd68f86414d795f4e132156b2e766b8b1a563d529bb2a8cfa'],
    'castrillo':[1,'ab3bf66f9e1e27f5da5e7190e7a35ee42dee823674cfc0a2eff3692f86b11205'],
    'salamancaPakenham':[1,'c4ce7f15f11ca3eb8ce4c51a8c727af41e05bc9d65ca531a1704f875941de567'],
    'salamancaLeMarchant':[1,'e101a05caa8a585a0c22fe6d1f6307878e896e37ba221179048ce3767377124d'],
    'salamancaArapil':[1,'442489b6ed0445ee96def6542317bf4b6297df292ea870268546ebb7bb520e38'],
    'garcia':[1,'c5fc63dd167f7957e814c000cf51ad907556cd24058ddcc600945cb1f1dbe81c'],
    'majadahonda':[1,'fdf9a44042a3d4f2bef2cd1a86190a651a157621f97826615af23ebe183b0dcd'],
    'retiro':[1,'3eeeb5e343ce5a5ceec97dea56673e1d3c0ae1e67c478a8b70831526240b17a1'],
    'sanMiguel':[1,'3284c6e10fe0346adaa4b2880d224b0f92dbb5b2413aff643761e90c02d065f5'],
    'burgos':[1,'9723560a4c8f89136fec270b99b442e49c73085d221dee3eaeab1787e489b525'],
    'ventaPozo':[1,'7c464f66cfcfa7128b7643cbd0bbd51c4d648556e7e74aea41df5c288f7ce14b'],
    'villamuriel':[1,'d645fa34f08682eb59b158b1ab2820e49fadad46012756277d3a52456402e5db'],
    'sanMunoz':[0,'899aeb4f30782d03f286696381f4964958344ae1184a95f2d60d6c47a642d79e'],
    'vitoriaPuebla':[1,'3bcc7bc0575129ae4f4d186ab9755e3c38f75720617093ddc6730b4f974adaf7'],
    'vitoriaArinez':[1,'49cd84737d902df97b8734929c59c04152877244b8e2867797b30daddc91edd7'],
    'vitoriaGamarra':[1,'0c2ba78498b733ee903cc9c8fab716da86667c04188be25abbd55858a2f73545'],
    'soraurenFirst':[1,'1d1202401abab6d61593df9046f23ebb12edf68eb7f25ea2747ca3cc61043f35'],
    'soraurenSecond':[1,'2bf9ecf3aae4ace6af5f9f256b7dc19656f42901324bf8a7ed0f8f1e4c379e7f'],
    'echalar':[1,'96f750f1ed7af932277b930602e9797116e390eabb5b72861c473aa2ed57837f'],
    'sanMarcial':[1,'f1f4cc3bb7eeaee590df4df750e3f8a1ef2e25a6eb057e7d898604e595cbd3c1'],
    'bidassoa':[1,'e6061ab6e8569e94ecf92f49b132a9e8a6778cbf097fc587df0552c54a2b47b0'],
    'veraHeights':[1,'73f1d2e18cedb672435ef293395840d0177119bcad2cd4c93d848e80222f2527'],
    'littleRhune':[1,'be582964fc4679410edc5a041a8d92173eb8a00a843a86d1449b1c9004cf0444'],
    'nivelle':[1,'c035ab9f8e22dbdfe758704687d5ca7758f60be6101dc7ddb0626f644868cd3a'],
    'barrouillet':[1,'279d2622f51b9a225093dbcbabcd8046f171f7d9a854bc84bf03234f94e68686'],
    'saintPierreHill':[0,'d3a656809d27ddacd31f60e314501f731e107a536bb76611f2c18f5db82e0b61'],
    'garris':[1,'908cf5fd4a8e436d2786dc351803e41e0570a8b5474318ec769a500e8ae3813e'],
    'orthez':[0,'020f94387db3663210dc077f36ae9eb30a5b439ae58892bb5722d2a4b727ce5e'],
    'vic':[1,'06da37fd975cfcafc123c2e608f90c17fb1bcfd24fcecdaa9990bd83f647688f'],
    'tarbes':[1,'58228d87e6c627b0485bfedf460cd0da197c42c6a1f348cb65d0bc7e7c20c6fc'],
    'toulouseCalvinet':[0,'01147a6b7456d7de80cd34c0867f6fdfc337860a5ad3988d290baa72ec529af6'],
    'toulouseSypiere':[0,'54b8571f4b19e54dc7268e2094bb0577c3d22ee01694c1fdf23f13bf5fc930d4'],
    'quatreBrasDay':[0,'67e5c0bc0605813977b026f55c241ef1ef9eeed3ff395edd5d16ecd7ac80765e'],
    'quatreBrasEvening':[1,'4d9a10b8df642934673c36658a33d25f6e39d20824b33fc54af8f96b183bb787'],
    'genappe':[1,'baf278934aa291710063eee302a9340410c4bb37d1791b127d44e707df7b17f5'],
    'hougoumontGate':[1,'42403fc10afcdd0be89870a5db7f1295f884a8d7570a34248398d8010b487aee'],
    'laHaye':[1,'3e84b189f92bfb66faaab3c2dbaf1e17e17ecc2bc24bc8aed19e1463a9c0ef9e'],
    'erlonAttack':[1,'56a83fc038231473a4d07b5fc74753f883c177c1ea0a4ed606e7ab2f2b4d057d'],
    'greatSquares':[1,'64c23a3760a15cb5ecedf81d2c916fca54a259e5004eb886f3df223a2129c291'],
    'lastGuard':[1,'5d49681cef1c65cbb6a03358c0034d9d3bc6a53274291848e6e99c28614f2ae5'],
    'cambrai':[1,'4b741edf02450cc58749f9aac93e4f976179dea927c2b3695cfebcb834aee303'],
    'peronne':[1,'286cf2ed9902898d6faa2a3c26063595b358662c31b208bd5ce8bc6f369509f5'],
  },
  richard:{
    'saintes':[1,'00ef2cfca274e93ae76db044a96b0cfdc508901f417c142d34d9ceafb0a6cdfb'],
    'castillon':[1,'71aa1d6f4095da4d015beeecb219082e6f96ac75c455a57e31f70fa70be189b8'],
    'bouteville':[1,'ea0c5c7d2b5ac4543b07a08c3948323746356c8a787ee0f95128840b411adb63'],
    'aixe':[1,'b313c88ba81aee497fdbba16b23e14d9abd442429ce322f03007850954f6e493'],
    'limogesWalls':[1,'64ecea0b565de8a709bf72422b27be8009dd3f40034bcc9504b910ec3c4e6f94'],
    'chateauneuf':[1,'ebd673382927743b5c718f4f1ca5746b7f5dfe763c13d7dfd89c99ee4368ffca'],
    'moulineuf':[1,'223779e5ba49166d3608fb3fff7b1ef1eb3a664479b74e2d507d377873c3a3a3'],
    'angouleme':[1,'cfd31292ea63f743ebac2b2b22ba2b26832e42b367a833b91ea3888557bea3c1'],
    'dax':[1,'e4cb6c8cd438cc458b86dbbaf8750864d8ea2db1d210b6cbe9d2cc15ba922ef9'],
    'bayonneGate':[1,'d5d86c6c05e20723a089b8305b1b440395921050d31c65e893fea8f75d9fd6e8'],
    'cize':[1,'abfb99cf3412f59eee9410bb8413b1bd90dbcaf4bc50d31a35d4d2ea07a50b11'],
    'daxAgain':[1,'027cbbfe07079f5fb696f3e37b49386575eec9be9487d0341036cf2b18cc2d6c'],
    'pons':[1,'93c9fc5d4e682e1f6d7474099e8929c9345a10912f00500fe12e9fb40f6506e1'],
    'richemont':[1,'c571156fba5ee21ee384b9fe9e4b8f13e3f97945f838b033dfe4224d0a7c3cb4'],
    'genzac':[1,'b627ff9c6250aa90a233375114b7eb14514edd72671023e029cf467f67f9c726'],
    'taillebourgSortie':[1,'571e4f6b5a92e785358a4eb20fa72b639df24df8aab6be0eefa0a1d7ec1f6914'],
    'taillebourgKeep':[1,'ebc716ec76cac366e0083f4baa9aeef6d6c66d7c0215f912b596b0775abf56d7'],
    'lectoure':[1,'3ce8ed7c5a15799e26e6ae31ffc15aba93ecfd70f3e914ca4b8ef52c7111e7b3'],
    'puySaintFront':[1,'c8b0f26e62822eff1c0edb336a3e7c85cf0dbd9ce89ed18b2eb237716a090c87'],
    'pierreBuffiere':[1,'149381cf152993a67219d999d8d5ffcf82497b8e1b72afeb8b29749938de833f'],
    'perigueux':[1,'bb542c0eac8e176a45259fe11b4e62d92799d31051aa26e5f89c02020c1c8627'],
    'blanzac':[1,'7e2b74f0c956ef3cded02a00fe074e9ea0aa753b84be9afb504e592714362485'],
    'gorre':[1,'b6b1e715cd9b7cc38fde36c18203556528803171f935532ed0e331fe12cfd448'],
    'limogesBrothers':[1,'fe89a3346cd8e2b084914abc697c8f00cde8d43ef41e85321567a07ef5f3d1ef'],
    'saintongeChase':[1,'d1cdf0fdfaeac21a8f1e67f01c7452ab5fbfb86abf811f130dc61027f2695d26'],
    'aixeAgain':[0,'d756adf711f26be71bbb6a566b6e9130de2a6fea827c5b14e8f44a1acc61d401'],
    'hautefort':[1,'6e4aef7d4c798cd44cbff69d4aad7b8a1dd56a02e9b1e6094c12bfb4d2c19ebf'],
    'brothersRaid':[1,'a8ee4f8d044663d548fc73ed3c19e1b679a83c81df4286a7441ba6e177aa7cf9'],
    'quercy':[1,'e2ceebc297db17ac58c6afaecfbe4caee882b81e398fc00aec47ceb1f2786957'],
    'chateauroux':[1,'ce40d8fd22314b08604a2c643a3f3e30b1672212b3aba356ef3a32b6857a49ab'],
    'taillebourgAgain':[1,'6ca55ca563096e6bcf66fa26fba341f3d4bb8922af9c48ba0cde8dc67d06a36e'],
    'seventeenCastles':[1,'736c917d6e85770f132edab5924e6b8e20d28e2405a12cc67d44f58d47f60545'],
    'chateaurouxGate':[1,'51b71bb3225777688cc9883da830c449f9b9f574810f6bae79ae5457154148e5'],
    'mantes':[0,'7bbc8890031ca570febf73d23239f33baf0f60b1857809b04e50ea415d6250f4'],
    'lesRoches':[1,'5371748f4710bc2fcf6e19fbece3ec8ab268c4cdf645d644ebb6074880f93106'],
    'ferteBernard':[0,'677104a9e9ec958db68c5ecaa56f6ac6bd2e64de84293d77edbb0b4d72f9a9b8'],
    'leMans':[1,'a8f54857e38e9187a8b5538489b670f00dc7843a26faf0e5b34ed6f30f81b79d'],
    'tours':[0,'097814b00c63be63f2a55ca024be8b763b359513e6c9ad184dbf9bd7c013e0ea'],
    'griffonMinster':[1,'43cdd8474651a5a25a323c7ffa979e4692a2e0c67a606729ea3c4c83e902afa6'],
    'hughLodging':[1,'75ab77470a75d1da5c6b40333a36fbc9a8e7f91653d275410227b5198094d11a'],
    'messina':[0,'8cf511b10efb36f51508fa83201ccd6b1ecd4d2e3b71d7a1ebd915251718a481'],
    'limassolLanding':[1,'d1842409f01045233c619d7102eb9786b115afc7ef55c544eea0fed0f63f9596'],
    'oliveCamp':[1,'bd7633588d1ee45f97f5032f199f0ff5c97500e0082769d5c4884c00a9d122ef'],
    'tremetusia':[1,'2fa697f3f1b08394908b663701a060434ef7e982f99e1216b58f50a593adc9aa'],
    'didemus':[1,'a547d93d9f297043972b53f7e5f987fc5b4309cd15d375e26d268c6ce3f0f0a7'],
    'bigShip':[1,'453cdc22a84096027e297fe04154ef0d14eb451d79ff58e4b00e490c2a5791bc'],
    'silkQuilt':[1,'ae51ef3c1ba7d2401a1a926e0319ed9f8e7c23ca726976c81172e03ec39642aa'],
    'squiresTower':[1,'a45f98854a352a8090803989e9b77a50129cad6c884e4ef6f8055ee1c73bd960'],
    'baggageTrain':[1,'067855ef55e592f4d380241c17487f3c1df3c38a84b0565e1eaa5cd2688c2cb7'],
    'merla':[1,'9a21867dc6aa259ec7e47d57ddcec5bb511723ad0d47b444205c8e282f13970f'],
    'caesareaLance':[1,'c8c5372e5c68ce4c0cde0b42655fda948950d037a2b78c1a6b752bccf9986f6e'],
    'saltRiver':[1,'b0491e7aed65f314452731f627d1cab5280f9a2522bc5145e61424642a65d32a'],
    'arsufPatience':[1,'bdab8cb4b403b0d0e754b1e129deeca3858099f64e21103ef93d0051fa68b4f5'],
    'arsufCharge':[1,'04053b116c0c4f1c42bebdd7681d42f76e8bad31cf08dd29056e3e61439ace06'],
    'arsufJacques':[1,'38e960ca30de6601adf83032f883afba11d7ce41e6803687143958a27f914cbe'],
    'arsufTaqi':[1,'ae75b035965b7c367bf27eb95ee9d3a545ddfb9de147b0f3755ea251abfab2f5'],
    'arsufEvening':[0,'88737537bf19a6f1f92a5562a7f2e75db01ad5fec07260433c5a6e51c07558e5'],
    'falconry':[1,'bcd6ce73ecaa7ecba8f9466a5a14456427f6937340eca19c0d603682f632c32c'],
    'ramlaScouts':[1,'04cff0e23db5df5d0fc3a8a97b6fd5e14e4166baa3092d585678e93117960584'],
    'ibnIbrak':[1,'cd218e80949c07415600263fc4bc61c8b021c6694b9fd82cf22e66192000d48a'],
    'casalPlains':[1,'7038cc7a509227f2dbca9f6594256cd8de9727f9161a26335d04026f8f7e646f'],
    'captives':[1,'74ad0ac9b9edc417241ae1aba558f11ebe2cf2e761c94f671d90e5440314a9ac'],
    'furbia':[1,'4b8b37865e59fd9153465574f5fc8f8166aff6fab34c9b0925492232fd407a22'],
    'darumWalls':[1,'4ee3467b6eca563d65de84370279bdb39f03f76c508d96f17f55fae516cc9f48'],
    'figCastle':[1,'9741262f1e2fcd457ae2fc5bcccf3a3c031d1f6d7a907c36649d7991bf5c5812'],
    'emmausSpring':[1,'a2e00aca8eafa65046a50852baafb18b6b21bd909fcceb9473cea25a1f0b43dc'],
    'roundCistern':[1,'92ff7864380de4882baa1217911255462e39ddb818b335081c794baf3a44fdbc'],
    'jaffaLanding':[1,'b5a72a51e11ce48fe01bc3692d0757bd0bc5392cda04464a4e9a58842be524fc'],
    'jaffaDawn':[1,'fd6aa670dcd4f1bced0c1b372242b3869df0e294a24435fc46869e2891f0be2a'],
    'nottinghamGate':[1,'ec1dc09130a7ee778ff5e4f440c583fb69547f2734e026fe0b8ef5bc118613bd'],
    'nottinghamKeep':[1,'b05ccab4f7706e75560de9d1c82ffa89d6722779d9749af7196939362a6c21ab'],
    'verneuil':[0,'50f51d97d35b87d0643da6afb067a44b48063533e7694ca6d542c416087bc75c'],
    'beaumont':[1,'9cf79d4c6f2101f3ec728b7a7cecf7e10b935777ef530e0a08ab584959d99482'],
    'loches':[1,'7e74ac905142eb9c79d2df9f31b6aed58846b591332165be4392f8371e90b5a0'],
    'freteval':[0,'d03a60ad964dbc1c45f574bbde1e37630e22ae065979e32c047ad0575d4b54c9'],
    'rancogneLast':[0,'846cfef9393c9654d6d51e38e5f93bf4276de3685207a93e03b2293af00c2a8d'],
    'angoulemeEvening':[1,'f81407b1df31d7fa7a03b3255e6aec0ccc86a9bf51dab9edd076431648911905'],
    'vaudreuil':[1,'aa75e670a1463ba12d7ca9f19c697772d720e1bbc78c662c39f9c1b01eb543ce'],
    'dieppe':[1,'b9449ff969ef6efa128bc40e0dadb3b9b951333988be66a2e0784ed623d55790'],
    'issoudun':[1,'e97eca2fdf6b0e17dd21db0fd20d9ab653e9999f2829b97e087d79ad1711ed0c'],
    'brittany':[1,'205da79c83a2b3936ccff7d45e47e1f207d03b48c8db11643e89a6c3871baa5e'],
    'aumale':[1,'9a802095d73999b0f38484b1c13af0e951e23ad0f5975e3efa1de32884185f72'],
    'gaillon':[1,'cd0886e48c4593deda3fbd55d709318bbfbcfba3d320b8269c754ffeac6f70f0'],
    'andely':[1,'3794405ea5e456021e22ece9f05427cb2c4a609ee550e529ce37b8878e037041'],
    'saintValery':[0,'6e7583ca79cb015c2a1ec2c62a300d4c7c17059c74ade40b175485f43bae2a67'],
    'dangu':[1,'8b82c57b725f55ff7fcc54d512d99c8ecd222b35a06d56e72b35b1e8878fed56'],
    'courcelles':[1,'fcc94b9b0dd6d4fbe2c8c8570cde04dd995f12eb8b96ddad73757dab0cd3c6b3'],
    'gisors':[1,'44a24dddd9f054803a7c95a4b5707bbf5b09c651cbb8433093c1c4401f9e7e07'],
    'vernon':[1,'9f3fe9666104e83246d2d83ad9f72c7bec5e0d5f906f7ce5a069e67c2995f546'],
    'chalus':[1,'34bc0cc1861a303918567fa8a6b4b4b6deb79f69b49e3619187fb289469b352d'],
  },
};

test('이전 완독 저장 · 278전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {nobunaga:11,washington:7,liubei:6,wellington:11,richard:18}[book.id],book.id);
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
  assert.equal(added,53);
});

test('구판 278전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,278);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'nobunaga/nagashino':[['cavalry-1'],'confuse','울타리'],
    'washington/princeton':[['infantry-1'],'weaken','머서',.85],
    'liubei/bowang':[['cavalry-1'],'confuse','영채'],
    'wellington/talavera':[['infantry-1'],'confuse','제48연대'],
    'richard/jaffaDawn':[['cavalry-1','cavalry-2'],'weaken','쇠뇌수',.9],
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

test('파견과 비전투 장면 42건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});

test('화승식 철포와 장창, 총검과 머스킷, 누선과 갤리선, 수송선과 쇠뇌를 구별한다',()=>{
  for(const [id,name,weapon,effect] of [
    ['nobunaga/nagashino','nobunaga','musket','shot'],
    ['nobunaga/nagashino','spear-1','pike','thrust'],
    ['nobunaga/nagashima','nobunaga','atake','shot'],
    ['washington/princeton','infantry-1','bayonet','thrust'],
    ['liubei/redCliff','liubei','towerShip','arrows'],
    ['liubei/redCliff','zhugeliang','commandShip','gust'],
    ['wellington/talavera','musket-1','musket','shot'],
    ['richard/bigShip','richard','galley','arrows'],
    ['richard/bigShip','bigShipEmir','cog','arrows'],
    ['richard/chalus','basileP','cross','arrows'],
  ]){
    const [book,chapter]=id.split('/');
    const state=createBattle(fields.get(id),officers);
    const u=getUnit(state,name);
    const kit=equipment(book,chapter,u,u.side===state.sides[0]);
    assert.deepEqual([kit.book,kit.weapon,kit.effect],[book,weapon,effect],id+' '+name);
    if(name==='bigShipEmir')assert.equal(kit.flagship,true);
  }
});
