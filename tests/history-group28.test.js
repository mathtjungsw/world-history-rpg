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

const books=chronicles.slice(19,24);
const fights=book=>book.steps.filter(s=>s.battle);
const fields=new Map(books.flatMap(b=>fights(b).map(s=>[b.id+'/'+s.id,s.battle])));
const copy=data=>JSON.parse(JSON.stringify(data));
const report=()=>({turns:3,bonus:[]});

test('20~24편의 115전 · 시점·근거·전투 뒤 대화와 탐구',()=>{
  assert.deepEqual(books.map(b=>b.id),["scipio","gyeonhwon","vercingetorix","guanyu","zhugeliang"]);
  assert.equal(fields.size,115);
  assert.deepEqual(books.map(b=>fights(b).length),[30,36,17,15,17]);
  assert.deepEqual(books.map(b=>b.exercises?.map(s=>s.id)??[]),[["rhoneScouts","trebiaRear","sigaHarbor","castulo","agathoclesTower","syphaxCamp","zamaScouts","cillaHill","verminaDay"],["beachWatch","pirateIsle","southeastTowns","jinrye","ungjinMarch","gangjuRaid","gojagun","jeosuPass","nextDaySunju","geumsanEscape","seaToNorth","acrossTheRiver","tanryeong"],["cavalryAhead","eightHundred","whiteHill","fabiusCamp","lastDay"],["daxingBlade","warmWine","hulaoGate","beihaiSiege","chezhouGate","snowWangzhong","yanjinBlade","donglingPass","luoyangArrow","templeAmbush","stationFire","yellowFerry","threeDrums","hanjinShips","huarongBlade","changshaGate","guanyuShallows"],["bowangFire","xinyeFire","strawBoats","redCliffWind","linglingLure","jinyanLure","chengduGate","threeRebels","firstCatch","lushuiNight","wineCamp","cartPit","earthBags","flyingKnives","beastKing","rattanArmor","jiangweiTrap","ironCarts","xixianRoad","jianweiGuard","eightGates","stormValley"]]);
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
    const general=book.steps.filter(s=>s.lines && !fights(book).some(x=>x.id+'Story'===s.id));
    assert.equal(general.length,{scipio:52,gyeonhwon:51,vercingetorix:25,guanyu:42,zhugeliang:56}[book.id],book.id);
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
    for(const [who,note,id] of data.ties)assert.ok(who && note && book.steps.find(s=>s.id===id)?.lines,id);
    for(const [name,url] of data.sources)assert.ok(name && new URL(url).protocol==='https:',book.id);
  }
});


