import { ancientSites } from './sites-ancient.js';
import { europeSites } from './sites-europe.js';
import { koreaSites } from './sites-korea.js';
import { contextSites } from './sites-context.js';
import { ismailSites } from './group-ismail.js';
import { shershahSites } from './group-shershah.js';
import { tuobataoSites } from './group-tuobatao.js';
import { licunxuSites } from './group-licunxu.js';
import { rajendraSites } from './group-rajendra.js';

export const sites = { ...ancientSites, ...europeSites, ...koreaSites, ...contextSites, ...ismailSites, ...shershahSites, ...tuobataoSites, ...licunxuSites, ...rajendraSites };

// 도입이 해당 임무와 같은 사건 자료를 쓰는 경우에만 위치를 공유한다.
export function siteFor(book,step) {
  if (!book?.steps.includes(step) || book.isFree || step.battle?.training) return null;
  const key = book.id+'/'+step.id;
  if (sites[key]) return sites[key];
  if (step.history && step.id.endsWith('Story')) {
    const id = step.id.slice(0,-5);
    if (book.steps.some(s=>s.id === id && s.history === step.history)) return sites[book.id+'/'+id] ?? null;
  }
  return null;
}
