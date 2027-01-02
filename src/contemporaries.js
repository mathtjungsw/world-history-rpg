import { lifespan, yearIndex, yearLabel } from './history-time.js';
import { regionOf } from './region.js';

// 본편에서 직접 지휘한 전투를 기준으로 삼는다. 이야기 장은 주인공의 활동을
// 확인한 것만 따로 지정한다. 사후 장면, 회상, 같은 ID를 쓴 재현은 포함하지 않는다.
const actions = {
  doriaC5:['prize','switch','republic','knots','camp','league','wake','chain','storm','cape','fieschi'],
  cordobaAD:['keys','strait','winter','truce','taranto','barletta','viceroy','return','call'],
  bayard:['pennon','ransom','south','host','trani','ascent','roll','hay','spy','snow','house','list','parole','alps','town','message','recall','rear'],
  cheok:['strap','ink','wine','silk','brother','hand','pipe','rope','rice','names','ember','letter','island','oldShield'],
  ganning:['counsel','boxes','mallet','shallows','march'],
  masayuki:['runner','snow','sleeves','seal','numata','switches','dig','hostage','river','north','mud','part','clock'],
  xenophon:['wax','dream','square','lead','fold','north','guide','burial','ford','embers','beer','goats','sea','ship','allies','trial','fires','gates','terms','captives','wage','horse','hand','turn'],
  bayezidY:['bridle','wings','silk','vow','cross','river','letters','bread','horn','boy','three','fires','kin','boots','east','two','thirst','rope'],
  koxinga:['split','school','surname','father','oath','new','grain','island','empty','tide','hunger','letter','dispatch','flags','storm','convoy','wait','anchor','cross','lead','shop','fields','terms'],
  aurelian:['roll','horse','south','plague','purple','grain','peace','mint','wall','dogs','mantle','double','clubs','water','boat','letters','races','ashes','rivals','victory','bread'],
  goseonji:['well','silk','divide','invalid','slope','rope','cave','post','seat','seal','jade','captives','prince','staff','thanks','levy','west','echo'],
  deruyter:['wheel','haze','pepper','promise','lamb','chair','baltic','sound','shield','seal','gold','north','home','seven','gap','quarrel','return','order','naples','van'],
  philip:['measure','files','release','terms','oath','price','three','mint','decoy','side','laurel','shore','pass','actor','envoys','seats','tutor','stairs','elatea','wings','captive','league','cup','home','asia'],
  lythuongkiet:['wake','captured','map','fork','qin','join','return','bank','truce','prov','call'],
  hayreddinC5:['call','offer','winter','book'],
  elcid:['exile','contract','recall','missed','letter','truce','seal'],
  yanggyu:['wrapped','forged','gather','moveOut'],
  yaqub:['amir','seal','captives','ranks','nishapur','tax','offer'],
  zhugeliang:['crossbowSilk'],
  jangbogo:['cheonghaeStory','jbGuest','convoy','jbReturn','jbShip'],
  kimjong:['opening','ep133x0','ep133order','ep133history','farewell'],
  jayavarman:['bridalCity','motherTemple','brokenBorder','twoKings','uncleReturn'],
  tupacInca:['tyCrown','tyHeir'],
  yeon:['ygFeast','ygIce'],
  yungwan:['ykHorse','ykRefusal'],
  lvbu:['lbDingYuan'],
  zhaoyun:['zyYe'],
  zhangfei:['zfCord'],
  kaloyan:['tent'],
};

