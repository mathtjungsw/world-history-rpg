import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { everyStep } from '../src/shelf.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';

// 진영별 복식표가 있는 열전. 적군이 아군 옷을 색만 바꿔 입지 않아야 한다.
const books = ['trinring','murongke','ghorid','seleukos','kultegin','theodoric','yusuf','abdrahman','suppiluliuma','rajendra','clovis','samudragupta','ezana','henriIV','shershah','sonniali','svyatoslav','charlesbold','jagiello','askia','jaume','davit','alooma','kaloyan','afonso','ranjit','bela','dusan','ahmadshah','ottokar','eupator','mumin','yaqub'];

test('진영별 복식표가 있는 모든 전투에서 적군의 옷과 쓰개가 아군과 다르다', () => {
  for (const id of books) {
    const book = chronicles.find(one => one.id === id), looks = new Map();
    for (const { id: step, battle } of everyStep(book)) {
      if (!battle) continue;
      const [ally] = battle.sides;
      for (const type of ['infantry','spear','archer','cavalry']) {
        const look = (side, own) => {
          const it = clothing(id, side, { type, id: type }, own, false, equipment(id, step, { type, side }, own));
          return it.dress + '/' + it.hat;
        };
        for (const side of new Set(battle.units.map(unit => unit.side).filter(side => side !== ally))) {
          assert.notEqual(look(side,false), look(ally,true), `${id}/${step}/${side}/${type}`);
          looks.set(side, look(side,false));
        }
      }
    }
    assert.equal(new Set(looks.values()).size, looks.size, id + ': 적 진영끼리도 구별한다');
  }
});

test('4.5단계 네 번째 다섯 편에서 무거운 기병·보병과 궁병의 복식을 나눈다',()=>{
  const look=(book,side,type,own=true)=>clothing(book,side,{type,id:type},own,false,equipment(book,'',{side,type},own));
  assert.equal(look('trinring','tubo','infantry').dress,'scale');
  assert.equal(look('murongke','murong','horsearcher').dress,'leather');
  assert.equal(look('ghorid','ghorid','cavalry').dress,'mail');
  assert.equal(look('ghorid','chauhan','spear',false).dress,'quilt');
  assert.equal(look('sonniali','songhai','archer').dress,'cloth');
  assert.equal(look('sonniali','mali','cavalry',false).hat,'band');
  assert.equal(look('svyatoslav','rusi','infantry').dress,'mail');
  assert.equal(look('svyatoslav','romaioi','infantry',false).key,'basilII');
});

test('4.5단계 세 번째 다섯 편의 양군 옷과 병종별 무장을 구분한다',()=>{
  function look(book,step,side,type,own=false){
    return clothing(book,side,{type,id:type},own,false,equipment(book,step,{side,type},own));
  }
  assert.equal(look('samudragupta','kosala','gupta','archer',true).dress,'cotton');
  assert.equal(look('ezana','kasu','aksum','infantry',true).hat,'wrap');
  assert.equal(look('ezana','kasu','kush','archer').dress,'linen');
  assert.equal(look('henriIV','ivry','navarre','cavalry',true).dress,'plate');
  assert.equal(look('henriIV','ivry','navarre','musket',true).hat,'brim');
  assert.equal(look('seleukos','hydaspes','macedon','infantry',true).dress,'bronze');
  assert.equal(look('seleukos','ipsos','macedon','infantry').dress,'linen');
  assert.equal(look('kultegin','tudun','tang','spear').key,'lishimin');
  assert.equal(look('kultegin','kyrgyz','kyrgyz','cavalry').hat,'cap');
});

