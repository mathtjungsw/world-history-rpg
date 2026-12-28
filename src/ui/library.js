import { drawWhenSeen } from './album-screen.js';
import { regionOf } from './atlas.js';
import { portraitName } from '../art/index.js';
import { lifespan, lifeLabel } from '../history-time.js';
import { eventsFor, fold, matchesEvent } from '../event-index.js';

const node = (tag, cls, text = '') => {
  const el = document.createElement(tag);
  el.className = cls;
  el.textContent = text;
  return el;
};
function head(one) {
  const art = node('canvas', 'likeness');
  art.dataset.art = portraitName({ officer: one.id, side: one.side });
  art.setAttribute('aria-hidden', 'true');
  return art;
}

export function overview(one, saved, owned) {
  const battles = one.steps.filter(s => s.battle);
  const count = battles.filter(s => saved?.records?.[s.id]).length;
  const active = one.steps.some(s => s.id === saved?.step);
  const status = active ? '진행 중' : owned ? '완료' : '미시작';
  const region = regionOf(one)?.name ?? '기타';
  return { one, region, count: status === '완료' ? battles.length : count, total: battles.length, status };
}

export function matches(rows, filters, stars) {
  const { query, area, age, state, order } = filters;
  const q = fold(query);
  const found = rows.filter(({ one, status, region }) => {
    if (area && area !== region) return false;
    if (age && Math.floor(lifespan(one).start / 500) !== Number(age)) return false;
    if (state === '즐겨찾기' ? !stars.has(one.id) : state && state !== status) return false;
    return !q || [one.name,one.place,one.era,region].some(s=>s && fold(s).includes(q))
      || eventsFor(one).some(event=>matchesEvent(event,q));
  });
  if (order === '이름순') found.sort((a,b) => a.one.name.localeCompare(b.one.name,'ko'));
  if (order === '시대순') found.sort((a,b) => lifespan(a.one).start - lifespan(b.one).start);
  if (order === '짧은 순') found.sort((a,b) => a.total - b.total);
  if (order === '긴 순') found.sort((a,b) => b.total - a.total);
  return found;
}

