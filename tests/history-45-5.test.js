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

const books=chronicles.slice(202,207);

const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('203~207편의 103전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),['charlesbold','jagiello','askia','jaume','davit']);
  assert.equal(fields.size,103);
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.lines).length),[28,22,27,25,27]);
  assert.deepEqual(books.map(b=>fights(b).length),[23,25,11,28,16]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[
    ['charmes'],['wielun'],['air','zara','katsina','leka'],[],['zeda','gishi','lore','qabala','gulistan','dmanisi','gagi','bigrit']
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
    assert.equal(general.length,{charlesbold:28,jagiello:22,askia:27,jaume:25,davit:27}[book.id],book.id);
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


// 4.5단계 4묶음 배포판 2ba63263의 본편 112전의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  charlesbold:{
    rupelmonde:[1, "e1dbfb6e2d39133493a7e1fce67d26ca3982cf6733b86ba2f2e4a33ce9d66f05"],
    poucques:[1, "8918bed118e466abe2a32ef190e912cdc4065755b7090e89caa707b3606a3826"],
    gavere:[1, "7eb8945ebe777f2188b58c304d5f6665abe043992a910b77e74e49d7de22dc0b"],
    montlhery:[1, "7360f9265571f9971cb8e3aa460eb14973904df844067322085a15ed41de4c77"],
    moret:[1, "71f4225cf1ad46d90b6b728815523b114e08f57a5845e0fc76371ad03797a3d9"],
    conflans:[1, "289e9d9c722d2c4155e29a5a71342f7330b6aa1b278e77e17505540b5666a47e"],
    dinant:[1, "da765d70b4f255d4d8a896305875f2ff43ab17334281f488d249089921778d73"],
    brustem:[1, "92e501275d05b7e0259f59bfe41f59272481bcb8239db8fd54e2c56526be501f"],
    liegeNight:[1, "59c37147e9e8dc3bb3a978bd7e2239edf2e0262b1fd7a0a3cf09043b2c2f2f68"],
    liegeStorm:[1, "ffb974bad625c209f1d5c9fc81005543111f4f0b6508e4c938a4de80e74557e6"],
    picquigny:[1, "3ccf8dcab85bd225de3ae75d99c32639ba916488d9d3cb4916dbda77a66455a6"],
    amiens:[1, "ec8ce31412ff62e211fad0e724e37d93fe4eed46cf4b38549bf35dbd34debc05"],
    beauvais:[1, "77b9afbde33078b17c04038c07d3c6b44fc281303cdcc1a0ba986f1ca44a0972"],
    nijmegen:[1, "25d6627dee41b830e865e54078a006167949ea04e3fb299ba86eba58934d98b5"],
    neussStorm:[1, "0ea1c65bcb1b1b507cecb257fe2f7d825f279299e90a174b922650fa6436b8cf"],
    neussField:[1, "05b297593e1386b044c83e9f33a34f23547102e304c8cdbe7f886d2a0ba8ee4c"],
    charmes:[1, "238c9f93464b56ce2913b4cc858e19295e8e311abcf993f12a54c61a87a384fb"],
    nancy1:[1, "8ea6cb1a2f03a58a7c83ee1f311e6cadb13e94e9d4d91f1ddc1184ea9d0e23be"],
    grandsonCastle:[1, "45771a69bd998978e25e1cf3862e7a8fc1fab498f025d387b7862e8e4febeb3b"],
    grandson:[1, "76280298fb72bfe1b5191b79d760baed3902733f24dbb1dfcc7ff3703481b85a"],
    moratStorm:[1, "baceec9bb548db395427126e2daa1fa51c1788a28701ecb84321d06894f26afd"],
    morat:[1, "95387245b7cdb0aa2f04af1547c255be8c5d37644c880cd38393ab99ec3f98d8"],
    nancy2:[1, "df81b6e075a15ea55dc9e5a4fec6025640f9fa940fe2b577b20412746082398d"],
    nancy5:[1, "9825705e56bf351237375fde57d9ac63cc539c6bc7706fd76e8c729fc7ba0330"]
  },
  jagiello:{
    vilnius:[1, "7f06e78c5d46855ee0348901027f1ba3f8bc3379cf3201072f30d6b030af4b57"],
    trakai82:[1, "70d24e1b1bec15dccdc2e8ccb90eafb6203abe77a3f9d6fb97c6f0b7f64761dd"],
    trakai83:[1, "e0d681a416a32907c7a3e40c6f27c9cc4865f7f12c59e8bbd1242c8adfad849e"],
    wilkenberg:[1, "9a3aae42ce673659642cf08f3358bc5095f474c0fe1d773420eb1db556f71c07"],
    marienwerder:[1, "ba84e98b544a3c51a012515477af86d2b4bf1f3345483bad8ed472d559189573"],
    brest:[1, "b5493974570da60a4c1ae47483a64bd02463c3ad81f1e468bf1a7f30312fe09e"],
    kamieniec:[1, "21be39e69d1b1088839c5457e99e7c2e341b481e38b115e1312193193b606e7f"],
    grodno:[1, "d1389682d183244baa65b833246ed8ddbaf6bbebc773eeb838aa1d431f7538bd"],
    olsztyn:[1, "8b6d27583f17f0cc44dcc5d0019ca351e6903dd37180625bc59f4762302d8dfb"],
    wielun:[1, "caa070d2d65f01fdf7d4348cb5f565abeaee1f2536982ec8154aa4700803aef5"],
    opole:[1, "564755ad0069e751cd0b5690fc0f54648f8949c3a2517bfc3e52d8417c70b219"],
    bydgoszcz:[1, "8cf574e76c0ec3ff563dc2bddb6da1de2838169ae814327d41dcb79e6a1108e7"],
    dabrowno:[1, "acdf709f0fa1b2a007eabcfb8bb0ce1b000711ad35b057eedee6151b3b0e41d3"],
    grunwald:[1, "e18b5aec963bc6bce2974a804299e9214974ac95bbf14bf2f69a0d927fd8f515"],
    malbork:[1, "7ae92968104d2d8683fe668e7df0093c3dc8401161ed982f57aacaeab22e79be"],
    radzyn:[1, "91027e7d005d84fc4fd49c4e9dfdadefa87c40dda62597c755d0c0d08e51a8f0"],
    nidzica:[1, "a7288c796e3b04c09e8b9935d5f224ae005df044af8040045ec556c8a4c22fc9"],
    heilsberg:[1, "e2801d761e2fe7ee9ff92675662488a9fa69c440ea55313204fb23e9dff57551"],
    holland:[1, "301db9d1655bcec8ce4e51989f7db7930b23a6a96f76330e2d626db2734e5e57"],
    bischofswerder:[1, "246affafc14168fe32349e2e8c0c310c18b66a956de8ba767875d4c1946cf0ec"],
    brodnica:[1, "f35d3667cbff215234f10a01492eb60ba28d160d31de8781ab084aefc66b7c24"],
    drweca:[1, "af6be96f9f9f5fcadfcb3723bc65b482380a5503a9b62d5531362daa82ddb972"],
    golub:[1, "0d92f496b16fdb20f081bcf98e064417bbede0fb261d45af592cc03ec4b04671"],
    kowalewo:[1, "d84166bf425f30cdc9d67f3ea2fc1e2b8d277f1cf79e45ecb00b4889ce3f1287"],
    stir:[1, "8231be8adcb11f4ca043b81c83d53111718f5e6a535562a7f05e00c3325c53c9"],
    lutsk:[1, "dbf555bdc6f52552c9dea5a754a6c3cde0101841731f388fbd1f45d5ae50056e"]
  },
  askia:{
    kobi:[1, "e635aeaaee0ca23e9dfecb8a935ca33edff030ad6a8d7b4e7a56b8021582b87d"],
    kanki:[1, "e229f920d71416bbb2570bccf5a0ac8ea235a2cb1cb3c38f85ac755b6a18cabc"],
    donogha:[1, "a1c88c66fb5ccc24bc7e1e34152f7667570b237a8cf8739674d7eafbab900336"],
    anfao:[1, "48b899bb2f5032c9f7333511d177e11e919d1ea4da21a3e31f7d66eb8afc6178"],
    bakar:[1, "d37aaa711fef3c9771c3a54cb8c458923e6f9218200c89436c75c74539526be5"],
    mossi:[1, "e7ddd45d2aca78323e060d0d2cf9ad6d1f066ee3a2d4eca85bb064482d8eb3c0"],
    baghana:[1, "8f625b41452de82ade9816021cf7665fe06607db3c9d979d8af063afb5eb7089"],
    air:[1, "8e92c7e517496794a1aa68d7d1a2eb3cf5cf536c9352400300463637aacaa654"],
    zalen:[1, "7008a074d1b70a6648989449b63a36a87e58ac42e3023827ca3577362c75434d"],
    borgu:[1, "92705f30a2b19ebf58037dc8b3d004273cbd83bb8e7743df9a27c6d1fe3fd153"],
    kilanbut:[1, "4d66717c694674c73ecc056e730eb64cc9520a6782f65ae5ac4438484160ff67"],
    zara:[1, "3ec87ed8e8a52bcf39575c3a65042dba0f661b8b7e9afbca70235d6df1152bbb"],
    katsina:[1, "91aedf48b76264df19468b602c6ce9a9691883a18a8d8b44689fc8bce23086c3"],
    agadez:[1, "8d0de1b2a7c05f6af3107e3fc9c26040ed0f28e1cc0df204e88c406df0580ffd"],
    leka:[1, "9cc218deadbc3344dd240b1b30bc4ea56a3a526bdeb23c4dc61335bb8123933f"]
  },
  jaume:{
    lizana:[1, "33405d9d05e061163e58fa78ee692f48cc5a97348a86cd7b9dda3c9b6229a836"],
    albarracin:[1, "6a9132289c1699da250fb5396e6b85984bc8f0c4eba50198fe3b9412cd143864"],
    ahones:[1, "8aba04201cd3e930b35cabc55920a804bdb867e59618b59a025e5e9d4901ba6f"],
    albelda:[1, "c9b2ffbc05fe141f006ec357d48b0cdb37611bad6b6ba9a84f8e52a3836c1446"],
    linyola:[1, "658c2a20cd90ed7a31e1d8fa6e8c9f24de6657a0d92d2a3c3f0dedfcadfb6263"],
    balaguer:[1, "ff0f55f0d87f260961b90c8e111dcd1d847edd21f3b2498e08726e1ec648115e"],
    santaponsa:[1, "234576dd26ad53ebb947b1b1cad00d0f47cb499d0e2dcea20dd89951ec5eb98a"],
    portopi:[1, "0d83fc9f29866f3e7253c45f47b17cb0fea525bd66f633e034ddcc14a0defa0f"],
    mallorca:[1, "b37967bc1f2cc3f2b179e71fc95fe88e0f4f5b133142c12700dfc5a57f2b20e2"],
    inca:[1, "8189f31f7c686ba37ac4d1a6599771701af2113fe2838a5b62d6de78c94a60bf"],
    arta:[1, "6056f74230ba53045694008cb5aeabcb4bac910e102936ab819d42b07232a0c7"],
    burriana:[1, "a6cacf5c7d27a2d54323e7c72a4c27e12c8cae1d02dff139a00551f64477444a"],
    moncada:[1, "93a5c702d54844389da6647ea501fb388d980778258fb68d14ae4dc2c8a85958"],
    museros:[1, "6baadc8a0b311f3b49a0e4b760d5dbce6313d95aa9b57e6de5c31f89fa2cdec2"],
    russafa:[1, "8ad2982842d1445367c5e6c9a373fcd6f59e5d7581ae512aa63332a873b6bc61"],
    boatella:[1, "73c4f9ffcfb1f78724e425fc62cfe4d977924ba50de224b0f7118c6fd8101172"],
    xativa:[1, "1f969389c26b00fe64afd0c327becb6701664193f649a59a98262df868388637"],
    biar:[1, "217781301b9d3de12a44b59b57d99490c68c794bee7011510c829b9873b4b184"],
    rugat:[1, "6f8aafd42e87592f93ca44496b61eb38df3afe420ccb24fe242e685e0f7f5eb4"],
    alcala:[1, "4b0c33c1a27b73ddc2ee18e2ca74bc069ff14d7c729d014b25a15906f08941e4"],
    murcia:[1, "6a174feb9ad304892554beae3a5fa833be523c8426ea7ae4b88eca22d234325c"],
    brigola:[1, "28233aa1e86bb1bd6dfbf38d741545233f50bd844fa718645ccfe2cc0a6911b7"],
    calabuig:[1, "c3b283bbd17de973cbdc0b7f6a256a327cf1723b7c18e050b5fdb7c1ed9c0a8c"]
  },
  davit:{
    zeda:[1, "6f4a63bb06a19a3ad16b8002bbe47dfb761ee04f0646c703f428a25849ecf1d3"],
    ertsukhi:[1, "568273781d9f5726fc33239114e6f417f2defcb250f2702f3aa82e2074c7637b"],
    trialeti:[1, "08bdb994489a2cc30e735f8b7b00e06457a73103e47eae8c7634ac41c2dbf799"],
    tao:[1, "1f36e1fd491e223e5a49037e496c06e9ea4d71b875df897de9d8da39529a3e5b"],
    gishi:[1, "c99e4fcf47b04c26fc3d113bf9f2a48a1db86a1ddbc01870b6f9efbc78b72e60"],
    araxes:[1, "bb02681d3e49164a685ab7526c35a10b68a74a11d15580a36674600550379035"],
    lore:[1, "3a1e0a8792530ae71406a8116944abc5c83335b13da8573ccb403c396704003d"],
    agarani:[1, "cb639c023d3531ba9fcd59c28f32b9e251656d1948e98511164994877956774d"],
    avchala:[1, "c55d6d35d3895f319105bd732b8917beb14072563766ef1c60dc2d2ea66aa3e1"],
    botora:[1, "eb55c6864e2dc2a7bb6659fadc420c0d3b6150ce34fb1cec598756af4c0376bb"],
    qabala:[1, "1d64073907d0392826d6084de072f9ed4f3259ac12c29d5090ce2ef177c2ea23"],
    ashorni:[1, "8fedccf0b88570f124f3be9cda8899da9c24d536a54cdc681e3b26b09d7c3a0f"],
    sevgel:[1, "41bb9def0cb8f249133d31c2c4d5af0005516059663030e46066ba4c0c1f5a49"],
    khunan:[1, "732a0bf75d6ab50c57443aa28c1038bba22e929d1100af4253c37a6cf4aa396d"],
    barda:[1, "66a73be5cc1529b3f1d03866f17cfea9af171fd64de11cae9efb568c642e9a38"],
    didgori:[1, "df92662ebe0ac3098c8855a5854553b777a2212170d1b3f8f01ee71831ed78e1"],
    tbilisi:[1, "f7634c487802d8e25b86275f27546e97fd1fc1746d6089c73aa8789e4688f84e"],
    shamakhi:[1, "99eaab26b7d3f01112b6eddb64acca9480f4632a1bfc5218c2b976a1e8d4162e"],
    gulistan:[1, "935dd39cca2750ba9123c3a6eea576dc634f24b654d53639861686d0868149f9"],
    dmanisi:[1, "e443c399358bdca6ec7253155a3d17318b434157ec65059fdf44d97649a6cfd2"],
    shaburan:[1, "b67dccaa9c8d326d5311a2f732dcc98fc14c16702996c5940510c6a81bfa9255"],
    gagi:[1, "edb8d104245eb1c60b0a374b2c3bc5a327bb161c9a76d3f2f3cc1b8b2188da94"],
    oltisi:[1, "8bd55c4746f6a8169123a07f69efb011269cdf6a972e8c7dd83ba4fcd7ae8fee"],
    bigrit:[1, "67d4487f83214c806c509fa57aee254e90476f7f5924cb1274a4b5c7a70c351c"]
  }
};

