import { fillArt } from '../art/index.js';

const ART_SIZE = 56;

function makeButton({ label, detail = '', sure = '', art = '', primary = false, disabled = false, run }) {
  const button = document.createElement('button');
  button.type = 'button';
  button.disabled = disabled;
  button.classList.toggle('primary', primary);
  button.classList.toggle('wide', Boolean(art || detail));
  if (art) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    fillArt(canvas, art, ART_SIZE);
    button.append(canvas);
  }
  const text = document.createElement('span');
  text.textContent = label;
  if (detail) {
    const small = document.createElement('small');
    small.textContent = detail;
    text.append(small);
  }
  button.append(text);
  let asked = !sure;
  button.addEventListener('click', () => {
    if (asked) {
      run();
      return;
    }
    asked = true;
    text.textContent = sure;
  });
  return button;
}

// 버튼 목록을 바꾼다. items: [{ label, detail, sure, art, primary, disabled, run }]
// sure: 되돌릴 수 없는 일이면 이 말로 바꿔 한 번 더 누르게 한다.
export function showChoices(root, items) {
  const hadFocus = root.contains(document.activeElement);
  root.replaceChildren(...items.map(makeButton));
  if (hadFocus) root.querySelector('button:enabled')?.focus();
}