// 직전 배포 a92b6ee55666aa67106ceafe598335509009d66f, 본편 144전 및 재현 6전. 선행 버전이 여러 개인 전장은 직전 배포의 버전 번호와 대조한다.
// 대사·설명문은 제외하되 경유 순서와 목표 칸은 검사에 포함한다.
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}) {
  const value=[rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages];
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}
const old={
  scipio:{
    'rhoneScouts':[1,'483b2d09b26773538bb488b9958ce2306d7ddb9327ddc7694c8dd959f9b5f14b'],
    'ticinusSon':[1,'c90381bd208b976ff88e7afcf49d9b97f70d05da2e6eb315d4fbc63940f760f2'],
    'trebiaRear':[1,'e4cda5db7e93459608df02ff66d1daa2bb5b53820c08182f92a92fe3053fda72'],
    'cannaeRiver':[1,'5a9e1d3aa28be7b0d467a83992ebb85934236e0e9a78bba86f9e2b8c03c26c5f'],
    'novaGate':[1,'b44e1bc2ec535cc72c417becee905622bb5991271c0577d59c39a69d78ee791e'],
    'novaLagoon':[1,'fe4dc3ed5f3646050d265ac147bdc2916497e782ae2da7ae6d2410a8453fd54e'],
    'novaCitadel':[1,'617bfd6997ed38f5f89182fce21e28b4f7d2e45cfa287e1f4c6c14e28746813a'],
    'baeculaRidge':[1,'1a9956668a994f514a2e6ae710860e48968a6cee9916c5974a671c4deab5613d'],
    'baeculaTop':[1,'da2d0b8698a7860d5deeccd2390447c7141cca304916835553df329ac3330a68'],
    'ilipaAmbush':[0,'aac19800fae6e26839bdd30caf177ac2b1e9fe260128d2f95e61d90929ff2bce'],
    'ilipa':[1,'8804b22bc56c02e174ce11081270c8b1bae5d47a1bb0ab6b1d2cdf843bbb8757'],
    'baetisChase':[1,'3ba93184665a0f12846cecc7c555ecf24f62dcc79ced70cb73e8b7c64b0886c3'],
    'sigaHarbor':[1,'2b332b6c272b66ea64410f33ba83063899eab96fd874eaed381fb1f293e3bb42'],
    'iliturgiStorm':[1,'c63dfe65c18c104ff437bd4b016d339f85a487163a58bc006a0ffb7b8d1d080d'],
    'castulo':[1,'c06e9829bc377cbc308200c9575589eb753148924abec0e4362fe85c67b5a68d'],
    'cattleBait':[0,'239eecee3e206d7b8209509dfa1d336160b4dafc6dc34aa5aba3d66b924aba0a'],
    'narrowVale':[0,'57af96844a3a814cf1fde6c43fd6be6722215964b1cc2e58e07cb2025f02a2a4'],
    'locriHannibal':[1,'4a80334378fc2d8a2851b7fd9cf4c0ac8263c58e4f2f397b12c4dbab11ac8a11'],
    'fairCape':[1,'5239fbab11000bc5a86479f0df8e2628a84ccf3389719aaf46a8dd83a5e8e261'],
    'locha':[1,'7a22c0dc6233eef0b54319013f0cd2ee14fed4d659dc65db6ab7f719288e6d69'],
    'agathoclesTower':[1,'34df480405a41aa2ec45f4d173a076e98a5c39c6bd63c33a6ffb17ebe2f6ff59'],
    'salaeca':[1,'186253b5c55f9bd681f1d2c125498abd1e44a604e02ee610348df38635eb7896'],
    'backToBack':[1,'4a4ca0d7a514004fd3cc8465999656217b7d3d7ab111450d0042ed708abe3d30'],
    'uticaTower':[1,'15136b5cb882a080f625e57c6ebede0400269acefe1dec554fc4c951c4128146'],
    'syphaxCamp':[0,'e4407fa0c88d19682b604715061768bfd235b9ace795e10ea43abebf9d9e5aa5'],
    'hasdrubalCamp':[1,'74ef0ad9674e477ad36f1a80705da9892cb52fed3af0d898cd6977b13c7a3cc0'],
    'greatPlains':[1,'341bc7f018d92d3cf81adeb883550f286ffaec6ea34b0ced367d309fa7c1d0b9'],
    'transportWall':[1,'25b802da7dd966b3747bf6a92e799e884048c7f0d228e8e94ec4053ba095854a'],
    'zamaScouts':[0,'4f550958996e5ba8b7f4ea7068e4d4e6635c4ec655a374dcbb624783f6d562a9'],
    'cillaHill':[1,'496e5381a1da9ddcc2697345cda8384e425c306469fa32010b57ee6c3bc97292'],
    'zama':[1,'c6ea4ce91cae1e8caa8f450e611de08beaa17c287ac2b6b6b654764d9e191c97'],
    'zamaVeterans':[1,'cf4afdd7a8003b66ee3b87335a952631241d32af7a35112fe42b7ee3dac1ff00'],
    'verminaDay':[1,'6d8e5468c3b7d9beda7b5b69c0110933488d1e95b96695047686bc0117b9a785'],
  },
  gyeonhwon:{
    'beachWatch':[0,'b10192a6191bd42fef5f2edc769cfbcc13945f137ffd8727715795a5540eaf59'],
    'pirateIsle':[1,'4395b7cbb012a65a9cfc21cecbf02333e7ba91b3ac98f027248189e4bf8cd5d7'],
    'southwestTowns':[1,'583608ba4e4d7e7fcd3f6d0a5bf17e96fdccac084214b7539360bc92f8998441'],
    'mujinju':[0,'2b50ba2850c1305501fc5390a461e7991f7e94f6086ee4034ed2ce97cb4a24c5'],
    'southeastTowns':[1,'9a06187a7735ad99ced2268ec215671a30204385b200313aa50cee4e1858002d'],
    'daeya901':[1,'805b8003321aad3dfc0d2114d112aaa992f3ac1ffebb8853a01301a0069d637c'],
    'geumseongSouth':[1,'12cba4c1d51b79f7c8bd8b4655cf8997feb5754d30d3a297d3b9f84f95ba5237'],
    'sahwajinFirst':[1,'896c941eac8d3c3b51f92c83d1548651806fbd19de210d71f9d09fc692e5fb79'],
    'sahwajinRetreat':[1,'7c7037a0645e5ca10e1baee85c3752d41cb6f1736d20d65c00d06b565f40a463'],
    'ilseon':[1,'4aac9ed62f882489f41c068bbc619fa625fa06534204417945800e5ae8a31dce'],
    'tenForts':[1,'e50f52e7a77ea3630c3358401932faa2fb561c4aeaa8454c45d2c421b8e32ea1'],
    'burningSea':[1,'9a46df9fdc95972fb9628d6823a86d15b3da01a02b797e74abe27c6a8eac9419'],
    'geumseongSiege':[0,'8c6308054168d1f0a5cabfdad0376b9d59287a1141c61313c80a45fb986fdffc'],
    'daeya916':[1,'95b07183ddb8271e34f6ff3fb5c26645d93018f693feb48e405447c5c501a3d9'],
    'daeya920':[1,'facf32288fdf125417ec3047f5036e5fae237a68fa8e115ae0dee5ef9fbe8e80'],
    'gusa':[0,'cac5d72b16420c4e56f7888ea2c271d24fd1aad95fc56c69c7b189da85c73159'],
    'jinrye':[0,'51d0fc55c6258414f26af54c3930f7fa8ae17cf43338f297a1740fda415f582e'],
    'oddTrick':[1,'048a71713e45293e50fde0be47a9869076dd139fb433f87cd73fcc83a017aaeb'],
    'jomul925':[1,'71a03099d5b0a4f72b91cf0b445376a1e1d88e5587ee9f75ed9d858afd179a07'],
    'geochang':[0,'5e0f3a547291200344752c7a25d3e2ee21fe006f2110237f31539320853d3d8a'],
    'lastPass':[1,'2a8d4f2f4bd7c91b45ee7ddf76cd80d807af10f5d87eea45e13d0556c2c39c41'],
    'ungjinMarch':[0,'acb9fb1496bf63445be6b3340d01757f7351dab4d78b10255f52568c68afa7e1'],
    'geunpumBurn':[0,'51ecec3970e35b1ccc3b9d24e851ef2e144db33816926f35d807561b4a6903ef'],
    'goulbu':[1,'c5ffaea54732c7dda2a9cb518c5c9042028ffed666f0ddd15bcd373b84536745'],
    'gongsanNet':[1,'ed7ae04f9953a1c3f21835d88527f03e740897d8bd1ded368b862933e346d5fb'],
    'mirisa':[1,'eb32a92b1e6423396398b8fd54c45021142ff38b4fcb54fa226e29275d159734'],
    'daemok':[1,'87ecd2696a78dde2eadc71425e5c527edf93aa6b18716febb87009d90cc1455b'],
    'gangjuRaid':[1,'004426594445d8b3398f21db9c030b6d774d9470055f08833a101be63d1ef3c5'],
    'gojagun':[1,'a3126b726785ce857f8916607399b35299bd0c23031d6d7195e7dc05acb65b3a'],
    'oeogok':[1,'3766c3186963e7e1fac45a25f9771f4c5982b0a201c65777858714d3f35e943e'],
    'uiseongStorm':[1,'e34ae39de333b6e4b785dcc9e732b5f7499a4f0c4c7f25e098d9df36fd58a6dd'],
    'sunjuNight':[0,'7ff032f74451343b62f60695db5fa6e3ae4a1537883f51103afcb59f29f09eb2'],
    'hometown':[1,'f291e22671adbd9fd127a851cecaeb992fb211cae0fe235034d9b5d858c7835f'],
    'gochangRing':[1,'1069963fafe5e703920f2e0ac5ea653026106d5a0c09da580057e6de78ca3dce'],
    'jeosuPass':[1,'21d7f4f9fdb98ac061782aa71399f123e135f89385f6d285d014025ea2aff120'],
    'seoksanDusk':[1,'82ccbd40d53ffec2909b4e070cba0c316b358c8fc05c88201dd7680e7c89540d'],
    'nextDaySunju':[1,'876e855ae317b88b476cc8b8908d75b9363e79b86abbfd1ecc38c51d894ec563'],
    'beforeCamp':[1,'2b7338745d8094c229afc2038048ca5afe18bb5695f97922863ecda7cb9a8e28'],
    'geumsanEscape':[1,'85bfcaac4a20b8ab3d183fc16f0cfba42b6ccd0bdd8feb4485a1075fbbff693c'],
    'seaToNorth':[1,'41d466f7a3a9e1f916c842a0a9fe1b19ddb2ea3839a55878d1f7c52e14969541'],
    'acrossTheRiver':[1,'f67620e55625af9709f26afcd23794ef83683f363654cdb8e90558030663e334'],
    'sonsCamp':[0,'86ea1d2bb04d487951b1f0256ad1f770026388f4961691f43b9edb2355eb5374'],
    'tanryeong':[0,'61ca220509409af0e02a39b817f3e2fc9972f51a19e4d1c60ae5eb02fd3f13ab'],
  },
  vercingetorix:{
    'retakeGergovia':[0,'4a743d8c1f4c72cab2e9f445c7c2abea20a1d6eb71b21b9cffc8855f91edb678'],
    'gorgobina':[0,'80c1ad84732584f2e26498204ef7b90468fbb2aea7d0f8f4da5e9a905d7c5036'],
    'cavalryAhead':[0,'b6c0a886b33277ba3022d9d1edd8a292eecad02e6c262fdb869756ce514f6bdc'],
    'hungryLegions':[1,'3dd78b7c96836b593826ab7ff0b31de738daeab713366b2146632e0d71840669'],
    'eightHundred':[1,'7ba9519551341277fdeefdb534f2f27474296b228b8dc6b90122a534c78a8f3d'],
    'dailyRiders':[1,'6b801c1712d77b9b35680c918a991b0c9e3904e5ac310c050607ada6b67a4fd3'],
    'whiteHill':[1,'163f53397a7ffefb8925760afb9a35c52cc4897e2b7250542f589202795279c5'],
    'fabiusCamp':[1,'087ecae359c417d2aaec5ac941b79890e579ed2b4370684eec63f576c6b4455a'],
    'gergoviaWall':[1,'f0d60c60ae8d0092d726f3a7dd7fb385f745c571d13070d853d00fbbf3128989'],
    'tenthLegion':[1,'1f9a92319d31e368dd3cf5b48fad4b4145edda981b2bb953e54620a0762efaf6'],
    'threeColumns':[1,'740577bd40dbcba9d63cbd8f798af2d25467cc5f072091e3122b0fd53f593595'],
    'roadToAlesia':[1,'4c977abdc7a1dc57bcfa8c1eb4977f1d1ec3bdcb2e07904fc433de525919ce14'],
    'plainRiders':[1,'ee0c59c85c8ea76e10fb4833221395f7c4f8da9f7de10af5440b8b41cd5a094a'],
    'wallBuilders':[1,'94ab16b7b4857423ee135c507f34ad289d9477d86811007f4a5722e06d290fe6'],
    'reliefArrives':[0,'727f857a82015216bee23046b2e4f3b4973cca5fd31de60641d30691ce22516d'],
    'midnightHorn':[1,'10c2cce38683032405a08862891edb1a1d9abe8fe0ee5ec79bcbe89ed99637d2'],
    'steepWall':[1,'3de7f4e3858ce850f72530cb3ac42dec512563499f59cb22d23a4a4892643c9d'],
    'lastDay':[0,'52b6449eba0d2a08212695185e55d953b2b021790afe60fec33e58a488529fbe'],
  },
  guanyu:{
    'daxingBlade':[1,'4ac251e20398bff53b5f7401666d451013a79e010a8db354adde5063d10844c0'],
    'warmWine':[1,'7e5613e1f46147f9ce7ffe22dfc453ec70262509bbeca059d215b4e8f7a925f5'],
    'hulaoGate':[1,'2e0d9f69dbb978aeb54562ac5f038005581e4421bc328f2212dbf7bc0e716a92'],
    'beihaiSiege':[1,'7c84ae0bb1ab886ee7dd16c1e7a2a48d083f00cfe3415502527891d824a34588'],
    'chezhouGate':[0,'b6d4fa69a8083f099880ac95fa3204d7529cb52d753f792440476bcbc4da2491'],
    'snowWangzhong':[0,'c82b37a9e0d9286bcb35540bbad0cd5c0ebf76fcfd9e91b5adc6c0ccebd37f78'],
    'xiapiHill':[1,'90f11858e92b8f5a0748bf18357f5ea7601c8b7fd66fd3111511a97cd31db2e8'],
    'baimaYan':[1,'aff21a2db393b5f35c505049a34c8abd046868106250ab2d248e0afbaa6e1249'],
    'yanjinBlade':[1,'86f6496d5c2a07c1ce94ff9c9e1446f28f594fb681942eb459fd6aef5187cd09'],
    'donglingPass':[1,'c0908958813d23903be7895e10931d17ff755800f33bb7d6c99332e315a98a47'],
    'luoyangArrow':[0,'f7eea6fc9e70a69336c0b2a9712e2a40c16d937b665ee0cfbb475c2b198b25be'],
    'templeAmbush':[1,'e0c0ade5b8f5f12c13c1973431d6a5e46b37fc939fdf529bb1634e6552f6c926'],
    'stationFire':[1,'8f926578cd995588289a892f1181c9f6afe5654b25e6c6a7396b63e52b14b738'],
    'yellowFerry':[1,'558ee441dbd426f68a124b3770b366a3a6df5f85e155ed5375771f6b8670b385'],
    'threeDrums':[0,'a04b3fea6d7e4a99f23c395f686635afc288258e4f18c0a4fa9c09f7c45f57fa'],
    'hanjinShips':[1,'8a3ff5ffb4e1a7eb8647f57a696a94d1adb970f267aa90fae1acbe0bce097923'],
    'huarongBlade':[0,'f033678c4018fb7ba5cd9791c15fba91d87961da4459d0a8e1f98a6408d770d0'],
    'cutRoad':[0,'610a2f0e05438bd7068c541c36c8422163b80e3cc547c66f631e41293c526853'],
    'changshaGate':[1,'365d1504f5e9a093ceaa7e2cf002bec7d2853f0ba5dcd69705e4b473dada11ac'],
    'qingni':[1,'b9d7d9821ed8fc32e7dd6ea54eb5dc3bc61f7d829ffe032f5b1076af75cc75f2'],
    'guanyuShallows':[1,'c2f4934d93880bb78c9014ac361626d361bdd26a49718b9c89f22945a46a771b'],
    'sevenArmies':[1,'99df07f4942129984ce1fe2592aa700fb4ac6cd2f0b97abbc066deb0fa998a28'],
    'fancheng':[1,'378c575dcb8fb7f8b71f0d232d6200fd3fa98748a64bb76398fba946862a0874'],
    'sizhong':[1,'d9ef6b8fb2fb0186d32ce517ea34bf70b076a5a7d917d73971e75666e538afd2'],
    'maicheng':[1,'dcc36bd7e147fcee815df5b54d54207b2068781e8f727143a7fe8803bd11ac52'],
  },
  zhugeliang:{
    'upriver':[0,'84a449581df4c579b4f8d9641c8f6ccfb2ee1119e77c36439f79fa587489514f'],
    'chengduGate':[0,'ee644145dd35ab92dc5b058be69bf3bf07aab85cea9e184a9a0af29d23438ac0'],
    'yuexiForts':[0,'5b05a6a78989236201467cd0e456cc7e68d2692abf3c574bb115fb5bbf4aee84'],
    'threeRebels':[0,'25200e647643e82a8da8e224bf872d8ca99153d348ef1a2379cc6071d8e94259'],
    'firstCatch':[0,'751d7680c5c7c8dc2238079e99b5fb61f6ad54642694249236239e7e6948aa33'],
    'lushuiNight':[0,'f47823c4c5b01cc9f6c1a47b3d2bccab2e37fd4d5c4328b547487a4dff8aa51e'],
    'wineCamp':[0,'8b1314405509b776886afbff85dc8693cbdaef7daeb87afb9d78476ece712ee5'],
    'cartPit':[0,'48e55e71031738ecf33e39860e6e607ca9fa5f7490786458140209b158086b29'],
    'earthBags':[0,'8b17dbb9e6cc0d203267e8cc8613b01d8ec5c5978aa1b58ff598089ec5281c80'],
    'flyingKnives':[0,'865270e28a501e3215033a573ae94aeb3131e74f946ac9048ba3940911c10b5c'],
    'beastKing':[0,'d7067180aba9425b45feb49bbef0e5bb35579d30099ddf7a63b5b15e4daaa7ac'],
    'rattanArmor':[0,'774737010efd0413a83785a37193f07b1573d24d57a5dd162333fd34e134c877'],
    'jiangweiTrap':[0,'141fab0f21ebca94f9b8e74452060fd9e13f789583834f707b28bb7fb485497d'],
    'ironCarts':[0,'07bd36de3708a7a518e2bc468aeeeae247283793267c9a518faa0f793a5f40e4'],
    'xixianRoad':[0,'6c794b196e6e32c2b3dafb354ba8d1ae48f5eb77796e83e4a6ccf5277e807df3'],
    'chencangSiege':[0,'c42617ea510e2679ab2c6c4f98223cacaa00c56c922c9e4f980152a476f0664f'],
    'wangshuangChase':[0,'14a1528615efe846b1c2efac70bd74cd0853b1af328e4b75ac3d98b814497221'],
    'jianweiGuard':[0,'ce46c72c1612e5fb95efe8864075f8aa4d415958eba5e95563e367827de73d14'],
    'eightGates':[0,'bee204f5b9949bacb3c8fd9714fd5ee59018a910abc2fae3dc425f0ec1573584'],
    'shangguiBarley':[0,'ef0c35ada3a9b369599062a648af85023cd3cd4f2dc331d1040e348bbcc9631d'],
    'luchengHills':[0,'6c597f2437c4e584797b6abda86ca7de695141a567b5ac25f861709d7c30ba0f'],
    'mumenArrows':[0,'c89a1739caeb3d5fcda3a229954ac0080fccb54aeddeb38d3f652520ef52a2c3'],
    'northPlain':[0,'46fc5ea12be83b6d9df970deee6869ef9334a6428ec6003f1bc04fb404adc54c'],
    'bambooBridge':[0,'f5204b3ea7763ac6082730b4dcd44d70c3f61ed4e57533449f4e80392d6a040c'],
    'stormValley':[0,'d3f08b242f58b35b17453436e82b7ed82a415590b0b2aff6a59af8153df72f97'],
    'bowangFire':[0,'1538c539693f12462066ec4a15952043309c910b8a7742c9d43d8e32ef6e77fe'],
    'xinyeFire':[0,'72fe025c23eebe241fddb087861aef45bbf1917175685c1ace91d5d19b65f21c'],
    'strawBoats':[0,'b6dfcb6520767956e683a8763552e3eb848e23f9bd88c1a7637ebe1b36bf9227'],
    'redCliffWind':[0,'b867248dd2e2061a8e29f521a5f41784f5bf596c50366c3aa79fc84e979ea250'],
    'linglingLure':[0,'c6fb9bdacd4fa3a9f8255e8fcddb47aaf62280c679b29cd0b895a13483c668a2'],
    'jinyanLure':[0,'71acb685b7e3534ad2182d24ec2e159b0043dcf13fa68725d9a7f449faed15c2'],
  },
};

