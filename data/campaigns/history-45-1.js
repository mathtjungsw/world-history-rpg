import { reviseFormation } from './revise-formation.js';

// 첫 묶음. 1판의 원정 순서와 명단은 진행 중인 저장을 위해 보존한다.
const settings={
  'ismail/sharur':[92],
  'ismail/usta':[92],
  'ismail/darband':[100,3],
  'ismail/mervGate':[104],
  'shershah/rohtasGate':[60],
  'shershah/banaras':[98],
  'shershah/bilgram':[92],
  'shershah/gakkhar':[96],
  'shershah/kalinjar':[117],
  'tuobatao/lishui':[84],
  'tuobatao/hugu':[108],
  'tuobatao/fenqu':[108],
  'tuobatao/huatai':[68],
  'tuobatao/xuyi':[66],
  'licunxu/youzhou':[92],
  'licunxu/weixian':[105],
  'licunxu/yangliu':[117],
  'licunxu/midriver':[92],
  'licunxu/dikeRing':[117],
  'licunxu/huliu':[104],
  'licunxu/puyang':[143],
  'licunxu/desheng':[92],
  'licunxu/panzhang':[86,3],
  'licunxu/henan':[117],
  'licunxu/qicheng':[108],
  'licunxu/zhenzhou':[100,3],
  'licunxu/xincheng':[100,3],
  'licunxu/wangdu':[133],
  'licunxu/yangliuDitch':[135],
  'licunxu/zhongdu':[103],
  'licunxu/xingjiao':[84,6],
  'rajendra/donur':[92],
  'rajendra/pandya':[108],
  'rajendra/kerala':[117],
  'rajendra/musangi':[84],
  'rajendra/odda':[96],
};
const moments={
  'ismail/mahmudi':{
    title:'검은 물을 건넌 추격대',source:['하산 룸루 『아흐산 앗타와리흐』 히즈라력 916년(서기 1510년 12월) · 마흐무디','https://archive.org/details/in.ernet.dli.2015.279269'],
    text:'아미르 베그의 말들이 물을 건너 달아난다. 추격에 나선 우즈베크 기병이 건너편에 닿자, 앞서 달리던 기수들이 일제히 말머리를 돌린다.',
    detail:'추격대의 대열이 엉켜 적 기병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cavalry-3','cavalry-4']}
  },
  'shershah/bilgram':{
    title:'물에 잠긴 포차',source:['미르자 하이다르 『타리히 라시디』 · 빌그람 전투','https://archive.org/stream/dli.ernet.454/454-The%20Tarikh%20-i%20-%20Rashidi%20%281895%29_djvu.txt'],
    text:'밤새 내린 비가 후마윤의 낮은 진영을 채웠다. 높은 땅으로 몰려가는 짐수레 사이에서 포수들이 바퀴를 밀어 올린다. 앞을 가로막은 수레가 비켜야 포를 쏠 수 있다.',
    detail:'사격할 자리를 잡지 못한 무굴군 포병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cannon-1','cannon-2']}
  },
  'tuobatao/fenqu':{
    title:'최호가 읽은 북풍',source:['위수 『위서』 권35 · 최호전','https://www.quanxue.cn/ls_zhengshi/weishu/weishu40.html'],
    text:'북풍이 거세다. 최호는 설영종이 아직 황제가 직접 온 줄 모를 때 서둘러 치자고 권했다. 북위군이 바람을 등에 업고 진격하자 맞은편 궁수들이 활을 고쳐 쥔다.',
    detail:'맞바람을 받는 적 궁병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['archer-1','archer-2'],rate:0.9}
  },
  'licunxu/sanchui':{
    title:'안개 속의 겹성',source:['설거정 등 『구오대사』 권27 · 장종기 1','https://www.quanxue.cn/ls_zhengshi/jiuwudai/jiuwudai27.html'],
    text:'날이 밝아도 안개가 걷히지 않는다. 삼수강을 내려온 군사들이 겹성 바로 아래까지 다가섰다. 위에서 활을 겨누던 군사들이 발밑에서 나는 소리에 고개를 돌린다.',
    detail:'안개에 목표를 놓친 후량 궁병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['archer-1','archer-2']}
  },
  'rajendra/musangi':{
    title:'엄니가 맞닿을 때',source:['티루발랑가두 동판 · 『남인도 비문집』 3권 제205호 104절','https://archive.org/stream/south-indian-inscriptions-vol-03-part-3/South%20Indian%20Inscriptions%20Vol_03%20Part%20-%203_djvu.txt'],
    text:'두 군대의 코끼리가 엄니를 맞대고 밀어붙인다. 그 틈을 따라 뛰던 창병들 앞에 거대한 등이 벽처럼 늘어선다. 앞줄에서 내리던 신호가 끊겼다.',
    detail:'코끼리에 길이 막힌 서찰루키아 창병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['spear-1','spear-2']}
  }
};
const books=new Set(['ismail','shershah','tuobatao','licunxu','rajendra']);
const archives=new Set(['rajendra/vanavasi','rajendra/kandalur']);

export function history45FirstField(key,previous,officers){
  if(!books.has(key.split('/')[0])||archives.has(key))return previous;
  const battle=reviseFormation(key,previous,officers,settings,moments);
  // 쿨루타 왕의 항복과 오타 왕 형제의 전사를 한 자리로 단정하지 않는다.
  // 8턴 약화 대상까지 새 지휘관에게 연결하고 이전 판의 명단은 유지한다.
  if(key==='rajendra/odda'){
    const replace=id=>id==='kulutaRJ'?'rajendraRelief_kulutaRJ':id;
    battle.units=battle.units.map((u,i)=>u.officer==='kulutaRJ'?{...previous.units[i],officer:replace(u.officer)}:u);
    battle.turns=battle.turns.map(t=>t.effects?{...t,effects:t.effects.map(e=>e.units?{...e,units:e.units.map(replace)}:e)}:t);
  }
  return battle;
}
