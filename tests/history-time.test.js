import assert from 'node:assert/strict';
import test from 'node:test';
import { chronicles } from '../data/chronicles.js';
import { historyEvents } from '../data/history/events.js';
import { assumedAges, assumedEventYears } from '../data/history/assumed-ages.js';
import { ageAt, assumptionLabel, eventInfo, lifeLabel, lifespan, noBirth, yearIndex } from '../src/history-time.js';
import { milestones } from '../src/ui/journey.js';

const book = id => chronicles.find(b => b.id === id);
const moment = (id,key) => eventInfo(book(id),book(id).steps.find(s => s.id === key));

test('출생 미상인 인물만 기준 나이와 근거를 가지며 연대 계산은 기록을 덮어쓰지 않는다', () => {
  assert.deepEqual(chronicles.filter(noBirth).map(b=>b.id).sort(),Object.keys(assumedAges).sort());
  for (const b of chronicles) {
    const t = lifespan(b);
    assert.ok(t.start && t.end && t.start < t.end,b.id);
    if (!noBirth(b)) {
      assert.equal(assumptionLabel(b),'');
      assert.equal(t.start,b.life[0]);
      continue;
    }
    assert.ok(t.reason && t.age > 0 && t.age < 90,b.id);
    assert.match(lifeLabel(b),/미상/);
    assert.equal(ageAt(b,t.anchor),t.age+'세 (게임상 가정)');
    assert.match(assumptionLabel(b),/게임상 가정/);
    assert.equal(ageAt(b,t.end+1),'');
    assert.equal(ageAt(b,t.start-1),'');
    assert.ok(b.steps.some(step=>step.history),b.id);
    for (const step of b.steps.filter(s=>s.battle || s.history))
      if(['trinring/toadSong','trinring/eastward','murongke/twoLeaves','ghorid/scattered','ghorid/redFlower','sonniali/todayGao','kaloyan/comb'].includes(b.id+'/'+step.id)){
        assert.ok(step.lines && !step.battle);
        assert.equal(step.history[0],null);
        assert.equal(eventInfo(b,step).assumedYear,undefined);
        assert.equal(eventInfo(b,step).age,'');
      }else if(b.id==='ezana' && step.id==='afterStone'){
        // 후대 석수의 장면에는 선왕의 마지막 활동 연도나 나이를 임의로 붙이지 않는다.
        assert.ok(step.lines && !step.battle);
        assert.equal(step.history[0],null);
        assert.match(eventInfo(b,step).date,/치세 뒤/);
        assert.equal(eventInfo(b,step).age,'');
      }else if(!step.battle && !t.open && Number.isInteger(step.history[0]) && step.history[0]>t.end) assert.equal(eventInfo(b,step).age,'');
      else assert.match(eventInfo(b,step)?.age || '',/^\d+세 \(게임상 가정\)$/,b.id+'/'+step.id);
  }
  assert.equal(book('yungwan').years,'?~1111년');
  assert.equal(lifespan(book('yungwan')).start,1049);
  assert.equal(lifespan(book('ansiLord')).end,645);
  assert.ok(lifespan(book('wangjian')).open);
  assert.match(lifeLabel(book('wangjian')),/생몰 미상.*활동기/);
});

test('전투와 앞이야기가 기준을 공유하며 회차에 따라 나이가 변한다', () => {
  assert.deepEqual(moment('yungwan','ykRetreatStory'),moment('yungwan','ykRetreat'));
  assert.equal(moment('yungwan','ykRetreat').age,'55세 (게임상 가정)');
  assert.equal(moment('yungwan','ykWinter').age,'58세 (게임상 가정)');
  assert.notEqual(moment('yungwan','ykRetreat').role,moment('yungwan','ykWinter').role);
  assert.equal(moment('wangjian','ep147x0').age,'45세 (게임상 가정)');
  assert.equal(moment('wangjian','ep147x5').age,'57세 (게임상 가정)');
  assert.equal(moment('daejo','ep136x0').age,'40세 (게임상 가정)');
  assert.match(moment('daejo','ep136x0').date,/이설/);
  assert.equal(moment('daejo','ep136x0').assumedYear,698);
  assert.equal(moment('sunjian','ep141x8').age,'');
  assert.equal(moment('yungwan','opening'),null);
  const rows = milestones(book('yungwan'),1).join(' ');
  assert.match(rows,/1104년/);
  assert.doesNotMatch(rows,/1107년/);
});

