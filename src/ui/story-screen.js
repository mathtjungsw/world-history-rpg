import { fillArt, portraitName, screenPixels, warmArt } from '../art/index.js';

const SCENE_SIZE = 384; // 배경 그림의 가로세로 픽셀. 화면에 맞춰 늘리는 일은 CSS가 한다.
const HAZE = 16;

// 대화 장면. 전투 중에는 맵 위에 겹쳐 보여 준다.
// 한 줄: { by, text, from: [종류, 편명], scene, choices: [{ text, reply: [줄...] }] }
export function createStoryScreen({ people, elements, onMenu }) {
  const { root, scene, haze, speaker, name, source, line, choices, next, skip, menu } = elements;
  let current = null;
  const portraitOf = (by) => portraitName({ officer: by, side: people[by].side });

  // 다음 줄에서 바뀌는 배경과 초상화를 읽는 동안 미리 그려 둔다.
  function warmNext() {
    const wanted = [];
    for (const line of current.lines.slice(current.at + 1, current.at + 4)) {
      if (line.scene) wanted.push([`scene:${line.scene}`, SCENE_SIZE]);
      if (people[line.by]) wanted.push([portraitOf(line.by), screenPixels(speaker.clientWidth || 100)]);
    }
    warmArt(wanted);
  }

  // 그림 둘레의 남는 자리에 같은 그림을 흐리고 어둡게 깐다. 아주 작게 줄인 것을 CSS가 부드럽게 늘린다.
  function spread() {
    haze.width = HAZE;
    haze.height = HAZE;
    const ctx = haze.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(scene, 0, 0, HAZE, HAZE);
    ctx.fillStyle = 'rgba(20, 16, 14, 0.55)';
    ctx.fillRect(0, 0, HAZE, HAZE);
  }

  function show() {
    const now = current.lines[current.at];
    if (now.scene) {
      fillArt(scene, `scene:${now.scene}`, SCENE_SIZE, 1);
      spread();
    }
    const person = people[now.by];
    speaker.hidden = !person;
    name.textContent = person?.name ?? '';
    if (person) {
      fillArt(speaker, portraitOf(now.by), speaker.clientWidth);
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
    warmNext();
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
