import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { createBattle } from '../src/battle/state.js';
import { endTurn } from '../src/battle/actions.js';
import { startEvents } from '../src/battle/events.js';
import { resumeBattle, catchUp, usableBattle } from '../src/save.js';
import { afterBattle } from '../src/aftermath.js';
import { eventInfo } from '../src/history-time.js';
import { eventsFor } from '../src/event-index.js';
import { reviewArchive } from '../src/review.js';
import { inquiryText } from '../src/inquiry.js';
import { group32Archives } from '../data/history/group32.js';

const books=chronicles.slice(38,43);
const fights=b=>b.steps.filter(s=>s.battle);
const copy=value=>JSON.parse(JSON.stringify(value));
const report=()=>({turns:3,bonus:[]});
const added=['arvadReturn','naharin','tikhsi','twoTowns','kadeshTowns'];

test('39~43편 · 모든 장면의 시점, 복습, 탐구, 전투 뒤 대화를 잇는다',()=>{
  assert.deepEqual(books.map(b=>b.id),['thutmose','lakshmibai','guanyiwu','cyrus','chandragupta']);
  assert.deepEqual(books.map(b=>[fights(b).length,b.steps.length,b.exercises?.length??0]),
    [[22,56,3],[10,26,0],[5,29,4],[9,40,2],[7,38,2]]);
  for (const b of books) {
    assert.equal(eventsFor(b).flatMap(e=>e.steps).length,b.steps.length,b.id);
    const records=Object.fromEntries(fights(b).map(s=>[s.id,report()]));
    const saved={records,step:'end'};
    const before=copy(saved);
    const review=reviewArchive(b,saved);
    assert.deepEqual(review.map(s=>s.id),b.steps.map(s=>s.id));
    for(const [i,s] of b.steps.entries()){
      const key=b.id+'/'+s.id;
      const info=eventInfo(b,s);
      assert.ok(info?.date && info.place && info.role && info.source[1].startsWith('https://'),key);
      const item=inquiryText(b,s);
      assert.ok(item?.question.endsWith('?') && item.choices.length===2,key);
      assert.deepEqual(review[i].read().inquiry,item,key);
      if(s.battle){
        const lines=afterBattle(b,s,report()).lines;
        assert.ok([2,3].includes(lines.length) && item.result?.length===2,key);
      }else assert.ok(s.lines.length && !s.lines.at(-1).choices,key);
    }
    assert.deepEqual(saved,before);
  }
});

test('왕이 직접 싸운 기록과 행군·수렵·파견을 분리하고, 아루나 등 옛 임무는 재현에만 남긴다',()=>{
  const retired=books.flatMap(b=>(b.exercises??[]).map(s=>s.id));
  assert.deepEqual(retired.slice().sort(),["aruna","beier","caiFall","indusFord","lastSatrap","niy","riverBed","simyra","sparethraHost","xingRescue","xingStandoff"]);
  for(const b of books) for(const s of b.exercises??[]){
    const story=b.steps.find(step=>step.id===s.id);
    assert.ok(story.lines && !story.battle && s.battle,s.id);
    assert.ok(group32Archives[b.id][s.id]);
    assert.equal(afterBattle(b,s,report()),null);
    assert.equal(inquiryText(b,story).result,null);
  }
});

test('완독한 투트모세의 성장·기록을 지키고 추가 원정 다섯 곳만 순서대로 따라잡는다',()=>{
  const b=books[0], roster={thutmose:{level:27,exp:71}};
  const records=Object.fromEntries([...fights(b),...b.exercises].filter(s=>!added.includes(s.id)).map(s=>[s.id,report()]));
  assert.equal(Object.keys(records).length,20);
  const saved={step:'end',records,roster};
  for (const id of added){
    const next=catchUp(saved,b.steps);
    const pos=b.steps.findIndex(s=>s.id===next.step);
    assert.ok(pos>=0);
    assert.equal(b.steps.slice(pos).find(s=>s.battle).id,id);
    assert.deepEqual(next.roster,{thutmose:{level:27,exp:71}});
    assert.deepEqual(next.records,records);
    records[id]=report();
  }
  assert.equal(catchUp(saved,b.steps).step,'end');
});

