import { includesCell, routeHint, waypoint } from '../battle/route.js';
import { stalled } from '../battle/progress.js';
import { phaseOf, phaseDetail } from './phase-report.js';
import { closed } from '../battle/siege.js';
import { createBattleWake } from './battle-wake.js';
import { setupSoundMenu } from './sound-menu.js';
import { previewSkill, SIGNATURE_LEVEL, skillOf, skillTargets, skillNote, warningText } from '../battle/signature.js';
import { unitNote, directOrders, fieldName, FIELD_LEVEL, rangeText } from '../battle/discipline.js';
import { autoCount, countLabel, learned, reward } from '../battle/lessons.js';
import { care, medicRate, SUPPORT_LIMIT } from '../battle/medicine.js';
import { formationOf, planOf, planLabel, statusNote } from '../battle/strategy.js';
import { advances, classNameOf, promotion } from '../battle/promotion.js';
import { openResult, showResultContent } from './result.js';
import { createTactics } from './tactics.js';
import { cavalryThreats, ground } from '../battle/overview.js';
import { canGuard, coverSource, coverStatus, guardNote } from '../battle/cover.js';
import { FOCUS_BONUS, shootingNote, withdrawalCells } from '../battle/ranged.js';
import { navalOrder, navalNote, navalPositions, navalPreview } from '../battle/naval.js';
import { firingPositions, firingPreview, maneuverNote, maneuvers, pushOption } from '../battle/maneuver.js';
import { direction, ranged, shotPreview } from './ranged-orders.js';
import { factorText } from './corps-guide.js';
import { musterOf, pickedIn } from '../battle/muster.js';
import { resumeBattle } from '../save.js';
import { decide, nextToAct } from '../ai/decide.js';
import { prepareArt, fillArt, portraitName } from '../art/index.js';
import { approaches } from '../battle/approach.js';
import { attack, navalAttack, canAct, endTurn, faceTarget, pathFacing, moveUnit, undoMove, useTactic, wait } from '../battle/actions.js';
import { forecastAttack, forecastTactic, tacticTargets } from '../battle/combat.js';
import { checkBonus, startEvents } from '../battle/events.js';
import { canLearn, EXP, expFor, gapBonus, growthReport, rosterOf } from '../battle/growth.js';
import { reachable } from '../battle/movement.js';
import { COMBAT, SIDES, TACTICS, TYPES } from '../battle/rules.js';
import { trainingOfficers } from '../battle/training.js';
import { createBattle, getUnit, inBattle, unitAt } from '../battle/state.js';
import { ZOOM_CLOSE, ZOOM_TURN } from '../render/camera.js';
import { equipment } from '../render/equipment.js';
import { EFFECTS, weaponOf } from '../render/effects.js';
import { environmentOf } from '../render/environment.js';
import { drawMap } from '../render/map-view.js';
import { createStage } from '../render/stage.js';
import { createCommand } from './command.js';
import { attachMapInput } from './map-input.js';
import { createPanel } from './panel.js';

const STEP_MS = 110;
const POPUP_MS = 750;
const BANNER_MS = 900;

// 받침이 있으면 ‘이’, 없으면 ‘가’를 붙인다.
const withSubject = (name) => `${name}${(name.charCodeAt(name.length - 1) - 0xac00) % 28 ? '이' : '가'}`;

