// 사건의 역사 지문과 실제로 남아 있던 부대에 적용한 규칙을 나눠 표시한다.
export function phaseOf(state,data) {
  if (!state.phase) return null;
  return data.turns.find(t=>t.turn===state.phase.turn && t.source);
}

export function phaseDetail(state,event) {
  const {active,total}=state.phase;
  if (total && !active.length) return '대상 부대가 이미 퇴각해 부대 효과는 적용되지 않았어요.';
  if (active.length<total) {
    const names=state.units.filter(u=>active.includes(u.id)).map(u=>u.name);
    return '퇴각한 부대를 제외하고 '+names.join(', ')+'에만 적용됐어요. '+event.detail;
  }
  return event.detail;
}

export function phaseReport(box,state,data) {
  const event=phaseOf(state,data);
  const key=event ? event.turn+'-'+state.turn : '';
  if (box.dataset.phase===key) return;
  box.dataset.phase=key;
  box.hidden=!event;
  box.replaceChildren();
  if (!event) return;
  const text=(tag,line)=>{
    const el=document.createElement(tag);
    el.textContent=line;
    box.append(el);
    return el;
  };
  text('small',event.turn+'턴 · '+(event.turn===state.turn ? '전황 변화' : '지난 전황'));
  text('h3',event.title);
  text('p',event.talk[0].text);
  text('strong','게임 속 효과 · '+event.turn+'턴 기준');
  text('p',phaseDetail(state,event));
  const link=text('a',event.source[0]+' ↗');
  link.href=event.source[1];
  link.target='_blank';
  link.rel='noopener noreferrer';
}