// 날짜 칸에 계산용 연도가 남은 장도 있다. 가정이나 미상 표기를 숫자보다 우선한다.
const invalid = /게임상|가정|어림한 해|전하지 않|해는 모름|알 수 없|미상|전승|설화|전설|소설|사후|후대|가상/;
const approximate = /년설|또는|연대기는|사이|무렵|경(?:\s|$)|전후|추정|이설|이견|[?]|[~～]\s*(?:기원전\s*)?\d+년|년대|이전|이후|통용 연대|전해|전함/;
export const validYear = year=>Number.isSafeInteger(year) && year!==0;
export function activityDate(step) {
  const [year,date,,,source] = step?.history ?? [];
  if (!validYear(year) || !date || !source?.[1] || invalid.test(date)) return null;
  const exact = new RegExp('(^|[^0-9])'+Math.abs(year)+'년').test(date);
  return {step,year,approximate:!exact || approximate.test(date)};
}

export function comparisonProfile(book) {
  if (!book?.steps || book.isFree || !book.life || !book.home) return null;
  const time = lifespan(book);
  const life = time.kind==='known' || time.kind==='estimated';
  const activity = [];
  for (const step of book.steps) {
    if (step.battle?.training || (!step.battle && !actions[book.id]?.includes(step.id))) continue;
    const item = activityDate(step);
    if (!item) continue;
    if ((life && item.year<time.start) || (!time.open && item.year>time.end)) continue;
    activity.push(item);
  }
  activity.sort((a,b)=>a.year-b.year || Number(a.approximate)-Number(b.approximate));
  const region = regionOf(book);
  if (life && validYear(time.start) && validYear(time.end) && time.start<=time.end) {
    return {book,region,activity,kind:time.kind==='known'?'life':'estimated',start:time.start,end:time.end};
  }
  // 생년을 모를 때 지도용 구간이나 가정한 나이로 생애를 역산하지 않는다.
  if (activity.length) {
    return {book,region,activity,kind:'activity',start:activity[0].year,end:activity.at(-1).year};
  }
  return {book,region,activity,kind:'undated',start:null,end:null};
}

export function isEstimate(profile) {
  if (profile.kind==='estimated') return true;
  if (profile.kind!=='activity') return false;
  return [profile.start,profile.end].some(y=>!profile.activity.some(a=>a.year===y && !a.approximate));
}

export function comparisonFor(a,b) {
  if (!a || !b || a.book.id===b.book.id || ![a.start,a.end,b.start,b.end].every(validYear)) return null;
  const start = Math.max(a.start,b.start);
  const end = Math.min(a.end,b.end);
  if (start>end) return null;
  return {start,end,estimated:isEstimate(a)||isEstimate(b),activity:a.kind==='activity'||b.kind==='activity'};
}

export function peers(profiles,anchor,{allRegions=false,year=null}={}) {
  if (!anchor || (year!==null && !validYear(year))) return [];
  const matches = [];
  for (const other of profiles) {
    if (!other || (!allRegions && (!anchor.region || !other.region || anchor.region.id===other.region.id))) continue;
    const range = comparisonFor(anchor,other);
    if (!range || (year!==null && (year<range.start || year>range.end))) continue;
    const shared = other.activity.some(item=>!item.approximate &&
      (year===null ? anchor.activity.some(a=>a.year===item.year && !a.approximate) : item.year===year));
    matches.push({other,shared,width:yearIndex(range.end)-yearIndex(range.start)});
  }
  return matches.sort((a,b)=>Number(b.shared)-Number(a.shared) || b.width-a.width ||
    a.other.start-b.other.start).map(m=>m.other);
}

// 본편의 같은 해라는 뜻만 있다. 두 사람이 접촉했거나 같은 전투에 나왔다는 판정에는 쓰지 않는다.
export function sharedYears(a,b) {
  const exact = new Set(a.activity.filter(e=>!e.approximate).map(e=>e.year));
  return [...new Set(b.activity.filter(e=>!e.approximate && exact.has(e.year)).map(e=>e.year))];
}

export function periodLabel({start,end}) {
  if (!validYear(start) || !validYear(end)) return '연도 비교 보류';
  if (start===end) return yearLabel(start);
  const left = yearLabel(start).replace(/년$/,'');
  return left+'~'+(start<0 && end>0 ? '서기 ' : '')+Math.abs(end)+'년';
}
