import { fillArt, portraitName, unitName } from '../art/index.js';
import { corps } from '../battle/corps.js';
import { EXP } from '../battle/growth.js';
import { LESSON_LEVEL } from '../battle/lessons.js';
import { classNameOf, levels, paths } from '../battle/promotion.js';
import { growthSteps, nextGrowth, projection } from '../battle/progression.js';
import { TYPES } from '../battle/rules.js';
import { SIGNATURE_LEVEL } from '../battle/signature.js';
import { createUnit } from '../battle/state.js';
import { groups } from '../battle/training.js';

function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function guide(title) {
  const dialog = node('dialog', '', 'growth-guide');
  dialog.setAttribute('aria-label', title);
  const head = node('header');
  const close = node('button', '닫기');
  close.type = 'button';
  close.onclick = () => dialog.close();
  head.append(node('h2', title),close);
  dialog.append(head);
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  return dialog;
}

function identity(art, name, note) {
  const row = node('div','','growth-heading');
  const canvas = node('canvas');
  canvas.setAttribute('aria-hidden','true');
  fillArt(canvas,art,96);
  const copy = node('div');
  copy.append(node('strong',name),node('p',note));
  row.append(canvas,copy);
  return row;
}

function timeline(steps, current) {
  const list = node('ol','','growth-steps');
  const next = steps.find(s => s.popup && s.level>current)?.level;
  for (const {level,title,detail,skip} of steps) {
    const row = node('li');
    const mark = node('span', String(level));
    mark.setAttribute('aria-label', '레벨 '+level);
    const text = node('div');
    const heading = node('strong',title);
    if (current && !skip) {
      row.className = level<=current ? 'reached' : level===next ? 'upcoming' : '';
      heading.append(node('small',level<=current ? '도달' : level===next ? '다음' : '예정'));
    }
    if (skip) row.className = 'skipped';
    text.append(heading,node('p',detail));
    row.append(mark,text);
    list.append(row);
  }
  return list;
}

function forecast(unit, steps, record) {
  const box = node('section','','growth-forecast');
  const label = node('label', '성장 예상');
  const pick = node('select');
  pick.setAttribute('aria-label','목표 레벨');
  const goals = new Set([unit.level+1, ...steps.map(s=>s.level), 70, 90, unit.level+10]);
  for (const value of [...goals].filter(n=>n>unit.level).sort((a,b)=>a-b)) {
    pick.add(new Option(value+'레벨까지',value));
  }
  label.append(pick);
  const next = steps.find(s => s.popup && s.level>unit.level);
  if (next) pick.value = String(next.level);
  const output = node('output');
  const draw = () => {
    const {exp,stats} = projection(unit, Number(pick.value));
    const summary = node('p',record ? '최고 기록 기준 · 남은 경험치는 미기록' : '필요 경험치 '+exp.toLocaleString('ko-KR'));
    const fields = node('div');
    for (const [id,name] of Object.entries({troops:'최대 병력',attack:'공격',defense:'방어',intellect:'지력'})) {
      const field = node('span',name);
      field.append(node('b','+'+stats[id]));
      fields.append(field);
    }
    output.replaceChildren(summary,fields);
  };
  pick.onchange = draw;
  draw();
  box.append(label,output);
  return box;
}

export function growthButton(unit, context, record = false) {
  const button = node('button','','open-growth');
  button.type = 'button';
  button.setAttribute('aria-haspopup','dialog');
  button.append(node('b','성장표'),node('span',nextGrowth(unit)));
  button.onclick = () => {
    const dialog = guide('장수 성장표');
    const steps = growthSteps(unit);
    const progress = context+' · 레벨 '+unit.level+(record ? '' : ' · 경험치 '+unit.exp+'/'+EXP.level);
    dialog.append(identity(portraitName(unit),unit.name+' · '+classNameOf(unit),progress),
      node('p',nextGrowth(unit,steps),'growth-next'), forecast(unit,steps,record),
      timeline(steps,unit.level), node('p','최종 승급 뒤에도 레벨마다 능력치는 계속 오릅니다.','growth-foot'));
    dialog.showModal();
  };
  return button;
}

// 도감의 공통 표는 빈 편성으로 만든다. 장수별 책략·고유기와 함선별 육상 원병과는 가정하지 않는다.
export function openGrowthGuide() {
  const dialog = guide('병종 성장표');
  const pick = node('select');
  pick.setAttribute('aria-label','병종 선택');
  const ships = Object.keys(TYPES).filter(id=>!paths[id]);
  for (const [label,ids] of [['육상',Object.keys(paths)], ...groups.slice(1), ['함선',ships]]) {
    const group = node('optgroup');
    group.label = label;
    for (const id of ids) group.append(new Option((corps[id] ?? TYPES[id]).name,id));
    pick.append(group);
  }
  const content = node('div');
  function draw() {
    const id = pick.value;
    const branch = corps[id];
    const ship = ships.includes(id);
    const type = branch?.type ?? id;
    const officer = {type,corps:branch?.id,growth:{},attack:1,defense:1,intellect:1,troops:1};
    const unit = createUnit({officer:'guide',side:branch?.side ?? 'han'}, {guide:officer}, {}, ship ? id : null, true);
    const steps = growthSteps(unit);
    const role = steps[0];
    if (type==='strategist') {
      role.detail = '직접 지휘 · 장수에 따라 지형 책략, 고무, 철벽 중 하나를 전투당 1회 사용';
      steps.push({level:levels[1],title:'책략가 자동 강화',detail:'설정을 켜면 5턴부터 강화 화계 또는 회복 보충분 사용 · 철벽 전용 제외'});
    }
    if (ship) {
      steps.push({level:levels[1],title:'1차 승급',detail:'육상 병종의 계급장만 변경'},
        {level:levels[2],title:'최종 승급',detail:'함선 이동·사거리는 그대로 유지'});
    }
    const rows = steps.filter(s=>s.level!==LESSON_LEVEL && s.level!==SIGNATURE_LEVEL);
    rows.push({level:LESSON_LEVEL,title:'주특기',detail:'장수별 책략 습득 또는 1회 추가 · 마지막 1회는 직접 지휘용'},
      {level:SIGNATURE_LEVEL,title:'고유 기술',detail:'기술이 있는 장수만 습득 · 육상과 해전 사용 조건은 장수별로 다릅니다.'});
    const note = id==='immortal' ? '적 전용 · 승급 경로는 장수 기준 예시입니다. 일반 병사는 성장하지 않습니다.'
      : id==='tekko' ? '게임 내 가정 · 현재 본편에 배치되지 않은 함선입니다.'
      : ship ? '승선 중 육상 전술은 적용되지 않습니다.' : '장수 기준 · 레벨마다 경험치 '+EXP.level;
    content.replaceChildren(identity(unitName(unit,{sides:[unit.side]}),role.title,note),
      timeline(rows.sort((a,b)=>a.level-b.level)),
      node('p','출전 카드와 전황에서 성장표를 누르면 해당 장수의 기술과 예상 능력치 증가량을 볼 수 있습니다.','growth-foot'));
  }
  pick.value = 'infantry';
  pick.onchange = draw;
  dialog.append(pick,content);
  draw();
  dialog.showModal();
}
