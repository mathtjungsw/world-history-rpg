import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { createUnit, shipIn } from '../src/battle/state.js';
import { musterOf } from '../src/battle/muster.js';
import { promotion } from '../src/battle/promotion.js';
import { equipment } from '../src/render/equipment.js';
import { clothing } from '../src/render/period.js';
import { weaponOf, EFFECTS } from '../src/render/effects.js';
import { artFor } from '../docs/c7/registry.js';
import { kits } from '../docs/c9/kits.js';

const books=new Map(chronicles.map(b=>[b.id,b]));
const group28=['scipio','gyeonhwon','vercingetorix','guanyu','zhugeliang'];
const group30=['eulji','ganggamchan','bolivar','suleiman','belisarius'];
const group31=['timur','tranhungdao','babur','hashiba','nelson'];
const group33=['charlemagne','zhuyuanzhang','sundiata','pachacuti','ashurbanipal'];
const group34=['jayavarman','shapur','yuefei','suvorov'];
const group35=['baiqi','nurhaci','huoqubing','qijiguang','liuyu'];
const group36=['guoziyi','liyuanhao','aguda','yangsu','xiuge'];
const group37=['surena','abumuslim','krishnadevaraya','itzcoatl','charles5'];
const group38=['baibars','bayinnaung','ieyasu','gustav','sobieski'];
const recent=group28.concat('hanxin','gwanggaeto','gimyusin','gyebaek',group30,group31,group33,group34,group35,group36,group37,group38);
const campaigns=recent.concat('nobunaga liubei richard napoleon lishimin saladin jeanne wanggeon washington wellington thutmose frederick tupacInca ramesses garibaldi peterI charlesXII savoyE ney jalal ghazniM bajirao tipu uzunAq piye ahmoseI samori menelikII nzinga cortesC5 cuauhtemoc lautaro quangTrung alaung gimchunchu luxun simayi hamilcar spartacus zhangliao jeongji akbar banchao leloi haraldIII khalid choiyeong jiangwei yungwan naresuan lvbu zhaoyun vladIII pyrrhus mehmedII nader edwardI zizka marius staufen kenshin zhangfei pompey alfred lijingTang bruce leonidas shingen tecumseh kimsimin weiqing gwonyul alpArslan yoshitsune masamuneD themistocles'.split(' '));
function lineup(book,chapter){
  const entry=books.get(book);
  const d=[...entry.steps,...(entry.exercises??[])].find(s=>s.id===chapter&&s.battle).battle;
  return [...d.units,...(musterOf(d,officers)?.choose??[])].map(p=>{
    const unit=createUnit(p,officers,{},shipIn(d,p));
    const own=unit.side===d.sides[0];
    const kit=equipment(book,chapter,unit,own);
    return {unit,own,kit};
  });
}
function find(book,chapter,id){
  const found=lineup(book,chapter).find(({unit:u})=>u.officer===id||u.id===id);
  assert.ok(found,book+'/'+chapter+'/'+id);
  return found.kit;
}

function checkGear(entries,withReplays){
  let battles=0,replays=0;
  for(const book of entries)for(const step of [...books.get(book).steps,...(withReplays.includes(book)?books.get(book).exercises??[]:[])]){
    const {id,battle}=step;
    if(!battle)continue;
    const all=lineup(book,id);
    assert.equal(new Set(all.map(o=>o.own)).size,2);
    for(const {unit,own,kit} of all){
      const key=[book,id,unit.officer].join('/');
      assert.ok(kit?.label,key);
      const u=structuredClone(unit), rank=promotion(unit);
      assert.deepEqual(equipment(book,id,u,own),kit,key);
      const p=clothing(book,u.side,artFor(u),own,u.general,kit);
      assert.ok(p.dress && p.hat && p.body && p.metal,key);
      assert.ok(EFFECTS[weaponOf(u,kit)],key);
      assert.deepEqual(promotion(u),rank,key);
      assert.deepEqual(u,unit,key);
    }
    if(books.get(book).exercises?.includes(step))replays++;else battles++;
  }
  return {battles,replays};
}

test('124편 본편 3208개 임무와 28~31·33~38묶음 재현 196개에서 초기 부대와 합류 후보가 양쪽 모두 장비와 연출을 가지며 전투 상태는 바뀌지 않는다',()=>{
  const {battles,replays}=checkGear(campaigns,recent);
  assert.equal(new Set(campaigns).size,124);
  assert.equal(battles,3208);
  assert.equal(replays,196);
});