test('이전 완독 저장 · 112전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained,Object.keys(records),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {charlesbold:0,jagiello:0,askia:0,jaume:5,davit:0}[book.id],book.id);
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
      assert.ok(start>=0 && book.steps[start].id===(id==='cervello'?'sword':id) && book.steps[start-1].battle,id);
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
  assert.equal(added,5);
});

test('구판 112전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,112);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={
    'charlesbold/moret':[['cavalry-1','cavalry-2'],'confuse','포도나무'],
    'jagiello/grunwald':[['cannon-1'],'weaken','포성',0.9],
    'askia/borgu':[['cavalry-1','cavalry-2'],'weaken','아들',0.9],
    'jaume/portopi':[['archer-1','archer-2'],'confuse','돌팔매'],
    'davit/khunan':[['horsearcher-1','horsearcher-2'],'weaken','눈을 파낸',0.9],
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

test('현장 지휘 또는 교전 여부가 불분명한 열네 곳은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});



test('하이메의 두 몬카다와 새 공성전 다섯 곳을 구분한다',()=>{
  const book=books[3];
  assert.deepEqual(fights(book).filter(s=>!old.jaume[s.id]).map(s=>s.id),['cervello','montcada','peniscola','ponsano','cellas']);
  assert.deepEqual(fights(book).slice(1,9).map(s=>s.id),['albarracin','cervello','montcada','peniscola','ahones','ponsano','cellas','albelda']);
  assert.deepEqual(fields.get('jaume/montcada').win,[{type:'after',turn:6},{type:'rout',side:'ricos'}]);
  assert.ok(book.steps.find(s=>s.id==='montcada').history[0]<book.steps.find(s=>s.id==='moncada').history[0]);
  for(const id of ['cervello','montcada','peniscola','ponsano','cellas']){
    const data=fields.get('jaume/'+id),state=createBattle(data,officers),hero=getUnit(state,'jaume');
    const y=id==='peniscola'?1:3;
    for(let x=0;x<data.rows[y].length;x++){
      const tile=data.rows[y][x];
      if(tile==='c'||tile==='.')assert.equal(canEnter(state,hero,{x,y}),tile==='.',id);
    }
    if(id==='montcada')continue;
    assert.equal(data.win[0].type,'reach');
    for(const [x,y] of data.win[0].cells)assert.ok(canEnter(state,hero,{x,y}));
  }
});
test('오늘날의 흔적을 찾는 다섯 장면에 생존 나이를 붙이지 않는다',()=>{
  for(const [i,id] of ['todayTent','todayTomb','todayTomb','todayDay','stoneDay'].entries()){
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
  assert.ok(roster('charlesbold/rupelmonde').includes('charlesboldRelief_antoineCT'));
  assert.ok(roster('charlesbold/gavere').includes('antoineCT'));
  assert.ok(roster('charlesbold/dinant').includes('bievresCT'));
  assert.ok(roster('jagiello/grunwald').includes('vytautasJG'));
  assert.ok(roster('jagiello/dabrowno').includes('jagielloRelief_olesJG'));
  assert.ok(roster('askia/donogha').includes('askiaRelief_kuraAM'));
  assert.ok(roster('askia/anfao').includes('kuraAM'));
  assert.ok(roster('jaume/cervello').includes('jaumeRelief_pomarJM'));
  assert.ok(roster('jaume/cellas').includes('pomarJM'));
  assert.ok(roster('davit/agarani').includes('davitRelief_demetreDT'));
  const seen=new Set();
  for(const {id,book} of relief.filter(r=>books.some(b=>b.id===r.book))){
    assert.ok([...fields.keys()].some(k=>k.startsWith(book+'/')&&roster(k).includes(id)),id);
    const bytes=drawPortrait(id,'han').toRGBA();
    const key=createHash('sha256').update(bytes).digest('hex');
    assert.ok(!seen.has(key),id);
    seen.add(key);
  }
  assert.equal(seen.size,95);
});
