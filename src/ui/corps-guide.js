import { fillArt, unitName } from '../art/index.js';
import { forecastAttack, troopFactors } from '../battle/combat.js';
import { corps, activeCorps } from '../battle/corps.js';
import { canStrike, directOrders, fieldNote, movement, reach, counterRange } from '../battle/discipline.js';
import { paths, promotion } from '../battle/promotion.js';
import { TERRAIN, TYPES } from '../battle/rules.js';
import { groups } from '../battle/training.js';

// 전투 예고와 도감에서 같은 단위를 쓴다. 표시 직전에만 부동소수점 오차를 없앤다.
const rate = n => '×' + Number(n.toFixed(6));
export function factorText(state,a,d) {
  if (!activeCorps(a) && !activeCorps(d)) return '';
  const {base,special,precision,total} = troopFactors(state,a,d);
  const details = ['상성 '+rate(base),'특수 '+rate(special)];
  if (precision !== 1) details.push('정밀 '+rate(precision));
  return details.join(' · ')+'\n병종 합계 '+rate(total);
}

// 병과 상성이 특수 보정보다 커서 기병에 여전히 불리한 두 병종을 명시한다.
export function mountedNote(unit) {
  const id = activeCorps(unit)?.id;
  if (id !== 'cross' && id !== 'english') return '';
  const against = x => rate(troopFactors({rows:['...']},{...unit,x:0,y:0},{type:'cavalry',x,y:0}).total);
  return '일반 기병 상대 · 인접 '+against(1)+' · 두 칸 '+against(2)+' (기본 상성 포함)';
}

// 두 부대의 병력과 능력치를 고정해 장수 성장·책략·집중 사격과 병종 효과를 분리한다.
// 기존 전투나 전황 설정을 읽거나 쓰지 않는다. 방어를 고르면 상대가 평지에서 먼저 공격한다.
export function compareCorps({id, foe, level, mode, defend, tile}) {
  const c = corps[id];
  const common = {level, troops:1000, attack:100, defense:100, y:0};
  const unit = {...common, id:'unit', general:true, drill:true, type:c.type, side:c.side, corps:id};
  const other = {...common, id:'foe', type:foe, side:'other'};
  const state = { units:[unit,other], sides:[unit.side,other.side] };
  directOrders(state,mode === 'direct',mode !== 'basic');
  const [a,d] = defend ? [other,unit] : [unit,other];
  a.x = 0;
  const rows = [];
  for (let distance=1; distance<=3; distance++) {
    d.x = distance;
    state.rows = ['.'.repeat(distance)+tile];
    if (TERRAIN[tile].blocks.includes(d.type) || !canStrike(a,d)) continue;
    const {damage,counter} = forecastAttack(state,a.id,d.id);
    rows.push({distance,damage,counter, ...troopFactors(state,a,d)});
  }
  return {unit,rows};
}

const examples = {
  light:'카이사르', heavy:'나폴레옹', bow:'용담공 샤를', cross:'유비', javelin:'알렉산드로스',
  siege:'나폴레옹', tiger:'조조', white:'유비', gaema:'광개토대왕', flower:'김유신',
  rocket:'이순신', keshig:'칭기즈 칸', legion:'카이사르', phalanx:'알렉산드로스',
  immortal:'레오니다스 1세', samurai:'오다 노부나가', english:'흑태자 에드워드',
  guard:'나폴레옹', janissary:'메흐메트 2세', tusk:'찬드라굽타',
};