test('4.5단계 네 번째 다섯 편에서 양군과 후보의 무기·연출과 재현의 장비를 검사한다',()=>{
  const fourth=['trinring','murongke','ghorid','sonniali','svyatoslav'];
  const {battles,replays}=checkGear(fourth,fourth);
  assert.equal(battles+replays,94);
  assert.equal(find('trinring','dafei','trinring').weapon,'sword');
  assert.equal(find('murongke','liantai','murongke').weapon,'horse');
  assert.equal(find('ghorid','tarainAgain','ghorid').weapon,'sword');
  assert.equal(find('ghorid','tarainAgain','elephant-1').effect,'ram');
  for(const step of ['kobi','mali','maliAgain','yanu','ankand'])assert.equal(find('sonniali',step,'sonniali').weapon,'horse');
  for(const [step,side] of [['mali','mali'],['maliAgain','mali'],['yanu','jenne'],['ankand','jenne']]){
    const foe=lineup('sonniali',step).find(entry=>!entry.own);
    assert.equal(foe.kit.nation,side);
  }
  assert.equal(find('svyatoslav','kagan','svyatoslav').weapon,'sword');
});

test('4.5단계 세 번째 다섯 편에서 전투와 재현 양군의 장비·연출을 확인하고 병종과 승급을 지킨다',()=>{
  const third=['samudragupta','ezana','henriIV','seleukos','kultegin'];
  const {battles,replays}=checkGear(third,third);
  assert.equal(battles+replays,90);
  assert.equal(find('samudragupta','ahichhatra','samudragupta').effect,'arrows');
  assert.equal(find('samudragupta','ahichhatra','gopalaSG').weapon,'elephant');
  assert.equal(find('ezana','agwezat','ezana').weapon,'spear');
  assert.equal(find('ezana','agwezat','berekaEZ').effect,'ram');
  assert.equal(find('henriIV','arnay','henriIV').weapon,'sword');
  assert.equal(find('henriIV','arnay','musket-1').effect,'shot');
  assert.equal(find('henriIV','amiens','cannon-1').effect,'cannon');
  assert.equal(find('seleukos','ipsos','spear-1').weapon,'pike');
  assert.equal(find('seleukos','hydaspes','chariot-1').weapon,'chariot');
  assert.equal(find('seleukos','indus','chandragupta').weapon,'elephant');
  assert.equal(find('kultegin','mingsha','archer-1').weapon,'cross');
  assert.equal(find('kultegin','kyrgyz','kultegin').weapon,'horse');
});

test('4.5단계 두 번째 다섯 편은 본편 59전과 재현 3전에서 장비와 연출을 지정하고 병종과 승급을 유지한다',()=>{
  const second=['theodoric','clovis','yusuf','abdrahman','suppiluliuma'];
  assert.deepEqual(checkGear(second,second),{battles:59,replays:3});
  assert.equal(find('theodoric','babai','theodoric').effect,'slash');
  assert.equal(find('clovis','verdun','clovis').weapon,'sword');
  assert.equal(find('clovis','verdun','wakoCL').weapon,'axe');
  assert.equal(find('yusuf','zallaqa','yubaYU').weapon,'cross');
  assert.equal(find('yusuf','zallaqa','yusuf').weapon,'horse');
  assert.equal(find('abdrahman','musara','abdrahman').effect,'arrows');
  assert.equal(find('suppiluliuma','tuwanuwa','suppiluliuma').weapon,'chariot');
  assert.equal(find('suppiluliuma','kutmar','infantry-1').weapon,'bronze');
});

test('4.5단계 첫 다섯 편의 본편과 재현 양쪽에서 무기와 연출을 지정하고 병종과 승급을 유지한다',()=>{
  const first=['ismail','shershah','tuobatao','licunxu','rajendra'];
  const {battles,replays}=checkGear(first,first);
  assert.equal(battles+replays,78);
  assert.equal(find('ismail','mantash','ismail').effect,'arrows');
  assert.equal(find('ismail','chaldiran','musket-1').effect,'shot');
  assert.equal(find('ismail','almaQulaq','cannon-1').effect,'cannon');
  assert.equal(find('shershah','garhiPass','cannon-1').label,'배에서 내린 대포');
  assert.equal(find('shershah','surajgarh','elephant-1').weapon,'elephant');
  assert.equal(find('tuobatao','yunzhong','tuobatao').weapon,'horse');
  assert.equal(find('tuobatao','yunzhong','horsearcher-1').weapon,'bow');
  assert.equal(find('licunxu','desheng','jianjiLX').weapon,'axe');
  assert.equal(find('licunxu','desheng','infantry-1').effect,'slash');
  assert.equal(find('rajendra','musangi','rajendra').weapon,'elephant');
  assert.equal(find('rajendra','musangi','elephant-1').effect,'ram');
  assert.equal(find('rajendra','mannai','chandranRJ').weapon,'spear');
});

