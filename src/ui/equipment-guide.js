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

function caption({campaign,chapter,sea},group,weapons){
  if(campaign==='dusan')return '세르비아 기병은 14세기 발칸 벽화를 참고해 사슬 갑옷과 뾰족한 투구, 긴 창으로 그렸어요. 활잡이는 누빈 옷과 모자를 썼어요.';
  if(campaign==='ahmadshah')return '터번과 가죽 겉옷은 아프간의 초상과 여행 기록을 참고했어요. 말 탄 총잡이는 궁기병과 이동 방식이 같아도 장총을 쏴요. 낙타에 실은 작은 포는 게임에서 포병으로 다뤄요.';
  if(campaign==='ottokar')return '왕의 인장과 13세기 책 그림을 참고해 보헤미아 기사에게 사슬 갑옷과 통 모양 투구를 입혔어요. 히네크는 궁병 가운데 석궁을 써요.';
  if(campaign==='eupator')return '흑해 일대 무덤 그림을 참고해 폰토스군의 비늘 갑옷과 모자를 그렸어요. 여러 지역에서 온 병사들의 실제 차림은 더 다양했어요. 코테네의 돌팔매꾼은 궁병으로 분류해요.';
  if(campaign==='yaqub')return '야쿠브가 창을 썼다는 전기와 초기 이슬람권의 검·창·활 기록을 참고했어요. 사슬 갑옷과 두건, 진영별 색과 세 자국 깃발은 게임용 추정이에요.';
  if(campaign==='mumin')return '마그레브 산지의 겉옷과 두건을 참고해 보병을 그렸어요. 부족마다 달랐을 무장을 한 가지로 그리기 어려워 기병에게는 사슬 갑옷을 입혔어요.';
  if(campaign==='alooma')return '이맘의 원정기에는 방패를 든 병사들이 총병을 엄호하는 모습이 나와요. 보르누 기병의 누빈 옷과 머릿수건은 후대 그림도 참고해 그렸어요.';
  if(campaign==='kaloyan')return '불가리아 기병은 사슬 갑옷과 뾰족한 투구로, 쿠만 궁기병은 가죽옷과 활로 구별했어요. 라틴군의 쇠뇌병도 찾아보세요.';
  if(campaign==='afonso')return '포르투갈 기사에게는 12세기 이베리아의 조각과 그림을 참고해 사슬 갑옷과 투구를 입혔어요. 알라리스에서는 짧은 창을 던지는 보병도 만나요.';
  if(campaign==='ranjit')return '펀자브 그림을 참고해 터번을 두른 기병과 장총을 든 총병을 그렸어요. 포대에서 쏘는 대포와 총병의 사격도 구별했어요.';
  if(campaign==='bela')return '13세기 헝가리 왕의 인장을 참고해 기사에게 사슬 갑옷과 투구를 입혔어요. 쿠만 궁기병은 가죽옷과 활을 든 모습으로 그렸어요.';
  if(campaign==='charlesbold')return '부르고뉴 중기병은 판금 갑옷으로, 궁병은 누빈 옷으로 구별했어요. 장창병의 긴 창, 석궁과 손에 들고 쏘는 화기도 살펴보세요.';
  if(campaign==='jagiello')return '왕은 기병창을 들고 있어요. 비타우타스와 기사단의 병사들은 서로 다른 투구를 썼어요. 전투에서 어느 편인지 알아볼 수 있게 고른 모양이에요.';
  if(campaign==='askia')return chapter==='kobi'
    ? '손니 알리 편과 같은 코비 전투예요. 왕은 기병창, 그의 휘하에 있던 무함마드는 검으로 구별했어요.'
    : '송가이 기병은 누빈 옷, 보병은 넓은 무명옷으로 그렸어요. 바루와 칸타의 부대도 한때 같은 군대에 속해서 쓰개로 구별했어요.';
  if(campaign==='jaume')return '『행적의 책』에 나오는 사슬 갑옷과 누빈 옷을 참고했어요. 성벽 위에서 쏘는 석궁은 활을 가로로 눕히고 걸쇠로 시위를 고정해요.';
  if(campaign==='davit')return '조지아 성인 그림 속 비늘 갑옷을 기병에게 입혔어요. 말을 타고 활을 쏘는 궁기병은 가벼운 가죽옷으로 구별했어요.';
  if(campaign==='trinring')return '당나라 기록은 토번의 갑옷이 두 눈만 남길 만큼 몸을 덮었다고 해요. 게임에서는 궁병의 가벼운 옷과 앞줄의 갑옷을 구별했어요.';
  if(campaign==='murongke')return chapter==='liantai'
    ? '염대에서는 전연의 기병이 말을 쇠사슬로 이어 대열을 지켰다고 해요. 게임에서는 모용각이 기병창을 들고 각 부대는 따로 움직여요.'
    : '마갑을 두른 말 위에서 창을 쓰는 모용각과 가벼운 차림으로 말 위에서 활을 쏘는 궁기병을 구분했어요.';
  if(campaign==='ghorid')return chapter==='tarain'
    ? '고빈드 라이의 코끼리로 달려들 때 무함마드가 든 무기는 창이었다고 해요. 게임에서는 다른 전투와 같은 기마검을 씁니다.'
    : chapter==='tarainAgain' ? '주즈자니는 고르의 궁기병이 코끼리와 거리를 두고 싸웠다고 적었어요. 게임의 기병과 궁기병은 공격 범위가 달라요.'
    : '고르 기병에게는 사슬 갑옷을, 궁기병에게는 가벼운 가죽옷을 입혔어요. 병사마다 어떤 옷을 입었는지는 알기 어려워요.';
  if(campaign==='sonniali')return '나이저강 일대의 기병과 무명옷을 참고했어요. 손니 알리의 기병창과 군사들이 머리에 감은 천의 색은 게임에서 정한 모습입니다.';
  if(campaign==='svyatoslav')return '루시 보병의 검과 사슬 갑옷, 궁병의 누빈 옷을 구별했어요. 모두가 사슬 갑옷을 갖춘 것은 아니었어요.';
  if(campaign==='samudragupta')return '왕에게는 활을 들려 주었어요. 비문에 이름이 남은 왕들의 부대와 전투 코끼리의 수, 복식은 전장에 맞춰 상상했어요.';
  if(campaign==='ezana')return '에자나의 창과 방패, 궁병의 가벼운 옷을 살펴보세요. 코끼리꾼 베레카는 게임에서 만든 동료예요. 비문에 전투 코끼리가 나왔다고 보기는 어려워요.';
  if(campaign==='henriIV')return weapons.has('fieldGun')
    ? '화승총을 든 보병과 포대에서 대포를 쏘는 부대가 따로 있어요. 앙리는 흉갑을 입고 말 위에서 검을 휘둘러요.'
    : '앙리의 기마검, 보병의 장창과 화승총을 살펴보세요. 기병이 다가오기 전에 긴 창을 세워 총병을 엄호할 수 있어요.';
  if(campaign==='seleukos')return chapter==='ipsos'
    ? '입소스에서는 코끼리가 기병의 길을 가로막았어요. 전투 코끼리와 방진을 이룬 장창병의 모습을 비교해 보세요.'
    : '셀레우코스는 방패 근위대의 장수였어요. 가까이에서 검을 쓰는 보병과 마케도니아식 장창을 든 창병을 구별했어요.';
  if(campaign==='kultegin'){
    if(chapter==='tudun')return '비문은 어린 왕자가 보병과 함께 달려갔다고 적었어요. 게임에서는 다음 전투와 같은 기병 모습과 이동 규칙을 씁니다.';
    if(chapter==='mingsha')return '왕자는 말을 갈아타며 돌격했다고 해요. 당군의 궁병은 이 전장에서 쇠뇌를 들려 주었어요. 명사에서 쓴 정확한 무기는 확인하기 어려워요.';
    return '말에 올라 가까이에서 창을 쓰는 기병과 멀리서 활을 쏘는 궁기병을 구분했어요. 비문에는 왕자가 활도 썼다고 나와요.';
  }
  if(campaign==='theodoric')return chapter==='babai'||chapter==='bulgar'
    ? '창을 들고 접근하는 기병과 말 위에서 활을 쏘는 궁기병이 함께 나옵니다. 테오도리크의 손에는 검을 들려 주었어요.'
    : '테오도리크의 검과 동고트 기병의 창을 비교해 보세요. 기병의 사슬 갑옷과 더 가볍게 무장한 궁병도 구별했어요.';
  if(campaign==='clovis')return chapter==='verdun'
    ? '베르됭 성벽을 두드리는 충차에는 큰 통나무가 필요했어요. 도끼장이 와코가 든 도끼는 그 나무를 벤다는 장면에서 가져왔어요.'
    : '클로비스는 말 위에서 검을 들었어요. 도끼장이 와코는 도끼를 들지만, 이동과 공격 범위는 보병 규칙을 따릅니다.';
  if(campaign==='yusuf')return '머리에 천을 감은 무라비트 기병에게 창을 들려 주었어요. 쇠뇌잡이 유바는 일반 궁병과 달리 가로로 활을 붙인 쇠뇌를 씁니다.';
  if(campaign==='abdrahman')return '압드 알라흐만은 활을 든 모습으로 그렸어요. 창을 든 기병과 마찬가지로 가까이 다가가서 공격하고, 궁기병은 멀리서 활을 쏩니다.';
  if(campaign==='suppiluliuma')return chapter==='tuwanuwa'
    ? '왕자가 본대보다 먼저 나섰을 때 곁을 지킨 것은 전차병과 말 여섯 조였다고 합니다. 여기서 한 조는 수레를 함께 끄는 말들이에요.'
    : '하티의 전차병은 청동 빛깔의 갑옷을, 걸어서 싸우는 궁병은 가벼운 옷을 입었어요. 전차의 두 바퀴와 활을 살펴보세요.';
  if(campaign==='ismail')return chapter==='chaldiran'
    ? '찰디란에서 오스만군은 대포를 사슬로 이어 놓고 그 사이에 총병을 세웠어요. 기병의 돌격을 막으려는 배치였죠.'
    : '붉은 모자를 쓴 키질바시 기병은 활과 창을 모두 썼어요. 이스마일은 활을 든 모습으로 그렸어요. 사거리는 기병 규칙을 따라요.';
  if(campaign==='shershah'){
    if(chapter==='garhiPass')return '벵골군을 도우러 온 포르투갈 부대가 배에서 대포를 내렸어요. 강과 산 사이 좁은 길을 지키는 총병도 살펴보세요.';
    if(weapons.has('fieldGun'))return '대포는 옮기고 자리를 잡는 데 시간이 걸렸어요. 무거운 포를 끌고 강을 건너는 동안 다른 부대가 길을 지켜야 했어요.';
    return '북인도 군대는 말 위에서 활이나 창을 쓰는 기병과 보병을 함께 운용했어요. 옷과 쓰개는 서로의 진영을 구분하도록 각색했어요.';
  }
  if(campaign==='tuobatao')return chapter==='tongwan'
    ? '통만성 앞에서는 모래바람이 시야를 가렸어요. 북위군은 기병을 양쪽으로 나누어 성 밖으로 나온 하군을 쳤어요.'
    : '북위의 무사 인형을 참고해 창을 든 기병에게 비늘 모양 갑옷을 입혔어요. 말을 몰며 활을 쏘는 궁기병은 가벼운 차림으로 그렸어요.';
  if(campaign==='licunxu')return chapter==='desheng'
    ? '몽충은 가죽을 덮어 화살을 막는 배예요. 이건급의 결사대는 도끼로 배와 배를 이은 대나무 밧줄을 끊었어요.'
    : '사타 기병은 말 위에서 활과 창을 다뤘어요. 궁기병의 활과 가까이 다가가 찌르는 기병의 창을 나누어 그렸어요.';
  if(campaign==='rajendra'){
    if(chapter==='mannai')return '사원에 남은 비문에는 나칸 찬디란이 적의 코끼리를 치라는 명을 받았다고 적혀 있어요. 게임에서는 그를 창병으로 그렸어요.';
    if(chapter==='musangi')return '왕을 기리는 시는 코끼리 엄니가 부딪쳐 불꽃이 튀었다고 노래해요. 양쪽의 큰 코끼리가 부딪친 격렬함을 빗댄 표현이에요.';
    return '촐라 사원의 조각을 참고해 허리에 두른 천과 창, 둥근 방패를 그렸어요. 코끼리 등 위의 장수는 보병 너머까지 내다볼 수 있었어요.';
  }
  if(campaign==='baibars'){
    if(weapons.has('catapult'))return '포병으로 표시된 부대가 돌을 던지는 투석기를 운용해요. 성벽을 치는 돌과 석궁의 짧은 화살은 쓰임이 달랐어요.';
    return '말을 몰며 활을 쏘던 기병과 적에게 바짝 붙어 검이나 창을 쓰던 기병을 살펴보세요. 한 사람이 여러 무기를 갖추기도 했어요.';
  }
  if(campaign==='bayinnaung'){
    if(sea)return '강에서는 노를 젓는 싸움배와 대포를 실은 큰 배가 함께 움직였어요. 배를 탄 동안에는 평소 타던 코끼리도 보이지 않아요.';
    return '코끼리 등에서는 앞줄 너머까지 잘 보였어요. 공성전에는 외국에서 온 사수와 포수도 힘을 보탰어요.';
  }
  if(campaign==='ieyasu')return weapons.has('musket')?'화승총은 총을 다시 장전하는 사이가 취약했어요. 가까이에서 싸우는 창병과 철포대를 비교해 보세요.':'갑옷과 투구를 갖춘 무장과 챙이 있는 진가사를 쓴 보병을 구분해 보세요. 무장과 색은 전장에서 알아보기 쉽게 그렸어요.';
  if(campaign==='gustav')return chapter==='lech'?'레흐강에서는 포대와 연기가 배다리 놓는 병사들을 엄호했어요. 가까이 다가온 기병은 장창을 세워 막았어요.':'총병이 화약과 탄환을 다시 넣는 동안 장창병이 대열을 지켰어요. 왕이 말 위에서 든 검과 포대의 대포도 비교해 보세요.';
  if(campaign==='sobieski')return '기병의 긴 창은 처음 맞부딪칠 때 유리했어요. 창을 놓치거나 부러뜨린 뒤엔 기병도를 꺼내 싸울 수 있었어요.';
  if(campaign==='surena'){
    if(weapons.has('javelin'))return '로마의 투창병 대장은 궁병 칸에 있어도 가까이 다가가 짧은 창을 던져요. 파르티아 궁기병은 말 위에서 활을 쏴요.';
    return '파르티아 궁기병은 활을, 중기병은 긴 창을 사용했어요. 말과 기수의 갑옷까지 입힌 부대와 가볍게 움직이는 사수를 비교해 보세요.';
  }
  if(campaign==='abumuslim'){
    if(chapter==='oxusCrossing'||chapter==='sogdRoad')return '소그드의 성과 아물의 나루는 가상 재현이에요. 같은 진영으로 표시되는 소그드군과 지야드군의 쓰개를 다르게 그렸어요.';
    return '아바스 운동의 검은 옷을 호라산군의 옷빛에 반영했어요. 니시빈에서 맞선 시리아군은 기병과 장비에서 우세했다고 전해요. 지휘 부채는 책략가를 알아보는 표시예요.';
  }
  if(campaign==='krishnadevaraya'){
    if(weapons.has('catapult'))return '라이추르 수비군은 대포와 함께 큰 돌을 던지는 투석기도 썼어요. 두 부대 모두 포병으로 움직이지만 발사 장치와 날아가는 물체가 달라요.';
    if(chapter==='twentyMuskets')return '피게이레두가 이끄는 포르투갈 사수들은 성벽 위를 화승총으로 겨눴어요. 벽 아래에서 돌을 빼내던 병사들을 엄호했어요.';
    return '남인도 군대의 말과 코끼리는 전장에서 맡은 역할이 달라요. 왕은 말을 타고 검을 들고, 코끼리꾼은 코끼리 등에 올라타요.';
  }
  if(campaign==='itzcoatl'){
    if(sea)return '쿠이틀라우악의 물길에서 양쪽 모두 노로 젓는 카누를 타요. 멕시카 젊은이들이 날아오는 화살을 방패로 쳐 냈다는 이야기가 전해져요.';
    return chapter==='piercedWall'?'소치밀코의 궁수는 담에 낸 작은 구멍으로 화살을 쏘았어요. 공격하는 쪽은 막대와 괭이를 들고 담까지 다가갔어요.':'마쿠아우이틀은 흑요석 날을 나무에 끼운 무기예요. 면갑과 천옷을 입은 전사들에게 달아 준 깃과 띠는 진영을 알아보는 표식이에요.';
  }
  if(campaign==='charles5')return '장창을 든 보병이 대열을 지키는 동안 사수들은 화승에 불을 붙여 총을 쐈어요. 갑옷을 입은 기병은 북아프리카와 유럽 전선에 맞춰 차림을 달리했어요.';
  if(campaign==='guoziyi'){
    if(chapter==='jingyangRing')return '경양에서는 회흘과 토번이 함께 왔어요. 같은 편으로 표시된 두 부대의 쓰개와 옷을 구별해 보세요.';
    return '곽자의는 삭방군을 이끌었고 회흘의 기병이 당을 도와 싸울 때도 있었어요. 당과 연의 중무장한 병사, 활을 들고 말을 탄 사수를 구분해 그렸어요.';
  }
  if(campaign==='liyuanhao'){
    if(weapons.has('camelThrower'))return '발희는 낙타 안장에 투석기를 세우고 주먹만 한 돌을 쏘았다고 해요. 포병으로 편성해도 이 부대는 돌을 날려요. 장치의 모양과 던지는 동작은 각색했어요.';
    return '이원호의 철기는 무거운 갑옷을 걸치고 앞에 섰어요. 말을 타고 활을 쏘는 사수와 창을 든 기병의 차림을 나눠 그렸어요.';
  }
  if(campaign==='aguda')return '금사는 아골타가 어릴 때부터 활을 잘 쏘았다고 전해요. 여진의 궁기병과 창을 쥔 기병은 무기와 쓰개가 달라요. 부족을 가르는 색은 각색했어요.';
  if(campaign==='yangsu'){
    if(chapter==='wolfTailNight')return '양소는 황룡선을 직접 이끌었고 척흔은 청룡선으로 여울을 막았어요. 물 위에서 싸운 두 함대는 깃발로 구별해요.';
    if(chapter==='yanzhouBeams')return '양소가 보낸 오아는 높은 배 위에 긴 박간을 세워 상대 배를 내리쳤어요. 이 재현에서는 큰 배와 작은 배를 구분해 그렸어요.';
    if(chapter==='zhejiangSmoke')return '내호아가 강을 건널 때 쓴 가벼운 배와 본대의 큰 배를 나눠 그렸어요. 출전 명단의 병종과 이동 규칙은 그대로예요.';
    if(sea)return '양소의 함대에는 크기가 다른 여러 배가 있었어요. 높은 갑판의 누선과 노를 쓰는 가벼운 배를 구분해 보세요.';
    return '양소는 북주와 수를 차례로 섬겼어요. 기병과 보병이 걸친 갑옷, 강남에서 봉기한 군사들의 쓰개는 작은 화면에서 알아보기 쉽게 그렸어요.';
  }
  if(campaign==='xiuge'){
    if(weapons.has('cross'))return '요사에는 거란 병사의 활과 길고 짧은 창이 나와요. 맞은편 송군의 쇠뇌는 보행 사수 장비의 한 예예요. 활과 쇠뇌는 같은 궁병 규칙을 써요.';
    return '거란군은 마구와 갑옷을 마련하고 활과 창을 갖췄어요. 말을 타고 활을 쏘는 병사와 창을 든 병사를 나눠 그렸어요.';
  }
  if(campaign==='baiqi'){
    return '진군의 쇠뇌와 겹쳐 맨 갑옷 조각은 백기보다 뒤에 만들어진 진시황릉 병마용을 참고했어요. 활을 든 다른 나라 궁병과 쇠뇌병은 게임에서 같은 궁병 규칙을 써요.';
  }
  if(campaign==='nurhaci'){
    if(chapter==='ningyuan')return '원숭환이 지킨 영원성에서는 성 위에서 서양 대포를 쐈어요. 화포와 화승총을 든 병사의 무기를 따로 살펴보세요.';
    if(chapter==='yeheEast')return '예허를 지키는 쪽에 명에서 보낸 사수가 있어요. 같은 편에 서 있는 여진 궁수와 화승총을 든 사수의 무기를 비교해 보세요.';
    return '훈허를 건넌 군대에는 솜을 넣은 갑옷과 철갑이 함께 등장해요. 만주실록에 나오는 두 차림을 서로 다른 병종에 나누어 그렸어요.';
  }
  if(campaign==='huoqubing'){
    if(weapons.has('cross'))return '이광은 활의 명수였고 이저는 쇠뇌 부대를 이끌었어요. 두 부대는 같은 궁병 규칙을 써요. 흉노의 궁기병은 말 위에서 활을 쏩니다.';
    return '흉노의 궁기병은 달리는 말 위에서 활을 쏘는 솜씨로 이름났어요. 한군과 흉노군의 쓰개와 갑옷 색은 구별하기 쉽게 그린 거예요.';
  }
  if(campaign==='qijiguang'){
    if(weapons.has('langxian'))return '낭선은 가지를 남긴 대나무 끝에 날을 단 무기예요. 적을 가로막는 낭선과 틈으로 찌르는 장창을 나눠 그렸어요. 둘 다 창병 규칙을 써요.';
    return '척계광은 방패, 장창, 조총처럼 쓰임이 다른 무기를 다루는 법을 기록했어요. 같은 편이라도 부대가 맡은 일에 따라 무기가 달라요.';
  }
  if(campaign==='liuyu'){
    if(sea||weapons.has('towerShip'))return '높은 갑판을 갖춘 군선과 노를 젓는 작은 배를 구분했어요. 유유가 물길에서 싸우던 시기의 군선에는 후대의 화포가 없어요.';
    if(chapter==='haiyanSortie')return '해염에서는 결사대가 갑옷을 벗고 짧은 무기를 들고 달려 나왔다고 해요. 이 대목에서 아군 보병의 옷차림을 가볍게 그렸어요.';
    if(chapter==='crescentMoon')return '주초석이 큰 쇠뇌를 날라 와 반달 모양으로 세운 수레를 지켰어요. 큰 쇠뇌의 사격과 말을 타고 달려온 북위 궁기병의 활을 비교해 보세요.';
    return '손은군과 북부군은 옷과 쓰개로, 북방의 기병은 말 위에서 다루는 활과 창으로 구분해 보세요. 복색과 쓰개의 세부는 각색했어요.';
  }
  if(campaign==='jayavarman'){
    if(weapons.has('cutter'))return '바이욘 부조에서처럼 노를 나란히 저어 움직이는 긴 배예요. 배의 모양과 쓰개만으로 전투의 장소나 연도를 확정하기는 어려워요.';
    return '바이욘 부조에서 코끼리 등에 탄 전사와 양군의 다른 머리 모양을 찾아볼 수 있어요. 여기서는 참파군의 쓰개를 겹친 꽃잎 모양으로 그렸어요.';
  }
  if(campaign==='shapur'){
    if(weapons.has('sling'))return '게임의 궁병 가운데 돌을 끈에 담아 날리는 투석병이 있어요. 말 위에서 짧은 창을 던지는 병사도 궁기병 규칙을 따라요.';
    return '사산의 무거운 기병은 긴 창과 비늘처럼 겹친 갑옷으로 그렸어요. 가볍게 입고 활을 쏘는 기병과 비교해 보세요.';
  }
  if(campaign==='yuefei'){
    if(weapons.has('towerShip'))return '동정호의 큰 전선과 작은 배를 구별했어요. 갑판 위 병사의 활과 육지 보행 사수의 쇠뇌를 비교해 보세요.';
    return '송군은 창과 방패를 든 보병 뒤에서 활과 쇠뇌를 함께 쓰기도 했어요. 여기서는 보행 사수에게 쇠뇌를, 궁기병에게 활을 주었어요.';
  }
  // https://suvorovmuseum.ru/en/экспозиция
  if(campaign==='suvorov'){
    if(weapons.has('scythe'))return '폴란드 낫병은 긴 자루에 낫날을 곧게 세워 싸웠어요. 창병과 같은 규칙을 쓰지만 총검을 든 보병과 무기가 달라요.';
    return '총검으로 돌격하는 보병과 장총으로 사격하는 부대를 구별했어요. 러시아군의 짙은 녹색과 오스트리아 지휘관의 밝은 군복은 진영을 알아보기 위한 표본이에요.';
  }
  if(campaign==='charlemagne'){
    if(weapons.has('bow') && chapter==='avarWall')return '아바르군의 말 위에서 쏘는 활을 살펴보세요. 보병이 쓰는 활과 모양이 비슷해도 이동 범위는 병종에 따라 달라요.';
    return '프랑크군의 창과 방패, 활을 살펴보세요. 사슬 갑옷을 갖춘 기병과 가볍게 입은 보병의 차이를 강조했어요.';
  }
  // 파양호 수전 배의 높이와 기동성 https://www.cambridge.org/core/books/abs/making-of-the-modern-chinese-navy/battle-of-lake-poyang-1363/D867DB972D2B8C9E3F4DA2E24F8EB9CA
  if(campaign==='zhuyuanzhang'){
    if(sea)return '누선은 갑판이 높고 쾌선은 노를 저어 빠르게 움직입니다. 아래 그림은 같은 역할의 배를 한 가지 모양으로 묶었어요.';
    if(weapons.has('chariot'))return '매화문의 원군이 끌고 온 수레 부대예요. 전차 병종과 그림을 빌렸어요. 말의 수와 수레 구조는 상상해서 그렸습니다.';
    return '원나라 말기 여러 군대가 맞섰어요. 겹친 갑옷 조각과 누빈 옷, 기병과 궁수의 쓰개로 역할을 나눠 그렸어요.';
  }
  if(campaign==='sundiata')return chapter==='kirinaArrow'
    ? '수탉의 며느리발톱을 단 화살은 서사시 속 이야기예요. 순디아타의 활은 평소와 같은 사거리와 공격 규칙을 써요.'
    : '말을 타고 활을 쓰는 장수와 창을 든 기병을 구분해 보세요. 옷차림과 머리쓰개는 만데 지역의 전승을 바탕으로 상상했어요.';
  if(campaign==='pachacuti' && chapter==='uscovilcaStatue')return '돌을 끈으로 돌려 던지는 투석구와 근접전의 곤봉을 구분해 보세요. 찬카가 메고 온 상에 관한 이야기는 사르미엔토의 기록을 따랐어요.';
  if(campaign==='ashurbanipal'){
    if(weapons.has('lion'))return '왕실 사냥을 재현한 장면이에요. 사자의 움직임에는 기병과 보병 규칙을 빌렸어요.';
    return '신아시리아 궁전 부조의 전차와 활, 작은 조각을 겹친 갑옷을 참고했어요. 그림 속 말의 수와 승무원 수는 전투 칸에 맞춰 줄였어요.';
  }
  if(campaign==='timur'){
    if(chapter==='delhiElephants')return '델리군은 코끼리를 앞세웠어요. 말에 올라 활을 쏘는 티무르군과 견주어 각 부대가 어디까지 다가갈 수 있는지 살펴보세요.';
    if(weapons.has('stone'))return '성벽 위에서 돌을 던지는 수비병이 있어요. 게임에서는 멀리 던지는 공격에 궁병의 사거리를 적용했어요.';
    return '초원의 기마 궁수와 창을 든 기병이 함께 싸워요. 가벼운 차림과 사슬 갑옷은 두 병사의 역할을 구별할 수 있게 그렸어요.';
  }
  // 베트남 국립역사박물관 https://baotanglichsu.vn/en/Articles/1005/28187/bach-dang-wooden-stakes.html
  if(campaign==='tranhungdao'){
    if(chapter==='bachDang')return '바익당강에서는 썰물에 드러나는 말뚝이 원나라 함대의 퇴로를 막았어요. 큰 군선과 빠른 배는 크기와 갑판의 높이로 나눠 그렸어요.';
    if(sea)return '강을 오가는 큰 군선과 빠른 배가 활로 맞서요. 갑판과 돛의 모양은 배의 역할을 보여 주기 위한 상상도예요.';
    return '다이비엣의 강가와 길목에서 활과 쇠뇌가 쓰였어요. 말 위에서 쏘는 궁수와 땅에서 시위를 거는 병사를 구별해 보세요.';
  }
  // 『바부르 회고록』 https://www.gutenberg.org/cache/epub/44608/pg44608-images.html
  if(campaign==='babur'){
    if(chapter==='panipat')return '바부르는 수레를 서로 연결해 총포병이 몸을 가리게 했어요. 앞에서 버티는 포수와 옆으로 돌아가는 궁기병이 한 군대로 싸웠어요.';
    return weapons.has('fieldGun')?'성벽과 진지를 향해 포를 쏘는 포수가 있어요. 게임에서는 함께 다루는 무거운 포를 한 부대로 표시해요.':'바부르의 기병 가운데는 말 위에서 활을 쏘는 병사도 있었어요. 궁기병과 창을 든 기병은 공격 거리가 달라요.';
  }
  // 메트로폴리탄 미술관 https://resources.metmuseum.org/resources/metpublications/pdf/Art_of_the_Samurai_Japanese_Arms_and_Armor_1156_1868.pdf#page=37
  if(campaign==='hashiba')return weapons.has('musket')
    ? '철포는 불이 붙은 심지로 화약에 불을 댔어요. 총을 다시 채우는 동안 창을 든 병사들이 어떻게 길을 지킬 수 있을까요?'
    : '투구와 갑옷을 갖춘 장수 곁에 챙 넓은 삿갓 모양 투구를 쓴 병사들이 있어요. 갑옷의 색은 피아를 알아보기 쉽게 정했어요.';
  if(campaign==='nelson'){
    if(chapter==='trafalgar')return '금빛 깃발로 표시한 빅토리호는 함포를 세 층에 나눠 실은 넬슨의 기함이에요. 지휘와 구호는 배 안에서 맡은 일을 별도 배로 그렸어요.';
    if(weapons.has('gunboat'))return '포를 실은 작은 배예요. 얕은 물에서도 움직일 수 있는 보트와 여러 층에 포문이 있는 전열함을 비교해 보세요.';
    return sea?'두꺼운 선체의 전열함과 더 가벼운 프리깃함을 구별해 보세요. 함상 지휘와 구호는 역할이 잘 보이도록 따로 그렸어요.':'육지와 갑판에서 쓰는 장총은 화승식 철포보다 뒤에 나온 무기예요. 장교의 푸른 옷은 당시 영국 해군 제복을 참고했어요.';
  }
  if(campaign==='eulji')return chapter==='salsu'
    ? '수나라 군대가 강을 다 건너기 전이었어요. 물가에 남은 보병의 활과 말을 타고 따라붙는 고구려군의 창을 비교해 보세요.'
    : '고구려와 수나라 양쪽에 창과 활을 든 병사가 있어요. 수나라 보행 궁수의 가벼운 차림은 게임에서 역할을 드러내려고 정했어요.';
  if(campaign==='doriaC5')return '그렌디의 인물사전과 코로니 해전 자료를 참고했어요. 초기 석궁은 궁병으로, 갤리선의 선수포와 작은 군선은 누선·쾌선 규칙으로 표현했어요. 도리아의 고정 병종은 포병이에요. 해안 포대는 승선하지 않아요.';
  if(campaign==='cordobaAD')return '프레스콧의 전쟁사와 체리뇰라 전투 개설을 참고했어요. 말을 타고 싸운 곤살로도 게임에서는 검을 든 보병이에요. 궁병은 진영에 따라 활이나 쇠뇌를 쓰고, 공성 기술자 나바로는 포병으로 표현했어요.';
  if(campaign==='bayard')return '시종의 전기에 나오는 기사와 장창대, 총병을 참고했어요. 파도바와 브레시아에서는 말에서 내려 싸웠지만 게임의 바야르는 기병으로 유지해요. 흰 깃과 매듭은 각색이에요.';
  if(campaign==='ganning'){
    if(chapter==='xiakou'||chapter==='wulin')return '감녕은 쾌선에서 싸워요. 하구에서 능조가 가벼운 배로 앞서 나간 일과 오림에 배를 이끌고 나간 주유의 기록을 참고했어요. 선박 배치는 각색이에요.';
    if(chapter==='wan')return '감녕은 흰 비단을 들고 직접 성을 올랐어요. 뒤따르던 여몽은 북을 쳤어요. 두 장수의 기병 분류와 성 위의 배치는 게임 설정이에요.';
    return '소요진에서 감녕은 활을 쏘며 싸웠어요. 기병의 이동과 인접 공격을 쓰고 수군으로 나서면 배의 사거리를 따라요. 야습 부대의 기승과 백기야습 기술은 각색이에요.';
  }
  if(campaign==='cheok'){
    if(chapter==='jeongju')return '정주에서는 임간에게 갑옷을 입힌 말과 무기를 청했고 동료들과 활을 쐈어요. 게임의 척준경은 전 편에서 검과 방패를 든 보병으로 싸워요.';
    if(chapter==='palace')return '좌액문에 갈 때는 갑옷을 입고 말을 탔어요. 여기서는 궁문 앞의 싸움을 보병으로 표현했어요. 맞은편도 고려의 금위군이에요.';
    if(chapter==='escort')return '급히 나설 때 울타리 나무를 뽑아 들었어요. 임금 곁에서 칼을 뽑은 대목을 전장에 담았어요. 맞은편은 이자겸의 사병들이에요.';
    return '윤관전에는 척준경이 갑옷을 입고 방패를 들어 석성으로 돌입했다고 나와요. 개경에서 쓴 칼도 함께 들려줬어요. 방패 모양과 가죽끈은 각색이에요.';
  }
  if(campaign==='hayreddinC5')return '브리태니커 〈갤리선〉과 프레베자 해전 서술을 참고했어요. 포격선과 가벼운 군선에 누선·쾌선 규칙을 빌렸어요. 실제 함종별 포문 수와 노잡이 수는 재현하지 않아요.';
  if(campaign==='elcid')return '『로드리고의 역사』의 사슬갑옷과 창, 바이렌의 활을 참고했어요. 기사의 코 가리개 투구와 긴 방패, 안달루스 병사의 두건은 시대를 참고한 추정이에요. 깃발 무늬와 색은 창작이에요.';
  if(campaign==='yanggyu')return '고려사에는 애전에서 화살이 다한 일과 양규가 활을 당기는 모습을 기린 교서가 있어요. 거란의 활과 창은 요사 병위지를 참고했어요. 양규를 궁기병으로 그린 점과 양측의 갑옷·깃털 색은 각색이에요.';
  if(campaign==='ganggamchan')return chapter==='heunghwa'
    ? '흥화진에서는 고려 기병이 숨어 기다렸어요. 말을 탄 채 창으로 다가가는 아군과 멀리서 활을 쏘는 거란 궁기병을 구별해 보세요.'
    : '거란의 궁기병과 고려의 기병 모두 말 위에서 싸웠어요. 활이 닿는 거리와 기병이 달려올 수 있는 거리는 달라요.';
  if(campaign==='bolivar')return chapter==='vargas'
    ? '바르가스 늪에서 론돈이 이끈 창기병의 돌격이 전해져요. 기병도를 든 장수와 긴 창을 든 기수 모두 게임에서는 기병이에요.'
    : weapons.has('lance')?'초원의 기수인 야네로는 독립군과 왕당파 양쪽에서 싸웠어요. 넓은 챙과 긴 창은 그 역할을 알아보기 쉽게 그린 모습이에요.'
    :'총검을 단 장총은 가까이서 찌르는 데도 썼어요. 게임에서는 보병의 근접 공격과 총병의 사격을 나눴어요.';
  if(campaign==='suleiman'){
    if(['van','snowPass'].includes(chapter))return '사파비군의 활과 총, 오스만군의 화승총과 화포가 쓰이던 시대예요. 표본으로 그린 두건과 갑옷은 부대마다 세부 모양이 달랐어요.';
    if(['mohacsCharge','mohacsKing'].includes(chapter))return '모하치에서는 헝가리 기병과 오스만군의 총포가 맞섰어요. 헝가리 쪽 무거운 갑옷은 돌격에 나선 기사들을 그린 모습이에요.';
    return '활과 화승총이 함께 쓰이던 시기예요. 예니체리 총병은 가벼운 옷차림으로, 오스만의 기병은 사슬 갑옷을 입은 모습으로 구별했어요.';
  }
  if(campaign==='belisarius'){
    if(weapons.has('javelin'))return '반달군과 함께 싸우는 무어인의 짧은 투창을 살펴보세요. 멀리 던지는 공격이라 게임에서는 궁병과 궁기병의 사거리를 써요.';
    if(chapter==='nikaGate')return '경마장 전투를 가정한 재현이에요. 지붕 위에서 돌을 던지는 사람은 게임에서 궁병으로 분류했어요.';
    return '동로마의 궁기병은 말을 달리며 활을 쏘았어요. 같은 시기에도 페르시아와 고트, 초원의 기병은 무장과 옷차림이 달랐어요.';
  }
  if(campaign==='hanxin')return chapter==='redFlags'
    ? '조군이 진영을 비운 사이 한신의 경기병이 붉은 깃발을 세웠어요. 정면의 보병과 달리 말을 탄 부대는 멀리 돌아갈 수 있어요.'
    : '한나라와 맞선 여러 나라가 창과 활을 함께 썼어요. 옷감의 색과 깃발은 전장에서 편을 가려 볼 수 있게 정했어요.';
  if(campaign==='gwanggaeto')return sea
    ? '해상 교전을 가정한 재현이에요. 큰 배와 작은 배의 차림은 게임에서 역할을 구분하도록 그렸어요.'
    : '고구려의 기병과 활을 쓰는 병사를 살펴보세요. 관미성을 공격한 일곱 길의 위치와 부대별 차림은 상상해 그렸어요.';
  if(campaign==='gimyusin')return ['pyoha','kyPyoTurn'].includes(chapter)
    ? '김유신전에 표하에서 쇠뇌를 한꺼번에 쏘았다는 대목이 있어요. 신라군의 보행 사수를 쇠뇌로 표시하고 기병의 활과 구별했어요.'
    : '황산의 세 진영을 마주한 신라군도, 표하에 군량을 나른 부대도 같은 신라 장비를 바탕으로 그렸어요. 색은 진영을 가르는 표시예요.';
  if(campaign==='gyebaek')return ['twoYouths','gbRider'].includes(chapter)
    ? '신라본기는 관창이 갑옷을 입힌 말을 타고 창을 들었다고 전해요. 기병의 돌격과 백제 보병의 방어를 비교해 보세요.'
    : '계백이 험한 자리를 먼저 골랐어요. 보병 뒤에서 쏘는 궁병과 골짜기로 들어오는 기병을 살펴보세요.';
  // 폴리비오스 『역사』 6.23 로마 보병의 긴 방패와 검 https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/6*.html#23
  if(campaign==='scipio'){
    if(sea)return '뱃머리의 충각을 내밀고 다가오는 삼단노선과 갑판에서 돌을 날리는 오단노선을 구분했어요. 배에 탄 장수는 배의 사거리를 사용해요.';
    if(weapons.has('sling'))return '돌을 끈으로 휘둘러 날리는 발레아레스 투석병을 찾아보세요. 짧은 창을 던지는 누미디아 기병과 달리 걸어서 이동해요.';
    if(weapons.has('elephant'))return chapter==='zama'
      ? '스키피오는 코끼리가 통과할 길을 남겨 뒀어요. 말과 달리 넓은 등을 가진 코끼리와 로마 보병의 방패를 살펴보세요.'
      : '기수를 태운 코끼리와 양옆에서 움직이는 기병이 있어요. 로마 보병이 받을 공격 범위를 먼저 살펴보세요.';
    return weapons.has('javelin')?'짧은 창을 던지는 병사를 게임에서는 궁병이나 궁기병으로 분류해요. 이동한 뒤 던질 수 있는 거리는 병종에 따라 달라요.'
      :'길쭉한 방패를 든 로마 보병이 앞을 맡아요. 검이나 창이 닿는 곳과 말을 타고 돌아갈 수 있는 길을 살펴보세요.';
  }
  if(campaign==='gyeonhwon'){
    if(sea)return '큰 군선은 누선으로, 노를 저어 움직이는 작은 배는 쾌선으로 그렸어요. 두 선박의 사거리와 물길에서 움직일 수 있는 칸을 비교해 보세요.';
    if(chapter==='sonsCamp')return '견훤은 이제 고려군의 왼쪽 기병을 지휘해요. 창을 든 기병의 진영과 상대편에 선 신검의 이름을 확인하세요.';
    return '활과 화살통을 멘 궁병과 창을 앞세운 기병이 함께 움직여요. 성문을 지날 때는 뒤에서 활을 쏠 수 있는 자리를 남겨 보세요.';
  }
  if(campaign==='vercingetorix' && chapter==='fabiusCamp')return '진영을 지킨 로마군은 성벽에서 무거운 화살과 돌을 날렸어요. 이 재현에서는 발사 장치를 작은 쇠뇌로 줄여 그렸어요.';
  if(campaign==='vercingetorix')return weapons.has('javelin')
    ? '로마 투창병은 짧은 창을 들고, 갈리아 궁수는 화살통을 메고 있어요. 게임에서는 둘 다 궁병의 사거리를 사용해요.'
    : '갈리아의 둥근 방패와 로마 군단병의 긴 방패를 구분해 보세요. 공격 범위와 이동 거리는 게임 병종을 따릅니다.';
  if(campaign==='guanyu'){
    if(chapter==='sevenArmies')return '관우는 큰 배를 몰고 왔고 방덕은 작은 배에 올랐어요. 물에 갇힌 병사는 뗏목으로 표현했어요. 적군의 병종은 기존 선박의 규칙을 따릅니다.';
    if(sea)return '누선에는 궁수가 높은 갑판에 서 있어요. 물살을 타고 움직이는 쾌선과 사거리를 비교해 보세요.';
    if(chapter==='gyBaimaRide'||chapter==='baimaYan')return '관우가 장료와 함께 조조군 선봉에 섰어요. 장병도는 게임 속 관우를 알아보도록 그린 무기예요. 기록은 안량을 찌른 무기의 이름을 밝히지 않아요.';
    return '관우의 긴 칼과 기병이 든 창을 살펴보세요. 말에 타도 숲이나 여울로 들어갈 때는 이동할 수 있는 칸이 달라져요.';
  }
  if(campaign==='zhugeliang'){
    if(sea)return '이 재현에서는 지휘 부채를 든 제갈량이 지휘선에 타요. 장수의 병종과 배에 올라 달라진 역할을 함께 확인하세요.';
    if(weapons.has('elephant'))return '소설에서 온 남중의 동물 부대를 그린 재현이에요. 실제로 제갈량이 이 코끼리 부대와 싸웠다는 뜻은 아니에요.';
    // 『삼국지』 권35 제갈량전 주석에 실린 『한진춘추』 https://zh.wikisource.org/wiki/三國志/卷35
    if(chapter==='luchengHills')return '『한진춘추』는 촉군이 위군에게서 각노라는 쇠뇌를 빼앗았다고 전해요. 이 전장에서는 가로로 활대를 얹고 방아쇠를 당기는 병사로 표현했어요.';
    return '제갈량은 학자의 옷차림에 지휘 부채를 들고 있어요. 책략을 쓸 위치와 앞을 지켜 줄 보병이 닿을 곳을 함께 살펴보세요.';
  }
  if(campaign==='nobunaga')return sea
    ? '덩치 큰 안택선과 날렵한 세키부네가 물길을 두고 싸워요. 강어귀를 막으려면 어느 쪽이 먼저 닿을지 이동 범위를 살펴보세요.'
    : weapons.has('musket')?'화승식 철포는 불붙은 심지로 화약에 불을 붙여요. 총을 쏘는 병사와 앞을 지키는 창병의 사거리를 비교해 보세요.'
    : '창을 든 아시가루와 기병이 함께 움직여요. 길을 벗어나 험한 곳에 들어설 때는 각 부대가 갈 수 있는 칸을 확인하세요.';
  if(campaign==='liubei')return sea
    ? '적벽에서는 높은 갑판을 갖춘 누선과 빠르게 움직이는 쾌선을 구별해 보세요. 배에 탄 장수의 사거리는 배의 무장에 따라 달라져요.'
    : weapons.has('cross')?'쇠뇌는 활시위를 미리 걸어 두고 방아쇠를 당겨 쏘는 무기예요. 병사의 손에 들린 가로 활대를 찾아보세요.'
    : '유비의 군대가 지나간 길에는 평야와 산길, 강이 번갈아 나와요. 기병과 보병이 한 번에 갈 수 있는 곳을 비교해 보세요.';
  if(campaign==='richard')return sea
    ? '아크레로 향하던 큰 수송선 한 척을 게임에서는 여러 부대로 나눠 표현했어요. 리처드의 갤리선들은 노를 저어 큰 배 곁으로 다가갔어요.'
    : weapons.has('cross')?'쇠뇌는 활시위를 걸어 둔 채 조준할 수 있었어요. 성벽 위에서 쏘는 쇠뇌 한 발이 왕의 목숨까지 위협했어요.'
    : '창을 들고 돌격하는 기사도 말에서 내리면 걷는 병사와 함께 싸웠어요. 창병과 기병이 닿는 거리를 비교해 보세요.';
  if(campaign==='washington' && chapter==='princeton')return '프린스턴에서는 영국군이 총검을 앞세워 달려들었어요. 총구에 검을 단 보병과 멀리서 사격하는 총병의 차이를 살펴보세요.';
  if(campaign==='wellington' && chapter==='talavera')return '탈라베라에서는 언덕을 두고 보병들이 맞붙었어요. 머스킷 사격을 맡은 총병과 총검을 앞세운 보병의 사거리를 비교해 보세요.';
  if(campaign==='wanggeon')return weapons.has('towerShip')||weapons.has('cutter')
    ? '나주로 가는 물길에서는 누선과 쾌선이 싸워요. 배에 탄 동안에는 장수의 원래 무기 대신 배의 사거리를 확인하세요.'
    : '고려와 후백제의 기병은 길을 따라 멀리 움직여요. 숲과 고개가 많으면 보병이 먼저 닿을 수도 있어요.';
  if(campaign==='jeanne')return '백년전쟁의 성벽 앞에서는 궁병과 보병이 함께 싸워요. 잉글랜드 장궁병처럼 먼 곳에서 활을 쏘는 병사의 사거리를 살펴보세요.';
  if(campaign==='saladin')return '말을 타고 활을 쏘는 병사와 창을 들고 달려드는 기병은 공격할 수 있는 거리가 달라요. 두 부대의 사거리를 비교해 보세요.';
  if(campaign==='lishimin')return '이세민은 보병과 기병을 함께 움직였어요. 곡수 전투에서는 보병이 강을 건너 신호를 보낸 뒤 기병이 내려와요.';
  if(campaign==='genghis')return weapons.has('elephant')
    ?'호라즘 쪽에는 코끼리도 등장해요. 등 위의 기수와 몽골의 기마 궁수가 어떻게 다른지 살펴보세요.'
    :'말을 탄 부대도 활을 쏘는 궁기병과 창을 들고 다가가는 기병으로 나뉘어요. 달아나는 적을 쫓기 전에 사거리를 비교해 보세요.';
  if(campaign==='alexander'||campaign==='caesar'){
    if(sea)return '노를 젓는 배의 뱃머리를 살펴보세요. 게임에서 삼단노선은 충각으로 들이받고 오단노선은 갑판에서 돌을 날려요.';
    if(weapons.has('elephant'))return '코끼리는 등을 타고 지휘하는 기수와 한 부대예요. 기병과 나란히 놓고 어느 길로 접근할 수 있는지 살펴보세요.';
    if(weapons.has('sling'))return '돌을 가죽이나 천에 싣고 끈을 휘둘러 멀리 날려요. 투석병이 쓰는 이 도구를 투석구라고 해요.';
    if(campaign==='alexander')return '마케도니아의 긴 창은 사리사라고 불렀어요. 빽빽하게 선 보병들이 여러 줄로 내미는 장창을 화면에 맞게 짧게 그렸어요.';
    return weapons.has('javelin')?'갈리아와 로마의 전장에는 가벼운 창을 던지는 병사들도 있었어요. 게임에서는 궁병의 사거리로 투창을 던져요.'
      :'군단병의 검과 방패를 살펴보세요. 로마의 내전에서는 양쪽에 비슷한 장비를 갖춘 병사들이 있어요.';
  }
  if(campaign==='yiseonggye')return '이성계는 말을 탄 채 활을 쏴요. 고려 보병의 활과 비교해 보면 같은 활을 써도 한 턴에 움직일 수 있는 거리가 달라요.';
  if(campaign==='caocao')return weapons.has('cross')
    ?'쇠뇌는 당긴 시위를 걸어 두었다가 방아쇠를 당겨 쏴요. 게임에서는 활과 쇠뇌를 모두 궁병의 무기로 다뤄요.'
    :'조조의 기병은 말 위에서 창을 내밀어요. 대열 뒤에 숨은 궁수도 기병을 노릴 수 있으니 사거리를 확인하세요.';
  if(campaign==='liubang')return chapter==='baideng'
    ?'백등산에서는 묵돌의 기병이 유방을 에워싸요. 산등성이를 따라 기병이 들어올 길을 살펴보세요.'
    :weapons.has('cross')?'쇠뇌는 당긴 시위를 걸어 두었다가 방아쇠를 당겨 쏴요. 활과 쇠뇌는 둘 다 궁병의 사거리로 싸워요.'
    :'유방의 검과 기병의 창을 비교해 보세요. 비슷한 무기를 든 부대는 깃발과 진영 이름으로 구별할 수 있어요.';
  if(campaign==='xiangyu')return chapter==='guangwu'
    ?'말 위에서 활을 쏜 누번과 초군이 숨긴 쇠뇌를 구분했어요. 유방이 쇠뇌에 맞은 이야기는 전투 뒤에 이어져요.'
    :'항우의 극에는 긴 자루 끝에 옆으로 뻗은 날이 있어요. 말을 탄 다른 기병의 곧은 창과 비교해 보세요.';
  if(campaign==='hannibal'){
    if(sea)return '뱃머리의 충각과 노를 살펴보세요. 게임에서 삼단노선은 가까이 붙어 들이받고 오단노선은 멀리서 돌을 던져요.';
    if(weapons.has('elephant'))return '한니발의 군대에는 기병과 전투 코끼리가 함께 등장해요. 등 위에 기수가 탄 코끼리와 말의 움직임을 비교해 보세요.';
    if(weapons.has('javelin'))return '던지기 좋게 짧은 창을 여러 자루 갖춘 병사예요. 게임에서는 궁병과 같은 거리에서 공격해요.';
    if(weapons.has('stone'))return '높은 곳에서 돌을 던지거나 굴리는 모습을 궁병의 원거리 공격으로 표현했어요.';
    return '출신이 다른 병사들이 한니발과 함께 싸웠어요. 말 위에서 쓰는 창과 보병의 검, 방패를 살펴보세요.';
  }
  if(campaign==='yisunsin'){
    if(!sea)return '이순신이 북쪽 국경에서 여진군과 싸우던 시기예요. 말을 탄 적이 어디까지 다가올지, 아군의 활이 어디까지 닿을지 살펴보세요.';
    if(weapons.has('musket'))return '뭍에 있는 일본군 조총병도 물가의 배를 노릴 수 있어요. 게임에서는 궁병의 사거리를 써요.';
    if(weapons.has('turtle'))return '판옥선과 거북선은 둘 다 화포를 쏴요. 게임에서 판옥선은 두 칸, 거북선은 한 칸까지 공격할 수 있어요.';
    return '판옥선의 높은 갑판과 일본군 배들의 높이를 비교해 보세요. 세키부네는 아타케부네보다 한 턴에 한 칸 더 움직여요.';
  }
  if(campaign==='alpArslan')return '셀주크의 기마 궁수와 동로마 쪽 병사들의 투구와 복식을 구별했어요.';
  if(campaign==='shivaji')return '기병과 화승총을 든 보병이 함께 싸워요. 푸네에서는 담 사이로 들어가 경비대를 노리세요.';
  if(campaign==='williamI')return '노르만 기병은 창을 들고 달려요. 헤이스팅스에서는 언덕을 내려온 적과 군기를 구별하세요.';
  if(campaign==='subutai')return '말 위에서 쏘는 활과 기병의 창을 구별했어요. 추격할 때 뒤에 남은 동료의 위치도 살피세요.';
  if(campaign==='jangbogo')return '가상 해전에서는 배와 노로 물길을 지켜요. 실제 배의 외형과 편성은 게임을 위해 상상했어요.';
  if(campaign==='shaka')return '줄루 보병의 창과 소가죽 방패를 살펴보세요. 이런 무기를 모두 샤카가 처음 만들었다고 보기는 어려워요.';
  if(campaign==='zhouyu'||campaign==='sunce')return '강 위에서는 노를 저어 배를 움직이고 활로 상대를 노려요. 적벽에서는 불붙인 배가 흐름을 바꿔요.';
  if(campaign==='yeon')return chapter==='ygTwo'?'두 성의 이름과 위치는 전해지지 않아요. 지도에는 신라의 두 수비대를 목표로 표시했어요.':'방효태군이 강가에 진을 쳤어요. 사수의 정확한 위치는 여러 설이 있어요.';
  if(campaign==='guiscard')return '노르만 기병은 창을 들고 말을 타요. 바다에서는 노를 젓고 활을 쏘는 군선에 올라요.';
  if(campaign==='basilII')return '동로마 보병은 검과 사슬갑옷으로 표현했어요. 전투마다 상대 부대와 지형을 먼저 살펴보세요.';
  if(campaign==='yoshitsune')return '육지에서는 활과 창을 든 무사, 바다에서는 노를 젓고 활을 쏘는 군선을 만나요.';
  if(campaign==='masamuneD')return '다테군의 창과 기마대, 후기 전장에 등장하는 화승식 조총을 구분해 보세요.';
  if(campaign==='themistocles')return '해전에서는 노를 젓는 배를 타요. 충각으로 들이받는 배와 활을 쏘는 배를 서로 다른 병종으로 구분했어요.';
  if(campaign==='shingen')return '기마 무사와 창을 든 보병이 함께 움직여요. 후기 전장에서는 조총을 든 부대도 만나요.';
  if(campaign==='tecumseh')return '전사들이 숲에서 쓰는 긴 총과 미군의 총을 게임에서는 같은 총병으로 분류해요. 숲길과 시야를 살펴보세요.';
  if(campaign==='kimsimin')return chapter==='ksNorth'?'북방의 여진 세력과 맞선 때예요. 진주성에서 만나는 일본 조총대와 구별해요.':'성 밖에서 조총을 쏘는 일본군과 활을 든 조선군을 구분해요. 포를 쏘는 상황은 전황에도 나와요.';
  if(campaign==='weiqing')return '말을 타고 활을 쓰는 흉노군과 한나라의 강노 부대를 구분해요. 한군의 쇠뇌는 게임에서 궁병으로 표시해요.';
  if(campaign==='gwonyul')return '일본군 조총과 조선군의 활을 구분해요. 행주의 물동이와 돌은 이야기와 전황에서 만나요.';
  if(campaign==='leonidas')return '스파르타군의 창과 방패, 페르시아군의 활을 표현했어요. 마지막 근접전에서는 창이 부러져 칼을 뽑는 이야기가 나와요.';
  if(campaign==='bruce')return '기병과 긴 창을 든 보병이 맞서요. 라우던힐에서는 도랑과 늪 사이로 좁아진 길을 살펴보세요.';
  if(campaign==='lijingTang')return sea?'누선과 쾌선은 장강 수군의 큰 배와 작은 배를 구분한 게임 속 분류예요.':'당의 보병과 궁병, 초원에서 말을 탄 궁수를 구분했어요.';
  if(campaign==='staufen')return '황제의 기병과 창병, 도시의 방어 병력이 맞서요. 원정지에 따라 상대편의 차림이 달라져요.';
  if(campaign==='kenshin')return '센고쿠 시대의 갑옷과 창, 활을 그렸어요. 깃발과 투구로 소속을 살펴보세요.';
  if(campaign==='zhangfei')return '후한 말의 보병과 기병을 그렸어요. 탕거에서는 사격 부대를 쇠뇌로 표현했어요.';
  if(campaign==='pompey')return sea?'로마와 해적의 군선은 노를 젓는 배로 단순화했어요.':'로마 내전에서는 양쪽이 비슷한 장비를 써요. 이름과 진영 표시를 함께 보세요.';
  if(campaign==='alfred')return sea?'양쪽 모두 노와 돛으로 움직이는 배예요. 게임에서는 쾌선으로 분류해요.':'방패를 맞대고 싸우던 웨식스와 덴마크의 보병을 그렸어요.';
  if(campaign==='nader')return '나디르의 기병과 총병, 포병이 한 전장에 서요. 병종 이름과 병력은 게임에 맞게 조정했어요.';
  if(campaign==='edwardI')return sea?'양쪽 배는 중세의 사각 돛을 단 범선으로 그렸어요. 선박 종류와 규모는 각색했어요.':'기사의 돌격과 보병의 창벽이 부딪히는 시대예요. 레반트 원정에서는 맘루크군의 차림을 살펴보세요.';
  if(campaign==='zizka')return '후스파는 수레로 방책을 쌓고 쇠뇌와 초기 화기로 싸웠어요. 아군 궁수는 쇠뇌를 든 사수로 그렸어요.';
  if(campaign==='marius')return '로마 공화정의 보병과 기병을 그렸어요. 누미디아의 가벼운 복장과 북방 전사의 방패는 당시 차림을 단순화한 모습이에요.';
  if(campaign==='zhaoyun')return '후한 말과 촉한의 기병과 보병을 그렸어요. 장판의 호위와 한수의 쇠뇌는 각 임무에서 따로 살펴보세요.';
  if(campaign==='vladIII')return '왈라키아의 기병과 오스만 군사가 만나요. 화기는 15세기 초기 휴대 화기로 표현했어요.';
  if(campaign==='pyrrhus')return '에페이로스의 장창과 방패, 전투 코끼리를 살펴보세요. 이탈리아 원정에서는 로마 보병을 상대해요.';
  if(campaign==='mehmedII')return '술탄의 원정군에는 기병과 화기를 다루는 보병이 함께했어요. 전투별 부대 수와 배치는 게임에서 정했어요.';
  if(campaign==='yungwan')return chapter==='ykRetreat'?'기병이 쫓아오는 길에서 보병을 지켜 보세요. 윤관이 별무반을 건의한 배경은 전투 뒤에 살펴볼 수 있어요.':'별무반은 말을 탄 신기군과 걸어서 싸우는 신보군, 승려들로 이뤄진 항마군을 함께 편성했어요. 아래 병종은 게임에서 맡은 역할을 보여 줘요.';
  if(campaign==='lvbu')return '기병은 트인 곳에서 움직이기 좋아요. 보병과 궁병이 뒤따를 수 있는 길을 살펴보고 여포의 말을 달려 보세요.';
  if(campaign==='naresuan')return sea?'강을 오가며 싸우던 배를 크기와 무장에 따라 두 종류로 표현했어요.':'아유타야의 전장에는 전투 코끼리와 총을 든 군사들이 함께 등장해요. 아래의 부대별 무장을 살펴보세요.';
  if(campaign==='haraldIII')return sea?'노를 저어 배를 붙이고 활을 쏘던 시기예요. 선상에 오른 부대는 군선으로 표시해요.':'북유럽에서 지중해까지 옮겨 다닌 하랄의 군사들이에요. 방패와 창을 든 보병, 뒤에서 활을 쏘는 병사들을 살펴보세요.';
  if(campaign==='khalid')return '할리드가 말을 타고 우회할 수 있는 길을 살펴보세요. 아라비아와 페르시아, 동로마 병사들의 머리쓰개와 갑옷을 다르게 표현했어요.';
  if(campaign==='choiyeong')return '고려의 군사들이 바다를 건너온 왜구, 대륙의 군대, 탐라 목호와 차례로 맞서요. 전장마다 상대의 차림을 비교해 보세요.';
  if(campaign==='jiangwei')return '촉군의 긴 창과 멀리서 쏘는 활을 살펴보세요. 산길에서 앞뒤 부대가 서로 도울 수 있게 배치해 보세요.';
  if(campaign==='garibaldi')return sea?'강과 바다에서 포를 실은 배를 몰았어요. 포함과 프리깃은 여러 크기의 군선을 구별하는 게임 속 병종이에요.':
    chapter==='ep124x13'?'마차에서 지휘한 가리발디가 예비 포대를 불렀어요. 포대의 지원은 둘째 턴 전황에서 확인하세요.':'남미와 유럽의 의용대를 한눈에 찾도록 아군에게 붉은색을 썼어요. 시기마다 옷차림은 달랐어요.';
  if(campaign==='leloi')return chapter==='ep125x5'?'강 건너의 코끼리와 매복병은 둘째 턴에 적을 놀라게 해요. 직접 움직일 부대의 장비는 아래에서 확인하세요.':'람선에서 일어난 군사들이에요. 동맹이 달라지면서 명군 외에 다른 지역의 병사들과도 맞서게 돼요.';
  if(campaign==='peterI')return sea?'노로 움직이는 작은 배와 돛을 쓰는 큰 배를 구분했어요. 강구트에서 바람이 잦아들자 노를 쓰는 배들이 먼저 움직였어요.':'긴 창과 총검이 함께 쓰이던 때예요. 스웨덴의 보병과 기병에 맞설 자리를 골라 보세요.';
  if(campaign==='charlesXII')return '스웨덴 보병은 장총과 긴 창을 함께 썼어요. 근접전에 나설 부대와 사격을 맡을 부대를 골라 보세요.';
  if(campaign==='spartacus')return '도망친 검투사들은 로마군에게서 빼앗은 무기도 썼어요. 갑옷이 비슷한 병사들은 깃발과 이름표로 구분하세요.';
  if(campaign==='zhangliao')return '장료가 상대하는 군대는 전장에 따라 바뀌어요. 합비에서는 오군이 진을 갖추기 전에 성문을 나간 선봉을 살펴보세요.';
  if(campaign==='jeongji')return sea?'노를 젓는 가벼운 배와 화포를 쏘는 전선을 구분했어요. 관음포에서 고려 수군은 바람을 타고 왜구의 큰 배에 맞섰어요.':'고려군과 왜구가 육지에서 싸우는 장면이에요. 연안에서도 뭍에 내린 병사들은 활과 창, 검을 들어요.';
  if(campaign==='akbar')return chapter==='ep122x0'?'황제의 본대가 후방에서 싸웠다고 가정한 재현이에요.':
    ['ep122Mine','ep122x4'].includes(chapter)?'치토르 성벽에서 총을 쏜 수비병을 화승총으로 표현했어요. 게임에서는 궁병의 사거리를 써요.':'무굴군은 말과 코끼리를 타고 싸우고 성벽 앞에서는 대포를 썼어요. 병사들이 손에 드는 무기는 병종에 맞춰 그렸어요.';
  if(campaign==='banchao')return chapter==='ep123x1'?'선선의 밤에 숙소 문 양옆에 숨은 병사들은 쇠뇌를 들었어요. 게임에서는 궁병의 사거리를 써요.':'서역 여러 나라의 병사들은 천옷과 모자로 단순하게 그렸어요. 실제로 어느 편에서 싸웠는지는 전투마다 달라요.';
  if(campaign==='limu')return chapter==='ep148x0'?'안문에서 추격을 금한 이목이 직접 맞붙었다고 가정한 재현이에요.':'이목은 말 타기와 활쏘기를 익히게 했어요. 흉노를 유인할 때는 양 날개를 펼칠 공간을 살펴보세요.';
  if(campaign==='xuerengui')return chapter==='ep149x2'?'천산에서 활을 쏜 일은 둘째 턴에 따로 일어나요. 설인귀의 평소 병종은 창병이에요.':'창병의 공격 거리와 궁병이 지원할 수 있는 자리를 비교해 보세요. 설인귀의 활솜씨는 천산에서 따로 다뤄요.';
  if(campaign==='xuda')return chapter==='ep150x7'?'황제가 떠난 대도에서 교전을 가정한 재현이에요.':'서달은 강을 건너 성을 포위하고, 성을 구하러 온 군대와도 싸웠어요. 아군 기병이 먼저 나가면 뒤에서 도울 부대가 어디까지 닿는지 살피세요.';
  if(campaign==='ahmoseI')return chapter==='ep174x0'?'왕과 같은 이름의 장교는 뭍과 물 위에서 모두 싸웠어요. 아마포를 입고 가죽 방패를 든 병사들이 건널 두 물목을 살펴보세요.':'왕이 타는 전차와 그 곁을 걸어서 따르는 군사들을 기록에서 구분했어요. 보병은 아마포와 가죽 방패로 표현했어요.';
  if(campaign==='piye')return '쿠시의 궁수들은 성벽 앞에 쌓은 높은 발판에서 활을 쐈어요. 투석병도 그곳에서 함께 돌을 날렸어요.';
  if(campaign==='samori')return '사모리의 군대는 총을 구하고 수리할 길이 필요했어요. 기병의 창과 사수의 장총을 구별해 보세요.';
  if(campaign==='menelikII')return '메넬리크의 군대에도 소총이 있었어요. 창을 지닌 병사와 총을 든 사수가 한 전장에 함께 나와요.';
  if(campaign==='nzinga')return '활을 든 현지 군사와 총을 쏘는 병사들이 함께 싸웠어요. 동맹이 달라지니 깃발로 어느 편인지 확인하세요.';
  if(campaign==='germanicus')return '창과 방패를 든 군단과 보조군이에요. 게르만 출신 병사도 로마군에서 싸웠어요.';
  if(campaign==='trajan')return '기념기둥에 보이는 군단병과 보조군을 참고해 창과 활을 구별해요. 성벽과 배다리의 위치는 전장에 맞춰 구성했어요.';
  if(campaign==='gimchunchu')return '이례성과 왕흥사잠성 사이에 있는 사비 남령에는 나무 울타리를 세웠어요. 갑옷과 투구는 신라군과 백제군의 복식을 참고했어요.';
  if(campaign==='luxun')return '효정의 불길은 병사들이 한 줌씩 들고 간 마른 풀에서 시작돼요. 이릉에서 만난 촉군과 석정에서 만난 위군의 차림을 구분했어요.';
  if(campaign==='simayi')return '양평성에선 장마가 걷히자 위군이 흙산을 쌓고 쇠뇌를 쐈어요. 성을 공격하는 지원 사격은 둘째 턴의 전장 사건으로 볼 수 있어요.';
  if(campaign==='hamilcar')return '시칠리아의 로마군과 아프리카에서 돌아선 옛 동료들의 차림을 달리했어요. 여러 지역에서 모인 군대의 무장은 지중해 보병과 기병을 본떠 단순화했어요.';
  if(campaign==='quangTrung')return '락검에서는 수로를 따라 함대가 움직이고 응옥호이에서는 방패를 맞붙여 총격에 맞서요. 화포를 실은 전선과 노로 움직이는 작은 배, 조총을 구분했어요.';
  if(campaign==='alaung')return '무쏘보를 둘러싼 목책과 성문, 강을 끼고 맞선 장총병을 살펴보세요. 여러 부대의 화기는 조총으로 대표했어요.';
  if(campaign==='jalal')return '파르완에서 기병은 말에서 내려 활을 쏘고 북소리에 맞춰 안장에 올랐어요. 이 장면은 전황에서 읽을 수 있어요.';
  if(campaign==='ghazniM')return '가즈니의 기병과 원정지 수비대가 맞섭니다. 성문에서는 기병이 지나갈 두 통로를 살펴보세요.';
  if(campaign==='bajirao')return '바지 라오의 기병은 적의 큰 포를 피해 보급로를 노렸어요. 보팔에서 사용한 화승총과 로켓은 전투 뒤 해설에 나와요.';
  if(campaign==='uzunAq')return '백양의 기병과 오스만의 화기를 살펴보세요. 오틀루크벨리에서 총병은 기존 원거리 부대의 규칙을 써요.';
  if(campaign==='hunyadi')return '후냐디의 기병과 성을 지킨 보병이 함께 나와요. 오스만군의 포격은 베오그라드의 밤 전황에서 확인할 수 있어요.';
  if(campaign==='jebe')return '제베의 기마 궁수는 말 위에서 활을 쏴요. 말머리를 돌릴 때 거리가 어떻게 바뀌는지 살펴보세요.';
  if(campaign==='batu')return '바투의 원정군은 말을 타고 활을 쏘는 병사만으로 싸우지 않았어요. 키이우에서 성벽을 친 공성기의 역할도 살펴보세요.';
  if(campaign==='skanderbeg')return '갑옷과 창을 갖춘 기병과 보병이에요. 전장마다 달라지는 상대는 깃발과 진영 이름으로 확인하세요.';
  if(campaign==='blackPrince')return chapter==='ep161Winchelsea'?'윈첼시에서 배를 맞대고 싸운 중세 선단이에요.':'활을 든 궁수들과 무장한 기사들이에요. 말에서 내려 싸운 기사도 병종 표시는 유지해요.';
  if(campaign==='guesclin')return '기병도 때로는 말에서 내려 전열을 지켰어요. 화면의 말과 창은 전투에서 쓰는 병종을 알려 줘요.';
  if(campaign==='honda')return chapter==='ep153x4'?'나가시노 연합군의 화승식 조총을 아군 궁병의 모습으로 보여 줘요. 궁병의 사거리와 규칙은 그대로예요.':'창과 활을 든 무사들이에요. 다다카쓰의 잠자리 베는 창 이야기는 후대의 전승이에요.';
  if(campaign==='moriM')return '성 밖을 오간 무사와 뱃사람을 함께 다뤄요. 활과 창은 병종을 알아보도록 단순화했어요.';
  if(campaign==='yuanKhan')return '몽골군 외에 여러 지역에서 온 병사들이 동원됐어요. 수송에 쓴 뗏목과 가죽 주머니는 도강 이야기에서 볼 수 있어요.';
  if(campaign==='antonius')return '육지에서는 로마군의 검과 방패를, 바다에서는 노를 저어 움직이는 군선을 살펴보세요. 내전에서는 양쪽에 로마 군인이 있었어요.';
  if(campaign==='sulla')return '같은 로마군끼리도 맞섰어요. 방패와 무기 모양은 병종을, 깃발은 전투에서 선 편을 알려 줘요.';
  if(campaign==='sanadaN')return chapter==='ep151x1'?'사나다마루의 총격을 표현하려고 아군 궁병에게 화승식 조총을 들렸어요. 사거리와 병종은 그대로예요.':'우에다에서는 서군, 오사카에서는 도요토미군 편에 섰어요. 같은 가문의 형제라도 양쪽으로 갈라져 싸웠어요.';
  if(campaign==='shimazu')return chapter==='ep152x3'?'사천의 성을 지키는 아군 궁병은 화승식 조총을 들어요. 사거리와 병종은 그대로예요.':'규슈와 조선에서 만나는 상대가 달라져요. 전장 위 깃발과 출전 명단의 진영을 함께 살펴보세요.';
  if(campaign==='lvmeng')return chapter==='ep143Ruxu'?'유수구에서 여몽은 강한 쇠뇌로 적이 진을 치기 전에 쏘게 했어요. 아군 궁병의 석궁과 둘째 턴의 일제 사격에 그 장면을 담았어요.':'여몽은 강과 육지를 오가며 싸웠어요. 물가에서는 건널 수 있는 칸과 궁병의 사거리를 함께 살펴보세요.';
  if(campaign==='dengai')return chapter==='ep144Lejia'?'낙가의 부교를 통해 사마사의 군대가 건너왔어요. 좁은 다리를 지킬 부대와 뒤에서 도울 부대를 골라 보세요.':'산길과 강을 눈여겨보세요. 등애는 적이 어느 길로 올지 짐작해 먼저 자리를 잡곤 했어요.';
  if(campaign==='xiahouyuan')return '관도에서 군량을 나르던 하후연은 훗날 먼 길을 빠르게 달려 적을 덮쳤어요. 기병과 보병이 한 턴에 얼마나 움직일 수 있는지 비교해 보세요.';
  if(campaign==='xuhuang')return chapter==='ep146x8'?'번성에서 서황은 위두를 치겠다는 소문을 퍼뜨리고 사총을 덮쳤어요. 둘째 턴에는 적 지휘대와 궁병의 움직임이 달라져요.':'서황은 수송대를 끊고 포위된 아군을 구하러 갔어요. 먼저 닿을 기병과 뒤따를 보병의 간격을 살피세요.';
  if(campaign==='wangjian')return '진나라가 여러 나라를 차례로 공격하던 전국 시대예요. 양쪽에서 비슷한 무기를 쓰니 깃발과 이름으로 부대를 구별하세요.';
  if(campaign==='gwakjaeu')return chapter==='ep138x2'?'일본군이 성을 공격하는 상황을 가정한 재현이에요.':'나루와 고을에서 만나는 일본군의 조총과 활은 사거리와 공격 방식이 달라요.';
  if(campaign==='giryong')return '아군 기병의 이동 거리와 일본군 조총병의 사거리를 함께 살펴보세요. 뒤를 맡아 줄 아군과의 간격도 중요해요.';
  if(campaign==='eungha')return '후금의 기마대를 기병과 궁기병으로 나눴어요. 말 위에서 활을 쏘는 부대는 멀리서도 좌영을 공격할 수 있어요.';
  if(campaign==='sunjian')return chapter==='ep141x0'?'열일곱 살 손견의 단독 추격을 여러 부대가 움직이는 임무로 각색했어요.':'후한 말의 여러 군대가 비슷한 무기를 들어요. 깃발과 이름으로 아군을 확인하세요.';
  if(campaign==='zhanghe')return chapter==='ep142x5'?'장로군과 맞선 산길이에요. 기록에서 장합이 이끈 선발대는 보병 오천 명이었어요.':'장합은 보병과 기병을 두루 지휘했어요. 전장마다 바뀌는 상대와 지형을 보고 출전할 부대를 골라 보세요.';
  if(campaign==='ansiLord')return '고구려 수비군과 당의 공격대를 구분했어요. 돌을 날리는 포거와 충차는 성벽을 둘러싼 대사로 설명해요.';
  if(campaign==='heukchi')return chapter==='ep135x0'?'백제 부흥군이 목책을 세워 당군을 막아요.':chapter==='ep135x1'?'이번에는 당의 무기와 군량을 받은 흑치상지가 옛 근거지를 공격해요.':'흑치상지가 당군을 지휘하는 시기예요. 병사의 옷과 무기는 전투 시점에 맞춰 그렸어요.';
  if(campaign==='daejo')return '나라를 세우기 전이에요. 고구려 유민과 말갈 병력이 함께 이해고의 추격군을 막아요.';
  if(campaign==='sinrip')return chapter==='ep137x2'?'북방과 달리 일본군 조총병이 등장해요. 사거리와 뒤쪽 강 사이에서 기병이 움직일 길을 살펴보세요.':'함경도 국경의 기병과 활을 살펴보세요. 적은 이 전투에서 맞선 여진 병력만 가리켜요.';
  if(campaign==='kimjong')return '이 장수의 출전은 가상 전투예요. 실제 전투에 참전한 기록으로 보지 마세요.';
  if(sea)return '호수의 좁은 물길을 오가는 카누와 포를 실은 에스파냐의 베르간틴을 비교해 보세요.';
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
    if(!kit)continue;
    // 같은 창이라도 방패와 휴대 방식이 다른 새 병종은 별도의 예로 보여 준다.
    const key=['shield','mountain'].includes(unit.type)?kit.label:kit.weapon;
    if(seen.has(key))continue;
    seen.add(key);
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
    const text=caption(data,sides[0][0].kit.group,new Set(sides.flat().map(({kit})=>kit.weapon)));
    if(text)tag(guide,'p',text);
    if(friends.some(u=>u.officer==='attalosAg'))tag(guide,'p','아탈로스의 아그리아네스 부대는 가벼운 투창을 들고 있어요. 게임에서는 산악병으로, 한 칸 앞의 적을 공격해요.');
    if(foes.some(u=>u.officer==='soldierShield'))tag(guide,'p','스파르타 병사의 둥근 방패와 페르시아 병사의 엮은 방패를 비교해 보세요.');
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
