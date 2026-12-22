import { fillArt, portraitName } from './art/index.js';
import { describeReport } from './battle/events.js';
import { EXP } from './battle/growth.js';
import { withGuests } from './battle/muster.js';
import { createUnit } from './battle/state.js';
import { createCollection, finalRoster, strongest } from './collection.js';
import { SLOTS, catchUp, createSave, isWon } from './save.js';
import { createBattleScreen } from './ui/battle-screen.js';
import { showChoices } from './ui/choices.js';
import { createMusterScreen } from './ui/muster-screen.js';
import { makeCard } from './ui/officer-card.js';
import { createStoryScreen } from './ui/story-screen.js';

const NO_STORAGE = '이 브라우저에서는 진행이 저장되지 않아요. 창을 닫으면 처음부터 시작해요.';
const NEW_VERSION = '새 판이 나왔어요. 바꿔도 진행과 레벨은 그대로 이어져요.';
const savedTime = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });

// 처음 화면에서 열전을 고르고, 정해진 순서대로 이야기와 전투를 잇는다.
export function startApp({ chronicles, officers, people, elements, storage, installer, updater }) {
  const { body, title, menu } = elements;
  const story = createStoryScreen({ people, elements: elements.story, onMenu: () => openMenu() });
  const muster = createMusterScreen({ officers, elements: elements.muster, onMenu: () => openMenu() });
  const battle = createBattleScreen({ officers, story, elements: elements.battle, onMenu: () => openMenu() });

  // 고른 열전과 그 진행. 저장할 수 없는 브라우저에서는 books에만 남는다.
  const books = chronicles.filter(({ steps }) => steps)
    .map((chronicle) => ({ ...chronicle, save: createSave(storage, chronicle.saveKey), progress: null }));
  let book = null;

  // 예전 판에서 끝까지 본 열전의 주인공도 얻는다.
  const collection = createCollection(storage, books.map(({ id }) => id));
  for (const { save, ...one } of books) {
    for (const slot of [undefined, ...SLOTS]) {
      const saved = save.load(slot);
      if (saved?.step === 'end') collection.add(finalRoster(one, officers, saved.roster));
    }
  }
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
      const { records } = book.progress;
      if (step.battle) {
        // 하던 전투를 이어서 할 때는 그 전투를 시작할 때의 내 장수를 그대로 쓴다.
        if (!book.progress.battle) keep({ owned: collection.all() });
        const { owned = {} } = book.progress;
        const data = withGuests(step.battle, officers, owned);
        const learn = (roster) => {
          collection.grow(roster);
          return { battle: null, roster: { ...book.progress.roster, ...roster } };
        };
        const { roster, ...report } = await battle.play(data, {
          saved: book.progress.battle,
          roster: strongest(book.progress.roster, owned),
          onOpen: () => showScreen('battle'),
          choose: (before) => {
            showScreen('muster');
            return muster.pick(data, strongest(book.progress.roster, owned), owned, before);
          },
          onSave: (state) => keep({ battle: state }),
          onLose: (gained) => keep(learn(gained)),
        });
        book.progress = { ...book.progress, ...learn(roster), records: { ...records, [step.id]: report } };
      } else {
        showScreen('story');
        const { lines } = step;
        await story.play(typeof lines === 'function' ? lines(records, summary(book, records)) : lines);
      }
    }
    keep({ step: 'end' });
    collection.add(finalRoster(book, officers, book.progress.roster));
    showBook(book);
  }

  function begin(one, from) {
    book = one;
    book.progress = from;
    run();
  }

  // 진행은 저절로 저장되므로 새로고침해도 이어진다. 저장할 수 없는 브라우저에서만 한 번 더 묻는다.
  const refresh = (able) => ({
    label: updater.ready() ? '새 판으로 바꾸기' : '새로고침',
    sure: able ? '' : '진행이 사라져요. 그래도 새로고침',
    run: updater.reload,
  });

  // ---- 처음 화면

  // cards: 보여 줄 장수 카드
  function showTitle({ home = false, heading, note = '', art = '', cards = [], items }) {
    showScreen('title');
    atHome = home;
    title.heading.textContent = heading;
    title.note.textContent = note;
    title.art.hidden = !art;
    if (art) fillArt(title.art, art, title.art.clientWidth);
    title.officers.hidden = !cards.length;
    title.officers.replaceChildren(...cards);
    showChoices(title.choices, items);
    title.heading.closest('section').scrollTop = 0;
  }

  function showHome() {
    // 하던 열전이 여럿이면 가장 최근에 한 것을 잇는다.
    const [going] = books.filter((one) => stepOf(one, latest(one)))
      .sort((a, b) => (latest(b).savedAt ?? 0) - (latest(a).savedAt ?? 0));
    const count = Object.keys(collection.all()).length;
    showTitle({
      home: true,
      heading: '세계사 열전',
      note: [
        going ? `${going.name} 편 · ${placeOf(going, latest(going))}` : '역사 속 인물의 삶을 따라가는 이야기',
        ...(updater.ready() ? [NEW_VERSION] : []),
      ].join('\n'),
      items: [
        ...(going ? [{ label: '이어서 하기', primary: true, run: () => begin(going, latest(going)) }] : []),
        { label: '열전 선택', primary: !going, run: showBooks },
        ...(count ? [{ label: `내 장수 ${count}명`, run: showOfficers }] : []),
        ...(installer.ready() ? [{ label: '앱으로 설치', run: installer.install }] : []),
        refresh(!going || going.save.available()),
      ],
    });
  }

  function showOfficers() {
    const owned = collection.all();
    showTitle({
      heading: '내 장수',
      note: '열전을 끝까지 보면 그 주인공을 얻어요. 어느 열전의 전투에든 선택 장수로 데려갈 수 있어요.',
      cards: Object.keys(owned).filter((officer) => officers[officer])
        .map((officer) => makeCard('div', createUnit({ officer, side: people[officer].side, level: 1 }, officers, owned), `경험치\n${owned[officer].exp}/${EXP.level}`)),
      items: [{ label: '뒤로', run: showHome }],
    });
  }

  function showBooks() {
    showTitle({
      heading: '열전 선택',
      items: [
        ...chronicles.map((one) => ({
          label: one.name,
          tag: one.years,
          detail: [`시대: ${one.era}`, `배경: ${one.place}`, one.steps ? one.about : '준비 중'],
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
    const note = finished ? [`${one.name} 편을 끝까지 봤어요.`, `도전 목표 ${goals.length}개 가운데 ${goals.filter(({ done }) => done).length}개를 이뤘어요.`,
      `얻은 장수: ${one.name} · 레벨 ${collection.all()[one.id].level}`]
      : [`${one.years}`, `시대: ${one.era}`, `배경: ${one.place}`, '', going ? `이어서 할 곳: ${placeOf(one, saved)}` : one.note];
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
    showMenu('메뉴', able ? text || (updater.ready() ? NEW_VERSION : '') : NO_STORAGE, [
      { label: '저장하기', disabled: !able, run: showSave },
      { label: '불러오기', disabled: !SLOTS.some((slot) => book.save.load(slot)), run: () => showLoad(book, () => openMenu()) },
      { label: '처음 화면으로', run: () => { leave(); showHome(); } },
      refresh(able),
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
  updater.onChange = () => {
    body.dataset.update = 'ready';
    if (atHome) showHome();
  };
  showHome();
}