test('기원전·서기 사이에는 0년이 없고 생년 추정과 사망 연도 추정을 구분한다', () => {
  assert.equal(yearIndex(1)-yearIndex(-1),1);
  assert.equal(moment('germanicus','ep158x0').age,'23세');
  assert.equal(moment('yisunsin','myeongnyang').age,'52세');
  assert.match(moment('liubang','feng').age,/추정/);
  assert.equal(ageAt({years:'100~140년 무렵',life:[100,140]},130),'30세');
  assert.equal(ageAt({years:'?~140년',life:[100,140]},130),'');
  for (const invalid of [null,0,undefined,NaN]) assert.equal(ageAt(book('yungwan'),invalid),'');
});

test('사건 자료는 실제 단계에만 붙고 출처·연도와 가정용 연도를 분리한다', () => {
  for (const [id,rows] of Object.entries(historyEvents)) {
    const b = book(id);
    assert.ok(b,id);
    let last = -Infinity;
    for (const step of b.steps.filter(s=>s.history)) {
      const year = step.history[0] ?? eventInfo(b,step).assumedYear;
      if (!year) continue;
      // 비문에서 시작해 소년 시절 전승으로 돌아간다. 두 숫자는 나이 계산만을 위한 가정이다.
      if (id==='shapur' && step.id==='fireTower') {
        assert.equal(last,-Infinity);
        assert.equal(year,260);
        assert.equal(step.history[0],null);
        assert.match(step.history[1],/260년대/);
        assert.equal(eventInfo(b,step).age,'54세 (게임상 가정)');
        continue;
      }
      // 기존 장 순서를 유지하며 테베 원정 뒤 엘람 전선으로 시점을 돌리는 명시적 회상이다.
      if (id==='ashurbanipal' && step.id==='urtakuSwarm') {
        assert.equal(last,-663);
        assert.equal(year,-664);
        assert.match(step.history[1],/^회상 · 기원전 664년/);
        assert.ok(step.lines && !step.battle);
        assert.equal(eventInfo(b,step).age,'약 21세 (추정)');
        continue;
      }
      assert.ok(year >= last,id+'/'+step.id+' 연대 역전');
      last = year;
    }
    for (const [key,data] of Object.entries(rows)) {
      const step = b.steps.find(s=>s.id===key);
      const label = id+'/'+key;
      assert.equal(step?.history,data,label);
      const [year,date,place,role,[name,url]] = data;
      assert.ok(date && place && role && name,label);
      assert.equal(new URL(url).protocol,'https:',label);
      if (year !== null) {
        assert.ok(Number.isInteger(year) && year !== 0,label);
        const commemorations={'ganggamchan/windNotWater':1046,'bolivar/homeAgain':1842,'nelson/homeward':1806,'charlemagne/threeKingdoms':843,'ashurbanipal/tabletClosing':-612,'jayavarman/faceClosing':1296,'yuefei/paintedBoat':1162,'xiuge/morningWords':1004,'surena/farMargiana':-23,'gustav/riddarholm':1634,'kultegin/twenty':732,'trinring/yellow':724,'murongke/oldLove':370,'sonniali/askiaCry':1493,'yanggyu/silver':1109,'elcid/keys':1102};
        if(Object.hasOwn(commemorations,label)){
          // 장례·기념·조약·함락과 사후의 방문이나 복권에는 사건 연도만 남긴다.
          assert.equal(year,commemorations[label]);
          assert.ok(step.lines && !step.battle && year>b.life[1],label);
          assert.equal(ageAt(b,year),'',label);
          assert.equal(eventInfo(b,step).age,'',label);
        }else assert.ok(ageAt(b,year),label);
        assert.equal(assumedEventYears[id]?.[key],undefined,label);
      }
      const intro = b.steps.find(s=>s.id===key+'Story');
      if (intro) {
        // 장보고와 샤카의 재현 ID는 두 독립 이야기에 남는다. 전투 도입은 여전히 같은 사건이다.
        if (step.battle) assert.equal(intro.history,data,label);
        else assert.equal(intro.history,rows[intro.id] ?? data,label);
      }
      assert.equal(step.battle?.history,undefined,label);
    }
  }
  for (const [id,settings] of Object.entries(assumedEventYears)) {
    assert.ok(noBirth(book(id)));
    for (const [key,year] of Object.entries(settings)) {
      assert.equal(historyEvents[id][key][0],null);
      assert.ok(ageAt(book(id),year));
    }
  }
});
