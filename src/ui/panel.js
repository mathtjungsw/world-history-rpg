import { drawArt, portraitName } from '../art/index.js';

// 초상화, 안내문, 행동 버튼
export function createPanel({ portrait, info, actions }) {
  function showPortrait(unit) {
    portrait.hidden = !unit;
    if (!unit) return;
    const size = Math.round(portrait.clientWidth * (window.devicePixelRatio || 1));
    portrait.width = size;
    portrait.height = size;
    portrait.setAttribute('aria-label', `${unit.name} 초상화`);
    drawArt(portrait.getContext('2d'), portraitName(unit), 0, 0, size);
  }

  let runs = [];
  let shown = '';

  return {
    // buttons: [{ label, run, primary, disabled }], unit: 초상화를 보여 줄 유닛
    show(text, buttons, unit = null) {
      info.textContent = text;
      showPortrait(unit);
      runs = buttons.map(({ run }) => run);
      // 같은 버튼이면 그대로 둔다. 누르는 도중에 바뀌면 눌러도 반응하지 않는다.
      const next = JSON.stringify(buttons.map(({ label, primary, disabled }) => [label, Boolean(primary), Boolean(disabled)]));
      if (next === shown) return;
      shown = next;
      const hadFocus = actions.contains(document.activeElement);
      actions.replaceChildren(...buttons.map(({ label, primary, disabled }, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.disabled = Boolean(disabled);
        button.classList.toggle('primary', Boolean(primary));
        button.addEventListener('click', () => runs[index]());
        return button;
      }));
      if (hadFocus) actions.querySelector('button:enabled')?.focus();
    },
  };
}
