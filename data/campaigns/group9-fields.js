import { rampart } from './group4-fields.js';

// 원정의 기록과 게임의 전술 효과는 따로 읽을 수 있게 한다.
const tactics={
  ep173x1:['성벽 너머로 날아간 돌',['피예 승전비 · 나일강 원정','https://www.attalus.org/egypt/piye.html'],
    '흙을 쌓은 비탈에 발판을 세웠다. 궁수가 활을 놓고 투석병이 돌을 던지자 성벽 너머까지 닿았다.',
    '성문을 지키는 적 창병 선봉이 최대 병력의 20%만큼 피해를 입어요.',
    [{type:'hurt',unit:'spear-1',rate:.2}]],
  ep174x0:['두 번째로 들어간 물길',['리히트하임 역 · 에바나의 아들 아흐모세의 자서전','https://staffsites.sohag-univ.edu.eg/uploads/986/1540673078%20-%20Ahmos%20son%20of%20Abana%2C%20Translation.pdf'],
    '에바나의 아들이 제드쿠에서 두 번째로 싸웠다. 먼저 들어간 배가 시선을 끄는 동안 뒤따른 뱃사람들이 둑으로 올랐다.',
    '먼저 들어간 배에 시선을 빼앗긴 적 선봉이 한 차례 멈춰요. 물길을 건너 두 부대를 노리세요.',
    [{type:'confuse',units:['spear-1']}]],
  ep175Worokoro:['동틀 무렵의 돌파',['이브 페르송 · 제국으로 가는 길','https://webmande.net/bibliotheque/yperson/010versEmpire.html'],
    '포위망을 빠져나오던 이들의 발걸음이 뚝 끊겼다. 날이 밝을 무렵 남은 수비병들이 한꺼번에 돌파를 시도했다.',
    '대열을 벗어난 적 선봉의 공격력과 방어력이 20%씩 줄어요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep176x1:['성 밖의 물길',['에티오피아 12학년 역사 교과서 · 메켈레','https://cerboed.gov.et/sites/default/files/Resources/Grade%2012%20History_0.pdf#page=79'],
    '타이투 황후의 병사들이 물을 길어 가는 길을 차단했다. 성안의 이탈리아군은 마실 물을 구하기 어려워졌다.',
    '물이 부족한 적 선봉의 공격력과 방어력이 20%씩 줄어요. 성 밖의 포위선을 지키세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep177x3:['진영에 남겨진 짐',['존 손턴 · 서중부 아프리카사 5장','https://www.cambridge.org/core/books/abs/history-of-west-central-africa-to-1850/thirty-years-war-comes-to-central-africa/752FF659817B8E80D6555028C8EBC037'],
    '포르투갈군의 짐을 빼앗던 은징가의 병사들이 흩어졌다. 반격에 나선 적이 짐짝 사이로 밀려온다.',
    '짐에 길이 막힌 적 선봉이 한 차례 움직이지 못해요. 그 틈에 퇴로를 여세요.',
    [{type:'confuse',units:['spear-1']}]]
};
const approaches={
  ep173x1:['.....ffccc..','..f....c..f.','.f.....c....','............','.......c....',
    '............','...f...c..f.','....ff.cccc.','..fff...fff.'],
  ep173Harbour:['.f...rrrrrrr','....rr..rrr.','...rr....fr.','...bb.......','...rr.......',
    '...rr.......','...bb.......','.f..rr...ff.','....rrrrrr..'],
  ep173x2:['...rr..cccc.','..rr...c....','...rr..c....','...bb.......','...rr..c....',
    '...bb.......','..frr..c....','....rr.cccc.','...rr..ff...'],
  ep174Foot:['...rrrr.fff.','...rr..f....','..ff.....f..','............','...f........',
    '............','..f......ff.','.rrrf.......','rrrrr...f...'],
  ep174x0:['.f..rrrrrr..','...rrr...rf.','...rr.....r.','...bb.......','...rr.......',
    '...bb.......','...rr....ff.','..rrr..f....','rrr...ff....'],
  ep174x1:['mm....mmm...','.mm...fcccc.','....f..c....','............','.......c....',
    '............','..f....c....','....m..cccc.','..mmmm...mm.'],
  ep176x1:['mm..mmf...mm','..mmm..ff..m','m..f.....f..','............','.....f......',
    '............','..ff........','rrr...f.mmmm','..rrrr..mm..'],
  ep177x3:['fff...fff...','.ff..ff...ff','..ff.......f','...f......f.','............',
    '...f........','.....ff..ff.','...fff...ff.','ff..f...ffff']
};

const attacks=new Set([
  'ep173x1','ep173x2','ep174x1','ep175Nyoso','ep175Bananke','ep175Tere','ep175Worokoro',
  'ep175Kenyera','ep175Sikasso','ep175Samamouroula','ep175Noumoudagha','ep177Ambaca','ep177Muxima'
]);

// 지형의 색과 건물은 그림에만 쓴다. 후대의 석성은 포르투갈 거점에 한정한다.
const regions={piye:'nile',ahmoseI:'nile',samori:'savanna',menelikII:'highland',nzinga:'tropical'};
export function ninthGroupField(key,data) {
  const [book,id]=key.split('/');
  if (!Object.hasOwn(regions,book)) return data;
  const region=id==='ep174x1'?'arid':regions[book];
  const build=book==='piye'||book==='ahmoseI'?'levant':
    ['ep177Ambaca','ep177Muxima'].includes(id)?'west':'mud';
  data={...data,region,build};
  if (Object.hasOwn(approaches,id)) data={...data,rows:approaches[id]};
  if (!data.siege && attacks.has(id)) data={...data,siege:rampart(data.rows,7)};
  if (!Object.hasOwn(tactics,id)) return data;
  const [title,source,text,detail,effects]=tactics[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