test('4.5단계 두 번째 다섯 편에서 사슬 갑옷과 가벼운 옷, 천 쓰개, 하티의 청동 장비를 구별한다',()=>{
  function look(book,step,side,type,own=false){
    const kit=equipment(book,step,{side,type},own);
    return clothing(book,side,{type,id:type},own,false,kit);
  }
  assert.equal(look('theodoric','babai','goth','cavalry',true).dress,'mail');
  assert.equal(look('theodoric','stobi','byzantium','spear').key,'belisarius');
  assert.equal(look('clovis','vouille','goth','cavalry').key,'theodoric');
  assert.equal(look('yusuf','zallaqa','murabit','cavalry',true).hat,'wrap');
  assert.equal(look('yusuf','zallaqa','castile','cavalry').dress,'mail');
  assert.equal(look('abdrahman','musara','umayyad','archer',true).dress,'cloth');
  const hatti=look('suppiluliuma','suta','hatti','chariot',true);
  assert.equal(hatti.dress,'bronze');
  assert.equal(look('suppiluliuma','suta','hatti','archer',true).dress,'linen');
  assert.equal(look('suppiluliuma','suta','mitanni','chariot').hat,'wrap');
  assert.deepEqual(look('suppiluliuma','suta','mitanni','spear').metal,hatti.body);
});

test('4.5단계 첫 다섯 편의 양군과 같은 진영의 다른 무장을 구분한다',()=>{
  function look(book,step,side,type,own=false){
    const kit=equipment(book,step,{side,type},own);
    return clothing(book,side,{type,id:type},own,false,kit);
  }
  assert.equal(look('ismail','chaldiran','safavid','cavalry',true).hat,'wrap');
  assert.equal(look('ismail','chaldiran','osman','cavalry').hat,'cone');
  assert.equal(look('ismail','chaldiran','osman','musket').dress,'cloth');
  assert.equal(look('shershah','garhiPass','india','musket').hat,'brim');
  assert.equal(look('shershah','garhiPass','india','spear').hat,'band');
  assert.equal(look('tuobatao','yunzhong','rouran','cavalry').dress,'leather');
  assert.equal(look('tuobatao','tongwan','tuoba','cavalry',true).dress,'scale');
  assert.equal(look('licunxu','wangdu','khitan','horsearcher').key,'xiuge');
  assert.equal(look('licunxu','xingjiao','dayan','cavalry').key,'licunxu');
  assert.equal(look('rajendra','musangi','chola','elephant',true).dress,'cloth');
  assert.equal(look('rajendra','musangi','kalyani','elephant').dress,'quilt');
});

test('38묶음은 맘루크와 기사단, 동남아 전투 코끼리, 일본 철포대, 스웨덴과 폴란드 전선의 차림을 구별한다',()=>{
  function look(book,side,type,own=false){
    const kit=equipment(book,'',{side,type},own);
    return clothing(book,side,{type,id:type},own,false,kit);
  }
  assert.equal(look('baibars','bahri','cavalry',true).hat,'wrap');
  assert.equal(look('baibars','templar','cavalry').hat,'visor');
  assert.equal(look('baibars','ilkhan','horsearcher').dress,'leather');
  assert.equal(look('bayinnaung','taungoo','elephant',true).hat,'band');
  assert.equal(look('bayinnaung','ayutthaya','elephant').hat,'cone');
  assert.equal(look('ieyasu','tokugawa','cavalry',true).dress,'scale');
  assert.equal(look('ieyasu','oda','musket').hat,'brim');
  assert.equal(look('ieyasu','ikko','infantry').hat,'wrap');
  assert.equal(look('gustav','vasa','musket',true).dress,'cloth');
  assert.equal(look('gustav','tercio','cavalry').dress,'plate');
  assert.equal(look('sobieski','rzecz','cavalry',true).dress,'plate');
  assert.equal(look('sobieski','osman','cavalry').hat,'wrap');
  assert.equal(look('sobieski','vasa','musket').hat,'brim');
});

