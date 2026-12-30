import { assumedAges, assumedEventYears } from '../data/history/assumed-ages.js';

// 기원전 1년 바로 다음은 서기 1년이다. 연대 축에는 연속된 좌표를 쓰되 화면에 0년을 쓰지 않는다.
export const yearIndex = year => year < 0 ? year : year - 1;
const fromIndex = index => index < 0 ? index : index + 1;
export const yearLabel = year => year < 0 ? '기원전 ' + -year + '년' : year + '년';
export const noBirth = book => book.years.startsWith('?~') || book.years.includes('활동기');
const uncertain = /[?약]|무렵|추정|설/;

export function lifespan(book) {
  const [first,last] = book.life;
  const setting = assumedAges[book.id];
  if (setting) {
    const [anchor,age,reason] = setting;
    const start = fromIndex(yearIndex(anchor) - age);
    const open = book.years.startsWith('?~?') || book.years.includes('활동기');
    const end = book.years.startsWith('?~?') ? anchor : last;
    return { kind:'assumed', start, end, open, anchor, age, reason };
  }
  // 새 인물의 가정이 등록되기 전에는 생몰년 대신 확인되는 한 시점만 둔다.
  if (noBirth(book)) return { kind:'unknown', start:last, end:last, open:true };
  return { kind:uncertain.test(book.years) ? 'estimated' : 'known', start:first, end:last };
}

export function lifeLabel(book) {
  const { years } = book;
  if (years.startsWith('?~?')) return '생몰 미상 · ' + years.split(',').at(-1).trim();
  if (years.startsWith('?~')) return '출생 미상 · ' + years.slice(2) + ' 사망';
  if (years.includes('활동기')) return '생몰 미상 · ' + years;
  return years.replace(/(\d+)\?~/, '$1년 무렵~');
}

export function assumptionLabel(book) {
  const time = lifespan(book);
  return time.kind === 'assumed' ? yearLabel(time.anchor) + ' 기준 ' + time.age + '세 (게임상 가정)' : '';
}

// 모든 연령은 생일을 알지 못해도 일관되게 읽을 수 있도록 연도 차로 표시한다.
export function ageAt(book,year) {
  if (!Number.isInteger(year) || year === 0) return '';
  const { kind, start, end } = lifespan(book);
  if (kind === 'unknown' || year < start || year > end) return '';
  const age = yearIndex(year) - yearIndex(start);
  if (kind === 'assumed') return age + '세 (게임상 가정)';
  // 본문에서 태어난 해를 한 살로 세는 열전은 같은 장면에 두 기준을 함께 적는다.
  if (book.countingAge && kind==='known') return '연 나이 '+age+'세 · 세는나이 '+(age+1)+'세';
  return uncertain.test(book.years.split('~')[0]) ? '약 ' + age + '세 (추정)' : age + '세';
}

export function eventInfo(book,step) {
  const data = step?.history;
  if (!data) return null;
  const [year,date,place,role,source] = data;
  // 독립 장면에도 구판의 Story ID가 남아 있다. 전투의 도입부만 전투와 연도를 공유한다.
  const years = assumedEventYears[book.id];
  const assumedYear = year === null ? years?.[step.id] ?? years?.[step.id.replace(/Story$/, '')] : undefined;
  const age = ageAt(book,year ?? assumedYear);
  return { date, place, role, source, age, assumedYear, where:date+' · '+place,
    who:[book.name,role,age].filter(Boolean).join(' · ') };
}