export function openCorpsGuide() {
  const dialog = document.createElement('dialog');
  dialog.className = 'corps-guide';
  dialog.setAttribute('aria-labelledby','corps-title');
  dialog.innerHTML = `
    <header><h2 id="corps-title">특수 병종 비교</h2><button type="button">닫기</button></header>
    <div class="corps-select">
      <label>특수 병종<select name="id"></select></label>
      <label>상대 병과<select name="foe"></select></label>
      <label>지휘 방식<select name="mode">
        <option value="direct">직접 지휘</option><option value="basic">기본 자동</option><option value="special">특수 자동</option>
      </select></label>
      <label>레벨<select name="level"></select></label>
    </div>
    <section aria-live="polite">
      <div class="corps-heading"><canvas aria-hidden="true"></canvas><div><small></small><h3></h3><b></b></div></div>
      <p class="corps-trait"></p><p class="corps-path"></p>
    </section>
    <div class="corps-select">
      <label>교전 순서<select name="side"><option value="attack">내가 선공</option><option value="defend">상대가 선공</option></select></label>
      <label>방어 위치<select name="tile"></select></label>
    </div>
    <table aria-label="직선 거리별 일반 공격과 반격" aria-live="polite">
      <thead><tr><th>거리</th><th>병종 합계</th><th>선공 피해</th><th>반격 피해</th></tr></thead>
      <tbody></tbody>
    </table>
    <p class="corps-detail"></p>
    <details><summary>비교 조건과 전황 설정</summary>
      <p>양쪽 모두 병력 1,000명에 공격과 방어가 100입니다. 평지에서 일반 공격을 한 뒤 남은 병력으로 반격합니다. 상대는 기본 병과입니다. 병종 합계에 지형 방어는 빠지며 피해량에 따로 반영합니다.</p>
      <p>자동 전투에서는 40레벨 직접 지휘 특성이 꺼집니다. 특수 자동은 전황에서 양측 특수 병종 전술만 켠 경우입니다. 집중 사격 등 별도 명령과 승선 효과는 제외합니다.</p>
      <p>병종과 승급명은 게임 각색입니다. 이 비교는 장수 배정과 저장, 전황 설정을 바꾸지 않습니다.</p>
    </details>`;
  const el = selector => dialog.querySelector(selector);
  const input = name => el('[name="'+name+'"]');
  for (const [label,ids] of groups.slice(1)) {
    const group = document.createElement('optgroup');
    group.label = label;
    for (const id of ids) group.append(new Option(corps[id].name,id));
    input('id').append(group);
  }
  for (const type of Object.keys(paths)) input('foe').add(new Option(TYPES[type].name,type));
  for (const n of [1,20,39,40,50]) input('level').add(new Option(n+'레벨',n));
  for (const tile of ['.','f','c','r']) input('tile').add(new Option(TERRAIN[tile].name,tile));
  input('id').value = 'cross';
  input('foe').value = 'cavalry';
  function render() {
    const id = input('id').value, foe = input('foe').value, mode = input('mode').value;
    const defend = input('side').value === 'defend', c = corps[id];
    const water = input('tile').querySelector('[value="r"]');
    water.disabled = TERRAIN.r.blocks.includes(defend ? c.type : foe);
    if (water.disabled && water.selected) input('tile').value = '.';
    const {unit,rows} = compareCorps({id,foe,mode,defend,level:Number(input('level').value),tile:input('tile').value});
    fillArt(el('canvas'),unitName(unit,{sides:[unit.side]}),96);
    el('small').textContent = TYPES[unit.type].name+' · '+examples[id]+' 편'+(id==='immortal' ? ' · 적 전용' : '');
    el('h3').textContent = promotion(unit).name;
    el('b').textContent = '이동 '+movement(unit)+' · 사거리 '+reach(unit)+' · 반격 '+counterRange(unit);
    el('.corps-trait').textContent = mode === 'basic' ? '양측 특수 전술 꺼짐 · 기본 병과 적용' :
      [c.trait,mode === 'direct' && fieldNote(unit)].filter(Boolean).join('\n');
    el('.corps-path').textContent = promotion(unit).route;
    const body = el('tbody');
    body.replaceChildren();
    for (const r of rows) {
      const tr = body.insertRow();
      for (const text of [r.distance+'칸',rate(r.total),r.damage,r.counter || '없음']) tr.insertCell().textContent = text;
    }
    const last = rows.at(-1);
    el('.corps-detail').textContent = last.distance+'칸 · 상성 '+rate(last.base)+' · 특수 '+rate(last.special)
      +(last.precision === 1 ? '' : ' · 정밀 '+rate(last.precision));
  }
  dialog.onchange = render;
  el('button').onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();
  render();
  document.body.append(dialog);
  dialog.showModal();
}
