import { viewpointFor } from '../viewpoints.js';
import { journey, timeNotes } from './journey.js';
import { voiceLabel, voiceNote } from './voice.js';
import { inquiryFor } from '../inquiry.js';
import { createInquiry } from './inquiry.js';
import { createTalkPlayer } from './auto-talk.js';
import { eventInfo } from '../history-time.js';
import { storyStepIndex } from '../interlude.js';
import { references } from '../../data/history/refs.js';
import { fillArt, portraitName, screenPixels, warmArt } from '../art/index.js';

const SCENE_SIZE = 384; // 배경 그림의 가로세로 픽셀. 화면에 맞춰 늘리는 일은 CSS가 한다.
const HAZE = 16;
const meaning = {
  기록: '문헌이나 자료가 전하는 내용을 옮겼어요. 읽기 쉽게 줄이거나 풀어 쓴 문장도 있어요.',
  해설: '사건의 배경이나 흐름을 이해하기 쉽게 정리했어요. 당사자가 남긴 말과 구분해 읽어 주세요.',
  이설: '자료마다 전하는 내용이 다르거나 평가가 갈리는 대목이에요.',
  전승: '후대에 전해진 설화나 일화예요. 실제로 일어났는지 확정하기 어려워요.',
  소설: '문학 작품에서 가져온 장면이에요. 실제 기록과 인물의 역할이나 사건 순서가 다를 수 있어요.',
  각색: '게임을 위해 만든 대사나 장면이에요. 인물이 실제로 남긴 말로 인용하지 마세요.',
  안내: '게임에서 할 일이나 진행 방법을 설명해요.',
};

