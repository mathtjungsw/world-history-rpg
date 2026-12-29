import { rampart } from './group4-fields.js';

// 2턴과 효과량은 각색이다. 전황 창에서 근거가 된 장면과 따로 읽는다.
const moments={
  fbLeg:['군기 수레를 에워싼 보병',['나폴리 대학교 사료집 · 레냐노의 밀라노 측 기록','https://www.rm.unina.it/didattica/fonti/anto_bme/cap_VII/VII_6.htm'],
    '레냐노에서 황제의 돌격에 동맹군 일부가 밀려났다. 그러나 밀라노 보병은 군기 수레 곁에서 자리를 지켰다.',
    '적 창병 선봉대의 공격력과 방어력이 20% 줄어요. 부상자를 돌보며 퇴로를 지키세요.',
    {type:'weaken',units:['spear-1'],rate:.8}],
  ukFour:['안개 속 말발굽 소리',['나가노시 · 제4차 가와나카지마 전투 재현','https://kawanakajima.nagano.jp/illusts/4th/'],
    '나가노시가 재구성한 하치만바라의 아침이다. 안개 속에서 말발굽 소리를 들은 다케다군은 눈앞에 누가 왔는지 정찰병을 보내 살폈다.',
    '적 창병 선봉대가 혼란에 빠져 한 차례 쉬어요. 안개 속에서 선봉대와 지휘대를 찾아 제압하세요.',
    {type:'confuse',units:['spear-1']}],
  zfQu:['돌아서 온 정예병',['삼국지 권36 · 장비전','https://zh.wikisource.org/wiki/三國志/卷36'],
    '장비가 정예병을 이끌고 다른 길로 돌아와 장합군을 가로막았다. 길이 좁아 앞뒤의 군사들이 서로 도울 수 없었다.',
    '적 창병 선봉대의 공격력과 방어력이 20% 줄어요. 선봉대와 지휘대를 모두 제압하세요.',
    {type:'weaken',units:['spear-1'],rate:.8}],
  gpLyc:['사람보다 먼저 닿은 그림자',['플루타르코스 · 폼페이우스전 32장','https://topostext.org/work/183#32.5'],
    '플루타르코스의 설명에 따르면 로마군이 지는 달을 등지고 다가오자 그림자가 길게 뻗었다. 폰토스군은 거리를 잘못 짐작해 너무 일찍 창을 던졌다.',
    '적 창병 선봉대가 한 차례 쉬어요. 그 사이에 지휘대를 노리세요.',
    {type:'confuse',units:['spear-1']}],
  afAsh:['가시나무 아래 맞물린 방패',['애서 · 알프레드 전기 37~39절','https://www.gutenberg.org/cache/epub/63384/pg63384-images.html'],
    '애서의 전기에 따르면 알프레드는 형을 기다리지 못하고 방패벽을 갖춰 비탈을 올랐다. 작은 가시나무 둘레에서 두 군대가 부딪쳤다.',
    '적 창병 선봉대가 최대 병력의 20%를 잃어요. 이 피해만으로 퇴각하지는 않아요.',
    {type:'hurt',unit:'spear-1',rate:.2}]
};

const terrain={
  fbLeg:['..fff....ff.','..ff........','......f....f','...f........','............','....f.......','.....ff....f','ff....ff....','f..ff....ff.'],
  ukFour:['...rrr...mmm','....rrr...ff','.....rr.....','.....f......','............','.......f....','....rr.....f','...rr....ff.','..rr...fff..'],
  zfQu:['mmmm....mmmm','mm...mm...mm','...mmmm....m','..f.....f...','....f.......','...f....ff..','.....mm....f','mm..mmm....m','mmmm....mmmm'],
  gpLyc:['mm...ff...mm','...ffff....m','....f...f...','...f........','.....f......','.......f....','.f...f......','..ff..fff..m','m...ff...mmm'],
  afAsh:['mmm......mmm','.mm..f...mm.','...ff.......','......f.....','............','...f....ff..','......f.....','.....ff..mmm','mm....fff.mm']
};

export function eighteenthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['staufen','kenshin','zhangfei','pompey','alfred'].includes(book))return data;
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c')))data={...data,siege:rampart(rows,7)};
  if(['gpLyc','zfFall'].includes(id))data={...data,theme:'night'};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