test('37묶음은 철갑기병과 궁기병, 호라산군과 시리아군, 데칸과 북아프리카의 차림을 구별한다',()=>{
  function look(book,side,type,own,step=''){
    const kit=equipment(book,step,{side,type},own);
    return clothing(book,side,{type,id:type},own,false,kit);
  }
  assert.equal(look('surena','parthia','cavalry',true).dress,'scale');
  assert.equal(look('surena','parthia','horsearcher',true).dress,'leather');
  assert.equal(look('surena','rome','infantry',false).hat,'crest');
  assert.equal(look('abumuslim','abbasid','infantry',true).hat,'wrap');
  assert.equal(look('abumuslim','syria','cavalry',false).dress,'mail');
  assert.equal(look('abumuslim','sogd','archer',false,'oxusCrossing').hat,'wrap');
  assert.equal(look('abumuslim','sogd','archer',false,'sogdRoad').hat,'cap');
  assert.equal(look('krishnadevaraya','bijapur','cavalry',false).hat,'cone');
  assert.equal(look('krishnadevaraya','gajapati','elephant',false).hat,'band');
  assert.equal(look('itzcoatl','tepanec','spear',false).hat,'band');
  assert.equal(look('itzcoatl','mexica','infantry',true).dress,'cotton');
  assert.equal(look('charles5','algiers','cavalry',false).dress,'mail');
  assert.equal(look('charles5','lily','cavalry',false).dress,'plate');
});

test('36묶음의 혼성 포위군, 거란과 서하 중기병, 남방 봉기군과 돌궐군을 구별한다',()=>{
  function look(book,side,type,own,officer){
    const kit=equipment(book,'',{side,type,officer},own);
    return clothing(book,side,{type,id:type},own,false,kit);
  }
  assert.equal(look('guoziyi','huihe','horsearcher',false,'yaogeluo').hat,'cap');
  assert.equal(look('guoziyi','huihe','cavalry',false,'mazhongying').hat,'wrap');
  assert.equal(look('liyuanhao','tangut','cavalry',true).dress,'scale');
  assert.equal(look('liyuanhao','tangut','cannon',true,'poxiGunner').hat,'wrap');
  assert.equal(look('aguda','jurchen','spear',false).hat,'band');
  assert.equal(look('aguda','khitan','cavalry',false).key,'xiuge');
  assert.equal(look('yangsu','jiangnan','infantry',false).dress,'cloth');
  assert.equal(look('yangsu','turk','horsearcher',false).dress,'leather');
  assert.equal(look('xiuge','khitan','horsearcher',true).dress,'scale');
  assert.equal(look('xiuge','dasong','archer',false,'soldierArcher').dress,'quilt');
});

test('35묶음은 혼성군과 성 밖 결사대, 같은 상대 코드의 시대 차이를 그린다',()=>{
  function look(book,side,type,own,step='',officer){
    const kit=equipment(book,step,{side,type,officer},own);
    return clothing(book,side,{type,id:type},own,false,kit);
  }
  assert.equal(look('baiqi','qinguo','infantry',true).dress,'scale');
  assert.equal(look('baiqi','weiguo','spear',false).hat,'band');
  assert.equal(look('baiqi','chuguo','spear',false).dress,'leather');
  assert.equal(look('nurhaci','jurchen','archer',false).key,'nurhaci');
  assert.equal(look('nurhaci','jurchen','musket',false,'yeheEast').key,'qijiguang');
  assert.equal(look('nurhaci','manju','archer',true).dress,'quilt');
  assert.equal(look('huoqubing','hunnu','horsearcher',false).dress,'leather');
  assert.equal(look('huoqubing','han','cavalry',true).dress,'scale');
  assert.equal(look('qijiguang','wokou','spear',false).hat,'band');
  assert.equal(look('qijiguang','haidao','spear',false).hat,'wrap');
  assert.equal(look('qijiguang','mongol','horsearcher',false).key,'genghis');
  assert.equal(look('liuyu','beifu','infantry',true,'haiyanSortie').dress,'cloth');
  assert.equal(look('liuyu','beifu','infantry',true,'cliffScout').dress,'scale');
  assert.equal(look('liuyu','tuoba','cavalry',false).key,'tuobatao');
  assert.equal(look('liuyu','yan','cavalry',false).key,'murongke');
});