test('38묶음의 성벽 투석기와 석궁, 하천의 배와 전투 코끼리, 철포와 장창, 기병창을 구별한다',()=>{
  assert.equal(find('baibars','acreGate','aframBB').effect,'boulder');
  assert.equal(find('baibars','acreGate','orchardBB').weapon,'cross');
  assert.equal(find('baibars','caesarea','cannon-1').weapon,'catapult');
  assert.equal(find('bayinnaung','peguRiver','bayinnaung').weapon,'cutter');
  assert.equal(find('bayinnaung','peguRiver','nuseon-1').effect,'cannon');
  assert.equal(find('bayinnaung','naungyo','bayinnaung').weapon,'elephant');
  assert.equal(find('ieyasu','iyTerabe','ieyasu').weapon,'sword');
  assert.equal(find('ieyasu','iyKaminogo','musket-1').label,'철포대의 화승총');
  assert.equal(find('gustav','oland','archer-1').weapon,'cross');
  assert.equal(find('gustav','oland','spear-1').weapon,'pike');
  assert.equal(find('gustav','lech','musket-1').effect,'shot');
  assert.equal(find('gustav','lutzen','gustav').weapon,'sword');
  assert.equal(find('sobieski','soZborow','sobieski').weapon,'lance');
  assert.equal(find('sobieski','beresteczko','cannon-1').effect,'cannon');
});

test('37묶음은 궁기병과 투창병, 지휘 부채, 라이추르의 투석기와 대포, 호수의 배와 장창을 구별한다',()=>{
  assert.equal(find('surena','drumsAndArmor','surena').weapon,'bow');
  assert.equal(find('surena','drumsAndArmor','cataphractSu').label,'파르티아 중기병의 긴 창');
  assert.equal(find('surena','lightTroops','lightRoman').weapon,'javelin');
  assert.match(find('abumuslim','mervWall','abumuslim').label,/지휘 부채/);
  assert.equal(find('abumuslim','strippedWing','bakkarAm').label,'시리아 기병의 창');
  assert.equal(find('abumuslim','oxusCrossing','ferryAm').label,'지야드군의 활');
  assert.equal(find('krishnadevaraya','stonePrice','trabucoVj').effect,'boulder');
  assert.equal(find('krishnadevaraya','stonePrice','cannon-1').effect,'cannon');
  assert.equal(find('krishnadevaraya','stonePrice','kumaraVj').weapon,'elephant');
  assert.equal(find('krishnadevaraya','twentyMuskets','figueiredoVj').label,'포르투갈 사수의 화승총');
  assert.equal(find('itzcoatl','smallDrum','itzcoatl').weapon,'mac');
  assert.ok(lineup('itzcoatl','boysCanoes').every(({kit})=>kit.weapon==='canoe'));
  assert.equal(find('charles5','elbeFord','charles5').effect,'slash');
  assert.equal(find('charles5','elbeFord','quijadaC5').weapon,'pike');
  assert.equal(find('charles5','elbeFord','aldanaC5').label,'화승총');
});

test('36묶음에서 거란·여진 기병과 송군 쇠뇌, 서하 투석기, 수군의 큰 배와 경선을 가려 쓴다',()=>{
  assert.equal(find('guoziyi','jingyangRing','yaogeluo').label,'회흘 기병의 활');
  assert.equal(find('guoziyi','jingyangRing','mazhongying').label,'토번 기병의 창');
  assert.equal(find('liyuanhao','ganzhouRaid','liyuanhao').weapon,'horse');
  const cam=find('liyuanhao','baoanMask','poxiGunner');
  assert.equal(cam.weapon,'camelThrower');
  assert.equal(cam.effect,'stones');
  assert.equal(find('liyuanhao','xhFu','archer-1').weapon,'cross');
  assert.equal(find('aguda','womuhanWall','aguda').label,'여진 기병의 활');
  assert.equal(find('aguda','xiaohailiFall','xiaohaili').label,'거란 기병의 창');
  assert.equal(find('yangsu','wolfTailNight','yangsu').label,'황룡선');
  assert.equal(find('yangsu','wolfTailNight','qixin').label,'청룡선');
  assert.equal(find('yangsu','ysWater','yangsu').weapon,'towerShip');
  assert.equal(find('yangsu','zhejiangSmoke','laihuer').weapon,'cutter');
  assert.equal(find('yangsu','allCavalry','datou').weapon,'bow');
  assert.equal(find('xiuge','gaolianghe','xiuge').label,'거란 기병의 창');
  assert.equal(find('xiuge','gaolianghe','archer-1').weapon,'cross');
});