// 대화 장면. 전투 중에는 맵 위에 겹쳐 보여 준다.
// 한 줄: { by, text, from: [종류, 편명], scene, choices: [{ text, reply: [줄...] }] }
export function createStoryScreen({ people, elements, onMenu, onView, onCompare }) {
  const { root, scene, haze, speaker, name, source, line, choices, next, skip, menu } = elements;
  let current = null;
  const inquiry = createInquiry(root);
  const page = root.querySelector('#story-page');
  const player = createTalkPlayer(skip, nextPage);
  const meter = root.querySelector('#story-progress');
  const size = root.querySelector('#text-size');
  const log = document.getElementById('story-log');
  const entries = log.querySelector('#log-lines');
  const heading = log.querySelector('#log-heading');
  const voice = document.createElement('button');
  voice.type = 'button';
  voice.id = 'voice';
  voice.setAttribute('aria-haspopup','dialog');
  source.after(voice);
  voice.onclick = event => {
    event.stopPropagation();
    const now = current?.lines[current.at];
    if (!now?.voice) return;
    heading.textContent = [people[now.by]?.name,now.voice[0]].filter(Boolean).join(' · ');
    entries.replaceChildren(voiceNote(now.voice,now.from[0]));
    log.showModal();
    entries.scrollTop = 0;
  };
  source.onclick = event => {
    event.stopPropagation();
    if (!current) return;
    const { book, lines, at } = current;
    const [kind, ...sourceNames] = lines[at].from;
    heading.textContent = kind + ' · 이 장면 읽는 법';
    const help = document.createElement('p');
    help.textContent = meaning[kind];
    entries.replaceChildren(help);
    if (sourceNames.length) {
      const origin = document.createElement('strong');
      origin.textContent = sourceNames.join(' · ');
      entries.append(origin);
    }
    const note = lines[at].voice;
    if (note) entries.append(voiceNote(note,kind));
    if (book) entries.append(...timeNotes(book,current.index));
    const reading = references[book?.id];
    if (reading && reading[1] !== current.moment?.source[1] && reading[1] !== note?.[3][1]) {
      const more = document.createElement('article');
      const label = document.createElement('strong');
      label.textContent = book.name + ' 편 입문 자료';
      const link = document.createElement('a');
      link.className = 'source-link';
      link.href = reading[1];
      link.textContent = reading[0] + ' ↗';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const info = document.createElement('p');
      info.textContent = '인물과 시대를 더 알아볼 수 있는 자료예요. 인터넷에 연결하면 새 창에서 열려요.';
      more.append(label, info, link);
      entries.append(more);
    }
    log.showModal();
    entries.scrollTop = 0;
  };
  const ribbon = document.createElement('button');
  ribbon.id = 'life-map';
  const seal = document.createElement('canvas');
  const caption = document.createElement('span');
  const action = document.createElement('b');
  action.textContent = '지도 · 연표 ›';
  ribbon.append(seal, caption, action);
  root.append(ribbon);
  ribbon.onclick = event => {
    event.stopPropagation();
    const {book, index} = current;
    heading.textContent = book.name + ' · 생애 연표';
    entries.replaceChildren(...journey(book, index));
    if (onCompare && !book.isFree) {
      const compare = document.createElement('button');
      compare.className = 'co-link';
      compare.textContent = '동시대 세계 · 다른 지역 인물 비교 ›';
      compare.onclick = ()=>onCompare(book,book.steps[index]);
      entries.prepend(compare);
    }
    const view = viewpointFor(book,book.steps[index]);
    if (view && onView) {
      const link = document.createElement('button');
      link.className = 'view-link';
      link.textContent = view.title+' · 다른 시선 보기 ›';
      link.onclick = ()=>onView(view,book);
      entries.prepend(link);
    }
    log.showModal();
    entries.scrollTop = 0;
  };
  const key = 'yeoljeon-story-large';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hasMore = () => page.scrollTop + page.clientHeight < page.scrollHeight - 2;
  function syncNext() {
    if (!current) return;
    const more = hasMore();
    next.hidden = !more && Boolean(current.lines[current.at].choices);
    next.textContent = more ? '더 보기' : '다음';
  }
  const observer = new ResizeObserver(syncNext);
  for (const part of [page, line, choices]) observer.observe(part);
  page.addEventListener('scroll', () => {
    syncNext();
    player.restart();
  });
  function setSize(large) {
    size.setAttribute('aria-pressed', String(large));
    root.classList.toggle('large', large);
    log.classList.toggle('large', large);
  }
  try { setSize(localStorage.getItem(key) === '1'); } catch { setSize(false); }
  size.onclick = event => {
    event.stopPropagation();
    const large = !root.classList.contains('large');
    setSize(large);
    player.restart();
    try { localStorage.setItem(key, large ? '1' : '0'); } catch { /* 이번 실행에만 적용 */ }
  };
  root.querySelector('#read-log').onclick = event => {
    event.stopPropagation();
    heading.textContent = '대화록';
    entries.replaceChildren(...current.history.map(({who, origin, text, context, kind}) => {
      const item = document.createElement('article');
      const heading = document.createElement('strong');
      heading.textContent = [who, origin].filter(Boolean).join(' · ');
      const body = document.createElement('p');
      body.textContent = text;
      item.append(heading, body);
      if (context) {
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = voiceLabel(context);
        details.append(summary,voiceNote(context,kind));
        item.append(details);
      }
      return item;
    }));
    log.showModal();
    entries.scrollTop = entries.scrollHeight;
  };
  function clearLog() {
    player.show(null);
    inquiry.set(null);
    warmArt([]);
    if (log.open) log.close();
    entries.replaceChildren();
  }
  const portraitOf = ({by,text,expression,portraitAge}) => {
    const mood=expression || (/[!！]$/.test((text??'').trim())?'resolve':'normal');
    const suffix=portraitAge || mood!=='normal' ? ':'+(portraitAge||'adult')+':'+mood : '';
    return portraitName({officer:by,side:people[by].side})+suffix;
  };

  // 다음 줄에서 바뀌는 배경과 초상화를 읽는 동안 미리 그려 둔다.
  function warmNext() {
    const wanted = [];
    for (const line of current.lines.slice(current.at + 1, current.at + 4)) {
      if (line.scene) wanted.push([`scene:${line.scene}`, SCENE_SIZE]);
      if (people[line.by]) wanted.push([portraitOf(line), screenPixels(speaker.clientWidth || 100)]);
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

  function show(previousScene) {
    const now = current.lines[current.at];
    if (now.scene || previousScene) {
      fillArt(scene, `scene:${now.scene || previousScene}`, SCENE_SIZE, 1);
      spread();
    }
    if (now.scene && !reduce.matches && !root.classList.contains('overlay')) {
      scene.animate([{opacity:.45},{opacity:1}], {duration:320, easing:'ease-out'});
    }
    const person = people[now.by];
    const {book, chapterIndex, at, lines} = current;
    inquiry.set(!now.choices && (current.aftermath || at === lines.length-1) ? current.inquiry : null);
    ribbon.hidden = !book;
    if (book) {
      const index = storyStepIndex(book.steps, chapterIndex, now);
      current.index = index;
      current.moment = eventInfo(book, book.steps[index]);
      const end = index === book.steps.length-1 && at === lines.length-1;
      const debut = person && !lines.slice(0,at).some(item => item.by === now.by);
      const id = current.moment ? book.id : now.focus || (now.farewell || end ? book.id : person ? now.by : book.id);
      seal.hidden = !people[id];
      if (!seal.hidden) fillArt(seal, portraitOf({...now, by:id}), 64);
      const event = now.event || (now.farewell ? '추모 · '+book.name : end ? book.name+'전 · 끝' :
        now.voice && person ? person.name+' · '+now.voice[0] :
        debut ? '등장 · '+person.name : book.name+'전 · '+(index+1)+'장');
      const moment = current.moment;
      if (moment) {
        caption.textContent = moment.where+'\n'+book.name+' · '+moment.role;
        if (moment.age) {
          const age = document.createElement('em');
          age.textContent = moment.age;
          caption.append(' · ',age);
        }
      } else caption.textContent = event+'\n'+book.era;
      ribbon.classList.toggle('dated',Boolean(moment));
      root.classList.toggle('farewell', Boolean(now.farewell || end));
      if (!reduce.matches && (debut || now.event || now.farewell || end || !at))
        ribbon.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:300});
    } else root.classList.remove('farewell');
    if (person && !reduce.matches && now.by !== current.lines[current.at-1]?.by) {
      speaker.animate([{opacity:.35, transform:'translateY(6px)'},{opacity:1,transform:'none'}], {duration:180});
    }
    speaker.hidden = !person;
    name.textContent = person?.name ?? '';
    if (person) {
      fillArt(speaker, portraitOf(now), speaker.clientWidth);
      speaker.setAttribute('aria-label', `${person.name} 초상화`);
    }
    source.textContent = now.from ? now.from.filter(Boolean).join(' · ') : '';
    source.dataset.kind = now.from?.[0] ?? '';
    voice.hidden = !now.voice;
    voice.textContent = now.voice ? voiceLabel(now.voice) : '';
    voice.dataset.mode = now.voice?.[0] ?? '';
    root.classList.toggle('memory', now.voice?.[0] === '회상');
    line.textContent = now.text;
    meter.max = current.lines.length;
    meter.value = current.at+1;
    root.querySelector('#position').textContent = meter.value + ' / ' + meter.max;
    current.history.push({who:person?.name, origin:source.textContent, text:now.text, context:now.voice, kind:now.from?.[0]});
    page.scrollTop = 0;
    choices.replaceChildren(...(now.choices ?? []).map(({ text, reply }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        // 고른 말에 대한 반응을 바로 뒤에 끼워 넣는다. 이어지는 이야기는 같다.
        advance({ text, reply });
      });
      return button;
    }));
    syncNext();
    (choices.querySelector('button') ?? next).focus({ preventScroll: true });
    warmNext();
    player.show(now.choices ? null : current.autoTalk);
  }

  function advance(choice) {
    current.steps.push({ log: current.history.length - 1, added: choice?.reply.length ?? 0 });
    if (choice) {
      current.history.push({who:'내 선택', text: choice.text});
      current.lines.splice(current.at + 1, 0, ...choice.reply);
    }
    current.at += 1;
    if (current.at < current.lines.length) show();
    else close();
  }

  function close() {
    clearLog();
    const { done } = current;
    current = null;
    root.hidden = true;
    done();
  }

  function nextPage() {
    if (!current) return;
    if (hasMore()) {
      page.scrollTop += Math.max(1,page.clientHeight - 32);
      syncNext();
      player.restart();
      return;
    }
    if (!current.lines[current.at].choices) advance();
  }
  root.addEventListener('click', nextPage);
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
    currentStep: () => current?.book?.steps[current.index],
    back() {
      if (!current) return false;
      player.restart();
      if (page.scrollTop > 0) {
        page.scrollTop = Math.max(0, page.scrollTop - Math.max(1,page.clientHeight - 32));
        return true;
      }
      if (!current.at) return false;
      const { log, added } = current.steps.pop();
      current.history.length = log;
      current.lines.splice(current.at, added);
      current.at--;
      const sceneBefore = current.lines.slice(0,current.at+1).findLast(item => item.scene);
      show(sceneBefore?.scene);
      return true;
    },
    // 끝까지 보지 않고 떠난다. play()는 끝나지 않은 채로 버려진다.
    leave() {
      clearLog();
      current = null;
      root.hidden = true;
    },
    play(lines, { book, at: index, overlay = false, autoTalk = null, chapter = '전투 중 대화', aftermath = false } = {}) {
      return new Promise((done) => {
        const topic = overlay ? null : inquiryFor(book, book?.steps[index], aftermath);
        current = { book, chapterIndex:index, lines: [...lines], at: 0, done, history: [], steps: [], inquiry:topic, aftermath };
        current.autoTalk = overlay ? autoTalk : null;
        root.querySelector('#chapter').textContent = chapter;
        root.hidden = false;
        root.classList.toggle('overlay', overlay);
        // 전투 중의 대화에서는 전투 화면의 메뉴를 쓴다.
        menu.hidden = overlay;
        show();
      });
    },
  };
}