// a1c474e의 59전. 지명 표기를 바로잡은 아르다타는 구판 이름으로 대조한다.
const old={
  "thutmose": {
    "aruna": "4516667378f1a634c4ede2b52f64b3b187e2a9cb0aed5c49dd22cbaa917e2112",
    "megiddoField": "a8d08e8b7dbaa749db95937308b789e3ce72deb9bb5a81b573ee40822f7d887e",
    "megiddoSiege": "8a3a78362e65f5dd77d51f9a158cd0c8b7db75db439c955a0bf9ba928dc823cd",
    "threeCities": "a34565d59edd32d4240e7cd14ab8e0651df203e4aec6d9be60f523b3cdadac86",
    "brokenName": "6fea243de9829a3e89970b04ec3f888683e21aa59c01a1b2848dcc6a6b24277b",
    "arvad": "f269b89cc15f20627ec39aa104ce8b6857f2a7e9ead3a884a4570d006271842f",
    "kadeshFirst": "d5ef20e192bc4cea3bc6d582cc6c2c13a976226d227214fbae6443d7b66af9a0",
    "simyra": "77e49cc42367a88886cf5e3c88bc4e173e73d7b116b8d9d0815789daf5dcc426",
    "ullaza": "9f9bec4fb5c988872011d4af20c769e3e987559bd7344287fd3650e3d3b97b62",
    "senzar": "9da4275861bee232c02fb928c31e7e12eae1506fa54fbfc5172f21a07902cf48",
    "hillOfWan": "5b31bbee206f4dddfb3ddf737110cc3ca7e940e7363605bbc9e6b467d85301b4",
    "carchemish": "a7158673d3db28eb437d726906e23e6ad57235c9afe16cfd148c551b39a12705",
    "niy": "616d8e184d448e4493889de52da652dca7e8e625fa290743fe5a9684965b9fdf",
    "arayna": "5d58d9b4a569f661d164511d7b90fd2a009d43da8f3faa0b7e3b2a983ee5c8d7",
    "nuges": "134e158290a504f03362f2c30512f9dc43d5487a051f649dd9971edd7651a382",
    "negeb": "f03ec6b8e95b641a3c0732dbe5505b613ee1e912c24914fb2cb17b3ddab1bffa",
    "erkatu": "4dec26d0ee68d355a84036497829da49df4f974946920cef18e039c4c22c5069",
    "tunip": "0170e98ced664adeadae617d5ff802804005153a3fd4391d2a30286ddcf670f3",
    "mareOfKadesh": "a2ba8ed2234318dd3eb82afd31aa0953941b0378fa5ee9dca83c0dfe75cf83d3",
    "wallOfKadesh": "87463d02c709181fd313181432369bbe707e7fff0d713004e4a692c86e4f2729"
  },
  "lakshmibai": {
    "orchhaSiege": "129f6853521709f343df838adf25b55a5911407728c0bb346e1cc6a1009fd1ee",
    "seventeenDays": "1d8099c90dcff39532db9570cfcbe97a6d94af3f5995e4be3b61836503ed236a",
    "brokenLadders": "ac9d0795b6ef626b7c5b1e4103e5996a2251092bbc1c3d6c278f6d7041fc03d2",
    "streetByStreet": "6fc9afbc8e6121562c64aa810939f7dd555c1084af8dcde7bc0b84a9e56c92cd",
    "darkNight": "6c255a8a73edf1e7212e8b527371c60fcb6f102d88725a6632b94615635ee197",
    "bhander": "382e03daac33bd207aa9954da8e33496a167dab8560172d470b12c47c5908d57",
    "kunch": "44ed43e78bcdccff21fc6cd36a8b9a9f5fdd0a4150a6079c97280cf1fe51bb91",
    "golauli": "043ba3fbdc46bbbb92cb06a14f00deabe7add42234e9d7540950dd01515c6080",
    "morar": "4f0c2139e5eb98d6d3c5fa4639785dba57aa380246c7077a73d612726f118c58",
    "kotahKiSerai": "05a4ffd67d04b00f2c61c782df5fd11a27464da8457b5d8e37015c8f0393ba3b"
  },
  "guanyiwu": {
    "juRoad": "cd0ec1d49910464e64435afe78d821db902051cb8d40dd15726c6c16644bb523",
    "ganshi": "86c22a51545ca0126da8aa0ff8c03756206edf3cdf1080d3fae1386b6e67625b",
    "yanPlain": "0a4a02b74a97e92904e0c9c66a6dc1b8305af54fc6dad3ff23076456d7bef697",
    "lingzhi": "5f79575393cd1fa760ad64fb3b0f9f7948cac4eaf6df52d515ef6196a57fb665",
    "beier": "fec341a014be279df52efce3d13a7df526db7f4ecc6dc1e6ae97a8154258a1a3",
    "guzhuCity": "3f5c9d7af91e1786a022bfe586a35773a6eadb25dadd43ce549ac5bb7eca3af2",
    "xingRescue": "3510ae1ce32d9e9cae4df790492ab93c5246539cad33583cc69b8f8a31367b87",
    "caiFall": "b7c6e89e3355ff65af55df6632747d9cded04e237b6b4800dc9a974e080dacb0",
    "xingStandoff": "feede04c402ac17fccd87b13db0f534ac4572dc89950db925a64923e32b6b1cc"
  },
  "cyrus": {
    "hyrba": "06aaa60947ab070ce4c0ee807e351b6c0e90faf34f180a81617f81552affb340",
    "harpagosHost": "9707f5f0e499ecb5c3497152bff72e982b6f4783b638c0948742ceb092548cbb",
    "pasargadaeHill": "3e4bf40693502eefc153a4069812e845cbb56b6bed489f50e393f45aa9c72ac9",
    "pteriaDusk": "2e1043fe84b27b94b1f22198ab9efc2521960c1ac8884b5c4d44600c2eeeb434",
    "camelPlain": "74b2a52496186dc951124f8622bc117d9261d40f12ee536002992a6326a7f732",
    "sardisCliff": "5260232f5c537f2b548fa9baa226ccbf3ce8649061927f59dac497ceaed4e651",
    "sparethraHost": "b497d903895689a34f3e0136c3816ea26c97f663fddaf73334983cbffaf6dc4e",
    "opisBank": "f6b70b8c44d6b6ccfa03c2afedc121a3c55063a4c417a438ed6b502c84f85023",
    "riverBed": "e0002d5f6d9d2adaa54f89c35bf415fd489204b47d918e9a99c59fa175a958d6",
    "feastTrap": "951b8990e84cc980b3564f2f002b57f6e773d4cfd757fc899e62e46c408ace99",
    "tomyrisField": "fb3581549ba19613912dd1bc3fdabea0bd80adf9103a0de6e90236a8b3423f13"
  },
  "chandragupta": {
    "wildElephant": "d372f56234b90908f622752b04caae2b6d7d98095f738b04ed6a49ed1203392f",
    "fourWalls": "bd5a19eeb09c47526069693352004976a2237faceb5095dc21444daf6e374fff",
    "sevenMothers": "d95a6f8c5ff6b94af045a6a82b611f6a39eae41f286373c5c7093d460ce3489a",
    "guardedRear": "a90adf82c748e2615a0a2c22d6552a84c6e150a4bfddc4fa8f220b8a89f75285",
    "bhaddasalaHost": "1de4692fd824aefccb5d16d141e92a8243372d3f2a19d3e880aab022327ab0a2",
    "flowerCity": "d7e1e7db50fb1f0c3029802ab2118c72d11d18e3138f7dad2bde861957a90033",
    "lastSatrap": "0a4cfc6f0ac09667c3be32a63907c316e9b05e25cda84c0d91b80a742211719a",
    "indusFord": "ed63e46989f840b065c11b4edf5d5a6dde54a39d906232742a53542a2dd4dfd1",
    "twoKings": "ff65bd94fe9e66ae7228a583e602319cc6f22b953380dea2e677efe060c55fac"
  }
};
function fieldKey({rows,sides,units,focus,muster,win,lose,siege,route}){
  const value=JSON.stringify([rows,sides,units,focus,muster,win,lose,siege,route?.kind,route?.stages]).replaceAll('아르다타','아르바드');
  return createHash('sha256').update(value).digest('hex');
}
test('기존 59전의 1·2턴과 첫 병력 개편 전의 저장도 이어서 진행한다',()=>{
  let count=0;
  for(const b of books)for(const [id,key] of Object.entries(old[b.id])){
    const data=[...fights(b),...(b.exercises??[])].find(s=>s.id===id).battle;
    let prior=data;
    while(prior.fieldVersion>1)prior=prior.priorField;
    assert.equal(fieldKey(prior),key,id);
    for(let d=data;d;d=d.priorField){
      const state=createBattle(d,officers);
      for(const turn of [1,2]){
        if(turn===2){endTurn(state);endTurn(state);}
        startEvents(state,d);
        const snap=copy(state);
        assert.equal(state.turn,turn);
        assert.deepEqual(copy(resumeBattle(copy(snap),data,officers,{})),snap,id);
        assert.deepEqual(copy(usableBattle(copy(snap),createBattle(data,officers))),snap,id);
      }
    }
    count++;
  }
  assert.equal(count,59);
});

test('다섯 대표 임무 2턴 · 출처, 유효한 대상, 다시 열어도 한 번만 적용되는 효과',()=>{
  for(const [i,id] of ['megiddoField','streetByStreet','juRoad','pteriaDusk','guardedRear'].entries()){
    const data=fights(books[i]).find(s=>s.id===id).battle;
    const e=data.turns.find(t=>t.turn===2);
    assert.ok(e.title && e.detail && e.source[1].startsWith('https://'),id);
    const state=createBattle(data,officers);
    startEvents(state,data);
    endTurn(state);endTurn(state);
    startEvents(state,data);
    assert.equal(state.phase.turn,2);
    assert.deepEqual(state.phase.active.slice().sort(),e.effects[0].units.slice().sort(),id);
    const saved=copy(state);
    const resumed=resumeBattle(copy(saved),data,officers,{});
    startEvents(resumed,data);
    assert.deepEqual(copy(resumed),saved,id);
  }
});