test('35묶음은 장비에 따라 활·쇠뇌·화승총과 장창·낭선을 구별하고 강에서는 군선을 쓴다',()=>{
  assert.equal(find('baiqi','xinchengGate','qinCrossbowman').weapon,'cross');
  assert.equal(find('baiqi','xinchengGate','archer-1').weapon,'bow');
  assert.equal(find('baiqi','xinchengGate','chariot-1').weapon,'chariot');
  assert.equal(find('nurhaci','turun','nurhaci').weapon,'bow');
  assert.equal(find('nurhaci','yeheEast','mashinan').effect,'shot');
  assert.equal(find('nurhaci','ningyuan','cannon-1').label,'영원성의 서양 대포');
  assert.equal(find('huoqubing','dingxiang','liju').weapon,'cross');
  assert.equal(find('huoqubing','dingxiang','liguang').weapon,'bow');
  assert.equal(find('huoqubing','dingxiang','dingxiangKing').label,'흉노 기병의 활');
  assert.equal(find('qijiguang','oneLane','wuweizhong').weapon,'langxian');
  assert.equal(find('qijiguang','flowerStreet','qijiguangRelief_wuweizhong').effect,'thrust');
  assert.equal(find('qijiguang','qiRock','qijiguangRelief_yudayou').weapon,'pike');
  assert.equal(find('qijiguang','cenHarbor','musket-1').effect,'shot');
  assert.equal(find('liuyu','yuzhouIsle','liuyu').weapon,'towerShip');
  assert.equal(find('liuyu','yuzhouIsle','kwaeseon-1').weapon,'cutter');
  assert.equal(find('liuyu','crescentMoon','zhuchaoshi').weapon,'cross');
  assert.equal(find('liuyu','crescentMoon','hufan').weapon,'bow');
});

test('34묶음의 크메르 군선, 사산의 기창과 투석구, 악가군의 쇠뇌, 수보로프 편의 낫과 총검을 구별한다',()=>{
  assert.equal(find('jayavarman','tonleSap','jayavarman').weapon,'cutter');
  assert.equal(find('jayavarman','jayashri','jayavarman').weapon,'elephant');
  assert.equal(find('shapur','hormozdgan','shapur').label,'사산 기병의 긴 창');
  assert.equal(find('shapur','emesaSlingers','emesaSlinger').effect,'stones');
  assert.equal(find('shapur','valerianField','moorLancer').weapon,'javelin');
  assert.equal(find('shapur','valerianField','archer-1').weapon,'sling');
  assert.equal(find('yuefei','shengmiFord','yuefeiRelief_fuxuan').weapon,'cross');
  assert.equal(find('yuefei','lakeNight','yuefei').weapon,'towerShip');
  assert.equal(find('yuefei','lakeNight','kwaeseon-1').weapon,'cutter');
  assert.equal(find('suvorov','svKunersdorf','soldierInfantry').weapon,'bayonet');
  assert.equal(find('suvorov','putnaRiver','coburg').nation,'austrianAlly');
  assert.equal(find('suvorov','putnaRiver','suvorov').nation,'russia');
  assert.equal(find('suvorov','krupczyceMarsh','spear-1').weapon,'scythe');
  assert.equal(find('suvorov','krupczyceMarsh','cavalry-1').weapon,'lance');
});

test('33묶음의 아바르 궁기병과 프랑크 기병, 수레와 군선, 만데 활과 안데스 투석구, 아시리아 전차와 사자를 구분한다',()=>{
  assert.equal(find('charlemagne','avarWall','soldierHorsearcher').weapon,'bow');
  assert.equal(find('charlemagne','eresburg','charlemagne').weapon,'horse');
  assert.match(find('zhuyuanzhang','meihuamen','soldierChariot').label,/수레/);
  assert.equal(find('zhuyuanzhang','kanglang','zhuyuanzhang').weapon,'towerShip');
  assert.equal(find('zhuyuanzhang','kanglang','soldierKwaeseon').weapon,'cutter');
  assert.equal(find('sundiata','kirinaArrow','sundiata').label,'발톱 화살 · 전승');
  assert.equal(find('pachacuti','paSocma','soldierArcher').effect,'stones');
  assert.equal(find('ashurbanipal','babylonGate','ashurbanipal').weapon,'chariot');
  assert.equal(find('ashurbanipal','reedLions','blackMane').weapon,'lion');
  assert.equal(find('ashurbanipal','reedLions','soldierInfantry').weapon,'lioness');
});

