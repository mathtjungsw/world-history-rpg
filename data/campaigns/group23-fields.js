import { rampart } from './group4-fields.js';

// 국면의 근거와 게임 효과를 분리한다. 부대에 효과를 건 뒤에는 전황에도 대상이 남는다.
const moments={
  pune:['북소리에 묻힌 외침',['자두나트 사르카르 『시바지와 그의 시대』 4장','https://en.wikisource.org/wiki/Shivaji_and_His_Times/Chapter_4'],
    '마라타군이 칸의 명령인 양 악사들에게 북을 치게 했다. 숙소 안에서 들려오는 다급한 외침이 북소리에 묻힌다.',
    '적 선봉대가 한 차례 쉬어요. 두 통로 중 빈 쪽으로 들어가 숙소 경비대를 노리세요.',{type:'confuse',units:['spear-1']}],
  hastings:['투구 아래의 얼굴',['잉글리시 헤리티지 · 헤이스팅스 전투','https://www.english-heritage.org.uk/siteassets/home/learn/teaching-resources/1066_rebrand_sequencing_a4_final.pdf#page=2'],
    '공작이 전사했다는 소문에 노르만군이 물러나자 잉글랜드 병사 일부가 언덕을 내려왔다. 윌리엄이 투구를 들어 얼굴을 보이며 군사를 다시 모은다.',
    '언덕을 내려온 적 선봉대의 공격력과 방어력이 20%씩 줄어요. 해럴드의 군기를 노리세요.',{type:'weaken',units:['spear-1'],rate:.8}],
  sanFeng:['삼봉산의 눈발',['『원사』 권121 속불대전','https://zh.wikisource.org/wiki/元史/卷121'],
    '삼봉산에 눈보라가 몰아쳤다. 몽골군을 에워싼 금군은 오래 걷고 싸운 뒤라 추위를 견디지 못했다.',
    '적 선봉대가 한 차례 쉬어요. 산길에서 수부타이를 지키며 버티세요.',{type:'confuse',units:['spear-1']}],
  mhlatuze:['강 앞에서 처진 걸음',['『케임브리지 아프리카사』 5권 · 샤카와 줄루','https://sahistory.org.za/sites/default/files/archive-files3/john_e._flint_the_cambridge_history_of_africa_vbook4you.pdf#page=344'],
    '굶주린 채 먼 길을 걸은 은드완드웨군이 강을 건너려 한다. 뒤를 따르던 줄루군이 지친 병사들을 따라잡는다.',
    '적 선봉대의 공격력과 방어력이 20%씩 줄어요. 선봉대와 지휘대를 모두 격파하세요.',{type:'weaken',units:['spear-1'],rate:.8}]
};
const terrain={
  pune:['ff....fff...','...ff..cccc.','.....f.c....','...f........','.......c..f.','....f.......','.f.....c....','..ff...cccc.','...mmm....ff'],
  hastings:['.ff..mmmmmmm','ff.....mmm..','...ff..m....','....f.......','......f.....','..f....f....','...ff.......','ff....m...ff','ff..mmmm....'],
  sanFeng:['mmmm...mmmmm','.mm...f..mmm','..f....f...m','...f.......m','............','....f......m','..ff...f....','mm......ffmm','mmmm...mmmmm'],
  mhlatuze:['ff.rrr....ff','....rrr.....','..f...rr..f.','...f........','.......r....','....f..rr...','..f.........','....rrr...ff','...rr....ff.']
};

export function twentyThirdGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['shivaji','williamI','subutai','shaka'].includes(book))return data;
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c')))data={...data,siege:rampart(rows,7)};
  if(id==='pune')data={...data,theme:'night'};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