test('이전 완독 저장 · 144전과 재현 6전의 기록과 성장값을 지키고 새 임무만 순서대로 잇는다',()=>{
  let added=0;
  for(const book of books){
    const records=Object.fromEntries(Object.keys(old[book.id]).map(id=>[id,report()]));
    const retained=book.steps.filter(s=>records[s.id]).map(s=>s.id);
    assert.deepEqual(retained.sort(),Object.keys(records).sort(),book.id);
    assert.equal(fights(book).filter(s=>!records[s.id]).length,
      {scipio:6,gyeonhwon:6,vercingetorix:4,guanyu:7,zhugeliang:8}[book.id],book.id);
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
  assert.equal(added,31);
});

test('구판 150전의 1·2턴 복원 · 진영·부대·지형·목표·편성 유지',()=>{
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
  assert.equal(count,150);
});

test('5편의 2턴 사건은 한 번만 적용하고 재개할 때 되풀이하지 않는다',()=>{
  const targets={"scipio/ilipa":[["infantry-1"],"confuse","양 날개"],"gyeonhwon/gongsanNet":[["cavalry-1"],"weaken","동수",0.85],"vercingetorix/gergoviaWall":[["infantry-1","infantry-2"],"weaken","나팔",0.9],"guanyu/baimaYan":[["spear-1"],"confuse","장료"],"zhugeliang/luchengHills":[["cavalry-1"],"confuse","오반"]};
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
  assert.equal(added.length,9);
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

test('파견과 비전투 장면 66건은 줄거리에 남고 옛 전장은 재현에서만 열린다',()=>{
  for(const book of books)for(const {id,battle} of book.exercises??[]){
    const scene=book.steps.find(s=>s.id===id);
    assert.ok(scene?.lines?.length && !scene.battle && battle,id);
    assert.ok(old[book.id][id],id);
    assert.ok(!fields.has(book.id+'/'+id),id);
  }
});

test('군선, 뗏목, 코끼리와 시대별 투사 무기를 구분한다',()=>{
  for(const [id,name,weapon,effect] of [
    ['scipio/zama','elephant-1','elephant','ram'],
    ['gyeonhwon/ghMokpo','gyeonhwon','towerShip','arrows'],
    ['vercingetorix/gergoviaWall','archer-1','javelin','arrows'],
    ['guanyu/sevenArmies','guanyu','towerShip','arrows'],
    ['guanyu/sevenArmies','kwaeseon-1','raft','arrows'],
    ['zhugeliang/luchengHills','archer-1','cross','arrows'],
  ]){
    const [book,chapter]=id.split('/');
    const state=createBattle(fields.get(id),officers);
    const u=getUnit(state,name);
    const kit=equipment(book,chapter,u,u.side===state.sides[0]);
    assert.deepEqual([kit.book,kit.weapon,kit.effect],[book,weapon,effect],id+' '+name);
  }
});