test('34묶음은 같은 병종도 시대와 진영을 구분하고 연합군의 군복색도 나눈다',()=>{
  function look(book,side,type,own,officer){
    const kit=equipment(book,'',{side,type,officer},own);
    return clothing(book,side,{type,id:type},own,false,kit);
  }
  assert.equal(look('jayavarman','cham','spear',false).hat,'lotus');
  assert.equal(look('jayavarman','khmer','spear',true).hat,'band');
  assert.equal(look('shapur','sasan','cavalry',true).dress,'scale');
  assert.equal(look('shapur','parthia','cavalry',false).dress,'mail');
  assert.equal(look('shapur','rome','spear',false).key,'trajan');
  assert.equal(look('yuefei','jin','horsearcher',false).key,'aguda');
  assert.equal(look('yuefei','yuejia','archer',true).dress,'quilt');
  assert.equal(look('yuefei','bandit','infantry',false).dress,'cloth');
  const russian=look('suvorov','catherine','infantry',true,'suvorov');
  const ally=look('suvorov','catherine','infantry',true,'coburg');
  assert.notDeepEqual(russian.body,ally.body);
  assert.equal(look('suvorov','ottoman','cavalry',false).hat,'wrap');
});

test('4.5단계 다섯 번째 묶음에서 사수와 기병을 구별하고 송가이군의 옷을 잇는다',()=>{
  const look=(book,side,type,own=true)=>clothing(book,side,{type,id:type},own,false,equipment(book,'',{side,type},own));
  assert.equal(look('charlesbold','toison','cavalry').dress,'plate');
  assert.equal(look('charlesbold','toison','archer').dress,'quilt');
  assert.equal(look('jagiello','ordensland','cavalry',false).dress,'plate');
  for(const type of ['archer','cavalry','infantry']){
    for(const part of ['dress','hat'])assert.equal(look('askia','songhai',type)[part],look('sonniali','songhai',type)[part]);
  }
  assert.equal(look('jaume','aragon','archer').hat,'brim');
  assert.equal(look('davit','georgia','horsearcher').dress,'leather');
});

test('4.5단계 마지막 묶음은 발칸과 보헤미아 기사, 두라니와 폰토스, 무와히드군의 차림을 나눈다',()=>{
  const look=(book,side,type)=>clothing(book,side,{type,id:type},true,false,equipment(book,'',{side,type},true));
  assert.equal(look('dusan','nemanjic','cavalry').hat,'cone');
  assert.equal(look('ottokar','premysl','cavalry').hat,'visor');
  assert.equal(look('ahmadshah','durrani','musket').hat,'wrap');
  assert.equal(look('ahmadshah','durrani','cavalry').dress,'leather');
  assert.equal(look('eupator','pontos','cavalry').dress,'scale');
  assert.equal(look('eupator','pontos','archer').dress,'cloth');
  assert.equal(look('mumin','muwahhid','infantry').dress,'cloth');
});

test('4.5단계 여섯 번째 묶음에서 보르누와 펀자브, 유럽 기사와 궁기병의 복식을 나눈다',()=>{
  const look=(book,side,type,own=true)=>clothing(book,side,{type,id:type},own,false,equipment(book,'',{side,type},own));
  assert.equal(look('alooma','bornu','cavalry').dress,'quilt');
  assert.equal(look('alooma','bornu','musket').dress,'cloth');
  assert.equal(look('alooma','bulala','cavalry',false).dress,'mail');
  assert.equal(look('ranjit','khalsa','musket').hat,'wrap');
  assert.equal(look('ranjit','khalsa','cavalry').dress,'mail');
  for(const [book,side] of [['kaloyan','asenid'],['afonso','borgonha'],['bela','arpad']]){
    assert.equal(look(book,side,'cavalry').dress,'mail');
    assert.equal(look(book,side,'archer').dress,'quilt');
    if(book!=='afonso')assert.equal(look(book,side,'horsearcher').dress,'leather');
  }
});
