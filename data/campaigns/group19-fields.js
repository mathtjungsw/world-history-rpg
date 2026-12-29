import { rampart } from './group4-fields.js';

// 기록에 나온 전황을 2턴에 재구성한다. 혼란의 지속 시간과 약화량은 게임 설정이다.
const moments={
  ljQing:['청강에 흩어진 전리품',['구당서 권67 · 이정전','https://zh.wikisource.org/wiki/舊唐書/卷67'],
    '『구당서』에 따르면 문사홍의 군대는 이효공을 물리친 뒤 약탈에 나섰다. 병사마다 노획물을 무겁게 짊어졌다. 이정은 남쪽 기슭에서 그들이 흩어진 틈을 노렸다.',
    '적 누선 지휘대와 쾌선 선봉대의 공격력과 방어력이 20% 줄어요.',
    {type:'weaken',units:['nuseon-1','kwaeseon-1'],rate:.8}],
  rbLou:['두 늪 사이 마른 길',['스코틀랜드 역사환경청 · 라우던힐','https://portal.historicenvironment.scot/apex/f?p=1505%3A300%3A%3A%3A%3A%3AVIEWTYPE%2CVIEWREF%3Adesignation%2CBTL36'],
    '기병이 달릴 수 있는 땅은 두 늪 사이의 마른 길에 남아 있었다. 브루스는 도랑을 파서 그 길을 더 좁혔다.',
    '좁은 길에 몰린 적 기병 한 부대가 혼란에 빠져 한 차례 쉬어요.',
    {type:'confuse',units:['cavalry-1']}],
  leImmortals:['돌아서는 방패',['헤로도토스 『역사』 7권 211절','https://www.livius.org/sources/content/herodotus/herodotus-on-thermopylae/'],
    '스파르타 병사들이 등을 보이며 달아났다. 뒤쫓던 페르시아 병사들이 거의 따라잡았을 때, 앞서 달리던 방패들이 한꺼번에 돌아섰다.',
    '추격하던 적 창병 선봉대가 혼란에 빠져 한 차례 쉬어요.',
    {type:'confuse',units:['spear-1']}],
  tyReserve:['가마에서 내린 왕자',['사르미엔토 『잉카사』 46장','https://www.gutenberg.org/cache/epub/20218/pg20218-images.html'],
    '사르미엔토가 전한 투미팜파의 싸움에서 왕자는 가마에서 내려 직접 전열로 나섰다. 그 모습을 보고 기다리던 예비대가 움직였다.',
    '새로 투입된 병력에 밀린 적 창병 선봉대가 혼란에 빠져 한 차례 쉬어요.',
    {type:'confuse',units:['spear-1']}]
};

const terrain={
  ljQing:['mm....ss....','..f.ssssss..','ssssssssssss','ssssssssssss','ssssssssssss','ssssssssssss','sssssssssss.','..ssssss...f','...sss...ffm'],
  rbLou:['...rrrrrr...','..rrrrrrr.ff','...rrrr.....','....r.......','...f........','.......r....','....rrr.....','..rrrrrr..f.','.rrrrrrrr...'],
  leImmortals:['mmmmmmmmmmmm','mmmmmmmmmmmm','..mmmmmmm...','...mm.......','............','.......ss...','...sssss....','ssssssssssss','ssssssssssss'],
  leWide:['mmmmmmmmmmmm','mm....mmmmmm','...........m','............','............','............','...s.......s','ssssss...sss','ssssssssssss'],
  tyReserve:['mm.....mmmmm','m..f....mm.m','..fff......m','...ff.......','............','...ff.......','...fff....fm','m....ff..mmm','mm......mmmm']
};

export function nineteenthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['lijingTang','bruce','leonidas','tupacInca'].includes(book))return data;
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c')))data={...data,siege:rampart(rows,7)};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
