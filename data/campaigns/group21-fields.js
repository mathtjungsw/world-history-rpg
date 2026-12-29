import { rampart } from './group4-fields.js';

// 국면의 근거와 게임 효과를 분리한다. 부대에 효과를 건 뒤에는 전황에도 대상이 남는다.
const moments={
  aaMan:['뒤로 돌아간 깃발',['튀르키예 이슬람백과사전 · 만지케르트 전투','https://islamansiklopedisi.org.tr/malazgirt-muharebesi'],
    '황제가 군대를 진영으로 물려 다시 모으려 했다. 그 신호를 도주로 받아들인 병사들이 있었다. 방금까지 술탄의 뒤를 쫓던 대열에 틈이 벌어진다.',
    '적 기병 선봉대의 공격력과 방어력이 20% 줄어요. 두 지휘 부대를 노리세요.',{type:'weaken',units:['cavalry-1'],rate:.8}],
  myYashi:['바다를 보고 있던 수비대',['다카마쓰시 야시마 안내 · 겐페이 야시마 전투','https://www.yashima-navi.jp/jp/history/entry-154.html'],
    '바다에서 공격할 줄 알았는데 남쪽 육지에서 연기가 피어올랐다. 다이라군은 민가가 타는 것을 보고 대군이 왔다고 여겼다고 한다.',
    '적 창병 선봉대가 혼란에 빠져 한 차례 쉬어요.',{type:'confuse',units:['spear-1']}],
  dmSuri:['바람이 돌아설 때',['구보이 아사미 · 스리아게하라의 바람 해설','https://rekishikaido.php.co.jp/detail/12541.html'],
    '다테군 쪽으로 날리던 흙먼지가 아시나군을 덮었다고 전한다. 전해지는 이야기를 토대로 당시 바람을 짐작한 장면이다.',
    '시야가 흐려져 적 창병 선봉대가 혼란에 빠지고 한 차례 쉬어요.',{type:'confuse',units:['spear-1']}],
  tmSal:['뱃전을 때리는 너울',['플루타르코스 『테미스토클레스전』 14장','https://lexundria.com/plut_them/14/prr'],
    '플루타르코스는 테미스토클레스가 바닷바람이 불 때까지 기다렸다고 전한다. 너울에 밀린 높은 배들이 그리스군 쪽으로 옆구리를 드러낸다.',
    '적 삼단노선 선봉대의 공격력과 방어력이 20% 줄어요. 적 지휘선 두 척을 모두 노리세요.',{type:'weaken',units:['trireme-1'],rate:.8}],
  rrCamp:['천막 사이의 전차',['카데시 전투 비문 · 전황 보고','https://intertextual.bible/read/battle-of-kadesh-inscriptions/1'],
    '왕의 진영까지 전차가 파고들었다. 이집트의 비문에는 왕이 병사들이 흩어진 틈에 직접 전차를 몰고 나섰다고 적혀 있다.',
    '전차가 뒤엉켜 적 전차 선봉대가 혼란에 빠지고 한 차례 쉬어요. 남은 턴 동안 버티세요.',{type:'confuse',units:['chariot-2']}]
};
const terrain={
  aaMan:['.mm......mmm','..mm.......m','...f....f...','....f.......','..........f.','............','.ff......ff.','.....mmm....','mm....mm..mm'],
  myYashi:['..ffffffffff','...fff...fff','ff..f.....ff','.f......f...','...ff.......','...f.....f..','...........f','..ff...fff..','fffff....fff'],
  dmSuri:['mmm......mmm','mm........mm','.m.....f...m','...f........','............','..f......ff.','...f........','mm......ff..','mmm....mmmmm'],
  tmSal:['mmm....ss...','..m..sssss..','..ssssssssss','ssssssssssss','ssssssssssss','ssssssssssss','sssssssssss.','..sssss...mm','...sss...mmm'],
  tmLine:['...ssss...mm','..sssss....m','.sssssssss..','ssssssssssss','ssssssssssss','ssssssssssss','ssssssssssss','sssss....sss','sss...mm...s'],
  rrCamp:['...f....rrr.','.......f.rr.','..f.......rr','...f......rr','..........rr','...f......rr','.........rr.','...ff...rr..','...f...rr...'],
  rrRally:['f........rr.','ff........rr','.....ff...rr','..........rr','...f......rr','..........rr','....ff....rr','.....f...rr.','....f....rr.'],
  rrWing:['....ff....rr','.........rr.','...f......rr','..........rr','..........rr','..........rr','..f.......rr','...ff....rr.','....f...rr..'],
  rrTurn:['........rr..','....f....rr.','..f.......rr','..........rr','..........rr','.........rr.','.........rr.','........rr..','......rrr...']
};

export function twentyFirstGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['alpArslan','yoshitsune','masamuneD','themistocles','ramesses'].includes(book))return data;
  if(book==='themistocles')data={...data,region:'mediterranean',build:'classic'};
  if(book==='alpArslan' && /^aa(?:Geo|Akh|Ani|Kakheti|Kartli|Sveri|Ercis|Van|Feint|Man)$/.test(id))data={...data,region:'highland'};
  if(id==='rrSher')data={...data,region:'nile'};
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c')))data={...data,siege:rampart(rows,7)};
  if(['myMiku','myHome','myAwa'].includes(id))data={...data,theme:'night'};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
