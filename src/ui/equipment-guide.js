import { equipment } from '../render/equipment.js';
import { fieldFrame } from '../render/field-frame.js';
import { TYPES } from '../battle/rules.js';

const waterloo = {
  greatSquares:'기병이 달려오면 보병은 사방에 총검을 내밀었습니다. 기병이 물러난 틈에 포병이 다시 포를 쏠 수 있었어요.',
  lahaye:'보병이 방진을 짜면 기병은 틈을 찾기 힘들었습니다. 하지만 병사들이 밀집한 만큼 포격에는 취약했어요.',
  ep165x11:'네가 이끈 기병 앞에는 총검을 세운 방진이 있었습니다. 대포를 엄호하는 총병과 직접 포를 쏘는 포병은 서로 다른 부대예요.',
  erlonAttack:'추격에 나선 기병이 흩어지면 반격에 노출됩니다. 긴 창을 든 프랑스 기병에 주목하세요.',
  laHaye:'농장을 지킨 소총병에게는 일반 보병의 머스킷과 구경이 다른 탄환이 필요했어요.',
};
const notes = {
  nile:'보병의 밝은 아마포와 가죽 방패를 살펴보세요. 말 두 필이 끄는 전차와 활도 신왕국 군대의 중요한 무기였어요.',
  kush:'피예는 신왕국보다 뒤에 활약한 쿠시의 왕이에요. 나일강을 따라 북상한 군대는 가벼운 천옷과 활로 표현했어요.',
  andes:'끈 끝에 돌을 담아 휘두르다 한쪽을 놓으면 돌이 날아갑니다. 안데스의 돌팔매병은 이렇게 투석구를 썼어요.',
  mexico:'흑요석은 깨지면 날카로운 날이 생겨요. 이 날을 나무에 끼워 만든 목검과 둥근 방패를 살펴보세요.',
  expedition:'원정대에는 석궁을 든 병사도 있었습니다. 현지의 여러 군대는 각자의 무기를 들고 원정대와 싸우거나 동맹을 맺었어요.',
  mapuche:'라우타로가 이끄는 마푸체군의 긴 창과 곤봉을 살펴보세요. 이 시기에 마푸체 전사들도 말을 다루는 법을 익혔어요.',
  line:'총검을 단 보병은 적이 바짝 다가오면 긴 총을 창처럼 쓸 수 있어요. 근접 공격과 사격은 아래의 게임 병종으로 구분해요.',
  rifle:'장총을 갖춘 부대와 가까이서 싸우는 부대가 함께 등장해요. 색과 무늬는 진영을 알아보기 쉽게 각색했어요.',
  mysore:'티푸 술탄의 군대는 전통 무기와 화기를 함께 사용했어요. 근접 부대와 사격 부대의 장비를 비교해 보세요.',
};

function caption({campaign,chapter,sea},group){
  if(sea)return campaign==='itzcoatl'?'호수에서는 노를 저어 움직이는 낮은 카누를 사용했어요.':'호수의 좁은 물길을 오가는 카누와 포를 실은 에스파냐의 베르간틴을 비교해 보세요.';
  if(chapter==='ep178x2')return '셈포알라에서 코르테스와 맞선 나르바에스도 에스파냐 지휘관이었어요. 양쪽 모두 원정대 장비를 사용해요.';
  if(chapter==='niy')return '니이의 기록에는 코끼리 사냥이 등장해요. 이곳의 야생 코끼리에는 병사나 전투용 덮개가 없어요.';
  if(['wellington','napoleon','ney'].includes(campaign)&&Object.hasOwn(waterloo,chapter))return waterloo[chapter];
  return notes[group];
}

function tag(parent,kind,text){
  const el=document.createElement(kind);
  el.textContent=text;
  parent.append(el);
  return el;
}

// 실제로 편성할 수 있는 후보와 이번 적군 가운데 대표 장비만 고른다. 초빙 장수는 제외한다.
function examples(data,units,own){
  const seen=new Set(), result=[];
  for(const unit of units){
    const kit=equipment(data.campaign,data.chapter,unit,own);
    if(!kit||seen.has(kit.weapon))continue;
    seen.add(kit.weapon);
    result.push({unit,kit});
  }
  return result;
}

export function equipmentGuide(data,friends,foes){
  const sides=[examples(data,friends,true),examples(data,foes,false)];
  if(!sides[0].some(({kit})=>kit.book===data.campaign))return null;
  const guide=document.createElement('details');
  guide.className='equipment-guide';
  tag(guide,'summary',sides[1].length?'양군의 전장 장비 살펴보기':'아군의 전장 장비 살펴보기');
  guide.ontoggle=()=>{
    if(!guide.open||guide.children.length>1)return;
    const text=caption(data,sides[0][0].kit.group);
    if(text)tag(guide,'p',text);
    tag(guide,'p','장비와 복식은 기록을 바탕으로 각색했어요. 병종은 이동·사거리·상성에 쓰는 게임 분류예요.').className='kit-key';
    for(const [index,items] of sides.entries()){
      if(!items.length)continue;
      tag(guide,'h3',index?'적군':'아군 · 출전 후보 포함');
      const grid=tag(guide,'div','');
      for(const {unit,kit} of items){
        const cell=tag(grid,'figure','');
        const {pic}=fieldFrame(data,unit,data,{},index?-1:1,false);
        const canvas=document.createElement('canvas');
        canvas.width=canvas.height=128;
        canvas.getContext('2d').drawImage(pic,0,0);
        canvas.setAttribute('aria-hidden','true');
        cell.append(canvas);
        tag(cell,'strong',kit.label);
        if(unit.name!==TYPES[unit.type].name)tag(cell,'small',unit.name);
        tag(cell,'small','게임 병종 · '+TYPES[unit.type].name).className='kit-type';
      }
    }
  };
  return guide;
}