const FAVORITES = 'yeoljeon-favorites';
const initial = () => ({ query: '', area: '', age: '', state: '', order: '' });
export function createLibrary(raw, title) {
  const filters = initial();
  const stars = new Set();
  try {
    const saved = JSON.parse(raw?.getItem(FAVORITES));
    if (Array.isArray(saved)) saved.forEach(id => stars.add(id));
  } catch { /* 기기 설정을 쓸 수 없으면 이 창에서만 유지한다. */ }
  const root = node('div','library');
  title.views.after(root);
  const shelf = node('div','spotlight');
  title.choices.after(shelf);
  const shell = title.heading.closest('section');
  let stop = () => {};
  function clear(mode) {
    stop();
    shell.dataset.layout = mode;
    root.replaceChildren();
    shelf.replaceChildren();
    root.hidden = mode !== 'library';
    shelf.hidden = mode !== 'home';
  }

  function home(books, going, owned, open) {
    const stats = node('p','stats','열전 완료  ' + books.filter(b => owned[b.id]).length + ' / ' + books.length + '     ◆     내 장수  ' + Object.keys(owned).length + '명');
    const picks = node('div','picks');
    const ids = [going?.one.id, ...[...stars].reverse().filter(id => books.some(b => b.id === id)), 'gyebaek', 'yisunsin', 'caocao', 'jeanne', 'hannibal'];
    for (const id of [...new Set(ids.filter(Boolean))].slice(0,5)) {
      const one = books.find(b => b.id === id);
      if (!one) continue;
      const button = node('button','pick');
      button.append(head(one), node('span','',one.name));
      button.onclick = () => open(one);
      picks.append(button);
    }
    shelf.append(stats, picks);
    stop = drawWhenSeen(shelf, 72);
  }

  function list(rows, open, seen, showEvents) {
    const tools = node('div','catalog-tools');
    const search = node('input','');
    search.type = 'search';
    search.placeholder = '인물 · 나라 · 지역 · 사건 검색';
    search.setAttribute('aria-label',search.placeholder);
    search.value = filters.query;
    search.oninput = () => { filters.query = search.value; render(); };
    tools.append(search);
    function select(key,label,values) {
      const el = node('select','');
      el.setAttribute('aria-label',label);
      el.add(new Option(label,''));
      for (const [value,text] of values) el.add(new Option(text,value));
      el.value = filters[key];
      el.onchange = () => { filters[key] = el.value; render(); };
      tools.append(el);
    }
    const options = values => values.map(v => [v,v]);
    select('area','전체 지역',options([...new Set(rows.map(r => r.region))].sort((a,b) => a.localeCompare(b,'ko'))));
    const ages = [...new Set(rows.map(r => Math.floor(lifespan(r.one).start/500)))].sort((a,b) => a-b);
    select('age','전체 시대',ages.map(n => [n,n < 0 ? '기원전 ' + (-500*n) + '~' + (-500*n-499) + '년' : (n*500 || 1) + '~' + (n*500+499) + '년']));
    select('state','전체 상태',options(['진행 중','미시작','완료','즐겨찾기']));
    select('order','추가순',options(['이름순','시대순','짧은 순','긴 순']));
    const info = node('div','catalog-info');
    const amount = node('span','');
    amount.setAttribute('role','status');
    const reset = node('button','reset','필터 초기화');
    reset.onclick = () => {
      Object.assign(filters,initial());
      for (const el of tools.children) el.value = '';
      render();
      shell.scrollTop = 0;
      search.focus({ preventScroll: true });
    };
    const message = node('span','');
    const top = node('button','to-search','↑ 검색으로');
    top.onclick = () => { shell.scrollTop = 0; search.focus({ preventScroll: true }); };
    info.append(amount, message, reset, top);
    const grid = node('div','catalog-grid');
    const events = node('button','search-events');
    events.onclick = ()=>showEvents(filters.query);
    root.append(tools, info, events, grid);

    function render() {
      stop();
      const found = matches(rows,filters,stars);
      const q = fold(filters.query);
      const hits = q ? found.filter(r=>eventsFor(r.one).some(event=>matchesEvent(event,q))) : [];
      events.hidden = !hits.length;
      events.textContent = '‘'+filters.query.trim()+'’ 사건 연표에서 찾기 ›';
      amount.textContent = found.length + ' / ' + rows.length + '편';
      message.textContent = filters.age || filters.order === '시대순' ? '출생 연도 기준 · 생년 미상은 게임상 가정' : '';
      grid.replaceChildren();
      if (!found.length) grid.append(node('p','no-hits','조건에 맞는 열전이 없어요. 검색어나 필터를 바꿔 보세요.'));
      for (const { one, count, total, status } of found) {
        const item = node('div','volume');
        const button = node('button','open-volume');
        button.dataset.id = one.id;
        button.onclick = () => open(one);
        const name = node('span','identity');
        name.append(node('strong','',one.name), node('span','',one.era), node('small','',lifeLabel(one)));
        const details = node('span','book-meter');
        const meter = node('progress','');
        meter.hidden = !total;
        meter.max = total || 1;
        meter.value = count;
        meter.setAttribute('aria-label',one.name + ' 전투 진행률');
        details.append(node('span','',status),node('span','',total ? count + ' / ' + total + '전' : '이야기 전용'),meter);
        button.append(head(one),name,node('span','blurb',one.about),details);
        const star = node('button','favorite');
        star.setAttribute('aria-label',one.name + ' 즐겨찾기');
        function update() {
          star.setAttribute('aria-pressed', String(stars.has(one.id)));
          star.textContent = stars.has(one.id) ? '★' : '☆';
        }
        star.onclick = () => {
          if (stars.has(one.id)) stars.delete(one.id);
          else stars.add(one.id);
          update();
          if (filters.state === '즐겨찾기') render();
          try { raw.setItem(FAVORITES, JSON.stringify([...stars])); }
          catch { message.textContent = '별표는 이 창에만 남아요.'; }
        };
        update();
        item.append(button,star);
        grid.append(item);
      }
      stop = drawWhenSeen(grid, 76);
    }
    render();
    return [...grid.querySelectorAll('[data-id]')].find(el => el.dataset.id === seen);
  }
  return { clear, home, list, root };
}
