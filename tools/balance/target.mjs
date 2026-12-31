export const MIN_LOSSES = 5;
export const MAX_LOSSES = 9;

export function difficulty(losses) {
  if (!Number.isSafeInteger(losses) || losses<0) throw Error('패배 횟수 오류 · '+losses);
  return losses<MIN_LOSSES ? 'early' : losses>MAX_LOSSES ? 'late' : 'target';
}