test('티무르의 투석과 석궁, 바익당 군선, 파니파트 야전포, 일본 철포와 영국 전열함을 구별한다',()=>{
  assert.equal(find('timur','whiteCastle','soldierArcher').weapon,'stone');
  assert.equal(find('timur','smyrnaCastle','soldierArcher').weapon,'cross');
  assert.equal(find('timur','delhiElephants','malluK').weapon,'elephant');
  assert.equal(find('tranhungdao','khaLy','soldierArcher').weapon,'cross');
  assert.equal(find('tranhungdao','bachDang','tranhungdao').weapon,'towerShip');
  assert.equal(find('tranhungdao','bachDang','soldierKwaeseon').weapon,'cutter');
  assert.equal(find('babur','panipat','aliquliU').weapon,'fieldGun');
  assert.equal(find('babur','panipat','babur').weapon,'bow');
  assert.equal(find('babur','asfara','soldierArcher').weapon,'cross');
  assert.equal(find('hashiba','mitsukuriTorch','soldierSpear').weapon,'pike');
  assert.equal(find('hashiba','hySaika','soldierMusket').label,'화승식 철포');
  assert.equal(find('nelson','cadizBoats','nelson').weapon,'gunboat');
  assert.equal(find('nelson','trafalgar','nelson').flagship,true);
  assert.equal(find('nelson','trafalgar','collingwoodC').weapon,'liner');
  assert.equal(find('nelson','trafalgar','blackwoodH').weapon,'frigate');
  assert.equal(find('nelson','trafalgar','beattyW').weapon,'aidShip');
});

test('수나라 궁병·거란 궁기병과 야네로, 오스만 포위군, 동로마의 상대를 구분한다',()=>{
  function dress(book,chapter,id){
    const {unit,own,kit}=lineup(book,chapter).find(({unit:u})=>u.officer===id);
    return clothing(book,unit.side,artFor(unit),own,unit.general,kit);
  }
  assert.equal(dress('eulji','salsu','soldierArcher').dress,'quilt');
  assert.equal(find('eulji','burningCamp','gangisik').book,'eulji');
  assert.equal(dress('ganggamchan','heunghwa','soldierHorsearcher').key,'xiuge');
  assert.equal(dress('ganggamchan','heunghwa','gangminchem').dress,'scale');
  assert.equal(find('bolivar','vargas','rondon').weapon,'lance');
  assert.equal(find('bolivar','vargas','bolivar').weapon,'sabre');
  assert.equal(find('suleiman','viennaSortie','soldierSpear').weapon,'pike');
  assert.equal(find('suleiman','viennaSortie','ilyasY').effect,'shot');
  assert.equal(dress('suleiman','mohacsCharge','soldierCavalry').dress,'plate');
  assert.equal(dress('suleiman','van','vanWarden').key,'ismail');
  assert.equal(find('belisarius','tricamarum','soldierCavalry').effect,'slash');
  for(const id of ['soldierHorsearcher','soldierArcher'])assert.equal(find('belisarius','tricamarum',id).weapon,'javelin');
  assert.equal(find('belisarius','nikaGate','soldierArcher').effect,'stones');
  assert.equal(find('belisarius','membresa','soldierArcher').weapon,'bow');
});

test('청강 수군과 당의 기마 궁수, 테르모필레 마지막 근접전과 안데스 투석구',()=>{
  assert.equal(find('lijingTang','ljWang','lishimin').weapon,'bow');
  for(const {kit} of lineup('lijingTang','ljQing')){
    assert.equal(kit.weapon,'cutter');
    assert.equal(kit.effect,'arrows');
  }
  assert.equal(find('leonidas','leImmortals','leonidas').weapon,'spear');
  assert.equal(find('leonidas','leLast','leonidas').weapon,'sword');
  assert.equal(find('tupacInca','tyReserve','archer-1').weapon,'sling');
});

