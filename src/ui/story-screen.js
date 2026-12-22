import { fillArt, portraitName } from '../art/index.js';

// 대화 장면. 전투 중에는 맵 위에 겹쳐 보여 준다.
// 한 줄: { by, text, from: [종류, 편명], scene, choices: [{ text, reply: [줄...] }] }
export function createStoryScreen({ people, elements, onMenu }) {
  const { root, scene, speaker, name, source, line, choices, next, skip, menu } = elements;
  let current = null;

  function show() {
    const now = current.lines[current.at];
    if (now.scene) fillArt(scene, `scene:${now.scene}`, 96);
    const person = people[now.by];
    speaker.hidden = !person;
    name.textContent = person?.name ?? '';
    if (person) {
      fillArt(speaker, portraitName({ officer: now.by, side: person.side }), speaker.clientWidth);
      speaker.setAttribute('aria-label', `${person.name} 초상화`);
    }
    source.textContent = now.from ? now.from.filter(Boolean).join(' · ') : '';
    source.dataset.kind = now.from?.[0] ?? '';
    line.textContent = now.text;
    choices.replaceChildren(...(now.choices ?? []).map(({ text, reply }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        // 고른 말에 대한 반응을 바로 뒤에 끼워 넣는다. 이어지는 이야기는 같다.
        current.lines.splice(current.at + 1, 0, ...reply);
        advance();
      });
      return button;
    }));
    next.hidden = Boolean(now.choices);
    (choices.querySelector('button') ?? next).focus({ preventScroll: true });
  }

  function advance() {
    current.at += 1;
    if (current.at < current.lines.length) show();
    else close();
  }

  function close() {
    const { done } = current;
    current = null;
    root.hidden = true;
    done();
  }

  root.addEventListener('click', () => {
    if (current && !current.lines[current.at].choices) advance();
  });
  skip.addEventListener('click', (event) => {
    event.stopPropagation();
    if (current) close();
  });
  menu.addEventListener('click', (event) => {
    event.stopPropagation();
    onMenu();
  });

  return {
    isOpen: () => current !== null,
    // 끝까지 보지 않고 떠난다. play()는 끝나지 않은 채로 버려진다.
    leave() {
      current = null;
      root.hidden = true;
    },
    play(lines, { overlay = false } = {}) {
      return new Promise((done) => {
        current = { lines: [...lines], at: 0, done };
        root.hidden = false;
        root.classList.toggle('overlay', overlay);
        // 전투 중의 대화에서는 전투 화면의 메뉴를 쓴다.
        menu.hidden = overlay;
        show();
      });
    },
  };
}
