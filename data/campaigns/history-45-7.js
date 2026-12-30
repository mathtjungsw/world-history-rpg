import { reviseFormation } from './revise-formation.js';

// 수치는 추천 편성의 연속 전투 결과를 토대로 미리 정한다.
const settings={
  'dusan/velbuzd':[108],
  'dusan/voden':[75,3],
  'dusan/ser':[108],
  'dusan/novi':[84],
  'dusan/edessa':[84],
  'ahmadshah/farrah':[152],
  'ahmadshah/ghazni':[135],
  'ahmadshah/lahore':[108],
  'ahmadshah/manupur':[102],
  'ahmadshah/sohdara':[191],
  'ahmadshah/herat':[117],
  'ahmadshah/nun':[223],
  'ahmadshah/mashhadFirst':[190,3],
  'ahmadshah/nisha':[111],
  'ahmadshah/cannon':[117],
  'ahmadshah/mashhadAgain':[177,6],
  'ahmadshah/ravi':[117],
  'ahmadshah/ballabh':[117],
  'ahmadshah/mastung':[177,3],
  'ahmadshah/dig':[234,3],
  'ahmadshah/aligarh':[240,12],
  'ahmadshah/amritsar':[92],
  'ottokar/styria':[135],
  'ottokar/rudau':[108],
  'ottokar/stauf':[92],
  'ottokar/laibach':[108],
  'ottokar/devin':[239,6],
  'ottokar/pressb':[117],
  'ottokar/vineyards':[215,3],
  'ottokar/danube':[177,6],
  'ottokar/wiesel':[122],
  'ottokar/rabnitz':[117],
  'ottokar/rab':[221,9],
  'ottokar/sopron':[117],
  'ottokar/drosen':[126],
  'ottokar/laa':[237,15],
  'ottokar/durnkrut':[135],
  'eupator/kabeira':[117],
  'eupator/arsan':[117],
  'eupator/lykos':[96],
  'eupator/komana':[109],
  'eupator/zela':[117],
  'eupator/rescue':[215,6],
  'eupator/dasteira':[100,3],
  'eupator/chotene':[117],
  'eupator/korax':[108],
  'mumin/nawazir':[190,3],
  'mumin/karnata':[68,3],
  'mumin/sebta':[75,3],
  'mumin/tlemcen':[199,3],
  'mumin/sirat':[108],
  'mumin/sakhra':[108],
  'mumin/fas':[104],
  'mumin/miknasa':[102],
  'mumin/barghawata':[95],
  'mumin/mahdia':[91,3],
};

const moments={
  'dusan/velbuzd':{
    title:'비어 있는 깃발 아래',source:['이레체크 『세르비아인의 역사』 1권 363쪽 · 벨부즈드','https://archive.org/details/geschichtederser00jire'],
    text:'밀 이삭을 한 아름 베어 든 병사가 언덕을 돌아온다. 멀리 자기 부대의 깃발이 보인다. 그 아래 줄을 섰어야 할 병사들은 아직 들판 여기저기에 흩어져 있다.',
    detail:'대열을 채우지 못한 적 창병과 보병 한 부대씩의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['spear-1','infantry-1'],rate:0.9}
  },
  'ahmadshah/panipat':{
    title:'머리 위로 지나간 포탄',source:['카시 라지의 파니파트 전투 기록 · 1926년판 35쪽','https://archive.org/details/dli.csl.6002'],
    text:'포탄이 병사들의 머리 위를 넘어 뒤쪽 들판에 떨어진다. 마라타 포수가 포신을 더 낮추려고 받침목을 두드린다. 무거운 대포가 조금씩 기우는 사이 두라니 기병은 더 가까워졌다.',
    detail:'포신의 각도를 다시 잡느라 적 포병 한 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cannon-1']}
  },
  'ottokar/marchfeld':{
    title:'먼지 속에서 놓친 고삐',source:['팔라츠키 『보헤미아 역사』 2권 1부 181쪽 · 1260년 모라바강 전투','https://archive.org/details/10945643bsb'],
    text:'말발굽이 마른 흙을 걷어 올린다. 한 기수가 고삐를 놓고 활을 겨눈다. 흙먼지 저편에서 다가오는 말이 아군인지 보헤미아 기사들의 말인지 분간할 수 없다.',
    detail:'시야를 잃은 적 궁기병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['horsearcher-1','horsearcher-2'],rate:0.9}
  },
  'eupator/komana':{
    title:'다리 위로 몰려온 바람',source:['아피아노스 『미트리다테스 전쟁』 88절 · 화이트 영역 387쪽','https://archive.org/details/romanhistoryapp01whitgoog'],
    text:'천막을 묶어 둔 말뚝 하나가 뽑혔다. 강바람에 펄럭이는 천이 군마의 눈을 덮는다. 다리 입구의 창병들이 성난 말을 피하려 창끝을 치켜세운다.',
    detail:'돌풍에 발이 묶인 적 기병과 창병 한 부대씩이 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cavalry-1','spear-1']}
  },
  'mumin/fas':{
    title:'성벽 밑에서 솟은 물',source:['이븐 아비 자르 『루드 알키르타스』 보미에 번역 268쪽 · 페스','https://archive.org/details/roudhelkartashis00ibnauoft'],
    text:'강가의 돌계단이 한 층씩 물속에 잠긴다. 둑에 가둬 두었던 물이 골목으로 밀려들자 성벽을 지키던 병사가 집 쪽을 돌아본다. 그 집 지붕 위에 어린 동생이 있다.',
    detail:'강가에서 물러선 적 창병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['spear-1','spear-2'],rate:0.9}
  }
};
const books=new Set(['dusan','ahmadshah','ottokar','eupator','mumin']);
const archives=new Set(['dusan/axios','dusan/janina','dusan/rudnik','ahmadshah/barari','mumin/ghiyata']);

export function history45SeventhField(key,previous,officers){
  if(!books.has(key.split('/')[0])||archives.has(key))return previous;
  return reviseFormation(key,previous,officers,settings,moments);
}