test('로마군과 장료의 상대, 왜구, 치토르 사수, 선선의 쇠뇌와 서역 복식을 구분한다',()=>{
  function enemy(book,chapter){
    const {unit,kit}=lineup(book,chapter).find(item=>!item.own);
    return clothing(book,unit.side,artFor(unit),false,unit.general,kit);
  }
  for(const chapter of ['ep129Pirates','ep129x4']){
    const ships=lineup('haraldIII',chapter).filter(({unit})=>unit.afloat);
    assert.ok(ships.length && ships.every(({kit})=>kit.weapon==='cutter'&&kit.effect==='arrows'));
  }
  assert.equal(enemy('zhaoyun','zyRide').key,'zhangliao');
  assert.equal(enemy('staufen','fbIco').key,'saladin');
  assert.equal(enemy('kenshin','ukFour').key,'shingen');
  assert.equal(enemy('zhangfei','zfQu').key,'zhanghe');
  assert.equal(enemy('pompey','gpDyr').key,'caesar');
  assert.equal(enemy('alfred','afAsh').key,'haraldIII');
  for(const [b,id] of [['alfred','afSeven'],['alfred','afFour'],['pompey','gpKor']]){
    for(const {kit} of lineup(b,id))assert.equal(kit.weapon,'cutter');
  }
  assert.equal(enemy('edwardI','eiGalilee').key,'baibars');
  assert.equal(enemy('edwardI','eiFalkirk').key,'bruce');
  assert.equal(enemy('nader','nsKarnal').key,'akbar');
  assert.equal(enemy('zizka','jzGate').key,'hunyadi');
  assert.equal(enemy('marius','gmDawn').key,'hannibal');
  for(const {kit} of lineup('edwardI','eiFleet'))assert.equal(kit.weapon,'cog');
  assert.equal(enemy('vladIII','vlNight').key,'mehmedII');
  assert.equal(enemy('mehmedII','mmNight').key,'vladIII');
  assert.equal(enemy('pyrrhus','pyHer').key,'scipio');
  assert.equal(enemy('yungwan','ykPath').key,'aguda');
  assert.equal(enemy('lvbu','lbLuo').key,'sunjian');
  assert.equal(enemy('lvbu','lbPei').key,'liubei');
  assert.equal(enemy('naresuan','nrSarai').key,'bayinnaung');
  assert.equal(find('naresuan','nrSarai','elephant-1').effect,'ram');
  for(const {kit} of lineup('naresuan','nrJantu'))assert.ok(['cutter','warship'].includes(kit.weapon));
  assert.equal(enemy('haraldIII','ep129x5').key,'alfred');
  assert.equal(enemy('khalid','ep130x7').key,'shapur');
  assert.equal(enemy('khalid','ep130x14').key,'belisarius');
  assert.equal(enemy('choiyeong','ep131Field').key,'genghis');
  assert.equal(enemy('choiyeong','ep131x12').key,'yoshitsune');
  assert.equal(enemy('jiangwei','ep132x14').key,'dengai');
  assert.equal(enemy('spartacus','ep119x1').key,'scipio');
  assert.equal(enemy('zhangliao','ep120Pei').key,'liubei');
  assert.equal(enemy('zhangliao','ep120x0').key,'lvbu');
  assert.equal(enemy('zhangliao','ep120x7').key,'sunce');
  assert.equal(enemy('jeongji','ep121x0').key,'yoshitsune');
  for(const step of ['ep121Jinpo','ep121Gunsan','ep121x6']){
    assert.equal(find('jeongji',step,'jeongji').weapon,'warship');
    assert.equal(find('jeongji',step,'soldierKwaeseon').weapon,'cutter');
  }
  assert.equal(enemy('akbar','ep122x1').key,'shershah');
  assert.equal(enemy('akbar','ep122Thanesar').dress,'cloth');
  assert.equal(find('akbar','ep122x4','soldierArcher').weapon,'musket');
  assert.equal(find('akbar','ep122x4','akbarBow').weapon,'bow');
  assert.equal(find('banchao','ep123x1','banchaoBow').weapon,'cross');
  assert.equal(find('banchao','ep123x1','soldierArcher').weapon,'bow');
  assert.equal(enemy('banchao','ep123x1').dress,'cloth');
});

test('나일강의 전차와 야생 코끼리, 아흐모세 길잡이, 쿠시를 구별한다',()=>{
  assert.equal(find('thutmose','niy','niyElephant').weapon,'wild');
  assert.equal(find('ramesses','rrCamp','soldierChariot').weapon,'chariot');
  assert.equal(find('ahmoseI','ep174x0','ahmoseI').group,'nile');
  assert.equal(find('piye','ep173x0','piye').group,'kush');
  for(const book of ['cuauhtemoc','ahmoseI']){
    const scout=books.get(book).steps.filter(x=>x.battle)
      .flatMap(s=>lineup(book,s.id)).find(x=>x.unit.officer===book+'Scout'&&!x.unit.afloat);
    assert.equal(scout.unit.type,'cavalry');
    assert.equal(scout.kit.weapon,'scout');
  }
});

test('양쪽이 바뀌는 원정군과 현지군, 호수의 배와 안데스의 투석구를 분리한다',()=>{
  assert.equal(find('cortesC5','ep178x0','soldierInfantry').group,'maya');
  assert.equal(find('cortesC5','ep178x2','soldierArcher').weapon,'cross');
  assert.equal(find('cortesC5','ep178x4','soldierInfantry').weapon,'mac');
  assert.equal(find('cuauhtemoc','ep179x0','soldierArcher').weapon,'cross');
  assert.equal(find('cuauhtemoc','ep179x3','cuauhtemoc').weapon,'canoe');
  assert.equal(find('cuauhtemoc','ep179x3','gunboat-1').weapon,'brig');
  assert.equal(find('cortesC5','ep178x5','cortesC5').weapon,'brig');
  assert.equal(find('cortesC5','ep178x5','soldierKwaeseon').weapon,'canoe');
  assert.equal(find('lautaro','ep180x0','lautaro').group,'mapuche');
  assert.equal(find('lautaro','ep180x0','soldierArcher').group,'expedition');
  const slinger=find('pachacuti','caytoTown','soldierArcher');
  assert.equal(slinger.weapon,'sling');
  assert.equal(weaponOf({type:'archer'},slinger),'stones');
});

