import { fields } from './render/fields.js';
import { interlude, needsInterlude } from './interlude.js';
import { victoryHistory } from './history-outcome.js';
import { battleScore } from './battle-score.js';
import { afterBattle } from './aftermath.js';
import { openResult, showResultContent } from './ui/result.js';
import { corps } from './battle/corps.js';
import { stages, groups, trainingBattle } from './battle/training.js';
import { TYPES } from './battle/rules.js';
import { installMobileBack } from './ui/mobile-back.js';
import { paintDusk } from './art/dusk.js';
import { createLibrary, overview } from './ui/library.js';
import { reviewArchive } from './review.js';
import { lifeRecord } from './ui/life-record.js';
import { openReview } from './ui/review.js';
import { createContemporaries } from './ui/contemporaries.js';
import { createConnections } from './ui/viewpoints.js';
import { viewpointFor, viewsForBook } from './viewpoints.js';
import { showEvents } from './ui/event-browser.js';
import { createVault, dailyBackup } from './backup.js';
import { backupMenu } from './ui/backup-menu.js';
import { fillArt, portraitName } from './art/index.js';
import { describeReport } from './battle/events.js';
import { asMine, joinedRoster, lineupForSave, withGuests } from './battle/muster.js';
import { campaignProgress, originalLevels } from '../data/campaigns/levels-after-reenactments.js';
import { lifeLabel, assumptionLabel, eventInfo } from './history-time.js';
import { appearances, createAlbum, listAlbum, listTold, tales } from './album.js';
import { createCollection } from './collection.js';
import { SLOTS, bestRecords, catchUp, createSave, isWon, ownedParty, retrySnapshot } from './save.js';
import { skipShelf } from './shelf.js';
import { createBattleScreen } from './ui/battle-screen.js';
import { regionOf, showRegion, showYears, showWorld, yearButton } from './ui/atlas.js';
import { showChoices } from './ui/choices.js';
import { createMusterScreen } from './ui/muster-screen.js';
import { openPortraits, FILTERS, findPeople, albumCards, drawWhenSeen, showBiography, showProfile } from './ui/album-screen.js';
import { openGrowthGuide } from './ui/growth-guide.js';
import { openCorpsGuide } from './ui/corps-guide.js';
import { createStoryScreen } from './ui/story-screen.js';

const NO_STORAGE = '이 브라우저에서는 진행이 저장되지 않아요. 창을 닫으면 처음부터 시작해요.';
const NEW_VERSION = '새 판이 나왔어요. 바꿔도 진행과 레벨은 그대로 이어져요.';
const savedTime = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });

// 처음 화면에서 열전을 고르고, 정해진 순서대로 이야기와 전투를 잇는다.
export function startApp({ chronicles, officers, people, bios, elements, storage: raw, installer, updater, sound }) {
  const { body, title, menu, profile } = elements;
  const warning = document.createElement('button');
  warning.id = 'save-warning';
  warning.hidden = true;
  warning.textContent = '저장 실패 · 창을 닫기 전에 백업하기';
  body.append(warning);
  const vault = createVault(raw, chronicles, (count, conflict) => {
    warning.hidden = !count && !conflict;
    warning.textContent = conflict ? '다른 창에서 기록 변경 · 저장 관리' : '저장 실패 · 창을 닫기 전에 백업하기';
  });
  const { storage } = vault;
  try { vault.recover(); } catch {
    menu.title.textContent = '복구 대기 중';
    menu.text.textContent = '저장 공간과 사이트 권한을 확인하고 다시 열어 주세요. 사이트 데이터는 지우지 마세요.';
    showChoices(menu.choices, [{ label: '다시 열기', run: updater.reload }]);
    menu.dialog.addEventListener('cancel', e => e.preventDefault());
    menu.dialog.showModal();
    return;
  }
  window.addEventListener('storage', e => {
    if (raw && e.storageArea === raw) vault.externalChange(e);
  });
  const backups = backupMenu(vault, showMenu, () => menu.dialog.close(), updater.reload, dailyBackup(vault));
  warning.onclick = () => backups();
  window.addEventListener('beforeunload', e => {
    if (vault.dirty()) { e.preventDefault(); e.returnValue = true; }
  });
  const story = createStoryScreen({ people, elements: elements.story, onMenu: () => openMenu(), onView: currentView, onCompare: (one,step)=>compareTime(one,step) });
  const muster = createMusterScreen({
    officers, elements: elements.muster, onMenu: () => openMenu(),
    onBiography: unit => showBiography(profile, unit, bios),
  });
  const battle = createBattleScreen({ officers, story, sound, elements: elements.battle, onMenu: () => openMenu() });

  // 고른 열전과 그 진행. 저장할 수 없는 브라우저에서는 books에만 남는다.
  const books = chronicles.filter(({ steps }) => steps)
    .map((chronicle) => ({
      ...chronicle,
      save: createSave(storage, chronicle.saveKey),
      progress: null,
      // 끝낸 열전에서 전투만 골라 다시 하는 곳. 하던 전투와 전투마다 가장 잘한 기록을 따로 저장한다.
      free: { ...chronicle, steps: [...chronicle.steps.filter(s=>s.battle).map(step =>
        step.battle.formerUnits ? { ...step, battle: originalLevels(chronicle, step.battle) } : step), ...(chronicle.exercises ?? [])],
        isFree: true, save: createSave(storage, `${chronicle.saveKey}-free`), progress: null },
    }));
  let book = null;

  // 예전 판에서 끝까지 본 열전의 주인공도 얻는다.
  const collection = createCollection(storage, books.map(({ id }) => id));
  const freeOf = ({ free }) => free.save.load() ?? free.progress ?? { step: 'list', battle: null, roster: {}, records: {} };
  const remember = ({ id }, records) => {
    const one = books.find((each) => each.id === id);
    const now = freeOf(one);
    const next = { ...now, records: bestRecords(now.records, records) };
    if (JSON.stringify(next) === JSON.stringify(now)) return;
    one.free.progress = next;
    one.free.save.store(next);
  };
  const album = createAlbum(storage);
  for (const { save, ...one } of books) {
    for (const slot of [undefined, ...SLOTS]) {
      const saved = save.load(slot);
      if (saved) album.recall(one, officers, saved);
      if (saved?.step === 'end') {
        collection.add(one.id);
        remember(one, saved.records);
      }
    }
  }
  // 끝까지 본 열전의 이야기는 모두 읽은 것으로 본다.
  const recruited = collection.all();
  for (const one of books) if (recruited[one.id]) album.hear(one, one.steps);
  let atHome = false; // 처음 화면이 보이는 중인지

  const portrait = ({ id, side }) => portraitName({ officer: id, side });
  const stepOf = ({ steps }, saved) => steps.find(({ id }) => id === saved?.step);
  const placeOf = (one, saved) => {
    const name = stepOf(one, saved)?.name ?? (saved.step === 'end' ? '열전 완료' : '처음');
    if (saved.battle) return name + ' ' + saved.battle.turn + '턴';
    return saved.aftermath && saved.aftermath === saved.step ? name + ' · 전투 뒤' : name;
  };
  // 저장을 연다. 따로 모아 둔 차례에서 멈춘 저장이면 다음 차례로 옮긴다.
  const read = (one, slot) => skipShelf(one.save.load(slot), one);
  const latest = (one) => catchUp(read(one) ?? one.progress, one.steps);
  const compareTime = createContemporaries(books);
  const connections = { ...createConnections(books,people,one=>reviewArchive(one,latest(one))), compareTime };
  function currentView(event,one) {
    connections.open(event,one,{label:'현재 진행',chapters:reviewArchive(one,one.progress)});
  }
  const summary = ({ steps }, records = {}) =>
    steps.filter(({ id, battle: data }) => data && records[id]).map(({ id, battle: data }) => describeReport(data, records[id]));
  const showScreen = (name) => {
    body.dataset.screen = name;
    atHome = false;
  };

  const keep = (change) => {
    book.progress = { ...book.progress, ...change };
    book.save.store(book.progress);
  };

  // 전투 하나를 이길 때까지 한다. heroIsMine: 그 열전의 주인공이 내 장수인지
  async function fight(step, battleData, heroIsMine) {
    // 하던 전투를 이어서 할 때는 그 전투를 시작할 때의 내 장수를 그대로 쓴다.
    const { records } = book.progress;
    const owned = collection.all();
    const data = withGuests(lineupForSave(battleData, book.progress.battle), officers, book.progress.battle && book.progress.mine || owned);
    const hero = heroIsMine && book.id;
    const mine = retrySnapshot(book.progress, data, hero, owned);
    keep({ mine });
    // 내 장수의 레벨은 따로 모으고, 나머지 장수의 레벨은 그 열전의 진행에 남긴다.
    const mineIn = (roster) => ownedParty(data, hero, roster);
    const joined = joinedRoster(data, officers, book.progress.roster);
    if (heroIsMine) delete joined[book.id];
    const grown = { ...joined, ...mineIn(mine) };
    const learn = (roster) => {
      const own = mineIn(roster);
      collection.grow(own);
      album.grow(roster);
      return { battle: null, mine: { ...book.progress.mine, ...own },
        roster: { ...joined, ...book.progress.roster, ...Object.fromEntries(Object.entries(roster).filter(([id]) => !own[id])) } };
    };
    const backdrop = fields[book.id]?.[step.id];
    const mission = {...data, backdrop, campaign:book.id, chapter:step.id};
    mission.score = battleScore(book, mission);
    await battle.play(mission, {
      saved: book.progress.battle,
      roster: grown,
      onOpen: (state) => {
        showScreen('battle');
        album.meet(step.id, state, book.id);
      },
      choose: (before, currentRoster) => {
        // 이어하던 판이 끝난 뒤에만 통행 개편을 적용한다. 초빙 명단과 누적 성장은 유지한다.
        const current=step.battle;
        if (current.retryVersion === (mission.fieldVersion ?? 0)) {
          const next=book.isFree ? asMine(current,book.id)
            : book.progress.levelPlan==='original' ? originalLevels(book,current) : current;
          Object.assign(mission,withGuests(next,officers,book.progress.mine));
        }
        showScreen('muster');
        return muster.pick(mission, currentRoster, book.progress.mine, before, eventInfo(book,step));
      },
      // 이동을 취소할 수 있는 동안에도 수동 칸에는 이 창에서 마지막으로 마친 행동까지만 저장한다.
      onSave: (state) => keep({ battle: structuredClone(state) }),
      onLose: (gained) => keep(learn(gained)),
      onWin: ({ roster, ...report }) => {
        const won = book.isFree ? bestRecords(records, { [step.id]: report }) : { ...records, [step.id]: report };
        keep({ ...learn(roster), records: won, ...(book.isFree && { step: 'list', roster: {} }) });
        return victoryHistory(book,step,report);
      },
    });
  }

  async function playAftermath(step, at) {
    const scene = afterBattle(book, step, book.progress.records?.[step.id]);
    if (!scene) return;
    // 여기에서 나갔다면 결과창과 보상을 반복하지 않고 이 장면 처음부터 읽는다.
    if (book.progress.aftermath !== step.id) keep({ aftermath: step.id });
    showScreen('story');
    await story.play(scene.lines, { book, at, chapter: scene.chapter, aftermath: true });
  }

  async function run(resume) {
    if (resume) await fight(resume, resume.battle, book.progress.again);
    const { steps } = book;
    let at = Math.max(0, steps.findIndex(({ id }) => id === book.progress.step));
    let reviewed;
    // 결과창에서 닫았다가 이어 하면 승리 기록으로 읽기만 한다. 전투와 성장은 재실행하지 않는다.
    const saved = steps[at];
    if (saved?.id === book.progress.step && !book.progress.battle && isWon(book.progress,saved)) {
      const report = book.progress.records[saved.id];
      const history = victoryHistory(book,saved,report);
      if (history && book.progress.aftermath !== saved.id) {
        const result = elements.battle.result;
        showResultContent(result,saved.battle,{won:true,report,history});
        await new Promise(resolve => openResult(result,resolve));
      }
      if (history) reviewed = saved;
      await playAftermath(saved, at);
    }
    for (; at < steps.length; at += 1) {
      const step = steps[at];
      if (isWon(book.progress, step)) continue;
      keep(book.progress.step === step.id ? {} : { step: step.id, battle: null, introduced: null, aftermath: null });
      const { records } = book.progress;
      if (step.battle) {
        // 방금 결과창에서 제공한 기록은 다음 전투의 첫 대사로 반복하지 않는다.
        const bridge = interlude(book.id, steps[at - 1], step, reviewed === steps[at - 1] ? {} : records);
        if (bridge && needsInterlude(book.progress, step)) {
          showScreen('story');
          await story.play(bridge.lines, { book, at, chapter: bridge.chapter });
        }
        if (bridge && book.progress.introduced !== step.id) keep({ introduced: step.id });
        const old = lineupForSave(step.battle, book.progress.battle);
        const data = old === step.battle ? (bridge?.battle ?? step.battle) : old;
        await fight(step, book.progress.levelPlan === 'original' ? originalLevels(book,data) : data, book.progress.again);
        reviewed = step;
        await playAftermath(step, at);
      } else {
        showScreen('story');
        album.hear(book, [step]);
        const { lines } = step;
        await story.play(typeof lines === 'function' ? lines(records, summary(book, records)) : lines, { book, at, chapter: step.name || book.name + ' 편' });
      }
    }
    keep({ step: 'end', aftermath: null });
    collection.add(book.id);
    remember(book, book.progress.records);
    showBook(book);
  }

  // from.again: 이미 얻은 주인공으로 처음부터 다시 하는 중이다. 주인공이 내 장수로 싸우고 자란다.
  function begin(one, from) {
    book = one;
    book.progress = campaignProgress(one,from);
    const resume = from.battle && one.exercises?.find(step => step.id === from.step);
    if (resume) {
      showTitle({
        layout: 'book', heading: resume.name, art: portrait(one),
        note: '이 전투는 별도 재현으로 옮겼어요. 저장한 ' + from.battle.turn + '턴부터 마치거나 본편 이야기를 읽을 수 있어요.',
        items: [
          { label: '저장한 전투 이어하기', primary: true, run: () => run(resume) },
          { label: '본편 이야기로 이동', sure: '이 전투의 진행만 지우고 이야기로 이동', run: () => { keep({battle:null}); run(); } },
          { label: '뒤로', back: true, run: () => showBook(one) },
        ],
      });
      bookInfo.hidden = true;
      return;
    }
    run();
  }

  // 끝낸 열전의 전투 하나를 다시 한다. 졌던 전투를 다시 고르면 함께 싸운 장수의 레벨도 이어진다.
  async function beginFree(one, step, now) {
    book = one.free;
    book.progress = now;
    if (now.step !== step.id) keep({ step: step.id, battle: null, roster: {} });
    await fight(step, asMine(lineupForSave(step.battle, book.progress.battle), one.id), true);
    keep({ step: 'list', roster: {} });
    showFree(one, step.id);
  }

  // 진행은 저절로 저장되므로 새로고침해도 이어진다. 저장할 수 없는 브라우저에서만 한 번 더 묻는다.
  const refresh = (able) => ({
    label: updater.ready() ? '새 판으로 바꾸기' : '새로고침',
    sure: able && !vault.dirty() ? '' : '진행이 사라져요. 그래도 새로고침',
    run: updater.reload,
  });

  // ---- 처음 화면

  const library = createLibrary(raw, title);
  let stopEvents = ()=>{};
  const sky = new ResizeObserver(() => {
    if (title.scene.clientWidth) paintDusk(title.scene);
  });
  sky.observe(title.scene);
  let unwatch = () => {}; // 지난 카드의 초상화를 그만 살핀다

  let titleBack, menuBack;
  // 휴대폰 회전과 창 크기 변경 시 지도와 이름표를 함께 다시 배치한다.
  let redrawAtlas;
  const mapSize = new ResizeObserver(() => redrawAtlas?.());
  mapSize.observe(title.atlas.closest('section'));
  const bookInfo = document.createElement('div');
  bookInfo.className = 'book-info';
  title.heading.after(bookInfo);

  // cards: 보여 줄 장수 카드, broad: 넓게 펼칠지, views: 위에 나란히 놓는 보기 버튼 [{ label, on, run }], atlas: 지도나 연대표를 그리는 함수
  function showTitle({ home = false, layout = '', heading, note = '', art = '', cards = [], broad = false, views = [], atlas = null, items }) {
    stopEvents();
    stopEvents = ()=>{};
    showScreen('title');
    atHome = home;
    titleBack = items.find(item => item.back)?.run;
    library.clear(home ? 'home' : layout);
    bookInfo.hidden = layout !== 'book';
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
    redrawAtlas = atlas?.(title.atlas);
    if (atlas && title.atlas.querySelector('.world')) {
      let width = title.atlas.clientWidth, height = innerHeight;
      redrawAtlas = () => {
        if (!title.atlas.clientWidth || (width === title.atlas.clientWidth && height === innerHeight)) return;
        const focused = title.atlas.contains(document.activeElement) && document.activeElement.dataset.id;
        width = title.atlas.clientWidth;
        height = innerHeight;
        atlas(title.atlas);
        if (focused) title.atlas.querySelector('[data-id="'+CSS.escape(focused)+'"]')?.focus({preventScroll:true});
      };
    }
    title.officers.hidden = !cards.length;
    unwatch();
    title.officers.replaceChildren(...cards);
    unwatch = drawWhenSeen(title.officers);
    showChoices(title.choices, items);
    title.heading.closest('section').scrollTop = 0;
  }

  let trainingStage = null;
  const reports = new Map();
  let trainingGroup = 0;
  function showTraining(stage = stages[0]) {
    const tabs = document.createElement('div');
    tabs.className = 'training-groups';
    groups.forEach(([label],index) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.textContent = label;
      tab.setAttribute('aria-pressed', String(index === trainingGroup));
      tab.onclick = () => {
        trainingGroup = index;
        showTraining(stage);
        title.officers.querySelector('[aria-pressed=true]').focus();
      };
      tabs.append(tab);
    });
    showTitle({
      layout: 'training', heading: '병종 훈련장',
      note: stage.goal + '\n열전 저장과 성장에 영향이 없어요.',
      cards: [tabs], broad: true,
      views: stages.map(one => ({
        label: one.title, on: one === stage, run: () => showTraining(one),
      })),
      items: [
        ...groups[trainingGroup][1].map(type => {
          const c = corps[type];
          const troop = c ?? TYPES[type];
          const key = stage.title + type;
          return {
            label: troop.name + ' 출전', tag: '이동 ' + troop.move + ' · 사거리 ' + troop.range,
            art: c ? 'unit:' + c.side + ':' + c.type + ':general:own:land::' + c.id : 'unit:han:' + type + ':general:own:land',
            detail: [c && officers[c.officer].name + ' · 반격 ' + c.reply + ' · ' + c.names.slice(1).join(' → '), troop.trait ?? '기병에 강함 · 숲 비용 2 · 산 3', reports.get(key)].filter(Boolean),
            run: async () => {
              trainingStage = stage;
              const report = await battle.play(trainingBattle(stage, type), { onOpen: () => showScreen('battle') });
              reports.set(key, report);
              trainingStage = null;
              showTraining(stage);
            },
          };
        }),
        { label: '뒤로', back: true, run: showHome },
      ],
    });
  }

  function showHome() {
    // 하던 열전이 여럿이면 가장 최근에 한 것을 잇는다.
    const [going] = books.flatMap((one) => {
      const [story, free] = [latest(one), freeOf(one)];
      return [
        ...(stepOf(one, story) ? [{ one, saved: story, run: () => begin(one, story) }] : []),
        ...(stepOf(one.free, free) ? [{ one: one.free, saved: free, run: () => beginFree(one, stepOf(one.free, free), free) }] : []),
      ];
    }).sort((a, b) => (b.saved.savedAt ?? 0) - (a.saved.savedAt ?? 0));
    const owned = collection.all();
    showTitle({
      home: true,
      heading: '세계사 열전',
      note: [
        going ? `${going.one.name} 편 · ${placeOf(going.one, going.saved)}` : '역사 속 인물의 삶을 따라가는 이야기',
        ...(updater.ready() ? [NEW_VERSION] : []),
      ].join('\n'),
      items: [
        ...(going ? [{ label: '이어서 하기', primary: true, run: going.run }] : []),
        { label: '열전 선택', primary: !going, run: () => showBooks() },
        { label: '장수 도감', run: () => showAlbum() },
        ...(installer.ready() ? [{ label: '앱으로 설치', run: installer.install }] : []),
        { label: '저장 관리', run: backups },
        { label: '게임 방법', run: () => showMenu('게임 방법',
          [
            ['첫 열전 고르기', '열전 선택에서 인물을 고르세요. 짧은 이야기로 시작하려면 계백 편을 추천해요.'],
            ['동시대 세계', '열전 선택의 연대보기에서 같은 해 다른 지역의 사건을 읽거나 인물을 골라 비교해요. 생년을 모르면 활동 자료가 있는 시기만 사용해요.'],
            ['같은 사건, 다른 시선', '열전 선택의 사건 연표에서 서로 다른 입장을 비교해요. 해당 장면의 메뉴나 지도 · 연표에서도 살펴보고, 읽던 곳으로 돌아올 수 있어요.'],
            ['지난 장 복습', '열전 상세 화면이나 본편 메뉴에서 지난 장의 대화와 전투 기록을 다시 읽어요. 현재 장을 마치면 목록에 추가돼요.'],
            ['자율 복습', '지난 장 복습에서 저장과 종류를 고른 뒤 자율 복습을 누르세요. 한 번에 다섯 문제까지 풀고 근거를 확인해요. 답을 건너뛰거나 나가도 진행과 보상은 그대로예요.'],
            ['출전과 턴 진행', '출전할 장수를 골라 부대를 누르고, 이동할 칸과 행동을 선택하세요. 턴 종료를 누르면 적이 움직여요.'],
            ['휴대폰 뒤로가기', '휴대폰 뒤로가기로 열린 창을 닫거나 이전 대사로 돌아가요. 전투 중에는 선택을 취소하고, 첫 화면에서는 게임을 닫지 않아요.'],
            ['배속과 자동 선택', '배속 버튼으로 1·2·4배속을 바꿔요. 수동과 자동 전투 속도는 따로 기억해요. 전황에서 다음 부대 자동 선택을 켤 수 있어요. PC에서는 N으로 다음 부대, V로 배속을 바꿔요.'],
            ['자동 전투 대화', '자동 전투 중에는 대화가 3초마다 한 화면씩 넘어가요. 대화창에서 자동 넘김을 누르면 켜거나 끌 수 있고, 초 표시를 누르면 1~10초로 바꿀 수 있어요. 전황에서도 미리 설정할 수 있어요. 선택지는 직접 골라요.'],
            ['전투 음악', '전투 상단의 소리 설정에서 음악과 효과음을 따로 켜거나 끄고 음악 크기를 조절해요. 시대와 지역에 어울리는 창작곡을 골라 재생하며, 전투 중 대화가 열리면 음악이 작아져요.'],
            ['부대 레벨', '부대 왼쪽 아래 숫자가 현재 레벨이에요. 아군은 파란색, 적군은 붉은색으로 표시해요. 이름을 꺼도 레벨과 병력 막대는 계속 보여요.'],
            ['강과 다리 건너기', '짙은 물결의 깊은 강은 육군이 건널 수 없어요. 나무 다리는 이동력 1, 나룻배가 있는 나루터는 2가 들어요. 여울은 이동력 3에 방어력 20% 감소, 코끼리·대포·전차는 진입 불가예요.'],
            ['장수 성장과 영입', '장수는 합류한 뒤 전투 경험치로만 성장해요. 높은 레벨의 적과 싸우면 차이가 클수록 경험치를 더 받아요. 패배해도 경험치가 남아요. 열전을 끝내면 주인공을 내 장수로 얻어요.'],
          ],
          [{ label: '닫기', run: () => menu.dialog.close() }]) },
        refresh(!going || going.one.save.available()),
      ],
    });
    library.home(books, going, owned, one => {
      view = 'list';
      showBook(one, showHome);
    });
  }

  let places = null; // 장수마다 나오는 전투. 도감을 처음 열 때 모은다
  let told = null; // 이야기에만 나오는 사람마다 나오는 이야기

  function showAlbum(filter, prefs = { query: '', order: 'book' }) {
    places ??= appearances(books, officers);
    const owned = collection.all();
    told ??= tales(books, new Set(Object.keys(bios).filter((id) => !officers[id])));
    const list = [...listAlbum(album.all(), owned, places, books), ...listTold(album.heard(), told, people)];
    const pending = books.filter(book => !owned[book.id]).map(book => ({
      id: book.id, name: book.name, side: book.side, book, seen: [], pending: true,
    }));
    filter ??= list.length ? 'all' : 'pending';
    const tabs = [...FILTERS, ['pending', '미영입']];
    const some = id => id === 'pending' ? pending : list.filter(FILTERS.find(([key]) => id === key)[2]);
    const pool = some(filter);
    const panel = document.createElement('div');
    panel.className = 'album-tools';
    panel.innerHTML = `
      <div class="album-count"><strong></strong><span></span></div>
      <progress aria-label="주인공 영입 진행률"></progress>
      <p></p>
      <div class="album-search">
        <input type="search" aria-label="도감 검색" placeholder="이름 · 열전 · 병과 · 복식">
        <select aria-label="도감 정렬"><option value="book">열전순</option><option value="name">이름순</option></select>
        <button type="button">초기화</button>
      </div><output></output>`;
    const gallery=document.createElement('button');
    gallery.className='open-portraits';
    gallery.textContent='주인공 초상화';

    const guide=document.createElement('button');
    guide.className='open-corps';
    guide.textContent='특수 병종 20종';
    guide.setAttribute('aria-haspopup','dialog');
    guide.onclick=openCorpsGuide;
    const guides=document.createElement('div');
    guides.className='album-guides';
    const growth=document.createElement('button');
    growth.className='open-growth-guide';
    growth.textContent='병종 성장표';
    growth.setAttribute('aria-haspopup','dialog');
    growth.onclick=openGrowthGuide;
    guides.append(gallery,guide,growth);
    panel.append(guides);
    const el = key => panel.querySelector(key);
    const count = books.length - pending.length;
    el('strong').textContent = '주인공 영입  ' + count + ' / ' + books.length;
    el('span').textContent = '도감 등록 ' + list.length + '명';
    el('progress').max = books.length;
    el('progress').value = count;
    el('p').textContent = filter === 'pending' ? '주인공을 눌러 열전을 열어 보세요. 끝까지 진행하면 레벨 1로 영입해요.'
      : '금빛 테두리는 내 장수예요. 인물을 누르면 능력과 만난 기록을 볼 수 있어요.';
    const input = el('input'), sort = el('select');
    if (!['pending','told'].includes(filter)) sort.add(new Option('레벨 높은 순','level'));
    input.value = prefs.query;
    sort.value = prefs.order;
    if (!sort.value) sort.value = 'book';
    function open(one) {
      if (!one.pending) return showProfile(profile, one, officers, owned, bios, connections);
      const scroll = title.heading.closest('section').scrollTop;
      showBook(one.book, () => {
        showAlbum(filter, prefs);
        title.heading.closest('section').scrollTop = scroll;
      });
    }
    function render() {
      prefs.query = input.value;
      prefs.order = sort.value;
      const found = findPeople(pool, officers, prefs.query, prefs.order);
      const first=prefs.query.trim()?found.find(one=>books.some(book=>book.id===one.id)):null;
      gallery.onclick=()=>openPortraits(profile,books,bios,first?.id);
      el('output').textContent = found.length ? found.length + '명 표시 중' :
        input.value ? '검색 결과가 없어요.' : filter === 'pending' ? '모든 주인공을 영입했어요.' : '아직 이 분류에 등록된 인물이 없어요.';
      const cards = albumCards(found, { officers, books, open, grouped: sort.value === 'book' && filter !== 'pending' });
      unwatch();
      while (panel.nextSibling) panel.nextSibling.remove();
      title.officers.append(...cards);
      unwatch = drawWhenSeen(title.officers, 64);
    }
    input.oninput = sort.onchange = render;
    el('button').onclick = () => { input.value = ''; sort.value = 'book'; render(); input.focus(); };
    showTitle({
      layout: 'album', heading: '장수 도감', cards: [panel],
      views: tabs.map(([id,label]) => ({ label: (id === 'all' ? '등록 인물' : label) + '\n' + some(id).length + '명', on: id === filter, run: () => showAlbum(id,prefs) })),
      items: [{ label: '뒤로', back: true, run: showHome }],
    });
    render();
  }

  const reached = (record) => Boolean(record?.bonus.length) && record.bonus.every(({ done }) => done);
  // 전투마다 가장 잘한 기록으로 센 도전 목표
  function goalsOf({ id }) {
    const one = books.find((each) => each.id === id);
    const { records } = freeOf(one);
    const fights = one.free.steps.filter(({ battle: data }) => data);
    if (!fights.length) return '다른 열전에서 초빙해 키울 수 있어요.';
    return `도전 목표 ${fights.filter((step) => reached(records[step.id])).length}/${fights.length}`;
  }

  const yearsState = {scaled:true, spans:new Set(), expanded:new Set()};
  let view = 'list';
  let eventState = {query:'',period:'',mapped:false};

  // seen: 방금 보고 온 열전. 그 이름이 보이는 곳으로 되돌린다. region: 지도보기에서 확대해 볼 지역. 없으면 세계지도다.
  function showBooks(seen, region = seen && regionOf(chronicles.find(({ id }) => id === seen))) {
    const zoomed = view === 'map' && region;
    const open = (one) => showBook(books.find(({ id }) => id === one.id));
    const pick = (next) => () => {
      view = next;
      showBooks();
    };
    showTitle({
      layout: view === 'list' || view === 'events' ? 'library' : 'atlas',
      heading: '열전 선택',
      note: { map: zoomed ? `${region.name} · 인물의 연고지를 표시해요.` : '인물의 연고지 지도예요. 전장은 사건 연표에서 확인하세요.' }[view],
      views: [['list', '목록보기'], ['events','사건 연표'], ['map', '지도보기'], ['years', '연대보기']]
        .map(([id, label]) => ({ label, on: view === id, run: pick(id) })),
      atlas: { map: (root) => (zoomed ? showRegion(root, region, chronicles, open) : showWorld(root, chronicles, (one) => {
        showBooks(undefined, one);
        title.atlas.querySelector('button').focus({ preventScroll: true });
      })), years: (root) => showYears(root, chronicles, open, yearsState, seen, compareTime) }[view],
      items: [
        zoomed ? { label: '세계지도로', back: true, run: () => {
          showBooks();
          title.atlas.querySelector(`[data-id="${region.id}"]`).focus({ preventScroll: true });
        } } : { label: '뒤로', back: true, run: showHome },
      ],
    });
    let back;
    if (view === 'list') {
      const owned = collection.all();
      const rows = books.map(one => overview(one, latest(one), owned[one.id]));
      back = library.list(rows, open, seen, query=>{
        eventState = {query,period:'',mapped:false};
        pick('events')();
      });
    } else if (view === 'events') {
      const cache = new Map();
      const archive = one => {
        if (!cache.has(one.id)) cache.set(one.id,reviewArchive(one,latest(one)));
        return cache.get(one.id);
      };
      stopEvents = showEvents(library.root,books,eventState,open,archive,people,connections);
    } else if (seen && view==='years') back = yearButton(title.atlas,seen,yearsState);
    else if (seen) back = title.atlas.querySelector(`[data-id="${seen}"]`);
    if (view === 'years' && back && yearsState.offset != null) {
      const y = Math.max(71, Math.min(yearsState.offset, innerHeight-back.offsetHeight-6));
      title.atlas.closest('#title').scrollTop += back.getBoundingClientRect().top - y;
      delete yearsState.offset;
    } else back?.scrollIntoView({ block: 'center', inline: 'nearest' });
    back?.focus({ preventScroll: true });
  }

  function reviewItem(one, progress, slots) {
    // 저장 칸 사이에서 전적이나 열람 범위를 합치지 않는다. 본편 메뉴는 지금 진행하는 회차만 보여 준다.
    const sources = [{ label:slots ? '자동 저장' : '현재 진행', saved:progress }, ...(slots ?? [])];
    const archives = sources.map(({label,saved}) => ({
      label, chapters:reviewArchive(one,saved)
    })).filter(a=>a.chapters.length);
    return archives.length ? [{
      label:'지난 장 복습',
      run:() => openReview(one,archives,people,null,{connections})
    }] : [];
  }

  function showBook(one, back = () => showBooks(one.id)) {
    const saved = latest(one);
    const slots = SLOTS.map(slot=>({ label:'저장 '+slot, saved:one.save.load(slot) })).filter(item=>item.saved);
    const going = Boolean(stepOf(one, saved));
    const mine = collection.all()[one.id];
    const { status, count, total } = overview(one, saved, mine);
    bookInfo.innerHTML = '<span></span><div class="book-meter"><b></b><span></span><progress aria-label="전투 진행률"></progress></div>';
    bookInfo.firstChild.textContent = [lifeLabel(one), assumptionLabel(one), [one.era,one.place].filter(Boolean).join(' · ')].filter(Boolean).join('\n');
    const meter = bookInfo.querySelector('progress');
    meter.hidden = !total;
    meter.max = total || 1;
    meter.value = count;
    bookInfo.querySelector('b').textContent = status;
    meter.previousElementSibling.textContent = total ? '전투 ' + count + ' / ' + total : '이야기 전용';
    const note = mine ? [goalsOf(one), '내 장수 · ' + one.name + ' 레벨 ' + mine.level] : [one.note];
    if (going) note.push('이어서 할 곳 · ' + placeOf(one, saved));
    if (!one.save.available()) note.push(NO_STORAGE);
    showTitle({
      layout: 'book',
      heading: `${one.name} 편`,
      note: note.join('\n'),
      art: portrait(one),
      items: [
        ...(going ? [{ label: '이어서 하기', primary: true, run: () => begin(one, saved) }] : []),
        ...[lifeRecord(one,mine,connections)].filter(Boolean),
        ...viewsForBook(one).map(event=>({
          label:event.title+' · 다른 시선', run:()=>connections.open(event,one)
        })),
        ...reviewItem(one,saved,slots),
        ...(mine && one.free.steps.length ? [{ label: !total ? '가상 전투 골라 하기' : '전투 골라 하기', detail: [!total ? '실제 참전 기록과 구분한 가상 전투입니다.' : one.exercises ? '본편 전투와 별도 재현을 따로 고를 수 있어요.' : '원하는 전투를 다시 하며 내 장수를 키워요.'], primary: !going, run: () => showFree(one) }] : []),
        {
          label: going || mine ? '처음부터' : '시작하기',
          detail: mine ? ['내 장수로 이야기부터 다시 해요.'] : [],
          primary: !going && (!mine || !one.free.steps.length),
          context: one.name + ' 편 · ' + (going ? placeOf(one, saved) : ''),
          sure: going ? '하던 진행을 지우고 처음부터' : '',
          run: () => begin(one, { step: one.steps[0].id, battle: null, records: {}, roster: {}, ...(mine && { again: true }) }),
        },
        { label: '동시대 세계', run: () => compareTime(one) },
        { label: '불러오기', disabled: !slots.length, run: () => showLoad(one, going, () => menu.dialog.close()) },
        { label: '뒤로', back: true, run: back },
      ],
    });
  }

  // 끝낸 열전의 전투 목록. seen: 방금 하고 온 전투
  function showFree(one, seen) {
    const now = freeOf(one);
    const mine = collection.all()[one.id];
    const fights = one.free.steps.filter(({ battle: data }) => data);
    showTitle({
      layout: 'replay',
      heading: `${one.name} 편 · 전투 골라 하기`,
      note: `내 장수: ${one.name} · 레벨 ${mine.level}\n높은 레벨의 적과 싸울수록 경험치를 더 받아요. 져도 경험치는 남아요.`,
      items: [
        ...fights.map((step, index) => {
          const paused = now.step === step.id;
          const data = lineupForSave(step.battle, paused ? now.battle : null);
          const [ours] = data.sides;
          const levels = data.units.filter(({ side }) => side !== ours).map(({ officer, level }) => level ?? officers[officer].level ?? 1);
          const [low, high] = [Math.min(...levels), Math.max(...levels)];
          return {
            label: `${index + 1}. ${step.name}`,
            tag: `적 레벨 ${low === high ? low : `${low}~${high}`}`,
            detail: [paused ? `하던 전투${now.battle ? ` · ${now.battle.turn}턴` : ''}` : `${reached(now.records[step.id]) ? '✓ ' : ''}${data.goal.split(' · ').find((part) => part.startsWith('도전')) ?? ''}`],
            primary: paused,
            context: one.name + ' 편',
            sure: now.battle && !paused ? '하던 전투를 그만두고 이 전투 하기' : '',
            run: () => beginFree(one, step, now),
          };
        }),
        { label: '뒤로', back: true, run: () => showBook(one) },
      ],
    });
    const at = fights.findIndex(({ id }) => id === (seen ?? now.step));
    title.choices.children[at]?.scrollIntoView({ block: 'center' });
    title.choices.children[at]?.focus({ preventScroll: true });
  }

  // ---- 메뉴, 저장, 불러오기

  function showMenu(heading, text, items) {
    menuBack = items.find(item => item.back)?.run;
    menu.title.textContent = heading;
    const help = Array.isArray(text);
    menu.dialog.classList.toggle('guide',help);
    menu.dialog.querySelector('.guide-list')?.remove();
    menu.text.textContent = help ? '' : text;
    if (help) {
      const list = document.createElement('div');
      list.className = 'guide-list';
      for (const [name, description] of text) {
        const section = document.createElement('details');
        const title = document.createElement('summary');
        title.textContent = name;
        const body = document.createElement('p');
        body.textContent = description;
        section.open = !list.childElementCount;
        section.append(title,body);
        list.append(section);
        section.ontoggle = () => {
          if (section.open && section.offsetHeight > list.clientHeight)
            title.scrollIntoView({block:'start'});
          else if (section.open) section.scrollIntoView({block:'nearest'});
        };
      }
      menu.text.after(list);
    }
    showChoices(menu.choices, items);
    if (!menu.dialog.open) menu.dialog.showModal();
    menu.dialog.scrollTop = 0;
  }

  // 하던 이야기나 전투를 화면에서 치운다. 진행은 자동 저장에 남아 있다.
  function leave() {
    menu.dialog.close();
    story.leave();
    battle.leave();
  }

  function openMenu(text = '') {
    if (trainingStage) {
      showMenu('병종 훈련장', trainingStage.goal, [
        { label: '훈련 계속', back: true, run: () => menu.dialog.close() },
        { label: '훈련장으로', run: () => {
          leave();
          showTraining(trainingStage);
          trainingStage = null;
        } },
      ]);
      return;
    }
    const step = story.currentStep() ?? stepOf(book,book.progress);
    const view = viewpointFor(book,step);
    const able = book.save.available();
    const one = books.find(({ id }) => id === book.id);
    const message = [text, vault.dirty() ? '기기 저장에 실패했어요. 저장 관리에서 백업하세요.'
      : !able ? NO_STORAGE : updater.ready() ? NEW_VERSION : ''].filter(Boolean).join('\n');
    showMenu('메뉴', [book.name + ' 편 · ' + placeOf(book,book.progress), message].filter(Boolean).join('\n'), [
      ...(book.isFree ? [{ label: '전투 목록으로', run: () => { leave(); showFree(one); } }] : [
        ...(view ? [{label:view.title+' · 다른 시선',run:()=>currentView(view,book)}] : []),
        ...reviewItem(one,book.progress),
        { label:'동시대 세계', run:()=>compareTime(one,step) },
        { label: '저장하기', disabled: !able, run: showSave },
        { label: '불러오기', disabled: !SLOTS.some((slot) => book.save.load(slot)), run: () => showLoad(book, true, () => openMenu()) },
      ]),
      { label: '처음 화면으로', run: () => { leave(); showHome(); } },
      { label: '저장 관리', run: () => backups(() => openMenu()) },
      refresh(able),
      { label: '닫기', primary: true, run: () => menu.dialog.close() },
    ]);
  }

  const slotItem = (one, slot) => {
    const saved = read(one, slot);
    return { saved, context: one.name + ' 편', label: `${slot}. ${saved ? placeOf(one, saved) : '비어 있음'}`, detail: saved ? savedTime.format(saved.savedAt) : '' };
  };

  function showSave() {
    const { save } = book;
    showMenu('저장하기', book.name + ' 편 · ' + placeOf(book,book.progress) + '\n이야기는 그 장면의 처음부터, 전투는 마지막으로 행동을 마친 때부터 이어져요.', [
      ...SLOTS.map((slot) => {
        const { saved, ...item } = slotItem(book, slot);
        return {
          ...item,
          sure: saved ? `${slot}번에 덮어쓰기` : '',
          // 자동 저장에 실패한 경우에도 현재 창에 보관한 마지막 행동을 쓴다.
          run: () => openMenu(save.store(book.progress, slot) ? `${slot}번에 저장했어요.` : '저장하지 못했어요. 다른 창의 변경과 저장 공간을 확인해 주세요.'),
        };
      }),
      { label: '뒤로', back: true, run: () => openMenu() },
    ]);
  }

  function showLoad(one, going, back) {
    showMenu('불러오기', one.name + ' 편 · 불러올 기록을 선택하세요.', [
      ...SLOTS.map((slot) => {
        const { saved, ...item } = slotItem(one, slot);
        return {
          ...item,
          disabled: !saved,
          sure: going ? `하던 진행을 지우고 ${slot}번 불러오기` : '',
          run: () => { leave(); begin(one, saved); },
        };
      }),
      { label: '뒤로', back: true, run: back },
    ]);
  }

  // 기기에서 대화상자 닫기 요청을 먼저 보내는 경우에도 같은 단계로 돌아간다.
  menu.dialog.addEventListener('cancel', event => {
    if (menuBack) {
      event.preventDefault();
      menuBack();
    }
  });

  installMobileBack(window, () => {
    const modal = document.querySelector('#contemporaries[open]') ??
      document.querySelector('#related-review[open]') ?? document.querySelector('#viewpoints[open]') ??
      document.querySelector('#review[open]') ?? document.activeElement?.closest('dialog[open]') ??
      document.querySelector('#confirm-action[open]') ?? document.querySelector('dialog[open]');
    if (modal) {
      // 결과창의 닫기 금지와 하위 메뉴의 뒤로가기를 그대로 따른다.
      if (modal.dispatchEvent(new Event('cancel', { cancelable:true }))) modal.close();
      return;
    }
    if (story.isOpen()) {
      if (!story.back() && body.dataset.screen === 'story') {
        story.leave();
        showBook(book);
      }
      return;
    }
    if (body.dataset.screen === 'title') titleBack?.();
    else if (body.dataset.screen === 'muster') openMenu();
    else if (body.dataset.screen === 'battle') battle.back();
  });

  profile.close.addEventListener('click', () => profile.dialog.close());
  installer.onChange = () => { if (atHome) showHome(); };
  updater.onChange = () => {
    body.dataset.update = 'ready';
    if (atHome) showHome();
  };
  showHome();
}
