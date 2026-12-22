import { drawArt, portraitName } from './art/index.js';
import { describeReport } from './battle/events.js';
import { catchUp, createSave } from './save.js';
import { createBattleScreen } from './ui/battle-screen.js';
import { createStoryScreen } from './ui/story-screen.js';

// 처음 화면에서 시작해 정해진 순서대로 이야기와 전투를 잇는다.
export function startApp({ steps, officers, people, elements, storage }) {
  const { body, title } = elements;
  const save = createSave(storage);
  const story = createStoryScreen({ people, elements: elements.story });
  const battle = createBattleScreen({ officers, story, elements: elements.battle });
  let progress = null;

  const summary = (records = {}) =>
    steps.filter(({ id, battle: data }) => data && records[id]).map(({ id, battle: data }) => describeReport(data, records[id]));
  const showScreen = (name) => { body.dataset.screen = name; };

  async function run() {
    let at = Math.max(0, steps.findIndex(({ id }) => id === progress.step));
    for (; at < steps.length; at += 1) {
      const step = steps[at];
      if (progress.step !== step.id) progress = { ...progress, step: step.id, battle: null };
      save.store(progress);
      if (step.battle) {
        showScreen('battle');
        const { roster, ...report } = await battle.play(step.battle, {
          saved: progress.battle,
          roster: progress.roster,
          onSave: (state) => {
            progress = { ...progress, battle: state };
            save.store(progress);
          },
        });
        progress = { ...progress, battle: null, roster: { ...progress.roster, ...roster }, records: { ...progress.records, [step.id]: report } };
      } else {
        showScreen('story');
        const { lines } = step;
        await story.play(typeof lines === 'function' ? lines(progress.records, summary(progress.records)) : lines);
      }
    }
    progress = { ...progress, step: 'end' };
    save.store(progress);
    showTitle();
  }

  function begin(from) {
    progress = from;
    run();
  }

  function showTitle() {
    showScreen('title');
    const saved = catchUp(save.load() ?? progress, steps);
    const finished = saved?.step === 'end';
    const step = steps.find(({ id }) => id === saved?.step);
    const again = Boolean(step);

    title.note.textContent = finished
      ? ['유방 편을 끝까지 봤어요.', ...summary(saved.records)].join('\n')
      : step ? `이어서 할 곳: ${step.name}${saved.battle ? ` ${saved.battle.turn}턴` : ''}` : '기원전 207년, 진나라의 마지막 관문 앞에 선 패공 유방의 이야기';

    if (!save.available()) title.note.textContent += '\n이 브라우저에서는 진행이 저장되지 않아요. 창을 닫으면 처음부터 시작해요.';

    title.resume.hidden = !again;
    title.resume.onclick = () => begin(saved);
    title.fresh.classList.toggle('primary', !again);
    title.fresh.textContent = again || finished ? '처음부터' : '시작하기';
    title.fresh.onclick = () => {
      // 하던 이야기가 있으면 한 번 더 확인한다.
      if (again && title.fresh.dataset.sure !== 'yes') {
        title.fresh.dataset.sure = 'yes';
        title.fresh.textContent = '저장한 진행을 지우고 처음부터';
        return;
      }
      delete title.fresh.dataset.sure;
      begin({ step: steps[0].id, battle: null, records: {}, roster: {} });
    };
  }

  const ratio = window.devicePixelRatio || 1;
  const size = Math.round(title.art.clientWidth * ratio) || 192;
  title.art.width = size;
  title.art.height = size;
  drawArt(title.art.getContext('2d'), portraitName({ officer: 'liubang', side: 'han' }), 0, 0, size);
  title.scene.width = 96;
  title.scene.height = 96;
  drawArt(title.scene.getContext('2d'), 'scene:camp', 0, 0, 96);
  showTitle();
}