test('워털루의 방진·총병·중기병·포수와 같은 편의 다른 나라 병사',()=>{
  assert.equal(find('wellington','greatSquares','milhaud').weapon,'cuirass');
  assert.equal(find('wellington','greatSquares','lefebvreD').weapon,'sabre');
  assert.equal(find('wellington','greatSquares','mercerC').weapon,'horseGun');
  assert.equal(find('wellington','erlonAttack','soldierCavalry').weapon,'lance');
  assert.equal(find('napoleon','guard','zieten').nation,'prussia');
  assert.equal(find('napoleon','lahaye','soldierInfantry').weapon,'square');
  assert.equal(find('ney','ep165x11','spear-1').weapon,'square');
  assert.equal(find('ney','ep165x11','archer-1').effect,'shot');
  assert.equal(kits.get('ney').mount,'도보');
});

test('초빙한 주인공의 고유 차림을 유지하고 다른 시대의 동명 진영에는 총검을 씌우지 않는다',()=>{
  const u={officer:'cuauhtemoc',side:'france',type:'infantry'};
  assert.equal(equipment('napoleon','guard',u,true).weapon,'mac');
  const medieval=equipment('guesclin','ep162x2',{side:'france',type:'infantry'},true);
  assert.equal(medieval.weapon,'sword');
  assert.equal(medieval.napoleonic,false);
  assert.equal(equipment('unregistered','', {side:'shu',type:'archer'},true),null);
});

test('28묶음은 육상과 선상의 장비, 수해와 소설 재현의 장비를 구분한다',()=>{
  for(const [book,id,officer,weapon,effect] of [
    ['scipio','zama','elephant-1','elephant','ram'],
    ['scipio','ticinusSon','horsearcher-1','javelin','arrows'],
    ['scipio','baeculaRidge','archer-1','sling','stones'],
    ['scipio','transportWall','scipio','quinquereme','boulder'],
    ['gyeonhwon','ghMokpo','gyeonhwon','towerShip','arrows'],
    ['gyeonhwon','ghMokpo','kwaeseon-1','cutter','arrows'],
    ['vercingetorix','gergoviaWall','archer-1','javelin','arrows'],
    ['vercingetorix','fabiusCamp','archer-1','cross','arrows'],
    ['guanyu','sevenArmies','guanyu','towerShip','arrows'],
    ['guanyu','sevenArmies','pangde','cutter','arrows'],
    ['guanyu','sevenArmies','kwaeseon-1','raft','arrows'],
    ['guanyu','hanjinShips','caochun','horse','rush'],
    ['guanyu','baimaYan','guanyu','horse','slash'],
    ['zhugeliang','luchengHills','archer-1','cross','arrows'],
    ['zhugeliang','strawBoats','zhugeliang','commandShip','gust'],
  ]){
    const kit=find(book,id,officer);
    assert.deepEqual([kit.weapon,kit.effect],[weapon,effect],[book,id,officer].join('/'));
  }
  assert.equal(find('guanyu','baimaYan','guanyu').label,'관우의 장병도');
  assert.equal(find('zhugeliang','luchengHills','zhugeliang').label,'지휘 부채');
});

test('28묶음은 지휘하는 군대에 맞는 옷을 입고 책사는 천옷을 입는다',()=>{
  function profile(book,id,officer){
    const {unit,kit,own}=lineup(book,id).find(({unit:u})=>u.officer===officer||u.id===officer);
    return clothing(book,unit.side,artFor(unit),own,unit.general,kit);
  }
  assert.equal(profile('gyeonhwon','sonsCamp','gyeonhwon').key,'wanggeon');
  assert.equal(profile('guanyu','baimaYan','guanyu').key,'caocao');
  assert.equal(profile('zhugeliang','upriver','zhugeliang').dress,'cloth');
  assert.equal(profile('vercingetorix','gergoviaWall','archer-1').key,'caesar');
});

test('4.5단계 다섯 번째 묶음에서 본편과 재현의 모든 장비와 사격·포격 연출을 검사한다',()=>{
  const fifth=['charlesbold','jagiello','askia','jaume','davit'];
  const {battles,replays}=checkGear(fifth,fifth);
  assert.deepEqual({battles,replays},{battles:103,replays:14});
  for(const [book,step] of [['charlesbold','rupelmonde'],['askia','kobi'],['jaume','mallorca'],['davit','didgori']]){
    assert.equal(find(book,step,book).weapon,'sword');
  }
  assert.equal(find('jagiello','grunwald','jagiello').weapon,'horse');
  assert.equal(find('charlesbold','poucques','archer-1').weapon,'cross');
  assert.equal(find('charlesbold','neussStorm','archer-1').effect,'shot');
  assert.equal(find('charlesbold','neussStorm','cannon-1').effect,'cannon');
  assert.equal(find('charlesbold','neussStorm','spear-1').weapon,'pike');
  assert.equal(find('jaume','mallorca','archer-1').weapon,'cross');
});

