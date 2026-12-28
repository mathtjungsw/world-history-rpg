import { rampart } from './group4-fields.js';

// 직속 선봉, 상륙, 도강, 매복, 신호에 따른 정면 공격을 둘째 턴에 한 번만 연출한다.
const tactics={
  ep153x5:['강 한가운데 멈춘 말',['오카자키시 관광협회 · 다다카쓰의 일화','https://okazaki-kanko.jp/feature/ieyasu-retainer/top'],
    '상대의 눈앞에서 태연히 말에게 물을 먹였다는 일화가 전한다. 다다카쓰가 강가에 머무는 사이 건너편의 선두가 주춤한다.',
    '강 너머의 창병 선봉대가 한 차례 움직이지 못해요. 이 틈에 물가의 빈 길을 지키세요.',
    [{type:'confuse',units:['spear-1']}]],
  ep154x3:['고개에서 내려온 군사들',['히로시마현 문서관 · 중세 연표','https://www.pref.hiroshima.lg.jp/soshiki_file/monjokan/nenpyou/nenpyou-cyusei2.pdf#page=53'],
    '섬에 건너온 모리군이 산등성이 너머에서 모습을 드러냈다. 스에군이 진을 돌리기도 전에 공격이 시작됐다.',
    '산 쪽에 깃발이 나타나요. 기습에 노출된 적 선봉의 공격력과 방어력이 20%씩 줄어요.',
    [{type:'flags',side:'wa',cells:[[4,1],[5,1]]},{type:'weaken',units:['spear-1'],rate:.8}]],
  ep155River:['비바람 속에 울린 북',['원사 권4 · 세조본기','https://zh.wikisource.org/wiki/元史/卷004'],
    '쿠빌라이는 바람과 비로 강이 어두운 가운데 깃발을 올리고 북을 치게 했다. 부대가 세 길로 나란히 움직였다.',
    '세 길의 깃발이 올라요. 남송의 지휘대도 전진하니 강을 건너는 동안 거리를 살피세요.',
    [{type:'flags',side:'mongol',cells:[[3,1],[3,4],[3,7]]},{type:'order',units:['infantry-1'],ai:'advance'}]],
  ep156Forum:['갈대밭 옆의 좁은 길',['카시우스 디오 · 로마사 46권 37장','https://lexundria.com/dio/46/cy'],
    '안토니우스가 숨겨 둔 군사들이 판사의 선두를 향해 나왔다. 좁은 길에서 앞서 가던 부대와 뒤따르던 신병들이 갈라졌다.',
    '매복에 걸린 선봉대가 한 차례 쉬어요. 뒤따르는 군사들은 계속 움직여요.',
    [{type:'confuse',units:['spear-1']}]],
  ep157Bovanum:['보루에서 오르는 연기',['아피아노스 · 내전기 1권','https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Appian/Civil_Wars/1*.html'],
    '멀리 떨어진 보루에서 연기가 올랐다. 술라는 별동대가 보낸 신호를 보고 정면의 방어선을 공격했다.',
    '성벽을 지키는 선봉의 공격력과 방어력이 20%씩 줄어요. 두 문 가운데 비는 곳을 살피세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]]
};
const approaches={
  ep153x5:['mm...rr...ff','m...rr.....f','....r.......','...bb.......','....rr......',
    '.....r......','....bb....f.','....rr...ff.','..f..rr..fff'],
  ep154x1:['.m..c...mm..','....c..ff.m.','....c....f..','......f.....','....c.......',
    '..........f.','....c.....ff','....c..ff..m','mm..c..ff.mm'],
  ep154x3:['mmmmm..ff...','..mm..ff..ff','...f.....ff.','..f.........','............',
    '.....f......','.f.....f...s','....sss..sss','ssssssssssss'],
  ep154x4:['ffrr.....rrr','...rr..cccc.','.......c....','...ff.......','....f..c....',
    '............','..ff...c....','.....r.cccc.','ff..rrr....r'],
  ep155River:['..f.rrr..ff.','...rrr....f.','....rrr.....','....bbb.....','.....rr.....',
    '.....rrr....','.....bbb....','....rrr...ff','..f.rrr..fff'],
  ep156Forum:['rrrrrr......','...ffff..rrr','.f.ffff...rr','.....f......','............',
    '...f.....f..','...ffff...f.','..fffff..rrr','rrrrrrr.rrrr'],
  ep157x3:['mf..ff.cccc.','..f....c....','.......c....','............','....f..c....',
    '............','..f....c....','...f...c....','fff....cccc.']
};

const attacks=new Set(['ep153Kami','ep153Yoshida','ep153Kake','ep153FirstNaga','ep153Koyama','ep153Outer','ep153Iwa','ep153Hachi','ep153Gifu',
  'ep154Kagami','ep154Matsuo','ep154Maki','ep154Yano','ep154Shiraga','ep154x4',
  'ep155Guo','ep156Machaerus','ep156Samosata','ep156Phraata',
  'ep157Pompeii','ep157Aeculanum','ep157Bovanum','ep157Ladders','ep157Rampart','ep157Piraeus','ep157x3']);

export function fifthGroupField(key,data) {
  const id=key.split('/')[1];
  // 구판 경유 안내는 이전 전투에 남겨 두고, 새 출전에서만 디라키움의 구원 대상을 바로잡는다.
  if (id==='ep156x2') data={...data,route:{...data.route,brief:'흩어진 병사들을 수습하고 해안의 군단 진지를 지원하세요.'}};
  if (Object.hasOwn(approaches,id)) data={...data,rows:approaches[id]};
  if (!data.siege && (id==='ep154x1'||attacks.has(id))) {
    data={...data,siege:rampart(data.rows,id==='ep154x1'?4:7)};
  }
  if (!Object.hasOwn(tactics,id)) return data;
  const [title,source,text,detail,effects]=tactics[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
