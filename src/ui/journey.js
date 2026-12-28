import { eventMap } from './event-map.js';
import { lifespan, lifeLabel, assumptionLabel, eventInfo, yearLabel } from '../history-time.js';

export function milestones(book, index) {
  return book.steps.slice(0,index+1).map((step,i) =>
    (i === index ? '현재' : String(i+1).padStart(2,'0')) + '  ·  ' +
    (step.history ? step.history[1]+' · '+step.history[2]+' · ' : '') +
    (step.battle ? '전투' : '이야기') + '  ' + step.name).reverse();
}

export function timeNotes(book,index) {
  const moment = eventInfo(book,book.steps[index]);
  const time = lifespan(book);
  const parts = [];
  function card(title,body) {
    const item = document.createElement('article');
    item.className = 'history-time';
    const label = document.createElement('strong');
    label.textContent = title;
    const detail = document.createElement('p');
    detail.textContent = body;
    item.append(label,detail);
    parts.push(item);
    return item;
  }
  if (moment) {
    const box = card(moment.where,moment.who);
    const link = document.createElement('a');
    link.className = 'source-link';
    link.href = moment.source[1];
    link.textContent = '시기·장소 자료 · '+moment.source[0]+' ↗';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    box.append(link);
  }
  if (time.kind === 'assumed') {
    const when = moment?.assumedYear ? ' 이 사건의 시기도 불확실해 나이 계산에만 '+yearLabel(moment.assumedYear)+'을 사용했어요.' : '';
    card(assumptionLabel(book),lifeLabel(book)+'. '+time.reason+' 이 나이는 게임을 위한 설정이에요.'+when);
  } else if (moment?.age) {
    card(lifeLabel(book),'표시한 나이는 출생 연도와 사건 연도의 차이예요. 생일에 따라 한 살 차이가 날 수 있어요.');
  }
  return parts;
}

export function journey(book, index) {
  const map = eventMap(book,book.steps[index]);
  function row(text) {
    const element = document.createElement('article');
    element.textContent = text;
    return element;
  }
  const info = row([lifeLabel(book),book.era,'열전 전체의 활동 지역 · '+book.place].join('\n'));
  info.style.whiteSpace = 'pre-line';
  info.style.lineHeight = '1.6';
  const items = milestones(book,index).map(row);
  items[0].style.color = '#ffd387';
  return [map,...timeNotes(book,index),info,...items];
}
