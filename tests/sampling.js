// 시간이 오래 걸리는 검사를 무작위 표본으로 줄인다(몬테카를로 방식).
// 씨앗은 돌릴 때마다 바뀌어, 여러 번 돌리면 서로 다른 경우를 살핀다. 실패하면 화면에 나온 씨앗으로 그대로 되풀이한다.
//   CHECK_SEED=123        같은 표본으로 다시
//   CHECK_BOOKS=davit     적은 열전은 표본 없이 모두(쉼표로 여럿)
//   CHECK_ALL=1           모든 열전을 표본 없이 모두
export const seed = Number(process.env.CHECK_SEED ?? Math.floor(Math.random() * 2 ** 31));
export const all = process.env.CHECK_ALL === '1';
const books = new Set((process.env.CHECK_BOOKS ?? '').split(',').filter(Boolean));
export const whole = (id) => all || books.has(id);

let state = seed >>> 0;
export function random() {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
}

// 겹치지 않게 count개를 고른다. 차례는 원래 목록과 같다.
export function sample(list, count) {
  if (all || list.length <= count) return list;
  const left = list.map((_, index) => index);
  for (let i = 0; i < count; i += 1) {
    const at = i + Math.floor(random() * (left.length - i));
    [left[i], left[at]] = [left[at], left[i]];
  }
  return left.slice(0, count).sort((a, b) => a - b).map((index) => list[index]);
}

export const about = `표본 씨앗 ${seed}${all ? ' (모두 검사)' : ''} · 다시 하려면 CHECK_SEED=${seed}`;
