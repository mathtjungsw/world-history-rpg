// 전장 미술용 팔레트다. 역사적 기후나 전투 지역을 판정하는 규칙이 아니다.
// 새 시나리오는 battle.region과 battle.season으로 기본 양식을 덮어쓸 수 있다.
export const landscapes = {
  highland: [[79,87,60],[171,160,109],[158,124,93],[118,111,105]],
  savanna: [[116,96,42],[220,177,83],[184,102,53],[140,102,75]],
  lake: [[52,92,66],[141,169,91],[172,132,77],[107,106,101]],
  east: [[54,85,41],[151,171,83],[170,140,89],[129,122,94]],
  europe: [[46,76,50],[154,170,105],[158,134,93],[119,119,105]],
  steppe: [[112,110,53],[207,184,98],[181,140,84],[136,118,88]],
  arid: [[134,99,57],[226,193,120],[193,135,75],[144,107,79]],
  nile: [[162,112,58],[239,206,133],[197,147,85],[151,117,78]],
  tropical: [[34,78,49],[125,166,68],[155,103,63],[107,110,87]],
  india: [[80,92,37],[184,177,71],[181,109,65],[140,108,79]],
  mediterranean: [[96,103,54],[191,180,104],[186,145,92],[149,137,115]],
};
export const seasons = {
  spring:[[75,114,54],[186,197,104]],
  summer:[[33,81,39],[117,160,63]],
  autumn:[[121,82,40],[211,167,79]],
  winter:[[88,96,90],[169,165,137]],
};

function regionOf({region,title,build,sides}) {
  if(Object.hasOwn(landscapes,region)) return region;
  const side=sides?.[0];
  if(['알렉산드리아의 성벽','슈브라키트의 네모 진','아부키르의 바닷가','나일강 전투','피라미드의 그늘','카이로의 좁은 골목','테베로 가는 길','빌베이스의 낮은 담','다미에타의 쇠사슬','알렉산드리아를 맡다'].includes(title)) return 'nile';
  if(build==='inca'||side==='inca') return 'highland';
  if(build==='mud'||side==='mali') return 'savanna';
  if(build==='aztec'||side==='mexica') return 'lake';
  if(['델리의 코끼리','갠지스, 하루 세 번','파니파트','칸와','찬데리의 두 겹 담','갠지스에 놓은 다리','가그라강, 마지막 싸움'].includes(title)
      || (side==='britain' && build==='islam')) return 'india';
  if(['쿤두즈차, 일곱 부대','사르이풀, 돌아오는 기병','후반, 첫 들판 싸움','쿨이말리크의 벌판'].includes(title)) return 'steppe';
  if(['khmer','daiviet','taungoo'].includes(side) || build==='khmer') return 'tropical';
  if(['maurya','jhansi','vijaya','chola','gupta'].includes(side)||build==='indic') return 'india';
  if(['islam','levant','ashur'].includes(build)||['ayyubid','bahri','abbasid','sasan','parthia','ashur','kemet'].includes(side)) return 'arid';
  if(build==='yurt'||(!build && ['mongol','khitan','tangut'].includes(side))) return 'steppe';
  if(build==='classic') return 'mediterranean';
  if(build==='west'||['karling','vasa','rzecz','catherine','angevin','gaul','valois'].includes(side)) return 'europe';
  if(['stockade','timber','greatwall'].includes(build) || (!build && side)) return 'east';
  return '';
}

export function landscape(data) {
  const title=data.title??'';
  const season=data.theme==='snow'?'winter':Object.hasOwn(seasons,data.season)?data.season:
    title.includes('겨울')?'winter':title.includes('가을')?'autumn':
    title.includes('여름')?'summer':title.endsWith('의 봄')?'spring':'';
  return {region:regionOf(data),season};
}
