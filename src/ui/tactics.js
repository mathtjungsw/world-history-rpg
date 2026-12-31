import { phaseReport } from './phase-report.js';
import { createTalkSettings, talkSeconds } from './auto-talk.js';
import { routeHint } from '../battle/route.js';
import { focusMapCell, fullMap, mapCell, paintRadar } from './field-map.js';
import { siegeText } from '../battle/siege.js';
import { skillOf, skillNote, warningText } from '../battle/signature.js';
import { countLabel, lessonNote, reserveNote } from '../battle/lessons.js';
import { statusNote, strategyNote } from '../battle/strategy.js';
import { medicNote } from '../battle/medicine.js';
import { classNameOf, promotion } from '../battle/promotion.js';
import { experienceMeter } from './officer-card.js';
import { dangerCells, ground } from '../battle/overview.js';
import { inBattle, unitAt } from '../battle/state.js';
import { unitNote, rangeText } from '../battle/discipline.js';
import { canLearn } from '../battle/growth.js';
import { fillArt, portraitName } from '../art/index.js';

const PREFS = 'yeoljeon-battle-controls';
const speeds = [1, 2, 4];

export function battleControls(saved) {
  return {
    manual: speeds.includes(saved?.manual) ? saved.manual : 1,
    automatic: speeds.includes(saved?.automatic) ? saved.automatic : 2,
    ...(typeof saved?.autoSkill === 'boolean' && {autoSkill:saved.autoSkill}),
    talkAuto: saved?.talkAuto !== false,
    talkDelay: talkSeconds(saved?.talkDelay),
    advance: saved?.advance === true,
    grid: saved?.grid !== false,
    unitMotion: saved?.unitMotion !== false,
    weather: saved?.weather !== false,
  };
}

