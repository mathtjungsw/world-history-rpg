import { adapted, record, disputed } from '../lines.js';

// 숲속의 부엌에서 비자야까지. 싸움터의 살림은 바이욘의 돋을새김에서 떠올렸다.
// 비문은 세데스와 마줌다르가 간추린 것을 줄여서 옮겼고, 대화는 모두 새로 썼다.
const R = (by, text, more) => record('바이욘의 돋을새김', by, text, more);
const E = (by, text, more) => record('앙코르 톰 비문', by, text, more);
const M = (by, text, more) => record('미선 비문', by, text, more);
const H = (by, text, more) => record('사이퐁 병원 비문', by, text, more);
const B = (by, text, more) => record('타 프롬 비문', by, text, more);
const X = adapted;

export const forestKitchen = [
  R(null, '숲속에서 사람들이 밥을 짓는다. 솥에 돼지를 넣고, 꼬치에 고기를 끼워 굽고, 머리에 바구니를 인다.', { scene: 'khKitchen' }),
  X('forestCook', '장군, 군사가 자꾸 늘어 솥이 모자랍니다. 어제는 목수, 오늘은 어부, 내일은 누가 올까요?'),
  X('tangCaptain', '우리 당인 장사꾼도 배와 가게를 잃었소. 창을 쥘 줄 아는 사람이 쉰 명 있소이다.', {
    choices: [
      { text: '“왜 우리를 돕는가?”', reply: [X('tangCaptain', '이 나라에서는 옷을 많이 입지 않아도 되고, 쌀이 싸고, 장사가 쉽소. 고향 다음으로 좋은 곳이라오.')] },
      { text: '“밥부터 먹게.”', reply: [X('forestCook', '젓가락은 없습니다! 여기서는 손으로 먹습니다.')] },
    ],
  }),
  X('nripasimha', '참 군대가 숲길로 들어섰습니다. 말 탄 활잡이가 앞에 섰습니다.'),
  X('jayavarman', '숲은 우리 부엌이다. 손님을 맞으러 가자.'),
];

export const reedBoats = [
  R(null, '호수 위에 그물을 던지는 사람, 배 위에서 닭싸움을 보는 사람, 물속에는 물고기가 가득하다.', { scene: 'khBoats' }),
  X('lakeFisher', '이 물고기들이 우리를 먹여 살립니다. 참 군대가 온 뒤로는 그물도 못 던졌지요.'),
  X('boatMaster', '통나무 하나로 만든 긴 배입니다. 양쪽에 노잡이를 앉히면 화살보다 빠릅니다. 뱃머리에는 무엇을 새길까요?', {
    choices: [
      { text: '날개를 편 가루다', reply: [X('boatMaster', '뱀을 이기는 새로군요. 물길을 거슬러 온 뱀을 잡으러 갑시다.')] },
      { text: '머리를 든 나가', reply: [X('boatMaster', '이 땅의 물을 지키는 뱀입니다. 제집에서 싸우는 뱀은 지지 않지요.')] },
    ],
  }),
  X('lakeFisher', '손잡이에 물고기 그려진 노 보이시오? 우리 집에선 대대로 그걸 씁니다. 다 쓰시면 돌려주셔야 해요.'),
  X('jayavarman', '물고기 한 마리. 기억해 두마. 여기서는 노 젓는 사람의 말을 듣겠다.'),
];

export const boatReading = [
  disputed('피메아나카스 비문 70연',null,'왕비의 시는 적군을 끝없는 바다에 견준다. 한 구절은 어려움을 견딘 인내로도, 배로도 읽힌다. 여기서는 자야바르만이 수군을 이끌었다는 해석을 따라간다.',{scene:'khBoats'}),
  X('boatMaster','저쪽 뱃머리에 갈고리가 보입니다. 저놈이 닿으면 우리 배 두 척이 한 덩이가 됩니다.'),
  X('jayavarman','그럴 때 다른 한 척이 돌아들 수 있게 간격을 벌리자. 맨 앞 배는 누가 맡겠느냐?'),
  X('boatMaster','제가 가겠습니다. 그물에 걸린 통나무를 뺄 때도 늘 제 차례였거든요.'),
];
export const landReading = [
  disputed('프레아 칸 비문 32연',null,'이번에는 훗날 프레아 칸이 될 땅으로 간다. 이곳을 참파군과 맞선 현장으로 보는 해석이다. 물 위와 땅 위의 싸움이 따로 있었는지, 어느 쪽이 먼저였는지는 모른다.',{scene:'khMarch'}),
  X('woodCarpenter','저 둑에서 집들이 보이십니까? 지붕만 얹으면 오늘이라도 돌아가 잘 수 있는 집들입니다.'),
  X('jayavarman','해가 지면 문마다 불을 밝혀 주겠나? 다리를 건넌 사람들이 갈 길을 잃지 않도록.'),
  X('woodCarpenter','문이 남은 집부터 제가 돌겠습니다. 문이 없어진 집은 기둥에 걸지요.'),
];

