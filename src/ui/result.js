import { outcomeOf } from '../battle/events.js';
import { showGrowth } from './officer-card.js';

function node(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}

function historyPanel({ outcome, missed, reenactment }) {
  const panel = document.createElement('section');
  panel.className = 'result-history';
  if (reenactment) {
    panel.append(node('h3','별도 재현'),node('p','상상이나 전승을 바탕으로 구성한 임무예요. 본편의 역사 진행은 그대로예요.'));
    return panel;
  }
  if (outcome) {
    const [what, impact, [name, url]] = outcome;
    const link = node('a',name+' ↗');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label',name+' 자료 열기 (새 창)');
    panel.append(node('h3','역사 속 결과'),node('p',what+' '+impact),link);
  }
  if (missed.length) {
    const details = document.createElement('details');
    details.open = !outcome;
    details.append(node('summary','전투 중 놓친 기록 · '+missed.length+'건'));
    for (const { turn, text, from } of missed) {
      const entry = document.createElement('article');
      entry.append(node('strong',[turn+'턴', ...from].join(' · ')),node('p',text));
      details.append(entry);
    }
    panel.append(details);
  }
  return panel;
}

// 턴 수와 도전 성공 여부는 게임의 성과다. 실제 전황은 확인된 자료가 있을 때만 별도 표시한다.
export function showResultContent(result, data, { report, history, gains=[], training, won, usedAuto, autoTactics }) {
  const { dialog, title, text, again, body } = result;
  dialog.dataset.outcome = won ? 'victory' : 'defeat';
  dialog.dataset.battle = data.title;
  body.replaceChildren(text);
  if (data.training) {
    title.textContent = won ? '훈련 성공' : '훈련 실패';
    text.textContent = training;
    again.textContent = '훈련장으로';
  } else if (!won) {
    title.textContent = '패배';
    text.textContent = '전투를 처음부터 다시 시작해요. 이 전투에서 얻은 경험치는 그대로 남아요.';
    if (usedAuto) text.textContent += autoTactics
      ? ' 전황에서 병종별 자동 지휘를 끄거나 직접 지휘로 작전을 바꿔 보세요.'
      : ' 전황에서 병종별 자동 지휘를 켜면 임무와 퇴각 위험을 먼저 살펴요.';
    again.textContent = '다시 하기';
  } else {
    title.textContent = history?.reenactment ? '재현 임무 성공' : '작전 성공';
    const task = data.goal.replace(/^목표:\s*/,'').split(' · ')[0].trim();
    const resultLine = outcomeOf(data,report.turns,true);
    text.textContent = [
      task,
      resultLine,
      ...(report.bonus ?? []).map(({ text, done }) => '도전 ‘'+text+'’ '+(done ? '달성' : '실패'))
    ].join('\n');
    if (history) body.append(historyPanel(history));
    again.textContent = '계속하기';
  }
  showGrowth(body,gains);
  body.scrollTop = 0;
}

export function openResult(result, done) {
  result.again.onclick = () => {
    result.again.onclick = null;
    result.dialog.close();
    // 숨은 대화상자에도 이전 승리의 결말·자료 링크를 남기지 않는다.
    result.body.replaceChildren(result.text);
    done();
  };
  result.dialog.showModal();
  result.dialog.scrollTop = result.body.scrollTop = 0;
}
