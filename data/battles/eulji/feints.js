import { fight, come } from '../liubei/kit.js';
import { adapted as say, commentary } from '../../stories/lines.js';
import { at } from '../army.js';

// 을지문덕전의 일곱 교전 가운데 두 번째부터 여섯 번째. 지명과 개별 기동은 전하지 않는다.
// 한쪽 끝까지 달리기만 하지 않도록 지연, 엄호, 돌파와 재집결을 번갈아 맡긴다.
const skirmishes=[
  ['ejDust','두 번째 · 마른 길의 먼지',4,[
    '..mmm......mm','.....ff......','...f.....f...','......mm.....','.............','..f...m..f...','.....mm....f.','...f.....f...','mm.........mm'
  ],{hold:5},[
    ['cavalry',1,2],['cavalry',1,5],['horsearcher',1,3],['spear',2,6],['archer',0,4],['infantry',3,3],['infantry',2,4]
  ],'내려다보니 말발굽이 일으킨 먼지 속에 두 줄이 보였다. 한 줄은 유난히 느렸다.',
    '아까 다친 사람들입니다. 들것을 메고는 따라올 수가 없습니다.',
    '그럼 여기서 기다리세. 저들이 쉬는 줄 알면 안 되니 북은 계속 쳐라.',
    '뒤처진 들것이 지나도록 다섯 턴을 버틴다.'],
  ['ejFork','세 번째 · 달라진 발자국',4,[
    'mm........mmm','....fff......','..f....ff....','.............','.......mm...m','.....f.......','..f.......f..','....ff...f...','mmm.......mmm'
  ],{reach:[[11,2],[12,2],[12,3]],to:'북동쪽 갈림길'},[
    ['cavalry',2,5],['horsearcher',1,2],['spear',10,2],['infantry',9,3],['infantry',8,6],['archer',2,4],['cavalry',1,6],['archer',11,1]
  ],'산모퉁이를 돌던 말이 갑자기 멈췄다. 고삐가 팽팽히 당겨졌다.',
    '길에 우리와 반대로 찍힌 말발굽 자국이 있습니다. 놈들이 먼저 돌아왔습니다.',
    '내가 위쪽으로 간다. 발자국을 지울 것 없다. 저들도 이쪽을 보아야 하니까.',
    '막아선 적을 피해 북동쪽 갈림길로 빠져나간다.'],
  ['ejDrum','네 번째 · 대답 없는 북',5,[
    'f....f...ffff','...ff....ff..','..f....f.....','.....f..f....','.............','...f.....f...','......ff.....','..f.....fff..','fff..ff....ff'
  ],{hold:6},[
    ['cavalry',1,3],['horsearcher',0,2],['archer',0,6],['spear',2,4],['infantry',2,2],['infantry',2,6],['cavalry',8,5],['spear',9,3]
  ],'네 번째로 북을 치자 숲 저편에서 돌아와야 할 소리가 뚝 끊겼다.',
    '이제 우리도 가야 합니다. 아직 저쪽에서 대답이 없지만…',
    '북을 한 번만 더 쳐 보게. 나무에 막힌 소리는 저들도 듣기 힘들 터이니.',
    '숲길을 지키며 여섯 턴 동안 흩어진 군사를 기다린다.'],
  ['ejFord','다섯 번째 · 물에 잠긴 바퀴',5,[
    '.......rr....','..f.....rr...','.....f..rr...','........r....','.............','.............','..f....rr..f.','......rr.....','f.....rr....f'
  ],{reach:[[9,4],[9,5],[10,4],[10,5]],to:'여울 건너 집결지'},[
    ['cavalry',1,3],['spear',7,4],['spear',9,3],['infantry',2,4],['cavalry',1,6],['archer',10,6],['horsearcher',1,2],['infantry',11,5]
  ],'수레 하나가 물가에 기울었다. 군사가 쌀자루를 붙든 채 바퀴를 돌렸다.',
    '저들이 쌀을 묻고 떠나더니, 이젠 우리도 버려야 합니까?',
    '짐을 풀어 한 사람씩 나눠 져라. 버리고 갈 것은 수레 한 대면 족하다.',
    '물가에 몰린 대열을 이끌고 여울 건너 집결지에 닿는다.'],
  ['ejReed','여섯 번째 · 풀어 둔 끈',6,[
    'mm......ff..m','..f...f..m...','.........m...','...f...f.....','......m......','......m......','...f.....f...','..f....f.....','mm....f....mm'
  ],{reach:[[11,6],[12,6],[11,7],[12,7]],to:'남동쪽 둔덕'},[
    ['cavalry',1,5],['horsearcher',1,2],['spear',8,6],['cavalry',8,3],['infantry',2,4],['archer',10,5],['infantry',10,7],['spear',9,7],['archer',1,6]
  ],'해진 신발을 묶다가 문덕이 고개를 들었다. 언덕 위 깃발이 이쪽으로 기울었다.',
    '기병이 또 옆으로 돕니다. 적이 언제 멈출지 어찌 아십니까?',
    '나도 모른다. 저 말의 콧김이 우리 발보다 먼저 잦아들기를 바랄 뿐이다.',
    '돌아드는 기병을 피해 남동쪽 둔덕으로 옮긴다.']
];
export const middle=skirmishes.flatMap(([id,name,level,rows,win,guards,text,reply,order,aim],index)=>{
  const lines=[say(null,text,{scene:'hungryFaces'}),say('yeontaejo',reply),say('eulji',order)];
  if(!index)lines.unshift(commentary('삼국사기 권44 을지문덕전',null,'기록에는 하루에 일곱 번 맞붙었다고 나온다. 한 번 한 번의 사정은 남아 있지 않다. 여기서는 물러나는 대열을 따라가 본다.',{scene:'hungryFaces'}));
  const retreat=!!win.reach;
  const battle=at(fight(name,'sui',rows.join('\n'),{
    mine:'goguryeo',me:[['eulji',5,4],['yeontaejo',4,3]],
    size:[4,6],spots:[[4,4],[4,5],[5,3],[5,5]],choose:'goseung imunjin gojeongui eulmil gangisik',win,
    foe:guards.map(([type,x,y],i)=>[type,x,y,i===0?2:0,x<=3?'advance':'guard']),
    victory:{title:retreat?'다음 길을 열었다':'뒤처진 대열을 기다렸다',verb:'유인'},
    turns:[[1,[],say('eulji',aim)],[3,[come('cavalry-1')],say(null,[
      '낮게 깔린 먼지 속에서 적의 말이 다시 달려왔다.','산길을 돌아온 말과 뒤쫓던 말의 울음이 겹쳤다.',
      '나무 너머에서 아주 낮게 두 번, 북을 두드리는 소리가 났다.','젖은 수레바퀴가 한 번 돌더니 옆으로 쓰러졌다.','마른 입술에 피가 비쳤다. 적도 아군도 나팔수가 숨을 골랐다.'
    ][index])]]
  }),level,6+index);
  return [{id:id+'Story',name:name+' · 배경',lines},{id,name,battle}];
});
