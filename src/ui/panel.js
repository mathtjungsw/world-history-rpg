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

  return {
    // buttons: [{ label, run, primary, disabled }], unit: 초상화를 보여 줄 유닛
    show(text, buttons, unit = null) {
      info.textContent = text;
      showPortrait(unit);
      const hadFocus = actions.contains(document.activeElement);
      actions.replaceChildren(...buttons.map(({ label, run, primary, disabled }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.disabled = Boolean(disabled);
        button.classList.toggle('primary', Boolean(primary));
        button.addEventListener('click', run);
        return button;
      }));
      if (hadFocus) actions.querySelector('button:enabled')?.focus();
    },
  };
}
