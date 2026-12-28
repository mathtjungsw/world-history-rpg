import { rampart } from './group4-fields.js';

// 전황의 변화는 2턴에 보여 준다. 통로, 거리, 피해량과 지속 시간은 게임용이다.
const turns={
  ep119x1:['마지막 사람이 내린 무기',['플루타르코스 『크라수스전』 9장','https://www.livius.org/sources/content/plutarch/plutarchs-crassus/plutarch-on-spartacus?level=2'],
    '한 사람이 절벽 위에서 무기를 내려 주고 마지막으로 줄을 탔다. 뒷길이 없다고 믿은 로마군은 자기들 등 뒤에서 공격을 받았다.',
    '기습을 당한 적 선봉대가 한 차례 멈춰요. 절벽 아래로 돌아 지휘대를 노리세요.',
    [{type:'confuse',units:['spear-1']}]],
  ep120x7:['오군이 줄을 맞추기 전에',['삼국지 권17 · 장료전','https://zh.wikisource.org/wiki/三國志/卷17'],
    '장료는 밤에 지원자 팔백 명을 모았다. 날이 밝자 성을 나가 오군의 대오가 채 갖춰지기 전에 손권의 깃발 가까이 밀고 들어갔다.',
    '급습을 받은 적 선봉대가 한 차례 멈춰요. 성문을 지나 오군 지휘대를 노리세요.',
    [{type:'confuse',units:['infantry-2']}]],
  ep121x6:['돛을 채운 바람',['고려사 권113 · 정지전','https://db.history.go.kr/goryeo/level.do?levelId=kr_113r_0010_0050_0020&types=r'],
    '비가 그치고 바람이 유리해지자 정지는 돛을 올렸다. 박두양으로 나아간 고려 수군 앞에 왜구가 큰 배 스무 척을 앞세웠다.',
    '순풍을 타고 접근해 화포를 쏴요. 적 선봉대의 병력이 20% 줄어요. 기함도 함께 노리세요.',
    [{type:'hurt',unit:'kwaeseon-2',rate:.2}]],
  ep122Mine:['한 번 더 무너진 성벽',['아크바르나마 · 치토르 성벽의 두 폭발','https://indike.org/pramana/in.darkages.mughal.akbar.akbarnama~en-beveridge.463'],
    '첫 폭발이 일어나자 양쪽 병사들이 무너진 자리로 달려갔다. 뒤늦게 두 번째 폭발이 일어나 공격군과 수비군이 모두 피해를 입었다.',
    '적 선봉대의 공격력과 방어력이 20%씩 줄어요. 성벽 앞으로 서두르지 말고 대열을 지키세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep123x1:['불빛 뒤의 북소리',['후한서 권47 · 반초전','https://zh.wikisource.org/wiki/後漢書/卷47'],
    '바람이 거세진 밤, 반초가 흉노 사절의 숙소에 불을 놓았다. 뒤에 숨은 열 명은 북을 울렸고 다른 이들은 무기와 쇠뇌를 들고 문 양옆에 숨었다.',
    '북소리에 놀란 적 선봉대가 한 차례 멈춰요. 숙소 문 양옆을 살피고 지휘대를 노리세요.',
    [{type:'confuse',units:['spear-1']}]]
};
const terrain={
  ep119x1:['mmmmmmmmmmff','mmmm..mmm.ff','mm...fmm...f','..f.........','...mmm......','..fm....f...','...m.f....ff','.....f...fmm','mf.....ffmmm'],
  ep120Hefei:['cccc...ffff.','c..c....ff..','c..c..ff....','..........f.','...c..f.....','............','c..c..ff....','c..c....ffff','cccc..f...ff'],
  ep120x7:['cccc..fff...','c..c..ff....','c..c....f..f','..........f.','...c..f.....','............','c..c...f....','c..c..rrr..f','cccc.rrddrr.'],
  ep121Jinpo:['fff..sss....','..ssssss...f','..ssssssss..','sssssssssss.','ssssssssssss','ssssssssssss','ssssssssssss','...sssssssss','ff...sssssss'],
  ep121Gunsan:['..sss...ssss','.sssss.sssss','ssssssssss..','sssssssssss.','ssss.sssssss','ssssssssssss','sssssss.ssss','.ssssss..sss','..ssssssssss'],
  ep121x6:['....sssss..f','ff..ssssss..','..sssssssss.','ssssssssssss','ssssssssssss','ssssssssssss','sssssssssss.','.sssssssss..','..sss..ss.ff'],
  ep122Mine:['mm..mf.ccccc','m..ff..c...c','m......c...c','.....f.....c','.......c...c','...........c','m..ff..c...c','mm..f..c...c','mmm....ccccc'],
  ep123x1:['....f..ccccc','...ff..c...c','..f....c...c','...........c','....f..c...c','...........c','......fc...c','ff.....c...c','..ff...ccccc'],
  ep123Yanqi:['.f..dd..ff..','....rd....ff','...rr.....ff','.........f..','...dd.......','...rr.......','..f.........','...rr....ff.','...dd...ff..']
};

export function twelfthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['spartacus','zhangliao','jeongji','akbar','banchao'].includes(book))return data;
  const rows=terrain[id]??data.rows.map((row,y)=>row.replace(/[mr]/g,(mark,x)=>
    data.units.some(u=>u.x===x&&u.y===y)?'.':mark));
  const build=book==='akbar'?'indic':book==='spartacus'?'classic':id==='ep123x1'?'stockade':data.build;
  data={...data,rows,build};
  if(id==='ep122x1'){
    const rename=t=>t.replaceAll('마우코트','만코트');
    data={...data,goal:rename(data.goal),route:{...data.route,stages:data.route.stages.map(s=>({...s,name:rename(s.name)}))},
      turns:data.turns.map(t=>({...t,talk:t.talk.map(l=>({...l,text:rename(l.text)}))}))};
  }
  if(book==='banchao')data.region='arid';
  if(['ep123x1','ep119Sorties','ep120YeFirst'].includes(id))data.theme='night';
  if(!data.siege&&rows.some(row=>row.includes('c'))){
    if(id==='ep120x8')data.siege={...rampart(rows,0),passages:[{name:'합비성 출입로',cells:[[0,4]]}]};
    else data.siege=rampart(rows,['ep120x7','ep120Hefei'].includes(id)?3:7);
  }
  if(!Object.hasOwn(turns,id))return data;
  const [title,source,text,detail,effects]=turns[id];
  return {...data,turns:data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]})};
}