// 한 판의 화면 흐름. 규칙은 battle/, 적의 판단은 ai/가 맡는다.
//
// mode.name
//   idle     유닛을 고르기 전 (mode.look: 살펴보는 칸)
//   unit     내 유닛을 골라 이동이나 행동을 정하는 중
//   target   공격이나 책략의 상대를 고르는 중
//   confirm  예상 결과를 보고 확정하는 중
//   ending   행동하지 않은 부대가 있는데 턴을 끝낼지 묻는 중
//   busy     연출 중이거나 적의 차례
//   over     승패가 정해짐
export function createBattleScreen({ officers, story, sound, elements, onMenu }) {
  const { canvas, heading, turnLabel, zoomLabel, zoomIn, zoomOut, autoZoom, soundButton, menu, banner, result } = elements;
  const panel = createPanel(elements);
  const command = createCommand(elements.command);

  // play()로 전투를 시작할 때 정해진다.
  let data = null;
  let player = null;
  let state = null;
  let roster = {};
  let picked = []; // 플레이어가 고른 장수
  let choose = null;
  const wake = createBattleWake();
  let onOpen = null;
  let choosing = false;
  let onSave = null;
  let onLose = null;
  let onWin = null;
  let finish = null;
  let mode = { name: 'busy' };
  // 휴대폰에서는 100%에 이동 범위가 다 보이지 않아 자동 확대를 끄고 시작한다.
  let follow = !matchMedia('(pointer: coarse)').matches;
  let auto = false;
  const view = { falls:new Map(), marks: [], selection: null, places: new Map(), troops: new Map(), popups: [], effects: [], flashes: new Map() };

  const stage = createStage({
    canvas,
    paint: (ctx, camera, ratio, time, background) => {
      view.weatherTime=time;
      view.compactEffects=auto || !view.unitMotion || time===0;
      view.animating=view.unitMotion && !auto && time>0;
      if (state) drawMap(ctx, camera, state, view, ratio);
      if(background) return;
      command.place(camera, ratio);
      if (state) tactics.paint(camera);
    },
    onZoom: (text, zoom) => {
      zoomLabel.textContent = text;
      zoomOut.disabled = zoom === 0;
      zoomIn.disabled = zoom === ZOOM_CLOSE;
    },
  });

  const tactics = createTactics(canvas, stage, view, unit => {
    if (mode.name !== 'idle') return;
    setMode({ name: 'idle', look: unit });
    stage.focus(unit);
  }, () => onSave(state));

  const pace = tactics.pace;
  const motion = (ms, step) => stage.motion(ms * pace(), step);
  const pause = (ms) => stage.pause(ms * pace());

  // ---- 카메라: 자동 확대를 끄면 배율은 그대로 두고, 안 보이는 칸으로만 옮긴다.

  // needed: 함께 보여야 하는 칸
  function lookAt(cell, zoom = ZOOM_CLOSE, needed = [cell]) {
    if (follow) return stage.focus(cell, zoom, pace());
    return needed.every(stage.shows) ? Promise.resolve() : stage.focus(cell, undefined, pace());
  }

  // ---- 화면 표시

  const armyName = (side) => data.sideNames?.[side] ?? `${SIDES[side].name}군`;
  const title = (unit) => `${unit.name} (${armyName(unit.side)} ${classNameOf(unit)})`;

  const gear = unit => equipment(view.campaign,view.chapter,unit,unit.side===state.sides[0]);
  const describe = (unit) => {
    const path = promotion(unit);
    const kit = gear(unit);
    const notes = [
      `${canLearn(state, unit) ? `${unit.name} (${classNameOf(unit)})` : title(unit)} 레벨 ${unit.level}`,
      ...(data.sea ? [unit.afloat ? '승선 · '+rangeText(unit) : '육상 잔류'] : []),
      ...(kit ? [kit.label] : []),
      ...(canLearn(state, unit) ? [`경험치 ${unit.exp}/${EXP.level}`] : []),
      `병력 ${unit.troops}/${unit.maxTroops}`,
      ...(path ? [path.detail] : []),
      ground(state, unit),
      `공격 ${unit.attack} · 방어 ${unit.defense} · 지력 ${unit.intellect}`,
      ...(!data.sea || !unit.afloat ? [rangeText(unit)] : []),
    ];
    if (unit.confused) notes.push('혼란');
    const trait = unit.braced ? '방패 방어 중 · 일반 공격 피해 30% 감소' : unitNote(unit);
    // 좁은 화면에서도 병종의 이동·방어 조건을 장비와 성장 정보보다 먼저 읽을 수 있게 한다.
    if (trait && (unit.type === 'shield' || unit.type === 'mountain')) notes.splice(1, 0, trait);
    else if (trait) notes.push(trait);
    const cover = coverStatus(state,unit);
    if (cover) notes.push(cover);
    if (unit.bound) notes.push('이동 봉쇄 · 이번 차례 이동 불가');
    if (statusNote(unit)) notes.push(statusNote(unit));
    if (skillOf(unit)) notes.push(skillNote(unit));
    return notes.join(' · ');
  };

  // 옮겨 가서 칠 수 있는 적도 공격할 상대에 넣는다.
  const targetsOf = (id, action) =>
    action === 'signature' ? skillTargets(state, getUnit(state,id)) :
    action === 'naval' ? [...navalPositions(state,getUnit(state,id)).keys()].map(foe=>getUnit(state,foe)) :
    action === 'skirmish' ? [...firingPositions(state,getUnit(state,id)).keys()].map(foe=>getUnit(state,foe)) :
    action === 'attack' ? [...approaches(state, id).keys()].map((foe) => getUnit(state, foe)) : tacticTargets(state, id, action);
  const actionName = action => action === 'signature' ? skillOf(view.selection).name :
    action === 'plan' ? planOf(view.selection).name :
    action === 'naval' ? navalOrder(view.selection).name :
    action === 'skirmish' ? '기동 사격' :
    action === 'attack' ? '공격' : care[action]?.name ?? TACTICS[action].name;
  const targetsAlly = (action,unit) => action === 'heal' || !!care[action] || (action === 'plan' && planOf(unit).ally);
  const bindText = h => h.disrupt ? '이동 봉쇄·교란' : '이동 봉쇄';

  function forecastText({ unit: id, action, target: targetId, withdraw, push }, field = state, predicted) {
    const state = field;
    const unit = getUnit(state, id);
    const target = getUnit(state, targetId);
    const learned = (defeated) => {
      if (!canLearn(state, unit)) return '';
      const bonus = gapBonus(unit, target);
      return ` · 경험치 +${expFor(state, unit, target, 'hit', defeated)}` + (bonus ? ` (가산 ${bonus} 포함)` : '');
    };
    if (action === 'signature') {
      const hits = previewSkill(state, unit, target);
      const lines = hits.map(h => getUnit(state,h.id).name + (h.bind ? ' · '+bindText(h) :
        ' −' + h.damage + (h.left ? ' (잔여 ' + h.left + ')' : ' 퇴각')));
      if (hits.some(h=>h.disrupt)) lines.push('교란 · 이번 차례 반격 불가');
      if (formationOf(unit)?.ward) lines.push('자신에게 철벽 · 일반 피해 −30%');
      return [...lines, hits[0].bind ? '다음 차례 공격 가능' : '반격 없음', '사용 후 0/1회' + learned(hits.some(h => h.id === target.id && !h.left))].join('\n');
    }
    const left = (count) => (count > 0 ? `남은 병력 ${count}` : '퇴각');
    if (action === 'attack') {
      const result = predicted ?? forecastAttack(state, id, targetId);
      const { advantage, damage, defenderLeft, counter, attackerLeft, extra } = result;
      const factors = factorText(state,unit,target);
      const edge = factors ? '\n'+factors : { [COMBAT.strong]: ' · 상성 유리', [COMBAT.weak]: ' · 상성 불리' }[advantage] ?? '';
      const cover = counter && coverSource(state,unit) ? ' (엄호 −10%)' : '';
      const back = counter ? `반격 피해 ${counter}${cover} (${left(attackerLeft)})` : '반격 없음';
      if (unit.afloat || target.afloat) {
        const station = u=>u.afloat ? TYPES[u.type].name : '육상 '+TYPES[u.type].name;
        return station(unit)+' → '+station(target)+'\n'+shotPreview(state,unit,target,result,withdraw,edge,back,learned(!defenderLeft));
      }
      if (ranged(unit)) return shotPreview(state,unit,target,result,withdraw,edge,back,learned(!defenderLeft));
      const option = pushOption(state,unit,target,result);
      if (option) {
        const motion = option.to ? (push ? '밀어내기 · ' : '밀기 가능 · ')+direction(target,option.to)+' 한 칸' : '밀기 불가 · '+option.reason;
        return [target.name+' −'+damage+' ('+left(defenderLeft)+')'+edge,back,motion,learned(!defenderLeft).slice(3)].filter(Boolean).join('\n');
      }
      if (extra.length) {
        const row = (name, amount, rest) => name + ' −' + amount + (rest ? ' (잔여 ' + rest + ')' : ' 퇴각');
        return [
          row(target.name, damage, defenderLeft) + edge,
          ...extra.map(hit => (unit.type === 'spear' ? '관통 30% ' : '＋ ') + row(getUnit(state, hit.id).name, hit.damage, hit.left)),
          back + learned(!defenderLeft),
        ].join('\n');
      }
      const {spear,infantry} = cavalryThreats(state,unit,target,result);
      const threats = [spear && '창병 '+spear,infantry && '보병 '+infantry].filter(Boolean);
      const risk = threats.length ? '\n공격 후 적 사거리 안\n'+threats.join(' / ') : '';
      return `${unit.name} → ${target.name}: 피해 ${damage} (${left(defenderLeft)})${edge} · ${back}${learned(!defenderLeft)}${risk}`;
    }
    const { change, confuse, name, status, extra, aid, support } = forecastTactic(state, id, action, targetId);
    if (support !== undefined) {
      if (action === 'cleanse') {
        const effects = [target.confused && '혼란',target.bound && '이동 봉쇄'].filter(Boolean);
        return [target.name+' · '+effects.join('·')+' 해제',
          target.acted && !target.skippedByConfusion ? '이미 행동 완료' : '이번 차례 행동 가능',
          '사용 후 0/1회 · 경험치 +0'].join('\n');
      }
      return [
        target.name+' · 병력 +'+change,
        aid && getUnit(state,aid.id).name+' · 병력 +'+aid.change,
        '지원 경험치 +'+support+' ('+(unit.medic.earned+support)+'/'+SUPPORT_LIMIT+')',
        aid ? '사용 후 0/1회' : '회복 잔여 '+(unit.tactics.heal-1)+'회',
      ].filter(Boolean).join('\n');
    }
    if (action === 'plan') {
      const lines = [name+' · '+target.name];
      if (status) lines.push(planOf(unit).detail);
      else lines.push('피해 '+(-change)+' ('+left(target.troops+change)+')',
        ...extra.map(h=>'＋ '+getUnit(state,h.id).name+' −'+h.damage+' ('+left(h.left)+')'),'반격 없음');
      return [...lines,'사용 후 0/1회'+learned(target.troops + change <= 0)].join('\n');
    }
    const resist = action==='fire' && target.fireResist ? ' (화계 −'+target.fireResist+'%)' : '';
    const effect = confuse ? '다음 차례를 쉬게 함'
      : change < 0 ? `피해 ${-change}${resist} (${left(target.troops + change)}) · 반격 없음` : `병력 ${change} 회복`;
    return `${unit.name} → ${target.name}: ${actionName(action)} · ${effect}${learned(target.troops + change <= 0)}`;
  }

  // 칸을 눌렀을 때 보여 줄 설명
  function describeCell(cell) {
    const same = ({ x, y }) => x === cell.x && y === cell.y;
    const notes = [`${ground(state, cell)} (${cell.x + 1}, ${cell.y + 1})`];
    const pickup = state.pickups.find((one) => !one.taken && same(one));
    if (pickup) notes.push(data.pickups.find(({ id }) => id === pickup.id).text);
    if (state.route) {
      const {stages,index} = state.route;
      const i = stages.findIndex(s=>includesCell(s,cell));
      if (i===index) notes.push(routeHint(state.route));
      else if (i>index) notes.push('다음 목표 · '+stages[i].name+' · 앞선 임무부터 마치세요.');
      else if (i>=0) notes.push('완료 · '+stages[i].name);
      return notes.join(' · ');
    }
    const exit = state.win.find(({ type, cells }) => type === 'reach' && cells.some(([x, y]) => same({ x, y })));
    if (exit) notes.push(`${withSubject(getUnit(state, exit.unit).name)} 이 칸에서 행동을 마치면 탈출`);
    return notes.join(' · ');
  }

  const moveMarks = (unit, kind) =>
    [...reachable(state, unit.id).values()].filter(({ stop }) => stop).map(({ x, y }) => ({ x, y, kind }));

  // 고른 부대 옆에 뜨는 메뉴
  function unitButtons(unit) {
    // 칠 상대가 하나뿐이면 고르지 않고 바로 예상 결과를 보여 준다.
    const button = (action, label) => {
      const targets = targetsOf(unit.id, action);
      const run = () => (targets.length === 1
        ? aim(unit, action, targets[0])
        : setMode({ name: 'target', unit: unit.id, action }));
      return { label, disabled: !targets.length, run };
    };
    const order=navalOrder(unit);
    return [
      button('attack', '공격'),
      ...(order && !unit.movedFrom ? [{...button('naval',order.name+(unit.navalUsed?' 0/1':' 1/1')),
        special:true,detail:order.detail}] : []),
      ...(maneuvers(unit) && unit.type==='chariot' && !unit.movedFrom
        ? [{...button('skirmish','기동 사격'),detail:'평지에서 두 칸'}] : []),
      ...(skillOf(unit) && unit.level >= SIGNATURE_LEVEL ? [
        { ...button('signature', skillOf(unit).name + (unit.signature.used ? ' 0/1' : ' 1/1')), special:true },
      ] : []),
      ...Object.keys(unit.tactics).map(name => {
        const order = button(name, countLabel(unit,name));
        const auto = autoCount(unit,name,state);
        const held = unit.tactics[name] - auto;
        if ((unit.strategy || unit.medic) && held) order.detail = '자동 '+auto+' · 직접 전용 '+held;
        return order;
      }),
      ...(unit.strategy ? [{...button('plan',planLabel(unit)),special:true}] : []),
      ...(unit.medic ? Object.entries(care).filter(([,s])=>unit.level>=s.level).map(([key,s])=>({
        ...button(key,s.name+(unit.medic[key]?' 0/1':' 1/1')),special:true,
        detail:key==='cleanse' ? '혼란·봉쇄 해제' : '인접 2부대 회복',
      })) : []),
      { label: '대기',
        ...(unit.type === 'shield' && !unit.afloat && { label:'방패 대기', detail:'일반 피해 −30%' }),
        ...(canGuard(unit) && { label:'엄호 대기', detail:'인접 아군 피해 −10%' }),
        run: () => act(unit.id, { type: 'wait' }) },
      ...(unit.movedFrom ? [{ label: '이동 취소', run: cancel }] : []),
    ];
  }

  // 메뉴로 되도록 가리지 않을 다른 부대
  const others = (id) => state.units.filter((unit) => inBattle(unit) && unit.id !== id).map(({ x, y }) => ({ x, y, kind: 'unit' }));

  const waiting = () => state.units.filter((unit) => canAct(state, unit));

  const SHOW = {
    idle: ({ look }) => {
      const unit = look && unitAt(state, look.x, look.y);
      view.selection = look ?? null;
      view.marks = unit && unit.side !== player && unit.ai !== 'guard' && !unit.confused ? moveMarks(unit, 'danger') : [];
      const left = waiting().length;
      let text = left ? (routeHint(state.route) || data.goal) : '모든 부대가 행동했어요. 턴을 종료하세요.';
      if (unit) text = describe(unit);
      else if (look) text = describeCell(look);
      const phase=phaseOf(state,data);
      if (!unit && !look && phase?.turn===state.turn) text=phase.title+' · 전황에서 효과 확인\n'+text;
      if (!unit && !look && stalled(state)) text='같은 공방이 반복됩니다. 지도로 다른 길을 찾아 직접 지휘해 보세요.\n'+text;
      const warning = warningText(state);
      if (warning) text = warning + '\n' + text;
      panel.show(text, [
        { label: `다음 부대 (${left})`, disabled: !left, run: selectNext },
        { label: '자동 전투', run: startAuto },
        { label: '턴 종료', primary: !left, run: askEnd },
      ], unit);
    },
    unit: ({ unit: id }) => {
      const unit = getUnit(state, id);
      view.selection = unit;
      const foes = targetsOf(id, 'attack').map(({ x, y }) => ({ x, y, kind: 'attack' }));
      view.marks = [...(unit.movedFrom ? [] : moveMarks(unit, 'move')), ...foes];
      const atGoal = id===state.route?.unit && includesCell(waypoint(state.route),unit);
      const guide = atGoal ? routeHint(state.route) :
        [...(unit.movedFrom ? [] : ['파란 칸: 이동']), ...(foes.length ? ['붉은 적: 공격'] : [])].join(' · ')
        || '메뉴에서 행동을 고르세요.';
      const strategy = unit.strategy ? [planOf(unit).name+' · '+planOf(unit).range+'칸 · '+planOf(unit).detail] : [];
      if (canGuard(unit)) strategy.push(guardNote);
      if (shootingNote(unit)) strategy.push(shootingNote(unit));
      if (maneuverNote(unit)) strategy.push(maneuverNote(unit));
      if (navalNote(unit)) strategy.push(navalNote(unit));
      if (unit.medic) strategy.push('회복 최대 '+medicRate(unit)+'% · 지원 경험치 '+unit.medic.earned+'/'+SUPPORT_LIMIT);
      panel.show([guide,...strategy,describe(unit)].join('\n'), [
        { label: `다음 부대 (${waiting().length})`, disabled: Boolean(unit.movedFrom) || waiting().length < 2, run: selectNext },
        { label: unit.movedFrom ? '이동 취소' : '취소', run: cancel },
      ], unit);
      command.show({ unit, at: { x: unit.x, y: unit.y }, avoid: [...view.marks, ...others(id)], buttons: unitButtons(unit) });
    },
    target: ({ unit: id, action }) => {
      view.selection = getUnit(state, id);
      const kind = targetsAlly(action,view.selection) ? 'help' : 'attack';
      view.marks = targetsOf(id, action).map(({ x, y }) => ({ x, y, kind }));
      const hint = action === 'plan' ? '\n'+planOf(view.selection).detail : care[action] ? '\n'+care[action].detail : '';
      panel.show(`${actionName(action)} · 대상을 누르세요.${hint}`, [{ label: '뒤로', run: cancel }], view.selection);
    },
    skirmish: (now) => {
      const unit = getUnit(state,now.unit);
      const target = getUnit(state,now.target);
      const {field,options,spot,order,fight} = now.action==='naval'
        ? navalPreview(state,unit.id,target.id,now.spot) : firingPreview(state,unit,target.id,now.spot);
      view.selection = unit;
      view.marks = options.map(({x,y})=>({x,y,kind:x===spot.x && y===spot.y ? 'help' : 'move'}));
      view.marks.push({x:target.x,y:target.y,kind:'attack'});
      lookAt(target,ZOOM_TURN,[...view.marks,unit]);
      const pick = index=>setMode({...now,spot:options[index]});
      const at = options.findIndex(c=>c.x===spot.x && c.y===spot.y);
      const guide=order ? order.rule+' 사용 후 0/1회' : '초록 칸으로 이동한 뒤 한 번 쏩니다.';
      const label=order ? order.name+(order.bonus ? ' +'+order.bonus+'%' : ' · 반격 −'+order.counterCut+'%') : '기동 사격';
      panel.show(guide+(options.length>1 ? ' 파란 칸을 눌러 위치를 바꿀 수 있어요.' : ''),
        options.length>1 ? [{label:'다른 위치 ('+(at+1)+'/'+options.length+')',run:()=>pick((at+1)%options.length)}] : [],unit);
      command.show({
        unit,at:target,avoid:[...view.marks,...others(unit.id)],
        note:label+' · '+(spot.x+1)+'열 '+(spot.y+1)+'행\n'+forecastText({...now,action:'attack'},field,fight),
        buttons:[{label:order ? order.name : '이동 후 사격',primary:true,run:()=>fireOnMove(now,spot)},{label:'뒤로',run:cancel}],
      });
    },
    confirm: (now) => {
      const { x, y } = getUnit(state, now.target);
      view.selection = getUnit(state, now.unit);
      view.marks = [{ x, y, kind: targetsAlly(now.action,view.selection) ? 'help' : 'attack' }];
      const plan = (now.action === 'plan' || care[now.action]) ? forecastTactic(state,now.unit,now.action,now.target) : null;
      if (plan?.aid) view.marks.push({x:plan.aid.x,y:plan.aid.y,kind:'help'});
      for (const hit of plan?.extra ?? []) view.marks.push({x:hit.x,y:hit.y,kind:'secondary'});
      const type = now.action === 'attack' ? 'attack' : 'tactic';
      let exits = [], pushTo;
      if (type === 'attack') {
        const fight = forecastAttack(state, now.unit, now.target);
        for (const hit of fight.extra) view.marks.push({ x: hit.x, y: hit.y, kind:'secondary' });
        pushTo = pushOption(state,view.selection,getUnit(state,now.target),fight)?.to;
        if (pushTo) view.marks.push({...pushTo,kind:now.push ? 'help' : 'move'});
        exits = withdrawalCells(state,view.selection,getUnit(state,now.target),fight);
        for (const cell of exits) {
          const chosen = cell.x===now.withdraw?.x && cell.y===now.withdraw.y;
          view.marks.push({...cell,kind:chosen ? 'help' : 'move'});
        }
      }
      if (now.action === 'signature') {
        for (const hit of previewSkill(state,view.selection,getUnit(state,now.target)).slice(1)) {
          view.marks.push({x:hit.x,y:hit.y,kind:'secondary'});
        }
      }
      const buttons = [
        { label: now.push ? '밀기 확정' : now.withdraw ? '쏘고 이동' : plan?.name ?? actionName(now.action), primary: true, run: () => confirmAction(now) },
        { label: now.push ? '밀기 해제' : now.withdraw ? '이동 해제' : '뒤로', run: cancel },
      ];
      const { name, side } = view.selection;
      const again = getUnit(state, now.target).side === side ? '선택한 아군' : '붉은 적';
      const hint = plan?.aid ? ' · 아군 2부대 회복' : view.marks.some(m=>m.kind==='secondary') ? ' · 빗금도 대상' : '';
      if ((type === 'attack' || now.action === 'signature' || plan) && (hint || exits.length || pushTo || !stage.shows({x,y}))) {
        // 추가 피격자까지 보이도록 공격 범위 쪽으로 시선을 옮긴다.
        const center = exits.length ? view.selection : hint ? {x, y: y + 1.5} : {x,y};
        lookAt(center, ZOOM_TURN, view.marks);
      }
      if (pushTo) {
        panel.show(now.push ? '반격을 받은 뒤 적을 초록 칸으로 밉니다. 내 부대는 제자리에 남아요.' :
          '공격하면 서로 제자리에 남습니다. 적을 파란 칸으로 밀려면 밀어내기를 고르세요.',
          [{ label:now.push ? '일반 공격으로' : '밀어내기', run:togglePush }], view.selection);
      } else if (exits.length) {
        const options = exits.map(cell=>({
          label: direction(view.selection,cell)+' 한 칸', run:()=>chooseExit(cell),
          primary: cell.x===now.withdraw?.x && cell.y===now.withdraw.y,
        }));
        panel.show(now.withdraw ? '초록 칸으로 이동합니다. 쏘고 이동을 눌러 확정하세요.' :
          '사격 후 이동할 파란 칸이나 방향을 고르세요. 그대로 공격하면 제자리에 남습니다.', options, view.selection);
      } else {
        panel.show(`${name}의 ${plan?.name ?? actionName(now.action)}${hint}\n${again}을 한 번 더 눌러도 돼요.`, buttons, view.selection);
      }
      command.show({
        unit:view.selection, at: { x, y },
        note: now.action === 'signature' || plan || (type==='attack' && (view.selection.afloat || getUnit(state,now.target).afloat || ranged(view.selection) || maneuvers(view.selection))) || (view.selection.medic && now.action === 'heal')
          ? forecastText(now) : forecastText(now).replace(': ', '\n').replaceAll(' · ', '\n'),
        avoid: [...view.marks, { x: view.selection.x, y: view.selection.y, kind: 'attack' }, ...others(now.unit)],
        buttons,
      });
    },
    ending: () => {
      panel.show(`아직 행동하지 않은 부대가 ${waiting().length}개 있어요. 턴을 끝낼까요?`, [
        { label: '턴 종료', primary: true, run: passTurn },
        { label: '계속하기', run: cancel },
      ]);
    },
    busy: ({ text = '', unit }) => {
      view.selection = null;
      view.marks = [];
      panel.show(text, auto ? [{ label: '자동 전투 멈추기', run: stopAuto }] : [], unit);
    },
    over: () => panel.show(state.result === 'win' ? '목표 달성' : '패배', []),
  };

  function setMode(next) {
    mode = next;
    if (mode.name === 'idle') directOrders(state, true);
    tactics.syncSpeed(auto);
    command.hide();
    SHOW[mode.name](mode);
    tactics.update(mode.name, mode.unit && typeof mode.unit === 'object' ? mode.unit : null);
    turnLabel.textContent = `${state.turn}턴 · ${state.side === player ? '아군' : '적군'} 차례`;
    // 연출 중에 떠나면 그 연출이 다음 화면에서 이어지므로 내가 고를 차례에만 연다.
    menu.disabled = mode.name === 'busy' || mode.name === 'over';
    stage.redraw();
    if (mode.name === 'idle') onSave(state);
  }

  // ---- 플레이어 조작

  function select(unit) {
    setMode({ name: 'unit', unit: unit.id });
    lookAt(unit);
  }

  function selectNext() {
    // 고른 부대가 있으면 그다음 부대로 넘어간다.
    const list = waiting();
    const at = mode.name === 'unit' ? list.findIndex(({ id }) => id === mode.unit) : -1;
    if (list.length) select(list[(at + 1) % list.length]);
  }

  function confirmAction(now) {
    return act(now.unit, { type:now.action==='attack' ? 'attack' : 'tactic', name:now.action,
      target:now.target, withdraw:now.withdraw, push:now.push });
  }

  function togglePush() {
    setMode({...mode,push:!mode.push});
  }

  function fireOnMove(now,spot) {
    if (now.action==='naval') return act(now.unit,{type:'attack',target:now.target,naval:{x:spot.x,y:spot.y}});
    const unit=getUnit(state,now.unit);
    const {spot:cell}=firingPreview(state,unit,now.target,spot);
    return act(now.unit,{type:'attack',name:'attack',target:now.target,fireFrom:cell});
  }

  function chooseExit({x,y}) {
    const selected = mode.withdraw?.x===x && mode.withdraw.y===y;
    setMode({...mode,withdraw:selected ? null : {x,y}});
  }

  function cancel() {
    if (mode.name==='confirm' && mode.push) togglePush();
    else if (mode.name==='skirmish' && mode.from==='target') setMode({name:'target',unit:mode.unit,action:mode.action});
    else if (mode.name==='skirmish') setMode({name:'unit',unit:mode.unit});
    else if (mode.name==='confirm' && mode.withdraw) setMode({...mode,withdraw:null});
    else if (mode.name === 'confirm' && mode.from === 'target') setMode({ name: 'target', unit: mode.unit, action: mode.action });
    else if (mode.name === 'confirm' || mode.name === 'target') setMode({ name: 'unit', unit: mode.unit });
    else if (mode.name === 'unit') {
      if (undoMove(state, mode.unit)) select(getUnit(state, mode.unit));
      else setMode({ name: 'idle' });
    } else if (mode.name === 'ending' || mode.name === 'idle') setMode({ name: 'idle' });
  }

  const TAP = {
    idle: (cell) => {
      const unit = unitAt(state, cell.x, cell.y);
      if (unit && canAct(state, unit)) return select(unit);
      setMode({ name: 'idle', look: cell });
      if (unit) lookAt(unit);
      return undefined;
    },
    unit: (cell) => {
      const unit = getUnit(state, mode.unit);
      const other = unitAt(state, cell.x, cell.y);
      if (other && targetsOf(unit.id, 'attack').includes(other)) return aim(unit, 'attack', other);
      // 이동한 뒤에는 행동이나 취소를 골라야 다른 부대로 넘어간다.
      if (unit.movedFrom || other === unit) return undefined;
      if (view.marks.some(({ x, y, kind }) => kind === 'move' && x === cell.x && y === cell.y)) return walk(unit, cell);
      return TAP.idle(cell);
    },
    target: (cell) => {
      const target = targetsOf(mode.unit, mode.action).find(({ x, y }) => x === cell.x && y === cell.y);
      if (target) aim(getUnit(state, mode.unit), mode.action, target, 'target');
    },
    skirmish: cell => {
      const mark=view.marks.find(m=>m.x===cell.x && m.y===cell.y);
      if (mark?.kind==='attack') return fireOnMove(mode,view.marks.find(m=>m.kind==='help'));
      if (mark) setMode({...mode,spot:cell});
      else cancel();
    },
    // 같은 상대를 한 번 더 누르면 확정하고, 다른 상대를 누르면 바꾼다.
    confirm: (cell) => {
      if (mode.action==='attack' && view.marks.some(m=>(m.kind==='move'||m.kind==='help') && m.x===cell.x && m.y===cell.y)) return view.selection.type==='elephant' ? togglePush() : chooseExit(cell);
      const target = targetsOf(mode.unit, mode.action).find(({ x, y }) => x === cell.x && y === cell.y);
      if (!target) return cancel();
      if (target.id !== mode.target) return aim(getUnit(state, mode.unit), mode.action, target, mode.from);
      return confirmAction(mode);
    },
  };

  async function walk(unit, cell) {
    setMode({ name: 'busy' });
    await playMove(unit, cell);
    setMode({ name: 'unit', unit: unit.id });
  }

  // 상대를 골라 예상 결과를 보여 준다. 닿지 않는 적이면 칠 수 있는 칸으로 먼저 옮기며, 이동은 취소할 수 있다.
  async function aim(unit, action, target, from) {
    if (action==='skirmish' || action==='naval') return setMode({name:'skirmish',action,unit:unit.id,target:target.id,from});
    const spot = action === 'attack' ? approaches(state, unit.id).get(target.id) : unit;
    if (spot.x !== unit.x || spot.y !== unit.y) {
      setMode({ name: 'busy' });
      await playMove(unit, spot);
    }
    setMode({ name: 'confirm', unit: unit.id, action, target: target.id, from });
  }

  async function act(id, action) {
    setMode({ name: 'busy' });
    if (action.fireFrom) await playMove(getUnit(state,id),action.fireFrom);
    await playAction(id, action);
    if (await finishIfOver()) return;
    // 먼저 행동을 저장한다. 자동 선택은 명령이나 턴 종료를 확정하지 않는다.
    setMode({ name: 'idle' });
    if (tactics.advance()) {
      const at = state.units.findIndex(u => u.id === id);
      const next = [...state.units.slice(at+1), ...state.units.slice(0,at)].find(u => canAct(state,u));
      if (next) select(next);
    }
  }

  function askEnd() {
    if (waiting().length) setMode({ name: 'ending' });
    else passTurn();
  }

  // ---- 연출

  async function playMove(unit, cell) {
    const path = moveUnit(state, unit.id, cell.x, cell.y);
    if (path.length < 2) return;
    await animateWalk(unit,path,unit.movedFrom.facing);
  }

  async function animateWalk(unit,path,initial,hold=false) {
    const cell=path[path.length-1];
    view.places.set(unit.id, { ...path[0], facing: pathFacing(path, 1, initial) });
    const camera = lookAt(cell);
    await motion(STEP_MS * (path.length - 1), (t) => {
      const at = t * (path.length - 1);
      view.trail = { path, at };
      const index = Math.min(path.length - 2, Math.floor(at));
      const [a, b] = [path[index], path[index + 1]];
      view.places.set(unit.id, { stride:at, facing: pathFacing(path, index + 1, initial), x: a.x + (b.x - a.x) * (at - index), y: a.y + (b.y - a.y) * (at - index) });
    });
    view.trail = null;
    if (!hold) view.places.delete(unit.id);
    await camera;
  }

  // 밀려나는 동안은 대상이 걷거나 뒤로 돌아서지 않는다.
  async function animatePush(unit,{from,to}) {
    await motion(STEP_MS*1.5,t=>{
      const step=1-(1-t)**3;
      view.places.set(unit.id,{x:from.x+(to.x-from.x)*step,y:from.y+(to.y-from.y)*step});
    });
    view.places.delete(unit.id);
    await popup(to,'밀려남','note');
  }

  // 상대 쪽으로 몸을 내밀었다가 돌아온다.
  async function popup({ x, y }, text, kind) {
    const one = { x, y, text, kind, t: 0 };
    view.popups.push(one);
    // 글자는 내용을 전하므로 움직임을 줄인 기기에서도 같은 시간 동안 보여 준다.
    const started = performance.now();
    const length = Math.max(auto ? 450 : 0, POPUP_MS * pace());
    const rising = stage.motion(length, (t) => { one.t = t; });
    await rising;
    await stage.pause(Math.max(1, length - (performance.now() - started)));
    view.popups.splice(view.popups.indexOf(one), 1);
  }

  const hit = (unit, damage) => popup(unit, inBattle(unit) ? `-${damage}` : `-${damage} 퇴각`, 'damage');

  // 효과 하나를 보여 준다. step은 진행(0~1)을 받는다.
  async function showEffect(kind, from, to = from, step = () => {}) {
    const one = { kind, caster:from.id, water:!!to.afloat, shield:to.type==='shield', from: { x: from.x, y: from.y }, to: { x: to.x, y: to.y }, t: 0 };
    view.effects.push(one);
    if (['dragon','formation','wings','rush','volley','pincer'].includes(kind) &&
        matchMedia('(prefers-reduced-motion: reduce)').matches) {
      one.t = EFFECTS[kind].impact;
      step(one.t);
      await pause(320);
    } else await motion(EFFECTS[kind].ms, (t) => {
      one.t = t;
      step(t);
    });
    view.effects.splice(view.effects.indexOf(one), 1);
  }

  // unit이 target에게 kind 효과를 낸다. 맞는 순간에 land를 부르고, land가 보여 주는 것까지 끝나기를 기다린다.
  async function strike(kind, unit, target, land, stay) {
    const { impact, melee } = EFFECTS[kind];
    const harms = unit !== target && kind !== 'heal';
    const [a, b] = [{ x: unit.x, y: unit.y }, { x: target.x, y: target.y }];
    const size = Math.max(1, Math.abs(b.x - a.x) + Math.abs(b.y - a.y));
    const moved = (cell, share) => ({ x: cell.x + ((b.x - a.x) / size) * share, y: cell.y + ((b.y - a.y) / size) * share });
    let landed = null;
    sound.play(kind, pace());
    await showEffect(kind, unit, target, (t) => {
      if (harms) {
        // 맞붙는 부대는 몸을 내밀고, 멀리서 쏘는 부대는 쏜 힘에 밀린다.
        if (melee) view.places.set(unit.id, moved(a, Math.sin(Math.min(1, t / (impact * 2)) * Math.PI) * 0.4));
        else view.places.set(unit.id, moved(a, -Math.sin(Math.min(1, t / 0.3) * Math.PI) * 0.09));
        Object.assign(view.places.get(unit.id),{kind,t,impact});
      }
      if (t < impact) return;
      landed ??= land();
      if (!harms) return;
      // 맞은 부대는 하얗게 번쩍이며 흔들린다.
      const left = 1 - Math.min(1, (t - impact) / Math.min(0.4, 1 - impact));
      view.places.set(target.id, moved(b, left * (0.12 + 0.05 * Math.sin(t * 60))));
      view.flashes.set(target.id, left);
    });
    view.places.delete(unit.id);
    view.places.delete(target.id);
    view.flashes.delete(target.id);
    // 사격 후 이동과 밀어내기는 공방을 한 번 처리하고 연출에서만 원래 위치를 유지한다.
    if (stay) view.places.set(stay.id,{x:stay.x,y:stay.y,facing:stay.facing});
    await landed;
  }

  // 병력을 모두 잃은 부대가 먼지를 일으키며 물러난다.
  async function showFall(unit) {
    if (inBattle(unit)) return;
    sound.play('fall', pace());
    await showEffect('fall', unit, unit, t=>view.falls.set(unit.id,t));
    view.falls.delete(unit.id);
  }

  // 바로 옆에 뜨는 피해와 겹치지 않게 조금 위에 띄운다.
  const showExp = ({ id, exp, at }) => {
    const { x, y } = at ?? getUnit(state, id);
    return popup({ x, y: y - 0.45 }, `경험치 +${exp}`, 'note');
  };

  async function showLevels(gains) {
    for (const { id, levels } of gains) {
      const unit = getUnit(state, id);
      if (!levels) continue;
      sound.play('level', pace());
      const from = unit.level - levels;
      const ranks = advances(unit, from);
      const label = ranks.length ? ranks.at(-1) + ' 승급!' : `레벨 ${unit.level}!`;
      await Promise.all([popup(unit, label, 'note'), showEffect('level', unit)]);
      if (skillOf(unit) && from < SIGNATURE_LEVEL && unit.level >= SIGNATURE_LEVEL) {
        await popup(unit, skillOf(unit).name + ' 습득!', 'note');
      }
      if (from < FIELD_LEVEL && unit.level >= FIELD_LEVEL && fieldName(unit)) {
        await popup(unit, fieldName(unit) + ' 습득!', 'note');
      }
      if (learned(unit, from)) await popup(unit, reward(unit), 'note');
      if (unit.medic && from < care.relief.level && unit.level >= care.relief.level) await popup(unit,'구호 습득!','note');
    }
  }

  function watchPassages() {
    const locked = (state.siege?.passages ?? (state.siege ? [state.siege] : [])).filter(p=>closed(state,p));
    return async () => {
      for (const p of locked) if (!closed(state,p)) {
        const [x,y] = p.cells?.[0] ?? p.gate;
        const text = (p.name ?? '서쪽 성문') + ' 개방';
        tactics.record(text);
        await popup({x,y},text,'note');
      }
    };
  }

  async function playAction(id, action) {
    const showOpenedPassages = watchPassages();
    const found = state.pickups.filter(({ taken }) => !taken);
    const before = waypoint(state.route);
    await playEffect(id, action);
    await showOpenedPassages();
    if (before && !state.result && before !== waypoint(state.route)) {
      const note = before.name+' '+before.action+' 완료';
      tactics.record(note+' → '+routeHint(state.route));
      await popup(getUnit(state,id),before.action+' 완료','note');
    }
    for (const { id: name, x, y, taken } of found) {
      if (!taken) continue;
      const { label, talk } = data.pickups.find((one) => one.id === name);
      await popup({ x, y }, label, 'note');
      await tell(talk);
    }
  }

  // 자동 전투 중에는 조작 안내를 건너뛴다.
  async function tell(talk = []) {
    const lines = auto ? talk.filter(({ from }) => from[0] !== '안내') : talk;
    if (!lines.length) return;
    sound.music.duck(true);
    try { await story.play(lines, { overlay: true, autoTalk: auto ? tactics.autoTalk : null }); }
    finally { sound.music.duck(false); }
  }

  async function playSignature(unit,target) {
    const skill = skillOf(unit);
    const hits = previewSkill(state,unit,target);
    const close = ['dragon','rush'].includes(skill.effect) || Math.min(canvas.clientWidth,canvas.clientHeight)>=435;
    const center = skill.effect==='wings' ? {x:(target.x+unit.x)/2, y:(target.y+unit.y)/2} : target;
    await lookAt(center, close ? ZOOM_CLOSE : ZOOM_TURN, [unit,...hits]);
    const portrait = document.createElement('canvas');
    fillArt(portrait, portraitName(unit), 64);
    const title = document.createElement('strong');
    title.textContent = unit.name + ' · ' + skill.name;
    const quote = document.createElement('small');
    quote.textContent = skill.line;
    banner.replaceChildren(portrait,title,quote);
    banner.classList.add('signature',skill.effect);
    banner.hidden = false;
    await pause(570);
    banner.hidden = true;
    banner.classList.remove('signature',skill.effect);
    banner.replaceChildren();
    sound.play(skill.effect,pace());
    let applied, gains;
    view.marks = hits.map(h=>({x:h.x,y:h.y,kind:'skill'}));
    const end = ['dragon','rush'].includes(skill.effect) ? hits.at(-1) : target;
    await showEffect(skill.effect,unit,end,t=>{
      if (t < EFFECTS[skill.effect].impact || applied) return;
      const outcome = useTactic(state,unit.id,'signature',target.id);
      tactics.record(unit.name + ' · ' + skill.name + ' → ' + outcome.hits.map(h =>
        getUnit(state,h.id).name + (h.bind ? ' '+bindText(h) : ' −' + h.damage)).join(', ')+(formationOf(unit)?.ward?' · 자신에게 철벽':''));
      applied = Promise.all(outcome.hits.flatMap(h=>{
        const other = getUnit(state,h.id);
        return [h.bind ? popup(other,bindText(h),'note') : hit(other,h.damage),showFall(other)];
      }));
      gains = outcome.gains;
    });
    view.marks = [];
    await applied;
    await Promise.all(gains.map(showExp));
    await showLevels(gains);
  }

  async function playEffect(id, action) {
    const unit = getUnit(state, id);
    if (action.type === 'wait') {
      wait(state, id);
      if (unit.braced) {
        sound.play('ram', pace());
        await popup(unit, '방패 방어', 'note');
      } else if (unit.guarding) {
        tactics.record(unit.name+' · 엄호 대기');
        await popup(unit, '엄호 대기', 'note');
      }
      return;
    }
    const target = getUnit(state, action.target);
    // 함선 명령은 피격 순간까지 화면에서만 이동한다. 경로와 공격은 한꺼번에 확정한다.
    const naval = action.naval && navalPreview(state,id,target.id,action.naval);
    const source = naval ? getUnit(naval.field,id) : unit;
    if (naval && naval.spot.path.length>1) await animateWalk(unit,naval.spot.path,unit.facing,true);
    faceTarget(source, target);
    if (action.name === 'signature') {
      await playSignature(unit,target);
      return;
    }
    const plan = (action.name === 'plan' || care[action.name]) ? forecastTactic(state,id,action.name,target.id) : null;
    const secondary = action.type === 'attack' ? (naval?.fight ?? forecastAttack(state, id, target.id)).extra : plan?.aid ? [plan.aid] : plan?.extra ?? [];
    const center = secondary.length ? target : { x: (source.x + target.x) / 2, y: (source.y + target.y) / 2 };
    await lookAt(center, secondary.length ? ZOOM_TURN : ZOOM_CLOSE, [source, target, ...secondary]);
    if (action.type === 'attack') {
      // 반격할 무기는 맞기 전에 본다.
      const [weapon, reply] = [weaponOf(unit,gear(unit)), weaponOf(target,gear(target))];
      const guarded = coverSource(state,target);
      const protectedReply = coverSource(state,unit);
      const origin = action.withdraw ? { ...unit } : null;
      const pushed = action.push ? { ...target } : null;
      const stay = pushed ?? origin;
      let fight;
      await strike(weapon, source, target, () => {
        const before = unit.troops;
        fight = naval ? navalAttack(state,id,target.id,action.naval)
          : attack(state, id, target.id, action.withdraw, action.push);
        if (pushed) pushed.facing=target.facing;
        view.troops.set(id, before);
        // 반격으로 레벨이 오르면 늘어난 병력은 반격한 뒤에 보여 준다.
        view.troops.set(target.id, fight.defenderLeft);
        const effects = fight.extra.flatMap(extra => {
          const other = getUnit(state, extra.id);
          return [hit(other, extra.damage), showFall(other)];
        });
        const gains = fight.gains.filter(g=>!fight.counter || g.id===id)
          .map(g=>showExp(origin && g.id===id ? {...g,at:origin} : g));
        return Promise.all([...effects, hit(pushed ?? target, fight.damage), showFall(target), ...gains]);
      },stay);
      const { counter, gains } = fight;
      if (counter) {
        await strike(reply, pushed ?? target, origin ?? unit, () => {
          view.troops.clear();
          return Promise.all([hit(origin ?? unit, counter), showFall(unit), ...gains.filter((gain) => gain.id === target.id).map(showExp)]);
        },stay);
      }
      view.troops.clear();
      if (fight.push) await animatePush(target,fight.push);
      if (fight.path) await animateWalk(unit,fight.path,origin.facing);
      const more = fight.extra.map(h => (unit.type === 'spear' ? ' · 관통 ' : ' · 포격 ') + getUnit(state,h.id).name + ' −' + h.damage).join('');
      const aid = guard => guard ? ' ('+guard.name+' 엄호)' : '';
      const focus = naval ? ' '+naval.order.name : action.fireFrom ? ' 기동 사격' : fight.focus ? ' 집중 사격 +'+FOCUS_BONUS+'%' : '';
      const step = fight.push ? ' · '+direction(pushed,target)+' 한 칸 밀어냄' :
        fight.path ? ' · 사격 후 '+direction(origin,unit)+' 한 칸 이동' : '';
      tactics.record(`${unit.name}${focus} → ${target.name} −${fight.damage}` + aid(guarded) + more + (counter ? ` · 반격 −${counter}` + aid(protectedReply) : '') + step);
      await showLevels(gains);
      return;
    }
    const label = plan?.name ?? TACTICS[action.name].name;
    await popup(unit, label, 'note');
    let gains;
    await strike(plan?.effect ?? action.name, unit, target, async () => {
      const used = useTactic(state, id, action.name, target.id);
      ({ gains } = used);
      const { change, confuse, status, extra=[], aid } = used;
      const more = aid ? ' · '+getUnit(state,aid.id).name+' +'+aid.change :
        extra.map(h=>' · '+getUnit(state,h.id).name+' −'+h.damage).join('');
      tactics.record(`${unit.name} → ${target.name} · ${label}` + (confuse || status ? '' : ' ' + (change > 0 ? '+' : '') + change)+more);
      const effect = confuse || status ? popup(target, label, 'note') : change < 0 ? hit(target, -change) : popup(target, `+${change}`, 'heal');
      const spread = extra.flatMap(h=>{
        const other=getUnit(state,h.id);
        return [showEffect('fire',other),hit(other,h.damage),showFall(other)];
      });
      if (aid) {
        const other = getUnit(state,aid.id);
        spread.push(showEffect('heal',other),popup(other,'+'+aid.change,'heal'));
      }
      // 자신을 회복하면 글자가 겹치므로 차례로 보여 준다.
      if (target === unit || aid?.id === unit.id) await Promise.all([effect,...spread]);
      await Promise.all([effect, showFall(target), ...spread, ...gains.map(showExp)]);
    });
    await showLevels(gains);
  }

  async function announce(side) {
    banner.textContent = `${armyName(side)} 차례`;
    banner.hidden = false;
    sound.play('turn', pace());
    await pause(BANNER_MS);
    banner.hidden = true;
  }

  // ---- 턴 진행

  async function openTurn(healed) {
    const own = state.side === player;
    setMode({ name: 'busy', text: own ? '' : '적군이 움직이고 있어요.' });
    const lead = state.units.find((unit) => unit.id === data.focus && inBattle(unit));
    if (own && lead) lookAt(lead, ZOOM_TURN);
    await announce(state.side);
    if (own && warningText(state)) {
      banner.textContent = warningText(state);
      banner.hidden = false;
      await pause(1250);
      banner.hidden = true;
    }
    if (healed.length) sound.play('heal', pace());
    await Promise.all(healed.flatMap(({ id, amount }) => {
      const unit = getUnit(state, id);
      return [popup(unit, `+${amount}`, 'heal'), showEffect('heal', unit)];
    }));
    if (!own) return;
    if (state.turn === 5) {
      const stocked = state.units.filter(u=>u.strategy?.refill && inBattle(u));
      await Promise.all(stocked.map(u=>{
        const text=TACTICS[u.strategy.refill].name+' +1회';
        tactics.record(u.name+' · 5턴 보충 · '+text);
        return popup(u,text,'note');
      }));
    }
    const showOpenedPassages = watchPassages();
    const event = startEvents(state, data);
    await showOpenedPassages();
    stage.redraw();
    if (event?.source && event.title) {
      tactics.record(event.title+' · '+phaseDetail(state,event));
      banner.textContent = event.title;
      banner.hidden=false;
      await pause(1150);
      banner.hidden=true;
      await tell([...event.talk,{by:null,text:phaseDetail(state,event),from:['안내','게임 속 효과']}]);
    } else await tell(event?.talk);
  }

  // 정해 준 대로 움직인다. 전투가 끝났으면 true
  async function playPlan(unit) {
    const plan = decide(state, unit.id, { rash: unit.side === data.sides[0] });
    setMode({ name: 'busy', text: `${title(unit)}의 차례`, unit });
    await lookAt(unit);
    await playMove(unit, plan.move);
    await playAction(unit.id, plan.action);
    return finishIfOver();
  }

  function startAuto() {
    auto = true;
    wake(true, true);
    playAuto();
  }

  // 지금 움직이는 부대까지만 마치고 멈춘다. 적의 차례면 내 차례가 올 때 멈춘다.
  function stopAuto() {
    auto = false;
    wake(true);
    setMode({ ...mode, text: '자동 전투를 멈춰요.' });
  }

  // 남은 부대를 모두 움직이고 턴을 끝낸다.
  async function playAuto() {
    directOrders(state, false);
    for (let unit = nextToAct(state); unit; unit = nextToAct(state)) {
      onSave(state);
      if (await playPlan(unit)) return;
      if (!auto) {
        setMode({ name: 'idle' });
        return;
      }
    }
    onSave(state);
    passTurn();
  }

  async function passTurn() {
    directOrders(state, false, !auto || state.autoCorps);
    let healed = endTurn(state);
    if (await finishIfOver()) return;
    await openTurn(healed);
    for (let unit = nextToAct(state); unit; unit = nextToAct(state)) {
      if (await playPlan(unit)) return;
    }
    healed = endTurn(state);
    if (await finishIfOver()) return;
    await openTurn(healed);
    if (auto && stalled(state)) {
      auto=false;
      wake(true);
      tactics.record('자동 전투 일시 정지 · 같은 공방이 반복돼 직접 지휘로 돌아왔어요.');
    }
    if (auto) playAuto();
    else setMode({ name: 'idle' });
  }

  function trainingReport() {
    const lead = getUnit(state, 'lead');
    return lead.name + ' · ' + Math.min(state.turn, data.limit) + '턴 · 생존 ' + lead.troops + '명';
  }

  async function finishIfOver() {
    if (!state.result) return false;
    sound.music.stop();
    wake(false);
    stage.setAmbient(false);
    view.environment=null;
    const celebrate=!auto && view.unitMotion && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    async function showResult() {
      if(celebrate && won) {
        view.winner=player;
        await motion(640,t=>{view.victory=t;});
        view.victory=null;
        stage.redraw();
      }
      openResult(result, advanceResult);
    }
    auto = false;
    setMode({ name: 'over' });
    const won = state.result === 'win';
    sound.play(won ? 'win' : 'lose');
    if (data.training) {
      showResultContent(result,data,{won, training:trainingReport() + '\n' + data.goal});
      await showResult();
      return true;
    }
    const gains = growthReport(state, roster);
    let report, history;
    if (won) {
      report = {turns:state.turn, bonus:checkBonus(state,data)};
      history = onWin({ ...report, roster: rosterOf(state) });
    } else {
      // 져도 이 전투에서 얻은 경험치는 남는다.
      roster = { ...roster, ...rosterOf(state) };
      onLose(rosterOf(state));
    }
    showResultContent(result,data,{won, report, history, gains});
    await showResult();
    return true;
  }

  // 출전 장수를 고르고 전투를 처음부터 시작한다.
  async function muster() {
    if (musterOf(data, officers)) {
      choosing = true;
      onSave(null);
      picked = await choose(picked, roster);
      choosing = false;
    }
    open(createBattle(data, data.training ? trainingOfficers : officers, roster, picked));
  }

  async function open(next, resumed = false) {
    onOpen(next);
    wake(true);
    sound.music.start(data.score ?? 'bronze');
    auto = false;
    state = null;
    menu.disabled = true;
    turnLabel.textContent = '';
    panel.show('그림을 준비하고 있어요.', []);
    await prepareArt(next,data);
    state = next;
    view.backdrop=data.backdrop;
    view.campaign=data.campaign ?? data.focus;
    view.chapter=data.chapter;
    view.environment=environmentOf({...data,rows:state.rows});
    stage.setAmbient(view.unitMotion || (view.weather && !!view.environment));
    tactics.reset(state, data);
    stage.open(state.rows[0].length, state.rows.length);
    if (resumed) {
      const lead = getUnit(state, data.focus);
      stage.focus(lead, follow ? ZOOM_TURN : undefined);
    } else {
      await openTurn([]);
    }
    setMode({ name: 'idle' });
  }

  // ---- 입력 연결

  attachMapInput(canvas, {
    onStart: stage.stopGlide,
    onPan: stage.pan,
    onZoom: stage.zoomBy,
    onTap: (point) => {
      const cell = stage.cellAt(point);
      if (cell) TAP[mode.name]?.(cell);
      else if (mode.name === 'idle') cancel();
    },
  });
  canvas.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    // 휴대폰에서 길게 누를 때는 취소하지 않는다.
    if (event.pointerType === 'mouse') cancel();
  });
  autoZoom.setAttribute('aria-pressed', String(follow));
  setupSoundMenu(soundButton, sound);
  menu.addEventListener('click', () => onMenu());
  zoomIn.addEventListener('click', () => stage.zoomBy(1));
  zoomOut.addEventListener('click', () => stage.zoomBy(-1));
  autoZoom.addEventListener('click', () => {
    follow = !follow;
    autoZoom.setAttribute('aria-pressed', String(follow));
  });
  window.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (!finish || choosing || document.querySelector('dialog[open]') || story.isOpen()) return;
    const pan = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key];
    if (pan) {
      stage.stopGlide();
      stage.pan(pan[0] * 48, pan[1] * 48);
    } else if (event.key === '+' || event.key === '=') stage.zoomBy(1);
    else if (event.key === '-') stage.zoomBy(-1);
    else if (event.key === 'Escape') cancel();
    else if (event.code === 'KeyV' && !event.repeat) tactics.cycle();
    else if (event.code === 'KeyN' && !event.repeat &&
      (mode.name === 'idle' || (mode.name === 'unit' && !getUnit(state, mode.unit).movedFrom))) selectNext();
    else return;
    event.preventDefault();
  });
  result.dialog.addEventListener('cancel', (event) => event.preventDefault());
  function advanceResult() {
    if (!data.training && state.result === 'lose') {
      muster();
      return;
    }
    // 승리 기록은 결과창을 띄울 때 이미 저장했다.
    const done = finish;
    finish = null;
    done(data.training ? (state.result === 'win' ? '성공 · ' : '실패 · ') + trainingReport() : undefined);
  }

  // 승리하면 결과를 먼저 저장한 뒤 계속하기를 기다린다. 지면 이길 때까지 다시 한다.
  // choose(전에 고른 장수, 최신 성장 기록)는 출전 장수를 고르게 하고, onOpen(전투 상태)은 전투 화면을 연다.
  // onLose(장수들의 레벨과 경험치)는 질 때마다 부른다.
  function play(nextData, { saved = null, roster: grown = {}, choose: ask, onOpen: show, onSave: save = () => {}, onLose: lose = () => {}, onWin: win = () => {} }) {
    data = nextData;
    roster = grown;
    player = data.sides[0];
    onSave = save;
    onLose = lose;
    onWin = win;
    choose = ask;
    onOpen = show;
    heading.textContent = data.title;
    const kept = saved && pickedIn(data, officers, saved);
    const resumed = kept && resumeBattle(saved, data, officers, roster, kept);
    picked = kept ?? [];
    return new Promise((resolve) => {
      finish = resolve;
      if (resumed) open(resumed, true);
      else muster();
    });
  }

  // 끝내지 않고 떠난다. 내가 고를 차례에만 부르므로 이어지는 연출이 없고, play()는 끝나지 않은 채로 버려진다.
  function leave() {
    sound.music.stop();
    wake(false);
    stage.setAmbient(false);
    view.environment=null;
    finish = null;
    choosing = false;
    mode = { name: 'busy' };
    menu.disabled = true;
  }

  function back() {
    if (!finish || choosing || !state || mode.name === 'over') return;
    if (auto) stopAuto();
    else if (mode.name === 'idle' && !mode.look) onMenu();
    else if (mode.name !== 'busy') cancel();
  }

  return { play, leave, back };
}