export function createTactics(canvas, stage, view, inspect, save) {
  const field = canvas.closest('#battle');
  const tools = document.createElement('div');
  tools.id = 'tactics';
  tools.innerHTML = '<button id="overview" aria-label="전체 지도" aria-haspopup="dialog">지도</button><span id="counts"></span><button id="names" aria-pressed="true">이름</button><button id="danger" aria-pressed="false">적 사거리</button><button id="report">전황</button><button id="pace" aria-keyshortcuts="V">1배속</button>';
  const dock = document.createElement('aside');
  dock.id = 'intel';
  const dialog = document.createElement('dialog');
  dialog.id = 'field-report';
  dialog.setAttribute('aria-label', '전황');
  dialog.innerHTML = '<form method="dialog"><button>닫기</button></form>';
  const sheet = document.createElement('div');
  sheet.className = 'field-sheet';
  sheet.innerHTML = `
    <h2>전투 목표</h2><p class="mission"></p>
    <section class="phase-report" hidden></section>
    <h2>전투 설정</h2><div class="field-options">
    <label class="advance motion-toggle"><input type="checkbox"> 부대 움직임</label>
    <label class="advance weather-toggle"><input type="checkbox"> 전장 환경 효과</label>
    <label class="advance grid-toggle"><input type="checkbox"> 전장 격자선 표시</label>
    <label class="advance auto-next"><input type="checkbox"> 행동 후 다음 부대 자동 선택</label>
    <div class="talk-pref">
      <label><input type="checkbox"> 자동 전투 대화 넘김</label>
      <button type="button" aria-haspopup="dialog"></button>
    </div>
    <label class="corps-auto"><input type="checkbox"> 자동 전투도 양측 특수 병종 전술 사용 · 불리하면 해제</label>
    <label class="skill-auto"><input type="checkbox"> 고유 기술 자동 사용 · 적 2부대 이상 · 다음 전투에도 유지</label>
    <label class="strategy-auto"><input type="checkbox"> 이번 전투 책략가 자동 강화 · 20레벨 이상, 5턴부터 화계 강화와 보충분 사용</label>
    <label class="medic-auto"><input type="checkbox"> 이번 전투 치료사 구조 우선 · 회복 강화와 위급한 아군 우선 치료</label>
    </div><p class="skill-warning"></p>
    <div class="unit-card"><canvas width="64" height="64" aria-hidden="true"></canvas>
      <div><strong></strong><p></p></div>
      <div class="vitals"></div><progress aria-label="남은 병력"></progress>
      <div class="training"></div><div class="rank-route"></div><div class="stats-line"></div><div class="land"></div>
    </div>
    <h2>전장 지도</h2>
    <canvas class="radar" aria-label="전체 지도 · 누른 위치로 이동"></canvas>
    <p class="key">● 아군　<span>◆ 적군</span>　┄ 현재 화면</p>
    <p class="legend">붉은 빗금은 현재 배치에서 적의 이동 후 일반 공격 범위예요. 책략과 턴 이벤트는 제외해요.</p>
    <h2>부대 현황</h2><div class="ranks"></div>
    <h2>최근 교전</h2><ol></ol>`;
  dock.append(sheet);
  field.append(tools, dock, dialog);
  const el = s => sheet.querySelector(s);
  const radar = el('.radar');
  const ctx = radar.getContext('2d');
  const [overview, names, risk, report, speed] = tools.querySelectorAll('button');
  const counts=tools.querySelector('#counts');
  const map=fullMap(field,stage,view);
  overview.onclick=()=>map.open(state,lead,el('.mission').dataset.goal);
  let saved;
  try { saved = JSON.parse(localStorage.getItem(PREFS)); } catch { /* 저장 차단 시 기본값 */ }
  const prefs = battleControls(saved);
  function persist() {
    try { localStorage.setItem(PREFS, JSON.stringify(prefs)); } catch { /* 이번 실행에만 적용 */ }
  }
  const autoTalk = createTalkSettings(el('.talk-pref'), prefs, persist);
  const corpsAuto = el('.corps-auto input');
  corpsAuto.onchange = () => {
    if (mode !== 'idle') return;
    state.autoCorps = corpsAuto.checked;
    save();
  };
  const skillAuto = el('.skill-auto input');
  const strategyAuto = el('.strategy-auto input');
  const medicAuto = el('.medic-auto input');
  medicAuto.onchange = () => {
    if (mode !== 'idle') return;
    state.autoMedic = medicAuto.checked;
    update(mode);
    save();
  };
  strategyAuto.onchange = () => {
    if (mode !== 'idle') return;
    state.autoStrategy = strategyAuto.checked;
    update(mode);
    save();
  };
  skillAuto.onchange = () => {
    if (mode !== 'idle') return;
    prefs.autoSkill = state.autoSkill = skillAuto.checked;
    persist();
    save();
  };
  const weather=el('.weather-toggle input');
  view.weather=weather.checked=prefs.weather;
  const movement=el('.motion-toggle input');
  view.unitMotion=movement.checked=prefs.unitMotion;
  movement.onchange=weather.onchange=()=>{
    view.unitMotion=prefs.unitMotion=movement.checked;
    view.weather=prefs.weather=weather.checked;
    persist();
    stage.setAmbient(view.unitMotion || (view.weather && !!view.environment));
    stage.redraw();
  };
  const grid = el('.grid-toggle input');
  view.grid = grid.checked = prefs.grid;
  grid.onchange = () => {
    view.grid = prefs.grid = grid.checked;
    persist();
    stage.redraw();
  };
  const advance = el('.auto-next input');
  advance.checked = prefs.advance;
  advance.onchange = () => {
    prefs.advance = advance.checked;
    persist();
  };
  let channel = 'manual';
  function syncSpeed(auto) {
    channel = auto ? 'automatic' : 'manual';
    speed.textContent = prefs[channel] + '배속';
    speed.title = (auto ? '자동' : '수동') + ' 전투 속도 변경 (V)';
  }
  speed.onclick = () => {
    prefs[channel] = speeds[(speeds.indexOf(prefs[channel])+1) % speeds.length];
    syncSpeed(channel === 'automatic');
    persist();
  };
  syncSpeed(false);
  const wide = matchMedia('(min-width: 1000px) and (min-height: 560px)');
  let state, player, mode, lead, lastPortrait;
  overview.disabled = risk.disabled = report.disabled = true;
  let danger = false;
  view.names = true;
  function overlay() {
    view.danger = danger && !['busy','over'].includes(mode) ? dangerCells(state, player) : [];
    const empty = danger && !risk.disabled && !view.danger.length;
    risk.textContent = empty ? (state.units.some(u => inBattle(u) && u.side !== player && u.confused)
      ? '적 혼란' : '범위 없음') : '적 사거리';
    stage.redraw();
  }
  names.onclick = () => {
    view.names = !view.names;
    names.setAttribute('aria-pressed', String(view.names));
    stage.redraw();
  };
  risk.onclick = () => {
    danger = !danger;
    risk.setAttribute('aria-pressed', String(danger));
    overlay();
  };
  function close() {
    if (dialog.open) dialog.close();
    dock.append(sheet);
  }
  dialog.onclose = close;
  wide.onchange = () => { close(); stage.redraw(); };
  report.onclick = () => {
    dialog.prepend(sheet);
    dialog.showModal();
    dialog.scrollTop = 0;
    stage.redraw();
  };
  let briefing;
  function reset(next, data) {
    briefing=data;
    delete el('.phase-report').dataset.phase;
    close();
    map.close();
    state = next;
    // 처음 한 번은 업데이트 전에 켜 둔 전투도 이어받는다. 이후에는 마지막 선택이 우선한다.
    if (prefs.autoSkill === undefined && state.autoSkill === true) {
      prefs.autoSkill = true;
      persist();
    }
    state.autoSkill = prefs.autoSkill === true;
    player = data.sides[0];
    lead = data.focus;
    el('.mission').dataset.goal = data.goal.split(' · ').join('\n');
    el('ol').textContent = '아직 교전이 없어요.';
    radar.width = state.rows[0].length * 12;
    radar.height = state.rows.length * 12;
    dock.scrollTop = 0;
    update('busy');
  }
  function record(text) {
    const log = el('ol');
    if (!log.children.length) log.replaceChildren();
    const line = document.createElement('li');
    line.textContent = state.turn + '턴　' + text;
    log.prepend(line);
    if (log.children.length > 12) log.lastChild.remove();
  }
  function update(nextMode, acting) {
    mode = nextMode;
    const mission = el('.mission');
    phaseReport(el('.phase-report'),state,briefing);
    mission.textContent = [routeHint(state.route), mission.dataset.goal, siegeText(state)].filter(Boolean).join('\n');
    overview.disabled = risk.disabled = report.disabled = mode === 'busy' || mode === 'over';
    overlay();
    const alive = state.units.filter(inBattle);
    const friendly = alive.filter(u => u.side === player);
    el('.skill-auto').hidden = !friendly.some(u=>skillOf(u));
    el('.strategy-auto').hidden = !friendly.some(u=>u.strategy && u.strategy.plan!=='ward');
    strategyAuto.checked = !!state.autoStrategy;
    strategyAuto.disabled = mode !== 'idle';
    el('.medic-auto').hidden = !friendly.some(u=>u.medic);
    medicAuto.checked = !!state.autoMedic;
    medicAuto.disabled = mode !== 'idle';
    el('.corps-auto').hidden = !alive.some(u=>u.corps && !u.officer.startsWith('drill-'));
    corpsAuto.checked = !!state.autoCorps;
    corpsAuto.disabled = mode !== 'idle';
    skillAuto.checked = !!state.autoSkill;
    skillAuto.disabled = mode!=='idle';
    el('.skill-warning').textContent = warningText(state);
    counts.textContent = '아군 ' + friendly.length + '  ·  적 ' + (alive.length - friendly.length);
    const selected = view.selection && unitAt(state, view.selection.x, view.selection.y);
    const u = selected || acting || friendly.find(u => u.id === lead) || friendly[0] || alive[0];
    el('.unit-card').hidden = !u;
    if (u) {
      const art = portraitName(u);
      if (lastPortrait !== art) {
        fillArt(el('.unit-card canvas'), art, 64);
        lastPortrait = art;
      }
      el('.unit-card strong').textContent = u.name;
      el('.unit-card p').textContent = (u.side === player ? '아군' : '적군') + ' · ' + classNameOf(u) + ' Lv.' + u.level;
      el('.vitals').textContent = '병력 ' + u.troops + ' / ' + u.maxTroops;
      const path = promotion(u);
      const skills = Object.keys(u.tactics).map(id => countLabel(u, id));
      const route = el('.rank-route');
      route.hidden = !path && !statusNote(u) && !u.medic;
      route.textContent = [path?.route, path?.detail, skillNote(u), u.bound ? '이동 봉쇄 · 이동 불가, 공격 가능' : '',
        statusNote(u), unitNote(u), lessonNote(u), skills.length ? '남은 책략 · ' + skills.join(', ') : '',
        (u.strategy || u.medic) && reserveNote(u,state),strategyNote(u,state.turn),medicNote(u)].filter(Boolean).join('\n');
      el('.training').hidden = !canLearn(state,u);
      if (canLearn(state,u)) el('.training').replaceChildren(experienceMeter(u));
      el('progress').max = u.maxTroops;
      el('progress').value = u.troops;
      el('.stats-line').textContent = '공격 ' + u.attack + '　방어 ' + u.defense + '　지력 ' + u.intellect
        + '\n' + rangeText(u) + (u.confused ? '　혼란' : '');
      el('.land').textContent = ground(state, u);
    }
    if (mode === 'busy') return;
    el('.ranks').replaceChildren(...alive.map(unit => {
      const button = document.createElement('button');
      const own = unit.side === player;
      button.dataset.team = own ? 'ally' : 'enemy';
      const status = unit.confused ? '혼란' : unit.side === state.side && unit.acted ? '완료' : unit.troops + '명';
      button.textContent = (own ? '● ' : '◆ ') + unit.name + ' · ' + classNameOf(unit) + ' · ' + status + (unit.bound ? ' · 이동 봉쇄' : '') + (skillOf(unit) ? ' · ' + skillOf(unit).name + (unit.signature.used ? ' 사용 완료' : '') : '');
      button.disabled = mode !== 'idle';
      button.onclick = () => { close(); inspect(unit); };
      return button;
    }));
  }
  radar.onclick = e => {
    if (mode === 'busy' || mode === 'over') return;
    const cell = mapCell(radar,state,e);
    if (!cell) return;
    close();
    focusMapCell(stage,cell);
  };
  function paint(camera) {
    if (!state || (!wide.matches && !dialog.open)) return;
    paintRadar(ctx,state,view,camera,lead,12);
  }
  return { reset, record, update, paint, syncSpeed, autoTalk,
    pace: () => 1 / prefs[channel], advance: () => prefs.advance, cycle: () => speed.click() };
}