test('4.5단계 마지막 묶음은 기병창과 검, 기마 총격, 코끼리, 석궁과 돌팔매를 구별한다',()=>{
  const last=['dusan','ahmadshah','ottokar','eupator','mumin'];
  const {battles,replays}=checkGear(last,last);
  assert.equal(battles+replays,last.flatMap(id=>[...books.get(id).steps,...(books.get(id).exercises??[])]).filter(s=>s.battle).length);
  for(const book of last){
    const step=books.get(book).steps.find(s=>s.battle);
    assert.equal(find(book,step.id,book).weapon,book==='ahmadshah'?'sword':'lance');
  }
  assert.equal(find('ahmadshah','manupur','elephant-1').effect,'ram');
  assert.equal(find('ahmadshah','amritsar','horsearcher-1').effect,'shot');
  assert.equal(find('ahmadshah','lahore','cannon-1').effect,'cannon');
  assert.equal(find('ottokar','brux','hynekOT').weapon,'cross');
  assert.equal(find('eupator','chotene','slingEU').effect,'stones');
  assert.equal(find('eupator','chotene','archer-1').weapon,'sling');
  assert.equal(find('mumin','tasha','stoneQM').effect,'stones');
});

test('4.5단계 여섯 번째 묶음에서 본편·재현의 모든 부대와 돌·쇠뇌·투창·총포를 검사한다',()=>{
  const sixth=['alooma','kaloyan','afonso','ranjit','bela'];
  const {battles,replays}=checkGear(sixth,sixth);
  assert.equal(battles+replays,103);
  for(const [book,step] of [['alooma','milimilih'],['kaloyan','constantia'],['afonso','sanmamede'],['ranjit','miani'],['bela','bodon']]){
    assert.equal(find(book,step,book).weapon,'sword');
  }
  assert.equal(find('alooma','yamta','stoneBO').effect,'stones');
  assert.equal(find('alooma','maya','gunBO').effect,'shot');
  assert.equal(find('kaloyan','orestias','archer-1').weapon,'cross');
  assert.equal(find('kaloyan','herakleia','crossKL').weapon,'cross');
  assert.equal(find('afonso','allariz','javelinAF').weapon,'javelin');
  assert.equal(find('ranjit','gujratFirst','cannon-1').effect,'cannon');
  assert.equal(find('bela','jaroslav','archer-1').weapon,'stone');
});

test('아우렐리아누스의 18전 · 양군과 합류 후보, 팔미라 중기병과 에메사 보병의 장비',()=>{
  assert.deepEqual(checkGear(['aurelian'],[]),{battles:18,replays:0});
  const at=(step,officer)=>{
    const {unit:u,own,kit}=lineup('aurelian',step).find(o=>o.unit.officer===officer);
    const p=clothing('aurelian',u.side,artFor(u),own,u.general,kit);
    return [kit.weapon,p.dress,p.hat];
  };
  assert.deepEqual(at('immae','aurelian'),['lance','mail','crest']);
  assert.deepEqual(at('immae','zabdas'),['lance','scale','cone']);
  assert.deepEqual(at('daphne','slingAU'),['sling','cloth','wrap']);
  assert.deepEqual(at('emesa','clubAU'),['club','cloth','band']);
  assert.deepEqual(at('chalons','tetricusAU'),['lance','mail','crest']);
});

test('고선지의 8전 · 막도와 기병창, 당군과 탈라스 연합군의 차림을 구분한다',()=>{
  assert.deepEqual(checkGear(['goseonji'],[]),{battles:8,replays:0});
  const at=(step,officer)=>{
    const {unit:u,own,kit}=lineup('goseonji',step).find(o=>o.unit.officer===officer);
    const p=clothing('goseonji',u.side,artFor(u),own,u.general,kit);
    return [kit.weapon,p.dress,p.hat];
  };
  assert.deepEqual(at('lianyun','goseonji'),['lance','scale','cone']);
  assert.deepEqual(at('lianyun','cliffGS'),['sword','mail','wrap']);
  assert.deepEqual(at('lianyun','lisiye'),['sword','scale','cone']);
  assert.deepEqual(at('talas','ziyadAm'),['sword','cloth','wrap']);
  assert.deepEqual(at('talas','soldierCavalry'),['lance','coat','cap']);
  assert.deepEqual(at('tong','vanguardGS'),['spear','scale','cone']);
});
