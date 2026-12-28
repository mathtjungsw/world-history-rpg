import { rampart } from './group4-fields.js';

// 기동·사기·엄호를 전술 규칙으로 옮긴다. 사료에 나오는 수치가 아니다.
const turns={
  ep178x5:['호수 위에 부는 바람',['코르테스의 제3차 보고서 · 첫 수전','https://en.wikisource.org/wiki/Letters_of_Cortes_to_Emperor_Charles_V_-_Vol_2/Third_letter%2C_May_15%2C_1522'],
    '바람을 기다리던 범선들이 돛을 올렸다. 코르테스는 카누들을 따라잡을 수 있게 된 순간을 황제에게 보고했다.',
    '범선에 따라잡힌 적 선봉대의 병력이 20% 줄어요. 기함과 선봉대를 모두 노리세요.',
    [{type:'hurt',unit:'kwaeseon-2',rate:.2}]],
  ep179x1:['등 뒤에 남은 물길',['멕시코 국립자치대 · 틀라텔롤코 공방','https://www.noticonquista.unam.mx/sites/default/files/2021-07/arriaga-tlatelolco-final.pdf'],
    '공격군이 급히 들어오느라 뒤쪽 수로를 마저 메우지 않았다. 수비군이 방향을 틀어 역습했다.',
    '물길에 몰린 적 선봉대는 한 번 쉬어요. 두 건널목으로 나누어 지휘대를 압박할 수 있어요.',
    [{type:'confuse',units:['spear-1']}]],
  ep180x1:['고갯길 끝의 벌판',['칠레 국립도서관 · 마리웨뉴 전투','https://www.memoriachilena.gob.cl/602/w3-article-95491.html'],
    '라우타로는 비야그라가 올라오는 길을 살폈다. 어느 땅에서 싸울지 먼저 고르는 일은 투카펠에 이어 이번에도 중요했다.',
    '길을 돌아 나온 적 선봉대가 한 차례 움직이지 못해요. 산 사이로 지휘대에 다가가세요.',
    [{type:'confuse',units:['spear-1']}]],
  ep181x5:['짚을 덧댄 방패',['베트남 국립역사박물관 · 떠이선 시대 탕롱','https://baotanglichsu.vn/vi/Articles/2001/65172/thang-long-ha-noi-thoi-tay-son.html'],
    '응옥호이 진지에서 청군이 사격했다. 짚을 덧댄 방패들이 빈틈을 메우고 그 뒤로 병사들이 다가섰다.',
    '사격이 막혀 흔들린 적 선봉대의 공격력과 방어력이 20%씩 줄어요. 양쪽 문을 살펴보세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep182x0:['무쏘보의 빗장',['페이어 『버마사』 17장','https://www.burmalibrary.org/sites/burmalibrary.org/files/obl/docs09/Phayre-History_of_Burma.pdf'],
    '무쏘보 사람들은 집을 에워싸고 목책을 세웠다. 흩어져 있던 사람들이 지킬 곳이 생겼다.',
    '목책 앞에서 적 선봉대가 한 차례 멈춰요. 두 문을 오가는 길을 열어 두세요.',
    [{type:'confuse',units:['spear-1']}]]
};

// 6월 말 공방을 양쪽에서 본다. 두 전장 모두 아군은 왼쪽에 둔다.
const canal=['.f.rrrrrr..f','....rrr.....','....rr...f..','....bb......','....rr.....r','....bb......','....rr..f...','..f..rr.....','f....rrrr..f'];
const terrain={
  ep178x5:['..ssss....ff','..ssssss...f','.sssssssss..','ssssssssssss','ssssssssssss','ssssssssssss','sssssssssss.','...ssssss...','ff...sss..ff'],
  ep178Canal:canal.map(row=>[...row].reverse().join('')),
  ep179x1:canal,
  ep180x1:['mmmm..f.mmmm','m....m....mm','...fm....f.m','....f.......','m.....f.....','....m....f..','...mmm......','mf....m..ffm','mmm..mm..mmm'],
  ep181x5:['..f....cccc.','.ff..f.c....','...f...c....','..........f.','.......c....','....f.......','...f...c....','f...ff.cccc.','..f...fff...'],
  ep182x0:['ff....fff..f','cccc...f....','...c....ff..','.....f......','...c.....ff.','.......f....','...c..f.....','cccc...f...f','ff...ff...ff']
};
const styles={cortesC5:'aztec',cuauhtemoc:'aztec',lautaro:'stockade',quangTrung:'timber',alaung:'stockade'};

export function tenthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!Object.hasOwn(styles,book))return data;
  const rows=terrain[id]??data.rows;
  data={...data,rows,build:styles[book]};
  if(!data.siege && rows.some(row=>row.includes('c')))data.siege=rampart(rows,id==='ep182x0'?3:7);
  if(book==='alaung'||book==='quangTrung'||id==='ep179Oaxaca'){
    const names=id==='ep179Oaxaca'?{'석궁병':'궁병'}:{'궁병':'조총병','쾌선':'경전선'};
    data.units=data.units.map(u=>names[u.name]?{...u,name:names[u.name]}:u);
  }
  if(!Object.hasOwn(turns,id))return data;
  const [title,source,text,detail,effects]=turns[id];
  return {...data,turns:data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]})};
}
