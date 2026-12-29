import { rampart } from './group4-fields.js';
import { historicalFormation } from './relief.js';

// 기록은 상황을, 2턴의 대상과 효과량은 게임 규칙을 설명한다.
const moments={
  tsFour:['안개 속의 말발굽',['나가노시 · 가와나카지마 전투 재구성','https://kawanakajima.nagano.jp/illusts/4th/'],
    '나가노시의 재구성에서는 안개 속에 말발굽 소리가 들린다. 신겐이 정찰을 보냈을 때는 이미 우에스기군이 코앞까지 다가와 있었다.',
    '안개 속에서 적 창병 선봉대가 혼란에 빠져 한 차례 쉬어요. 본진을 지키세요.',{type:'confuse',units:['spear-1']}],
  tcDet:['숲에서 몇 번을 나왔나',['캐나다 공군 교범 4장 · 디트로이트의 기만','https://www.canada.ca/en/air-force/corporate/policies-standards/royal-canadian-air-force-doctrine/ad-b-ga-403-000-fp-001-chapter-4.html'],
    '테쿰세의 전사들이 숲이 끊긴 곳을 몇 번이고 돌아 나왔다고 전한다. 요새에서 보면 계속 새 병력이 나타나는 것 같았다.',
    '적 총병 선봉대가 혼란에 빠져 한 차례 쉬어요.',{type:'confuse',units:['musket-1']}],
  ksJin:['함성이 잦아들 무렵',['선조수정실록 · 선조 25년 10월 1일','https://sillok.history.go.kr/id/knb_12510001_002'],
    '성 밖 언덕에서 조총이 일제히 울렸다. 김시민은 기다리다가 적의 함성이 잦아들 무렵 포를 쏘고 북을 치게 했다.',
    '적 창병 선봉대의 공격력과 방어력이 20% 줄어요. 동쪽 성문이 열리는 턴이에요.',{type:'weaken',units:['spear-1'],rate:.8}],
  wqRing:['수레 너머에 이는 모래',['사기 권111 · 위장군표기열전','https://zh.wikisource.org/wiki/史記/卷111'],
    '오천 기가 수레 진에서 나가자 흉노 기병이 맞섰다. 해가 기울고 바람이 거세졌다. 모래와 돌이 얼굴을 때려 양쪽 모두 앞을 볼 수 없었다.',
    '게임에서는 적 기병 선봉대가 혼란에 빠져 한 차례 쉬어요.',{type:'confuse',units:['cavalry-1']}],
  gyFire:['미리 길어 둔 물',['한국민족문화대백과사전 · 행주대첩','https://encykorea.aks.ac.kr/Article/E0062859'],
    '일본군이 성책 한쪽에 불을 집중시켰다. 수비군은 미리 준비해 둔 물로 불길을 잡고 화살과 돌로 맞섰다.',
    '적 창병 선봉대의 공격력과 방어력이 20% 줄어요. 남은 시간 동안 목책을 지키세요.',{type:'weaken',units:['spear-1'],rate:.8}]
};
const terrain={
  tsFour:['..rrr....mmm','...rrr....ff','....rrr....f','...f........','.......f....','............','....rr...f..','...rr....ff.','..rrr...fff.'],
  tcDet:['fffff....rrr','..ff..ff..rr','....ff.....r','...f..f....r','...f.......r','...f.......r','....ff....rr','..ff..ff.rrr','ff....f.rrrr'],
  ksJin:['mm.c...mmmmm','.f.c..ff..mm','...c.......m','............','...c........','...c........','...c...f....','rrrcrrrrrrrr','dddddddddddd'],
  wqRing:['m...m.....mm','..mm........','...f........','....f.......','............','....f.......','...f........','...mm....m..','mmm.....mm..'],
  wqWing:['mm....m....m','...f.......m','............','.......f....','.....f......','............','............','..ff........','mm......mm..'],
  gyFire:['mmmm...mmmmm','.mm....ff..m','...mm......m','...f........','...f........','...f........','...m...ff...','..mmm...rrrr','dddddddddddd'],
  gyStones:['mmm...mmmmmm','..mm.....mmm','...f.......m','............','...f........','...f........','...mf.......','...rrrrrr...','dddddddddddd']
};

export function twentiethGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['shingen','tecumseh','kimsimin','weiqing','gwonyul'].includes(book))return data;
  if(book==='weiqing')data=historicalFormation(book,id,data);
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c')))data={...data,siege:rampart(rows,7)};
  if(['ksNight','tcCane','tcCreek','tcWatch','wqYou','wqNight'].includes(id))data={...data,theme:'night'};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
