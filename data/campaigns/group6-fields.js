import { rampart } from './group4-fields.js';

// 한 전장에 한 번, 원전에 단서가 있는 전술을 둘째 턴의 전열 변화로 각색한다.
const tactics={
  ep158x5:['둑 위로 날아간 투창',['타키투스 『연대기』 2권 20장','https://classics.mit.edu/Tacitus/annals.2.ii.html'],
    '게르마니쿠스가 보병을 잠시 물렸다. 발사 장치가 던진 투창이 제방 위에 쏟아졌다.',
    '둑을 지키던 창병 선봉대가 최대 병력의 20%만큼 피해를 입어요. 열린 두 길로 전진하세요.',
    [{type:'hurt',unit:'spear-1',rate:.2}]],
  ep159x3:['수레에서 내린 배',['카시우스 디오 『로마사』 68권 26장','https://moderntranslationproject.com/cassius-dio/roman-history/foster/book-68/'],
    '목재가 귀한 강변에 수레로 실어 온 배들이 나타났다. 일부는 다리가 되고 일부는 강을 건널 듯 이리저리 달려 시선을 끌었다.',
    '다른 물목으로 유인된 적 선봉이 한 차례 움직이지 못해요. 그 사이 다리로 향하세요.',
    [{type:'confuse',units:['spear-1']}]],
  ep160x5:['낮의 기습',['크리스토 프라셔리 『알바니아 역사』','https://november8ph.ca/wp-content/uploads/2023/11/history-of-albania.pdf'],
    '스칸데르베그가 모습을 감춘 동안 긴장이 풀린 오스만군의 진영에 갑자기 말발굽 소리가 울렸다.',
    '기습당한 선봉대가 한 차례 멈춰요. 다른 적의 움직임을 살펴보세요.',
    [{type:'confuse',units:['spear-1']}]],
  ep161x4:['울타리 너머에서',['프로아사르 『연대기』 · 푸아티에','https://sourcebooks.fordham.edu/basis/froissart-full.asp'],
    '울타리 사이로 몰려든 프랑스군을 향해 양옆의 궁수들이 활을 당겼다. 왕자의 군사들이 반격할 자리가 열렸다.',
    '좁은 길로 들어온 적 선봉의 공격력과 방어력이 20%씩 줄어요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep162x2:['뒤로 가는 깃발',['프로아사르 『연대기』 1부 2편 175장','https://fr.wikisource.org/wiki/Les_Chroniques_de_Sire_Jean_Froissart/Livre_I,_Partie_II/Chapitre_CLXXV'],
    '뒤 게클랭의 깃발이 뒤로 움직였다. 퇴각이라고 생각한 상대편 일부가 유리한 자리를 떠나 추격을 시작했다.',
    '대열에서 떨어져 나온 적 선봉의 공격력과 방어력이 20%씩 줄어요. 뒤따르는 부대에 주의하세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]]
};
const approaches={
  ep158x0:['mm....mmmmm.','.mm...fccccc','...f...c....','............','....f..c....',
    '............','..f....c....','....mm.cccc.','..m..mmm....'],
  ep158x5:['rr...ffccfff','.rr.ff.c...f','..r....c....','............','..f....c....',
    '............','...f...c..ff','..ff...c.fff','.fff...cf..f'],
  ep159x2:['m..mm.cccc..','....m..c....','..f....c....','............','....f..c....',
    '............','..f....c...m','...ff..cccmm','....fm....mm'],
  ep159x3:['....rr...m..','...rrr......','...rr....f..','...bb.......','...rr.......',
    '...rr.......','...bb.......','..rrr...f...','...rr...ff..'],
  ep160x5:['mff..ff...mm','fff.f....f.m','ff...f......','..f.........','............',
    '.....f......','..ff........','.....ff...ff','mff..fff.fff'],
  ep161x4:['ff..f..ffff.','....ff.....f','..ffff......','.....f......','............',
    '...f.f......','...fff...f..','....ff...ff.','mmm.ff..ffff'],
  ep162x2:['.m...mm....m','.....ff..m..','..f......f..','............','..f.........',
    '............','...ff.....f.','rr...ff....r','.rrrrrrrrrrr']
};

const attacks=new Set([
  'ep158x0','ep158Arduba','ep158x5','ep159Heights','ep159x2',
  'ep160Danja','ep160Berat','ep160Elbasan',
  'ep161Night','ep161Arouille','ep161Issoudun','ep161Vierzon','ep161Romorantin','ep161Reims',
  'ep162Melun','ep162Rolleboise','ep162Mantes','ep162Meulan','ep162Tarascon','ep162SaintYrieix','ep162Brantome',
  'ep162Ussel','ep162Montmorillon','ep162Moncontour','ep162Severe','ep162Broue','ep162Benon','ep162Fontenay',
  'ep162Hennebont','ep162Bergerac','ep162Castillon','ep162Duras','ep162Breteuil','ep162Cherbourg'
]);

export function sixthGroupField(key,data) {
  const id=key.split('/')[1];
  if (Object.hasOwn(approaches,id)) data={...data,rows:approaches[id]};
  if (!data.siege && attacks.has(id)) data={...data,siege:rampart(data.rows,7)};
  if (!Object.hasOwn(tactics,id)) return data;
  const [title,source,text,detail,effects]=tactics[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
