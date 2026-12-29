import { rampart } from './group4-fields.js';

// 네 사람이 선 자리에서 본 지형. 좌표와 수치, 지속 시간은 전술 게임을 위한 설정이다.
const moments={
  ep124x13:['언덕에 닿은 예비 포대',['가리발디 기념박물관 · 베체카 전투','https://www.museocivicogaribaldino.it/la-storia-battaglia-di-vezza-d-oglio/21-storia/58-battaglia-di-bezzecca.html'],
    '다친 다리 때문에 마차로 이동하던 가리발디가 예비 포대를 불러 마을 앞 높이에 세웠다. 흩어졌던 포들이 한곳에 불을 뿜었다.',
    '포격을 받은 적 선봉대의 병력이 20% 줄어요. 마을 쪽으로 나아가 지휘대도 노리세요.',
    {type:'hurt',unit:'cavalry-1',rate:.2}],
  ep125x5:['강 건너 사라진 코끼리',['대월사기전서 본기 권10 · 14b~15a','https://thuvien.vietnamthuquan.eu/TacPham/dai-viet-su-ky-toan-thu-2585/chuong-26'],
    '레러이는 낮에는 깃발과 북을, 밤에는 불빛을 내보였다. 몰래 강을 건넌 병사와 코끼리가 동틀 무렵 퇴각하는 척한 본대를 쫓아온 명군을 덮쳤다.',
    '매복에 걸린 적 선봉대가 한 차례 멈춰요. 강 양쪽의 건널목을 살피고 지휘대를 치세요.',
    {type:'confuse',units:['spear-1']}],
  ep126x11:['바람이 멎은 틈',['러시아 대통령도서관 · 강구트 해전','https://www.prlib.ru/history/619440'],
    '바람이 잦아들자 러시아군은 노를 저어 스웨덴 주력의 봉쇄선을 넘었다. 고립된 분함대가 항복을 거절하자 선발대를 맡은 표트르가 공격을 명했다.',
    '고립된 적 선봉대의 공격력과 방어력이 20%씩 줄어요. 배를 돌려 기함도 함께 노리세요.',
    {type:'weaken',units:['gunboat-1'],rate:.8}],
  ep127x1:['등 뒤에서 불어온 눈보라',['스웨덴 군사 기념물 협회 · 나르바 전투','https://svmm.se/slaget-vid-narva-1700-es02/'],
    '스웨덴군 뒤에서 불어온 눈보라가 러시아군의 눈앞을 가렸다. 카를 12세가 이끄는 군대는 나르바를 둘러싼 포위선 가까이 다가갔다.',
    '눈보라에 시야를 잃은 적 선봉대가 한 차례 멈춰요. 포위선 틈을 지나 지휘대와 선봉대를 격파하세요.',
    {type:'confuse',units:['cavalry-1']}]
};
const terrain={
  ep124x8:['mm..fff..mmm','m.ff...mmm..','..f....m....','...f........','..f..m....f.','..........f.','ff.....m....','..f....mm..f','mmm.ff..mm..'],
  ep124x9:['sss....ccccc','..s.ff.c...c','....ff.c...c','..f........c','.......c...c','...........c','...f...c...c','.fff..fc...c','m.....fccccc'],
  ep124x13:['mmm...mmm.ff','mm.ff....fff','m..f.....ff.','...f....f...','.....f......','...f.......f','..ff...f..ff','mf...mm....f','mm..mmm.f...'],
  ep125x5:['ff...rrr...f','..f..rr...ff','....rr....ff','..f.bb......','....rr...f..','..........f.','..f.rr...fff','...f.rr..ff.','ff....rr..f.'],
  ep125x6:['...rr...ffff','...rr..fff..','...rr.ff....','...bb.....ff','...rr....f..','...bb.......','...rr.f..fff','...rr..ff...','....rr..ffff'],
  ep126x4:['....sss..fff','..sssssss..f','sssssssssss.','ssssssssssss','ssssssssssss','ssssssssssss','.sssssssssss','...sssssss..','fff...sss...'],
  ep126x11:['....ssssss..','...sssss..ss','.ssssss..sss','ssssssssssss','ssss.sssssss','ssssssssss..','sssssssssss.','..sssss..sss','...sss....ss'],
  ep126x9:['ffff...fffff','ff....f...ff','.......f....','..f.........','.....f......','..........ff','..ff..f.....','ffff....f...','ff...ffff...'],
  ep127x1:['..fff..ccccc','..f....c...c','...ff..c...c','...........c','.......c...c','...........c','...f...c...c','..fff..c...c','ff...f.ccccc'],
  ep127x10:['fffff...ffff','ff...f......','....f.......','.........f..','...f....f...','..........ff','...f..f..fff','..f.....ffff','..ff...fffff']
};

export function thirteenthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['garibaldi','leloi','peterI','charlesXII'].includes(book))return data;
  const rows=terrain[id]??data.rows.map((row,y)=>row.replace(/[mr]/g,(mark,x)=>
    data.units.some(u=>u.x===x&&u.y===y)?'.':mark));
  const build=book==='leloi'?data.build:id==='ep127x1'?'stockade':'west';
  data={...data,rows,build};
  if(['ep124Dijon','ep124Reggio','ep124x9','ep125x6'].includes(id))data.theme='night';
  if(!data.siege&&rows.some(row=>row.includes('c')))data.siege=rampart(rows,7);
  if(!Object.hasOwn(moments,id))return data;
  const [title,source,text,detail,effect]=moments[id];
  return {...data,turns:data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]})};
}
