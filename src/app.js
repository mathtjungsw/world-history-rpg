import { fillArt, portraitName } from './art/index.js';
import { describeReport } from './battle/events.js';
import { guestsIn, withGuests } from './battle/muster.js';
import { appearances, createAlbum, listAlbum } from './album.js';
import { createCollection } from './collection.js';
import { SLOTS, catchUp, createSave, isWon } from './save.js';
import { createBattleScreen } from './ui/battle-screen.js';
import { showMap, showTimeline } from './ui/atlas.js';
import { showChoices } from './ui/choices.js';
import { createMusterScreen } from './ui/muster-screen.js';
import { FILTERS, albumCards, drawWhenSeen, showProfile } from './ui/album-screen.js';
import { createStoryScreen } from './ui/story-screen.js';

const NO_STORAGE = '이 브라우저에서는 진행이 저장되지 않아요. 창을 닫으면 처음부터 시작해요.';
const NEW_VERSION = '새 판이 나왔어요. 바꿔도 진행과 레벨은 그대로 이어져요.';
const savedTime = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });

// 처음 화면에서 열전을 고르고, 정해진 순서대로 이야기와 전투를 잇는다.
export function startApp({ chronicles, officers, people, elements, storage, installer, updater }) {
  const { body, title, menu, profile } = elements;
  const story = createStoryScreen({ people, elements: elements.story, onMenu: () => openMenu() });
  const muster = createMusterScreen({ officers, elements: elements.muster, onMenu: () => openMenu() });
  const battle = createBattleScreen({ officers, story, elements: elements.battle, onMenu: () => openMenu() });

  // 고른 열전과 그 진행. 저장할 수 없는 브라우저에서는 books에만 남는다.
  const books = chronicles.filter(({ steps }) => steps)
    .map((chronicle) => ({ ...chronicle, save: createSave(storage, chronicle.saveKey), progress: null }));
  let book = null;

  // 예전 판에서 끝까지 본 열전의 주인공도 얻는다.
  const collection = createCollection(storage, books.map(({ id }) => id));
  const album = createAlbum(storage);
  for (const { save, ...one } of books) {
    for (const slot of [undefined, ...SLOTS]) {
      const saved = save.load(slot);
      if (saved) album.recall(one, officers, saved);
      if (saved?.step === 'end') collection.add(one.id);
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
        if (!book.progress.battle || !book.progress.mine) keep({ mine: collection.all() });
        const { mine } = book.progress;
        const data = withGuests(step.battle, officers, mine);
        // 이 열전의 장수는 이 열전에서 키운 레벨로, 내 장수로 데려온 장수는 따로 키운 레벨로 싸운다.
        const grown = { ...book.progress.roster, ...guestsIn(data, mine) };
        const learn = (roster) => {
          const guests = guestsIn(data, roster);
          collection.grow(guests);
          album.grow(roster);
          return { battle: null, roster: { ...book.progress.roster, ...Object.fromEntries(Object.entries(roster).filter(([id]) => !guests[id])) } };
        };
        const { roster, ...report } = await battle.play(data, {
          saved: book.progress.battle,
          roster: grown,
          onOpen: (state) => {
            showScreen('battle');
            album.meet(step.id, state);
          },
          choose: (before) => {
            showScreen('muster');
            return muster.pick(data, grown, mine, before);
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
    collection.add(book.id);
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

  let unwatch = () => {}; // 지난 카드의 초상화를 그만 살핀다

  // cards: 보여 줄 장수 카드, broad: 넓게 펼칠지, views: 위에 나란히 놓는 보기 버튼 [{ label, on, run }], atlas: 지도나 연대표를 그리는 함수
  function showTitle({ home = false, heading, note = '', art = '', cards = [], broad = false, views = [], atlas = null, items }) {
    showScreen('title');
    atHome = home;
    title.heading.textContent = heading;
    title.note.textContent = note;
    title.art.hidden = !art;
    if (art) fillArt(title.art, art, title.art.clientWidth);
    title.views.hidden = !views.length;
    title.views.replaceChildren(...views.map(({ label, on, run }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.setAttribute('aria-pressed', String(on));
      button.addEventListener('click', () => {
        run();
        title.views.querySelector('[aria-pressed="true"]').focus();
      });
      return button;
    }));
    title.heading.parentElement.classList.toggle('broad', broad || Boolean(atlas));
    title.atlas.hidden = !atlas;
    title.atlas.replaceChildren();
    atlas?.(title.atlas);
    title.officers.hidden = !cards.length;
    unwatch();
    title.officers.replaceChildren(...cards);
    unwatch = drawWhenSeen(title.officers);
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
        { label: '열전 선택', primary: !going, run: () => showBooks() },
        { label: '장수 도감', tag: count ? `내 장수 ${count}명` : '', run: () => showAlbum() },
        ...(installer.ready() ? [{ label: '앱으로 설치', run: installer.install }] : []),
        refresh(!going || going.save.available()),
      ],
    });
  }

  let places = null; // 장수마다 나오는 전투. 도감을 처음 열 때 모은다

  function showAlbum(filter = 'all') {
    places ??= appearances(books, officers);
    const owned = collection.all();
    const list = listAlbum(album.all(), owned, places);
    const some = (id) => list.filter(FILTERS.find(([one]) => one === id)[2]);
    const shown = some(filter);
    showTitle({
      heading: '장수 도감',
      note: filter === 'owned' && list.length ? '열전을 끝까지 보면 그 주인공을 레벨 1로 얻어요. 다른 열전의 전투에 선택 장수로 데려가면 자라요.'
        : list.length ? '색이 있는 장수가 내 장수예요. 회색은 함께 싸워 봤거나 적으로 만난 장수예요. 누르면 자세히 볼 수 있어요.'
        : '아직 만난 장수가 없어요. 전투를 하면 우리 편으로 싸운 장수와 적으로 만난 장수가 여기에 모여요.',
      views: list.length ? FILTERS.map(([id, label]) => ({ label: `${label}\n${some(id).length}명`, on: id === filter, run: () => showAlbum(id) })) : [],
      broad: true,
      cards: albumCards(shown, { officers, books, open: (one) => showProfile(profile, one, officers, owned) }),
      items: [{ label: '뒤로', run: showHome }],
    });
  }

  let view = 'list'; // 열전을 고르는 방법: 목록, 지도, 연대표

  // seen: 방금 보고 온 열전. 그 이름이 보이는 곳으로 되돌린다.
  function showBooks(seen) {
    const open = (one) => showBook(books.find(({ id }) => id === one.id));
    const pick = (next) => () => {
      view = next;
      showBooks();
    };
    showTitle({
      heading: '열전 선택',
      note: { map: '이름을 누르면 자세히 볼 수 있어요.', years: '이름을 누르면 자세히 볼 수 있어요. 노란 줄의 길이가 산 햇수예요.' }[view],
      views: [['list', '목록보기'], ['map', '지도보기'], ['years', '연대보기']]
        .map(([id, label]) => ({ label, on: view === id, run: pick(id) })),
      atlas: { map: (root) => showMap(root, chronicles, open), years: (root) => showTimeline(root, chronicles, open) }[view],
      items: [
        ...(view === 'list' ? chronicles : []).map((one) => ({
          label: one.name,
          tag: one.years,
          detail: [`시대: ${one.era}`, `배경: ${one.place}`, one.steps ? one.about : '준비 중'],
          art: portrait(one),
          disabled: !one.steps,
          run: () => open(one),
        })),
        { label: '뒤로', run: showHome },
      ],
    });
    if (!seen) return;
    const back = view === 'list' ? title.choices.children[chronicles.findIndex(({ id }) => id === seen)] : title.atlas.querySelector(`[data-id="${seen}"]`);
    back?.scrollIntoView({ block: 'center', inline: 'nearest' });
    back?.focus({ preventScroll: true });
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
        { label: '뒤로', run: () => showBooks(one.id) },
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

  profile.close.addEventListener('click', () => profile.dialog.close());
  fillArt(title.scene, 'scene:camp', 96, 1);
  installer.onChange = () => { if (atHome) showHome(); };
  updater.onChange = () => {
    body.dataset.update = 'ready';
    if (atHome) showHome();
  };
  showHome();
}