export const bridalCity = [
  E(null, '1181년, 자야바르만은 임금의 자리에 올랐다. 비문은 도시 야쇼다라푸라를 그와 혼인한 신부에 견주었다.', { scene: 'khCrown' }),
  X('jayakirti', '전하의 나이 쉰을 넘기셨습니다. 이제야 시작이라니, 부처님도 웃으시겠습니다.'),
  E(null, '그는 도시를 큰 성벽과 해자로 둘렀다. 성벽은 하늘에 닿는 산에, 해자는 땅속 세상에 닿는 바다에 견주었다.', { scene: 'khWalls' }),
  X('woodCarpenter', '이번에는 나무가 아니라 돌로 두르신다고요? 그러면 저는 무엇을 합니까?', {
    choices: [
      { text: '“집을 지어 주게. 불탄 집부터.”', reply: [X('woodCarpenter', '예. 성벽은 돌로, 사람 사는 집은 나무로. 그게 맞지요.')] },
      { text: '“성문의 문짝은 나무라네.”', reply: [X('woodCarpenter', '코끼리가 밀어도 안 열리는 문을 만들겠습니다!')] },
    ],
  }),
  X('jayarajaDevi', '당신이 왕관을 쓴 것보다, 성 밖의 아이들이 다시 뛰노는 것이 더 기뻐요.'),
];

export const malyangPrince = [
  M(null, '1182년, 참의 왕자 비디야난다나가 젊은 나이에 캄부자로 왔다. 임금은 그에게서 서른세 가지 좋은 상을 보고 아꼈다.', { scene: 'khTraining' }),
  M(null, '임금은 그를 왕자처럼 대하며 모든 학문과 싸우는 법을 가르쳤다.'),
  X('jayavarman', '참 사람을 왜 가르치느냐고 다들 묻는다. 비디야난다나, 너는 어떻게 생각하느냐?', {
    choices: [
      { text: '“저도 그것이 궁금합니다.”', reply: [X('jayavarman', '나는 네 나라에서 여러 해를 보냈다. 미워하는 법은 쉽게 배웠지. 다른 것을 가르쳐 보고 싶구나.')] },
      { text: '“언젠가 갚겠습니다.”', reply: [X('dhanapati', '조카야, 갚는다는 말은 조심해서 쓰거라. 두 가지 뜻이 있으니.')] },
    ],
  }),
  M(null, '말리앙이라는 고을이 임금에게 맞서 일어났다. 임금은 싸움을 잘 아는 왕자에게 크메르 군대를 맡겨 말리앙을 치게 했다.', { scene: 'khMalyang' }),
  M(null, '왕자는 임금이 바라는 대로 다 해냈다. 임금은 그 용기를 보고 유바라자의 높은 자리와 온갖 좋은 것을 주었다.'),
  X('indradevi', '전하, 저 아이는 상을 받을 때 웃지 않더군요. 저는 그것이 마음에 걸립니다.'),
];

export const motherTemple = [
  B(null, '1186년, 임금은 어머니를 지혜의 보살 모습으로 새겨 절에 모셨다. 스승의 상도 함께 세웠다.', { scene: 'khMother' }),
  X('jayamangala', '살아 있는 스승을 돌에 새기시다니요. 그렇다면 코는 조금 높게 부탁드립니다.'),
  B(null, '나라 곳곳에 병원이 백두 곳 있었다. 비문에는 병원마다 줄 쌀과 옷, 꿀과 약의 양이 적혀 있다.', { scene: 'khHospital' }),
  H(null, '임금은 자기 병보다 백성의 병을 더 아파했다. 백성의 아픔이 곧 임금의 아픔이기 때문이다.'),
  X('hospitalDoctor', '전하, 오늘은 열이 나는 사람이 마흔, 배가 아픈 사람이 열둘입니다. 저기 앉은 사람은 먼 길을 걸어와서 발을 다쳤습니다.', {
    choices: [
      { text: '병자의 손을 잡는다', reply: [X('hospitalDoctor', '손을 씻을 물을 가져오겠습니다. 저 사람이 웃는 것은 처음 봅니다.')] },
      { text: '약초밭을 돌아본다', reply: [X('hospitalDoctor', '생강과 후추, 장뇌입니다. 꿀이 늘 모자랍니다. 아이들이 약보다 꿀을 좋아해서요.')] },
    ],
  }),
  X('jayavarman', '참파에서 또 군사를 모은다는 소식이 왔다. 병원을 짓는 손으로 창을 쥐어야 하는구나.'),
];
