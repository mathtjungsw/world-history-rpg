// 안내문과 행동 버튼
export function createPanel({ info, actions }) {
  return {
    // buttons: [{ label, run, primary, disabled }]
    show(text, buttons) {
      info.textContent = text;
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
