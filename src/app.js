import { fillArt, portraitName } from './art/index.js';
import { describeReport } from './battle/events.js';
import { SLOTS, catchUp, createSave, isWon } from './save.js';
import { createBattleScreen } from './ui/battle-screen.js';
import { showChoices } from './ui/choices.js';
import { createMusterScreen } from './ui/muster-screen.js';
import { createStoryScreen } from './ui/story-screen.js';

const NO_STORAGE = '이 브라우저에서는 진행이 저장되지 않아요. 창을 닫으면 처음부터 시작해요.';
const savedTime = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });

// 처음 화면에서 열전을 고르고, 정해진 순서대로 이야기와 전투를 잇는다.
export function startApp({ chronicles, officers, people, elements, storage, installer }) {
  const { body, title, menu } = elements;
  const story = createStoryScreen({ people, elements: elements.story, onMenu: () => openMenu() });
  const muster = createMusterScreen({ officers, elements: elements.muster, onMenu: () => openMenu() });
  const battle = createBattleScreen({ officers, story, elements: elements.battle, onMenu: () => openMenu() });

  // 고른 열전과 그 진행. 저장할 수 없는 브라우저에서는 books에만 남는다.
  const books = chronicles.filter(({ steps }) => steps)
    .map((chronicle) => ({ ...chronicle, save: createSave(storage, chronicle.saveKey), progress: null }));
  let book = null;
  let atHome = false; // 처음 화면이 보이는 중인지

  const portrait = ({ id, side }) => portraitName({ officer: id, side });
  const stepOf = ({ steps }, saved) => steps.find(({ id }) => id === saved?.step);
  const placeOf = (one, saved) => `${stepOf(one, saved)?.name ?? '처음'}${saved.battle ? ` ${saved.battle.turn}턴` : ''}`;
  const latest = (one) => catchUp(one.save.load() ?? one.progress, one.steps);
  const summary = ({ steps }, records = {}) =>
    steps.filter(({ id, battle: data }) => data && records[id]).map(({ id, battle: data }) => describeReport(data, records[id]));
  const showScreen = (name) => {
    body.dataset.screen = name;
    atHome = false;
  };

  async function run() {
    const { steps, save } = book;
    const keep = (change) => {
      book.progress = { ...book.progress, ...change };
      save.store(book.progress);
    };
    let at = Math.max(0, steps.findIndex(({ id }) => id === book.progress.step));
    for (; at < steps.length; at += 1) {
      const step = steps[at];
      if (isWon(book.progress, step)) continue;
      keep(book.progress.step === step.id ? {} : { step: step.id, battle: null });
      const { records, roster: grown } = book.progress;
      if (step.battle) {
        const { roster, ...report } = await battle.play(step.battle, {
          saved: book.progress.battle,
          roster: grown,
          onOpen: () => showScreen('battle'),
          choose: (before) => {
            showScreen('muster');
            return muster.pick(step.battle, grown, before);
          },
          onSave: (state) => keep({ battle: state }),
        });
        book.progress = { ...book.progress, battle: null, roster: { ...grown, ...roster }, records: { ...records, [step.id]: report } };
      } else {
        showScreen('story');
        const { lines } = step;
        await story.play(typeof lines === 'function' ? lines(records, summary(book, records)) : lines);
      }
    }
    keep({ step: 'end' });
    showBook(book);
  }

  function begin(one, from) {
    book = one;
    book.progress = from;
    run();
  }

  // ---- 처음 화면

  function showTitle({ home = false, heading, note = '', art = '', items }) {
    showScreen('title');
    atHome = home;
    title.heading.textContent = heading;
    title.note.textContent = note;
    title.art.hidden = !art;
    if (art) fillArt(title.art, art, title.art.clientWidth);
    showChoices(title.choices, items);
  }

  function showHome() {
    const going = books.find((one) => stepOf(one, latest(one)));
    showTitle({
      home: true,
      heading: '세계사 열전',
      note: going ? `${going.name} 편 · ${placeOf(going, latest(going))}` : '역사 속 인물의 삶을 따라가는 이야기',
      items: [
        ...(going ? [{ label: '이어서 하기', primary: true, run: () => begin(going, latest(going)) }] : []),
        { label: '열전 선택', primary: !going, run: showBooks },
        ...(installer.ready() ? [{ label: '앱으로 설치', run: installer.install }] : []),
      ],
    });
  }

  function showBooks() {
    showTitle({
      heading: '열전 선택',
      items: [
        ...chronicles.map((one) => ({
          label: one.name,
          detail: one.steps ? '선택하기' : '준비 중',
          art: portrait(one),
          disabled: !one.steps,
          run: () => showBook(books.find(({ id }) => id === one.id)),
        })),
        { label: '뒤로', run: showHome },
      ],
    });
  }

  function showBook(one) {
    const saved = latest(one);
    const finished = saved?.step === 'end';
    const going = Boolean(stepOf(one, saved));
    const goals = Object.values(saved?.records ?? {}).flatMap(({ bonus }) => bonus);
    const note = finished ? [`${one.name} 편을 끝까지 봤어요.`, `도전 목표 ${goals.length}개 가운데 ${goals.filter(({ done }) => done).length}개를 이뤘어요.`]
      : [going ? `이어서 할 곳: ${placeOf(one, saved)}` : one.note];
    if (!one.save.available()) note.push(NO_STORAGE);
    showTitle({
      heading: `${one.name} 편`,
      note: note.join('\n'),
      art: portrait(one),
      items: [
        ...(going ? [{ label: '이어서 하기', primary: true, run: () => begin(one, saved) }] : []),
        {
          label: going || finished ? '처음부터' : '시작하기',
          primary: !going,
          sure: going ? '하던 진행을 지우고 처음부터' : '',
          run: () => begin(one, { step: one.steps[0].id, battle: null, records: {}, roster: {} }),
        },
        { label: '불러오기', disabled: !SLOTS.some((slot) => one.save.load(slot)), run: () => showLoad(one, () => menu.dialog.close()) },
        { label: '뒤로', run: showBooks },
      ],
    });
  }

  // ---- 메뉴, 저장, 불러오기

  function showMenu(heading, text, items) {
    menu.title.textContent = heading;
    menu.text.textContent = text;
    showChoices(menu.choices, items);
    if (!menu.dialog.open) menu.dialog.showModal();
  }

  // 하던 이야기나 전투를 화면에서 치운다. 진행은 자동 저장에 남아 있다.
  function leave() {
    menu.dialog.close();
    story.leave();
    battle.leave();
  }

  function openMenu(text = '') {
    const able = book.save.available();
    showMenu('메뉴', able ? text : NO_STORAGE, [
      { label: '저장하기', disabled: !able, run: showSave },
      { label: '불러오기', disabled: !SLOTS.some((slot) => book.save.load(slot)), run: () => showLoad(book, () => openMenu()) },
      { label: '처음 화면으로', run: () => { leave(); showHome(); } },
      { label: '닫기', primary: true, run: () => menu.dialog.close() },
    ]);
  }

  const slotItem = (one, slot) => {
    const saved = one.save.load(slot);
    return { saved, label: `${slot}. ${saved ? placeOf(one, saved) : '비어 있음'}`, detail: saved ? savedTime.format(saved.savedAt) : '' };
  };

  function showSave() {
    const { save } = book;
    showMenu('저장하기', '이야기는 그 장면의 처음부터, 전투는 마지막으로 행동을 마친 때부터 이어져요.', [
      ...SLOTS.map((slot) => {
        const { saved, ...item } = slotItem(book, slot);
        return {
          ...item,
          sure: saved ? `${slot}번에 덮어쓰기` : '',
          // 자동 저장에는 행동을 마친 때의 모습이 들어 있다.
          run: () => openMenu(save.store(save.load(), slot) ? `${slot}번에 저장했어요.` : '저장하지 못했어요. 브라우저의 저장 공간을 확인해 주세요.'),
        };
      }),
      { label: '뒤로', run: () => openMenu() },
    ]);
  }

  function showLoad(one, back) {
    const going = Boolean(stepOf(one, latest(one)));
    showMenu('불러오기', '', [
      ...SLOTS.map((slot) => {
        const { saved, ...item } = slotItem(one, slot);
        return {
          ...item,
          disabled: !saved,
          sure: going ? `하던 진행을 지우고 ${slot}번 불러오기` : '',
          run: () => { leave(); begin(one, saved); },
        };
      }),
      { label: '뒤로', run: back },
    ]);
  }

  fillArt(title.scene, 'scene:camp', 96, 1);
  installer.onChange = () => { if (atHome) showHome(); };
  showHome();
}
