import { rampart } from './group4-fields.js';

// 국면의 근거와 게임 효과를 분리한다. 부대에 효과를 건 뒤에는 전황에도 대상이 남는다.
const moments={
  yiling:['본진에 남은 능통',['『삼국지』 권54 주유전','https://zh.wikisource.org/wiki/三國志/卷54'],
    '여몽은 능통에게 뒤를 맡기자고 했다. 주유와 여몽이 감녕을 구하러 떠난다. 구원군을 발견한 포위군 한쪽이 방향을 튼다.',
    '적 창병 선봉대가 한 차례 쉬어요. 주유를 이릉 포위선의 합류 지점으로 보내세요.',{type:'confuse',units:['spear-1']}],
  sasu:['강가의 두 깃발',['한국민족문화대백과사전 · 사수전투','https://encykorea.aks.ac.kr/Article/E0079561'],
    '평양을 포위한 소정방과 사수에 진을 친 방효태는 서로 다른 군대를 이끌었다. 이 전장에서는 강가로 나온 방효태군의 앞뒤를 갈라 놓는다.',
    '적 선봉대의 공격력과 방어력이 20%씩 줄어요. 선봉대와 본진을 모두 격파하세요.',{type:'weaken',units:['spear-1'],rate:.8}],
  dyrrhachium:['본대에서 멀어진 도끼병',['안나 콤니니 『알렉시아스』 4권','https://sourcebooks.fordham.edu/basis/AnnaComnena-Alexiad04.asp'],
    '나비테스의 도끼병이 적을 뒤쫓다 본대와 멀어졌다. 노르만군이 돌아서자 지친 병사들이 옆을 지키지 못한다.',
    '고립된 적 보병 한 부대의 공격력과 방어력이 20%씩 줄어요.',{type:'weaken',units:['infantry-2'],rate:.8}],
  zeArrow:['숲에서 돌아선 추격대',['『삼국지』 권46 손책전 주석의 강표전','https://zh.wikisource.org/wiki/三國志/卷46'],
    '손책이 다쳤다는 소문을 듣고 착융의 부장 우자가 나왔다. 달아나던 병사들이 돌아서고 숨어 있던 군사들이 일어섰다.',
    '매복에 걸린 적 선봉대가 한 차례 쉬어요. 뒤에 있는 지휘대를 노리세요.',{type:'confuse',units:['spear-1']}],
  kleidion:['등 뒤의 함성',['스티븐슨이 인용한 스킬리체스의 기록','https://smerdaleos.wordpress.com/wp-content/uploads/2013/12/paul-stephenson-the-legend-of-basil-the-bulgar-slayer.pdf#page=22'],
    '황제가 정면에서 목책을 공격하는 동안 크시피아스가 산을 돌아갔다. 불가리아군의 등 뒤로 우회군이 내려온다.',
    '목책 수비대의 공격력과 방어력이 20%씩 줄어요. 선봉대까지 격파해야 해요.',{type:'weaken',units:['infantry-1'],rate:.8}]
};
const terrain={
  yiling:['mmm....mmmmm','mm...ff..mmm','m..f......mm','...f.......m','......f.....','.f..........','m..ff.......','mm.....ff..m','mmmm..mmmmmm'],
  ygTwo:['.mm...mmm...','......fcccc.','..f....c....','....f.......','.......c....','...f........','.f.....c....','..mmm..cccc.','.....ff....m'],
  sasu:['mm...ff..rrr','m...f...rrrr','..f....rr...','......f...rr','...f.......r','.f......f..r','....f.....rr','mm.....rrrr.','mmf..rrrr...'],
  dyrrhachium:['.mmm......mm','..mm.fff...m','.....f.....m','...f........','............','.......f....','.f.......ff.','ss...ff...ss','ssssssssssss'],
  zeArrow:['ffffff....ff','..ff...f...f','f...ff....ff','...f....f...','......f.....','..f....f...f','ff..f....f..','ffff....fff.','..fffffffff.'],
  kleidion:['mmmm...mmmmm','mmm.....fmmm','m...ff....mm','..f.......fm','.....f......','m......f...m','m..ff.....mm','mm.....mmmmm','mmmm..mmmmmm']
};

export function twentySecondGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['zhouyu','yeon','guiscard','sunce','basilII'].includes(book))return data;
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c')))data={...data,siege:id==='jiangling' ? {...rampart(rows,4),passages:[{name:'북문',cells:[[4,4]]},{name:'남문',cells:[[4,6]]}]} : rampart(rows,7)};
  if(id==='rgNight')data={...data,theme:'night'};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
