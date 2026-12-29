import { rampart } from './group4-fields.js';

// 사료에서 확인한 일과 플레이 중에만 적용하는 수치·시간을 따로 표시한다.
const moments={
  ep129x5:['왕의 깃발이 오르다',['스노리 『헤임스크링글라』 · 풀퍼드','https://wevikings.com/library/haralds-saga-hardrada/'],
    '후대 사가는 강과 습지 사이에서 대열 한쪽이 밀리자 하랄이 왕의 깃발을 앞세우고 반격했다고 전한다.',
    '반격을 받은 적 선봉대의 병력이 20% 줄어요. 강을 등진 지휘대와 선봉대를 함께 노리세요.',
    {type:'hurt',unit:'spear-1',rate:.2}],
  ep130x0:['빈 언덕을 돌아서',['튀르키예 종교재단 이슬람 백과 · 할리드','https://islamansiklopedisi.org.tr/halid-b-velid'],
    '우후드에서 메카 쪽 기병을 이끌던 할리드는 궁수들이 아이나인 언덕을 떠나는 틈을 보고 돌아 들어가 상대의 뒤를 쳤다.',
    '뒤를 위협받은 적 궁병이 한 차례 움직이지 못해요. 그 틈에 두 목표 부대에 접근하세요.',
    {type:'confuse',units:['archer-1']}],
  ep131x12:['입술에 꽂힌 화살',['고려사 권113 · 최영전 홍산 전투','https://db.history.go.kr/goryeo/level.do?levelId=kr_113r_0010_0040_0070'],
    '세 면이 험한 홍산의 외길에서 최영은 입술에 화살을 맞았다. 그는 숲에서 활을 쏜 이를 찾아 맞히고 앞으로 나아갔다.',
    '숲에 있던 적 궁병 한 부대의 공격력과 방어력이 20%씩 줄어요. 지휘대와 선봉대를 노리세요.',
    {type:'weaken',units:['archer-1'],rate:.8}],
  ep132x14:['길어지는 보급로',['자치통감 권78 · 검각의 대치','https://zh.wikisource.org/wiki/資治通鑑/卷078'],
    '검각으로 오르려면 험한 길을 지나야 했다. 강유와 동료들이 좁은 길을 지키는 동안 종회는 먼 곳에서 군량을 나르는 일을 걱정했다.',
    '적 선봉대의 공격력과 방어력이 20%씩 줄어요. 좁은 길을 지키며 남은 턴을 버티세요.',
    {type:'weaken',units:['spear-1'],rate:.8}]
};
const terrain={
  ep129x4:['ss..ssss..ss','s..ssssss..s','..ssssssssss','ssssssssssss','sssss.ssssss','ssssssssssss','sssssssssss.','sssss..sss..','sssss...ss..'],
  ep129x5:['..rrrrrrrrrr','....rrrrrrrr','ff.....rr..r','...f........','............','.....f....ff','f..f..f.....','..rrr...rr.f','rrrr.rrrrrrr'],
  ep129x6:['fff...rr..ff','......rr....','......rr....','......bb....','......rr....','......bb....','..f...rr....','..ff..rr...f','.ff...rr..ff'],
  ep130x0:['mmmmm...mmmm','..mm...mm...','....m......f','............','....mm......','...........f','...m..ff....','..mmm.....ff','..mm...mm...'],
  ep130x14:['m..mm..m..mm','...mmm....mm','f..m........','.......f....','...........m','..f.........','...rrr.....r','.rr...rrrrrr','rr...rrr..mm'],
  ep131x9:['ffff..cccccc','..f....c...c','...f...c...c','...........c','..f....c...c','...........c','..ff...c...c','...f...ccccc','fff.........'],
  ep131x12:['mmmmmm...mmm','mmm...mm..mm','..mmf....fm.','...m..ff....','......f.....','...m...f..f.','..mmm...f..m','mmm..fff..mm','mmmm....mmmm'],
  ep132x7:['...ff...rrr.','...f.....rrr','......f...rr','.....f....rr','.........fr.','...f......rr','..f......rr.','...ff..rrr..','...ff.rrr...'],
  ep132x14:['mmmm...mmmmm','mm....mmm..m','...mmm..m...','...f........','....mmm..f..','......f....m','..fffmmm...m','m..mmmm...mm','mmmmmmm..mmm'],
  ep132Chengdu:['ccccc...ffff','....c....f..','..f.c.......','............','....c....f..','............','....c.......','.f..c.......','ccccc..ff...']
};
export function fourteenthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['haraldIII','khalid','choiyeong','jiangwei'].includes(book))return data;
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c'))){
    const siege=rampart(rows,id==='ep132Chengdu'?4:7);
    data={...data,siege};
  }
  if(id==='ep131x9')data={...data,theme:'night'};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
