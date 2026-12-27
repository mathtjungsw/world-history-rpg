import { fillArt } from '../art/index.js';

const ART_SIZE = 56;

function makeButton({ label, tag = '', detail = [], sure = '', art = '', primary = false, danger = false, disabled = false, context = '', run }) {
  const button = document.createElement('button');
  button.type = 'button';
  button.disabled = disabled;
  button.classList.toggle('primary', primary);
  button.classList.toggle('danger', danger);
  button.classList.toggle('wide', Boolean(art || detail.length));
  if (art) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    fillArt(canvas, art, ART_SIZE);
    button.append(canvas);
  }
  const text = document.createElement('span');
  text.textContent = label;
  if (tag) {
    const beside = document.createElement('b');
    beside.textContent = tag;
    text.append(' ', beside);
  }
  for (const line of [detail].flat()) {
    const small = document.createElement('small');
    small.textContent = line;
    text.append(small);
  }
  button.append(text);
  button.addEventListener('click', () => {
    if (!sure) return run();
    const dialog = document.createElement('dialog');
    dialog.id = 'confirm-action';
    dialog.setAttribute('aria-labelledby','confirm-title');
    dialog.innerHTML = `
      <h2 id="confirm-title">진행 확인</h2>
      <p></p>
      <button type="button" autofocus>취소</button>
      <button type="button" class="commit"></button>`;
    dialog.querySelector('p').textContent = [context, label, ...[detail].flat()].filter(Boolean).join('\n');
    const [cancel, commit] = dialog.querySelectorAll('button');
    cancel.onclick = () => dialog.close();
    commit.textContent = sure;
    commit.onclick = () => {
      dialog.close();
      run();
    };
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
    dialog.querySelector('p').scrollTop = 0;
  });
  return button;
}

// 버튼 목록을 바꾼다. items: [{ label, tag, detail, sure, art, primary, disabled, run }]
// tag: 이름 옆에 작게 붙는 말, detail: 이름 아래 줄. 여러 줄이면 배열로 준다.
// sure: 되돌릴 수 없는 일이면 별도 창에서 대상과 실행할 작업을 확인한다.
export function showChoices(root, items) {
  const hadFocus = root.contains(document.activeElement);
  root.replaceChildren(...items.map(makeButton));
  if (hadFocus) root.querySelector('button:enabled')?.focus();
}
