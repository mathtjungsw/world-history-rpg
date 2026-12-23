// 열전에서 빼어 따로 모아 둔 차례(data/archive)를 다룬다.
// 새로 하는 사람에게는 나오지 않지만, 예전 판에서 하던 저장과 도감의 기록은 그대로 이어진다.

// 지금 순서와 모아 둔 차례를 예전 순서대로 합친다. 모아 둔 차례는 next로 적힌 차례의 바로 앞에 들어간다.
export const everyStep = ({ steps, shelf = [] }) => steps.flatMap((step) => [...shelf.filter(({ next }) => next === step.id), step]);

// 모아 둔 차례에서 멈춘 저장이면 남아 있는 다음 차례부터 잇는다. 장수의 레벨과 기록은 그대로다.
export function skipShelf(saved, { shelf = [] }) {
  const one = shelf.find(({ id }) => id === saved?.step);
  return one ? { ...saved, step: one.next, battle: null } : saved;
}
