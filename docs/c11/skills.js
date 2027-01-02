export const unlock=30
export const skills={
 "liubang": {
  "effect": "formation",
  "name": "사면초가",
  "line": "사방에서 고향의 노래를 불러라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "xiangyu": {
  "effect": "rush",
  "name": "패왕돌격",
  "line": "나를 따라 적진을 뚫어라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1035
   ],
   [
    1,
    0,
    517
   ]
  ]
 },
 "hannibal": {
  "effect": "pincer",
  "name": "포위섬멸",
  "line": "양익을 좁혀라. 지금이다!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    958
   ],
   [
    0,
    1,
    287
   ],
   [
    0,
    -1,
    287
   ]
  ]
 },
 "yisunsin": {
  "name": "학익진",
  "effect": "wings",
  "line": "양 날개를 펴라. 일제히 쏘아라!",
  "rule": "함선 사거리 내 적선과 인접 적선 최대 2척에 각각 30% 피해",
  "ms": 980,
  "impact": 0.6,
  "ship": "panok",
  "hits": [
   [
    0,
    0,
    881
   ],
   [
    0,
    -1,
    264
   ],
   [
    1,
    0,
    264
   ]
  ]
 },
 "genghis": {
  "effect": "volley",
  "name": "초원의 폭풍",
  "line": "말머리를 돌려 한꺼번에 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1365
   ],
   [
    0,
    -1,
    410
   ],
   [
    1,
    0,
    410
   ]
  ]
 },
 "alexander": {
  "effect": "rush",
  "name": "쐐기 돌격",
  "line": "적진의 틈으로 파고든다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1101
   ],
   [
    1,
    0,
    551
   ]
  ]
 },
 "caesar": {
  "effect": "pincer",
  "name": "군단 협공",
  "line": "두 대열을 맞물려라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1234
   ],
   [
    0,
    1,
    370
   ],
   [
    0,
    -1,
    370
   ]
  ]
 },
 "yiseonggye": {
  "effect": "volley",
  "name": "신궁연사",
  "line": "시위를 놓아라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1318
   ],
   [
    0,
    -1,
    395
   ],
   [
    1,
    0,
    395
   ]
  ]
 },
 "caocao": {
  "effect": "formation",
  "name": "용병술",
  "line": "길을 내주는 척 퇴로를 막아라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "napoleon": {
  "effect": "volley",
  "name": "대포병대",
  "line": "포구를 한 곳에 집중하라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1361
   ],
   [
    0,
    -1,
    408
   ],
   [
    1,
    0,
    408
   ]
  ]
 },
 "lishimin": {
  "effect": "volley",
  "name": "현갑의 화살",
  "line": "적이 흩어지기 전에 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1309
   ],
   [
    0,
    -1,
    393
   ],
   [
    1,
    0,
    393
   ]
  ]
 },
 "saladin": {
  "effect": "pincer",
  "name": "사막의 반달",
  "line": "모래바람을 타고 돌아가라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1065
   ],
   [
    0,
    1,
    320
   ],
   [
    0,
    -1,
    320
   ]
  ]
 },
 "jeanne": {
  "effect": "rush",
  "name": "선봉의 깃발",
  "line": "깃발이 가는 길을 따라오세요!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1054
   ],
   [
    1,
    0,
    527
   ]
  ]
 },
 "wanggeon": {
  "effect": "pincer",
  "name": "삼한협공",
  "line": "양쪽 군사를 한데 모아라.",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1081
   ],
   [
    0,
    1,
    324
   ],
   [
    0,
    -1,
    324
   ]
  ]
 },
 "nobunaga": {
  "effect": "volley",
  "name": "철포 일제사격",
  "line": "연기가 걷히기 전에 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1318
   ],
   [
    0,
    -1,
    395
   ],
   [
    1,
    0,
    395
   ]
  ]
 },
 "washington": {
  "effect": "formation",
  "name": "야간 기습",
  "line": "발자국을 감추고 길목을 잡아라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "liubei": {
  "effect": "pincer",
  "name": "의형의 맹세",
  "line": "서로의 등을 지켜라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    0,
    1,
    358
   ],
   [
    0,
    -1,
    358
   ]
  ]
 },
 "wellington": {
  "effect": "formation",
  "name": "역사면 매복",
  "line": "능선 뒤에서 때를 기다려라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "richard": {
  "effect": "rush",
  "name": "사자심",
  "line": "방패 너머로 돌진하라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1139
   ],
   [
    1,
    0,
    569
   ]
  ]
 },
 "scipio": {
  "effect": "pincer",
  "name": "회전 포위",
  "line": "양 날개를 돌려 적을 감싸라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1163
   ],
   [
    0,
    1,
    349
   ],
   [
    0,
    -1,
    349
   ]
  ]
 },
 "gyeonhwon": {
  "effect": "rush",
  "name": "완산의 맹호",
  "line": "단숨에 밀고 나간다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1127
   ],
   [
    1,
    0,
    563
   ]
  ]
 },
 "vercingetorix": {
  "effect": "formation",
  "name": "봉쇄의 불길",
  "line": "적의 보급로를 끊어라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "guanyu": {
  "name": "청룡참",
  "effect": "dragon",
  "line": "한 칼로 길을 연다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 860,
  "impact": 0.54,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1206
   ],
   [
    1,
    0,
    603
   ]
  ]
 },
 "zhugeliang": {
  "name": "팔진도",
  "effect": "formation",
  "line": "안개 속에 길을 감추어라.",
  "rule": "3칸 이내 목표와 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "hanxin": {
  "effect": "formation",
  "name": "배수의 계책",
  "line": "적이 들어오면 길을 닫아라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "gwanggaeto": {
  "effect": "volley",
  "name": "광야의 비우",
  "line": "앞서 달리며 화살비를 내려라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1343
   ],
   [
    0,
    -1,
    403
   ],
   [
    1,
    0,
    403
   ]
  ]
 },
 "gimyusin": {
  "effect": "rush",
  "name": "서라벌의 검",
  "line": "물러서지 말고 나를 따르라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1116
   ],
   [
    1,
    0,
    558
   ]
  ]
 },
 "gyebaek": {
  "effect": "rush",
  "name": "결사대",
  "line": "이 한 걸음에 모든 것을 건다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1654
   ],
   [
    1,
    0,
    827
   ]
  ]
 },
 "eulji": {
  "effect": "formation",
  "name": "살수의 덫",
  "line": "지친 적의 발을 묶어라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "ganggamchan": {
  "effect": "formation",
  "name": "귀주 차단",
  "line": "돌아갈 길을 막아라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "bolivar": {
  "effect": "rush",
  "name": "해방의 진격",
  "line": "산맥을 넘던 기세로 전진하라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1134
   ],
   [
    1,
    0,
    567
   ]
  ]
 },
 "suleiman": {
  "effect": "pincer",
  "name": "초승달 진형",
  "line": "좌우에서 압박하라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1134
   ],
   [
    0,
    1,
    340
   ],
   [
    0,
    -1,
    340
   ]
  ]
 },
 "belisarius": {
  "effect": "formation",
  "name": "유인 매복",
  "line": "추격해 오면 길목을 닫아라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "timur": {
  "effect": "pincer",
  "name": "철의 포위망",
  "line": "고리를 조여라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1154
   ],
   [
    0,
    1,
    346
   ],
   [
    0,
    -1,
    346
   ]
  ]
 },
 "tranhungdao": {
  "effect": "formation",
  "name": "강변 매복",
  "line": "물길과 뭍길을 함께 막아라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "babur": {
  "effect": "volley",
  "name": "기마 집중사격",
  "line": "말 위에서 시위를 당겨라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1792
   ],
   [
    0,
    -1,
    538
   ],
   [
    1,
    0,
    538
   ]
  ]
 },
 "hashiba": {
  "effect": "formation",
  "name": "성채 봉쇄",
  "line": "빠져나갈 틈을 주지 마라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "nelson": {
  "effect": "wings",
  "name": "함열 분단",
  "line": "적의 전열을 가르고 포문을 열어라!",
  "rule": "함선 사거리 내 적선 공격 · 인접 적선 최대 2척에 각각 30% 피해",
  "ms": 980,
  "impact": 0.6,
  "ship": "liner",
  "hits": [
   [
    0,
    0,
    1258
   ],
   [
    0,
    -1,
    377
   ],
   [
    1,
    0,
    377
   ]
  ]
 },
 "thutmose": {
  "effect": "volley",
  "name": "전차 사격",
  "line": "바퀴를 멈추지 말고 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1697
   ],
   [
    0,
    -1,
    509
   ],
   [
    1,
    0,
    509
   ]
  ]
 },
 "lakshmibai": {
  "effect": "rush",
  "name": "잔시의 칼날",
  "line": "우리 손으로 길을 열자!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1125
   ],
   [
    1,
    0,
    563
   ]
  ]
 },
 "guanyiwu": {
  "effect": "formation",
  "name": "군량 차단",
  "line": "양식이 닿는 길을 끊어라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "cyrus": {
  "effect": "volley",
  "name": "왕의 화살",
  "line": "저 깃발 아래로 집중하라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1348
   ],
   [
    0,
    -1,
    404
   ],
   [
    1,
    0,
    404
   ]
  ]
 },
 "chandragupta": {
  "effect": "rush",
  "name": "거상의 진격",
  "line": "장벽을 밀어 넘어뜨려라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1362
   ],
   [
    1,
    0,
    681
   ]
  ]
 },
 "charlemagne": {
  "effect": "rush",
  "name": "왕의 선봉",
  "line": "대열을 좁혀 돌파한다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1171
   ],
   [
    1,
    0,
    586
   ]
  ]
 },
 "zhuyuanzhang": {
  "effect": "formation",
  "name": "단절의 계책",
  "line": "적의 앞뒤를 갈라놓아라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "sundiata": {
  "effect": "volley",
  "name": "사바나의 시위",
  "line": "바람이 잦아들면 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1410
   ],
   [
    0,
    -1,
    423
   ],
   [
    1,
    0,
    423
   ]
  ]
 },
 "pachacuti": {
  "effect": "pincer",
  "name": "산등성이 협격",
  "line": "두 능선에서 내려쳐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1317
   ],
   [
    0,
    1,
    395
   ],
   [
    0,
    -1,
    395
   ]
  ]
 },
 "ashurbanipal": {
  "effect": "volley",
  "name": "니네베의 뇌성",
  "line": "전차대를 나란히 세워 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1703
   ],
   [
    0,
    -1,
    511
   ],
   [
    1,
    0,
    511
   ]
  ]
 },
 "jayavarman": {
  "effect": "rush",
  "name": "상아의 쐐기",
  "line": "숲을 헤치고 밀어붙여라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1368
   ],
   [
    1,
    0,
    684
   ]
  ]
 },
 "shapur": {
  "effect": "rush",
  "name": "철갑 돌진",
  "line": "철갑의 무게로 뚫는다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1164
   ],
   [
    1,
    0,
    582
   ]
  ]
 },
 "yuefei": {
  "effect": "pincer",
  "name": "악가군 협공",
  "line": "북소리에 맞춰 포위하라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1185
   ],
   [
    0,
    1,
    355
   ],
   [
    0,
    -1,
    355
   ]
  ]
 },
 "suvorov": {
  "effect": "rush",
  "name": "번개 진격",
  "line": "머뭇거릴 시간은 없다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1591
   ],
   [
    1,
    0,
    796
   ]
  ]
 },
 "baiqi": {
  "effect": "formation",
  "name": "퇴로 절단",
  "line": "후방의 통로부터 막아라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "nurhaci": {
  "effect": "volley",
  "name": "팔기의 화살",
  "line": "깃발이 오르면 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1967
   ],
   [
    0,
    -1,
    590
   ],
   [
    1,
    0,
    590
   ]
  ]
 },
 "huoqubing": {
  "effect": "rush",
  "name": "질풍 기습",
  "line": "적이 알아채기 전에 돌파한다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1266
   ],
   [
    1,
    0,
    633
   ]
  ]
 },
 "qijiguang": {
  "effect": "pincer",
  "name": "원앙 협진",
  "line": "짝을 지어 양쪽을 쳐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1304
   ],
   [
    0,
    1,
    391
   ],
   [
    0,
    -1,
    391
   ]
  ]
 },
 "liuyu": {
  "effect": "rush",
  "name": "북진의 창",
  "line": "한 걸음 더 나아간다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1319
   ],
   [
    1,
    0,
    659
   ]
  ]
 },
 "guoziyi": {
  "effect": "pincer",
  "name": "양군 합격",
  "line": "양쪽 진영이 동시에 움직여라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1166
   ],
   [
    0,
    1,
    350
   ],
   [
    0,
    -1,
    350
   ]
  ]
 },
 "liyuanhao": {
  "effect": "rush",
  "name": "서하의 돌풍",
  "line": "먼지를 일으키며 돌진하라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1186
   ],
   [
    1,
    0,
    593
   ]
  ]
 },
 "aguda": {
  "effect": "volley",
  "name": "들판의 화살비",
  "line": "흩어져 달리고 함께 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1871
   ],
   [
    0,
    -1,
    561
   ],
   [
    1,
    0,
    561
   ]
  ]
 },
 "yangsu": {
  "effect": "formation",
  "name": "진로 봉쇄",
  "line": "앞길을 빈틈없이 막아라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "xiuge": {
  "effect": "pincer",
  "name": "기마 양익",
  "line": "좌우로 돌아 적진을 덮쳐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1189
   ],
   [
    0,
    1,
    357
   ],
   [
    0,
    -1,
    357
   ]
  ]
 },
 "surena": {
  "effect": "volley",
  "name": "후퇴 사격",
  "line": "뒤를 돌아 시위를 놓아라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1858
   ],
   [
    0,
    -1,
    557
   ],
   [
    1,
    0,
    557
   ]
  ]
 },
 "abumuslim": {
  "effect": "formation",
  "name": "검은 깃발",
  "line": "깃발 아래 길목을 장악하라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "krishnadevaraya": {
  "effect": "rush",
  "name": "승리의 진군",
  "line": "선두가 길을 열어라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1256
   ],
   [
    1,
    0,
    628
   ]
  ]
 },
 "itzcoatl": {
  "effect": "pincer",
  "name": "흑요석 협공",
  "line": "양옆에서 한 번에 들어간다!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1570
   ],
   [
    0,
    1,
    471
   ],
   [
    0,
    -1,
    471
   ]
  ]
 },
 "charles5": {
  "effect": "pincer",
  "name": "제국의 양익",
  "line": "양익을 중앙으로 모아라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1256
   ],
   [
    0,
    1,
    377
   ],
   [
    0,
    -1,
    377
   ]
  ]
 },
 "baibars": {
  "effect": "formation",
  "name": "거짓 후퇴",
  "line": "따라오는 적을 가둬라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "gustav": {
  "effect": "volley",
  "name": "북방의 포성",
  "line": "포열을 맞춰 발사하라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1264
   ],
   [
    0,
    -1,
    379
   ],
   [
    1,
    0,
    379
   ]
  ]
 },
 "sobieski": {
  "effect": "rush",
  "name": "날개의 돌격",
  "line": "가속을 붙여 적진을 가른다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1264
   ],
   [
    1,
    0,
    632
   ]
  ]
 },
 "bayinnaung": {
  "effect": "rush",
  "name": "왕도의 돌진",
  "line": "선두의 코끼리를 따라 전진하라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1585
   ],
   [
    1,
    0,
    792
   ]
  ]
 },
 "ieyasu": {
  "effect": "formation",
  "name": "미카와의 그물",
  "line": "길을 비워 두어라. 들어오면 닫는다.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "zhouyu": {
  "effect": "formation",
  "name": "동풍화진",
  "line": "불길보다 먼저 퇴로를 끊어라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "yeon": {
  "effect": "rush",
  "name": "사수철기",
  "line": "얼음이 깨지기 전에 건너라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "guiscard": {
  "effect": "pincer",
  "name": "양익의창",
  "line": "말을 돌려 양옆을 쳐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    0,
    1,
    286
   ],
   [
    0,
    -1,
    286
   ]
  ]
 },
 "sunce": {
  "effect": "rush",
  "name": "강동선봉",
  "line": "내가 먼저 기슭에 오른다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "basilII": {
  "effect": "formation",
  "name": "황제의방진",
  "line": "방패를 겹쳐 길을 막아라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "shivaji": {
  "effect": "pincer",
  "name": "산성매복",
  "line": "골짜기에 말발굽이 울리면 쳐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    0,
    1,
    286
   ],
   [
    0,
    -1,
    286
   ]
  ]
 },
 "williamI": {
  "effect": "rush",
  "name": "해협돌격",
  "line": "깃발을 따라 언덕으로!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "subutai": {
  "effect": "pincer",
  "name": "초원의우회",
  "line": "돌아가는 길이 가장 빠르다!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1062
   ],
   [
    0,
    1,
    319
   ],
   [
    0,
    -1,
    319
   ]
  ]
 },
 "jangbogo": {
  "effect": "wings",
  "name": "청해연격",
  "line": "물목을 막고 노를 맞춰라!",
  "rule": "함선 사거리 내 적선 공격 · 인접 적선 최대 2척에 각각 30% 피해",
  "ms": 980,
  "impact": 0.6,
  "ship": "panok",
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    0,
    -1,
    286
   ],
   [
    1,
    0,
    286
   ]
  ]
 },
 "shaka": {
  "effect": "pincer",
  "name": "들소의뿔",
  "line": "양쪽 뿔을 오므려라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    1,
    447
   ],
   [
    0,
    -1,
    447
   ]
  ]
 },
 "yungwan": {
  "effect": "rush",
  "name": "별무반돌격",
  "line": "보병이 연 길을 기병이 잇는다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "gangisik": {
  "effect": "formation",
  "name": "요서 봉쇄",
  "line": "비가 그칠 때까지 이 길은 닫아 둔다.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "naresuan": {
  "effect": "rush",
  "name": "왕상돌진",
  "line": "내 코끼리의 걸음에 맞춰라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "lvbu": {
  "effect": "pincer",
  "name": "적토질풍",
  "line": "내 말고삐를 놓아라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1330
   ],
   [
    0,
    1,
    399
   ],
   [
    0,
    -1,
    399
   ]
  ]
 },
 "zhaoyun": {
  "effect": "rush",
  "name": "은창돌파",
  "line": "내가 맨 뒤에 남겠다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1177
   ],
   [
    1,
    0,
    589
   ]
  ]
 },
 "vladIII": {
  "effect": "formation",
  "name": "야습의횃불",
  "line": "불빛을 쫓는 동안 길을 끊어라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "pyrrhus": {
  "effect": "rush",
  "name": "독수리의 창",
  "line": "창끝이 열리면 나를 따르라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "mehmedII": {
  "effect": "formation",
  "name": "쇠사슬너머",
  "line": "물길이 막히면 땅으로 옮겨라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "bayezidY": {
  "effect": "rush",
  "name": "뇌전돌격",
  "line": "천둥이 들리기 전에, 두 번째 줄까지!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1152
   ],
   [
    1,
    0,
    576
   ]
  ]
 },
 "koxinga": {
  "effect": "wings",
  "name": "해룡포격",
  "line": "물살이 돈다. 저 돛 셋이 포개질 때 쏴라!",
  "rule": "함선 사거리 내 적선 공격 · 인접 적선 최대 2척에 각각 30% 피해",
  "ms": 980,
  "impact": 0.6,
  "ship": "panok",
  "hits": [
   [
    0,
    0,
    1086
   ],
   [
    0,
    -1,
    326
   ],
   [
    1,
    0,
    326
   ]
  ]
 },
 "aurelian": {
  "effect": "pincer",
  "name": "황제의 역습",
  "line": "나팔은 한 번이면 된다. 양 날개, 지금 돌아서라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1228
   ],
   [
    0,
    1,
    368
   ],
   [
    0,
    -1,
    368
   ]
  ]
 },
 "goseonji": {
  "effect": "rush",
  "name": "설산돌파",
  "line": "고갯마루까지 멈추지 마라. 뒤의 한 줄까지 꿰뚫는다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1250
   ],
   [
    1,
    0,
    625
   ]
  ]
 },
 "deruyter": {
  "effect": "wings",
  "name": "일제포격",
  "line": "첫 포가 울릴 때까지 기다려라. 지금이다, 한꺼번에 쏴라!",
  "rule": "함선 사거리 내 적선 공격 · 인접 적선 최대 2척에 각각 30% 피해",
  "ms": 980,
  "impact": 0.6,
  "ship": "liner",
  "hits": [
   [
    0,
    0,
    1427
   ],
   [
    0,
    -1,
    428
   ],
   [
    1,
    0,
    428
   ]
  ]
 },
 "philip": {
  "effect": "rush",
  "name": "사리사 돌파",
  "line": "뒤의 창을 앞줄의 어깨 너머로! 한 발 더!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1585
   ],
   [
    1,
    0,
    792
   ]
  ]
 },
 "lythuongkiet": {
  "effect": "formation",
  "name": "여월강 목책",
  "line": "물가로 끌어들여라. 저 울타리 앞에서 발이 묶인다!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "frederick": {
  "effect": "formation",
  "name": "사선대형",
  "line": "한쪽 날개에 힘을 모아라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "nader": {
  "effect": "rush",
  "name": "호라산돌파",
  "line": "기병이 먼저 고개를 넘는다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "edwardI": {
  "effect": "rush",
  "name": "장창돌파",
  "line": "추격은 여기서 멈춘다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "zizka": {
  "effect": "formation",
  "name": "수레장벽",
  "line": "바퀴를 묶고 틈을 닫아라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "marius": {
  "effect": "rush",
  "name": "군단집결",
  "line": "흩어진 깃발을 내게로!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "staufen": {
  "effect": "rush",
  "name": "황제의기창",
  "line": "독수리 깃발 아래로!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "kenshin": {
  "effect": "rush",
  "name": "설국의창",
  "line": "눈길을 헤쳐 선봉에 선다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "zhangfei": {
  "effect": "rush",
  "name": "장판의포효",
  "line": "나 장익덕이 여기 있다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1206
   ],
   [
    1,
    0,
    603
   ]
  ]
 },
 "pompey": {
  "effect": "rush",
  "name": "대군단진격",
  "line": "독수리 깃발을 앞으로!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1306
   ],
   [
    1,
    0,
    653
   ]
  ]
 },
 "alfred": {
  "effect": "rush",
  "name": "방패벽진격",
  "line": "방패를 맞대고 한 걸음씩!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "lijingTang": {
  "effect": "formation",
  "name": "퇴로봉쇄",
  "line": "돌아갈 길부터 헤아려라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "bruce": {
  "effect": "rush",
  "name": "가시창벽",
  "line": "창끝이 갈라지지 않게!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "leonidas": {
  "effect": "rush",
  "name": "밀집창진",
  "line": "옆사람의 방패에 붙어라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    1,
    0,
    745
   ]
  ]
 },
 "tupacInca": {
  "effect": "pincer",
  "name": "산길협공",
  "line": "양쪽 능선에 신호를 보내라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1189
   ],
   [
    0,
    1,
    357
   ],
   [
    0,
    -1,
    357
   ]
  ]
 },
 "shingen": {
  "effect": "pincer",
  "name": "풍림화산",
  "line": "움직일 때가 왔다!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1106
   ],
   [
    0,
    1,
    332
   ],
   [
    0,
    -1,
    332
   ]
  ]
 },
 "tecumseh": {
  "effect": "volley",
  "name": "숲의일제사격",
  "line": "나무 사이로 신호를 보내라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "kimsimin": {
  "effect": "volley",
  "name": "성루일제사격",
  "line": "사거리 안에 들면 함께 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "weiqing": {
  "effect": "pincer",
  "name": "양익포위",
  "line": "두 날개를 펼쳐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1180
   ],
   [
    0,
    1,
    354
   ],
   [
    0,
    -1,
    354
   ]
  ]
 },
 "gwonyul": {
  "effect": "formation",
  "name": "목책방진",
  "line": "발을 묶고 화살을 아껴라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "alpArslan": {
  "effect": "volley",
  "name": "기마연사",
  "line": "돌아서며 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "yoshitsune": {
  "effect": "rush",
  "name": "산길의기습",
  "line": "고삐를 짧게 잡아라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "masamuneD": {
  "effect": "rush",
  "name": "초승달돌격",
  "line": "달이 기울기 전에 돌파한다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "themistocles": {
  "effect": "rush",
  "name": "뱃머리의창",
  "line": "방패 사이에 틈을 주지 마라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    1,
    0,
    745
   ]
  ]
 },
 "ramesses": {
  "effect": "volley",
  "name": "태양의화살",
  "line": "전차를 돌려 시위를 당겨라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "gimchunchu": {
  "effect": "formation",
  "name": "외교의수",
  "line": "살아서 돌아오겠네.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "luxun": {
  "effect": "formation",
  "name": "연영봉쇄",
  "line": "밭이 비면 군량도 없다.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "simayi": {
  "effect": "formation",
  "name": "지구의계",
  "line": "지도에서 하루는 손가락 한 마디다.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "hamilcar": {
  "effect": "rush",
  "name": "번개의창",
  "line": "항구와 산길을 함께 잡겠다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "spartacus": {
  "effect": "rush",
  "name": "쇠사슬절단",
  "line": "오늘은 관객이 없다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "zhangliao": {
  "effect": "rush",
  "name": "소요진돌격",
  "line": "오늘부터 다른 깃발 아래 선다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1101
   ],
   [
    1,
    0,
    550
   ]
  ]
 },
 "jeongji": {
  "effect": "rush",
  "name": "관음포진격",
  "line": "마을마다 보초만 세워서는 늦는다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "akbar": {
  "effect": "rush",
  "name": "황제의진격",
  "line": "나를 위해 친 천막인데 내 명령을 기다리는 사람은 적구나.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "banchao": {
  "effect": "rush",
  "name": "서역기습",
  "line": "남의 글만 베끼다 늙고 싶지 않다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "garibaldi": {
  "effect": "volley",
  "name": "붉은일제사격",
  "line": "고향의 산이 수평선에 잠겼다.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "leloi": {
  "effect": "rush",
  "name": "람선의칼",
  "line": "저 산에 들어가면 다시 논을 갈 날이 올까.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "peterI": {
  "effect": "volley",
  "name": "근위일제사격",
  "line": "저 호수 다음에는 무엇이 있을까.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "charlesXII": {
  "effect": "volley",
  "name": "청색전열",
  "line": "모두가 내가 어디로 갈지 기다리는군.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "hodong": {
  "effect": "volley",
  "name": "옥저의활",
  "line": "궁 안의 사람들은 내 이름보다 어머니의 이름부터 묻는다.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "haraldIII": {
  "effect": "rush",
  "name": "북해의도끼",
  "line": "내 방패도 저 줄에 세우겠다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "khalid": {
  "effect": "rush",
  "name": "사막의기동",
  "line": "산등성이 위의 활을 보라.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "choiyeong": {
  "effect": "rush",
  "name": "홍산돌파",
  "line": "내 손에 남길 것은 무엇인가.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1290
   ],
   [
    1,
    0,
    645
   ]
  ]
 },
 "jiangwei": {
  "effect": "rush",
  "name": "기산의창",
  "line": "나는 어제와 같은 사람인데 돌아갈 곳이 달라졌다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1143
   ],
   [
    1,
    0,
    571
   ]
  ]
 },
 "kimjong": {
  "effect": "rush",
  "name": "육진수비",
  "line": "성 안에서 겨울을 날 사람부터 세어 보세.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "ansiLord": {
  "effect": "rush",
  "name": "토산반격",
  "line": "흙을 한 짐 더 올릴 때마다 저 산은 무거워진다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1317
   ],
   [
    1,
    0,
    658
   ]
  ]
 },
 "heukchi": {
  "effect": "rush",
  "name": "흑치의방진",
  "line": "고향을 지키던 손으로 이제 어느 깃발을 들어야 하나.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1250
   ],
   [
    1,
    0,
    625
   ]
  ]
 },
 "daejo": {
  "effect": "rush",
  "name": "천문령매복",
  "line": "뒤를 돌아보라. 저 행렬이 우리 나라다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "sinrip": {
  "effect": "rush",
  "name": "북방돌격",
  "line": "말이 달릴 땅을 내 눈으로 보겠다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "gwakjaeu": {
  "effect": "rush",
  "name": "홍의기습",
  "line": "물길은 이 고장 사람에게 묻는 법이다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1085
   ],
   [
    1,
    0,
    543
   ]
  ]
 },
 "giryong": {
  "effect": "rush",
  "name": "기마구원",
  "line": "포위된 사람에게는 저 말발굽이 먼저 들릴 것이다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "eungha": {
  "effect": "volley",
  "name": "철원의활",
  "line": "바람이 바뀌면 활을 들어라.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "sunjian": {
  "effect": "rush",
  "name": "강동맹호",
  "line": "남들이 물러난 자리에서 길을 찾겠다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "zhanghe": {
  "effect": "rush",
  "name": "교묘한전진",
  "line": "먼 산의 깃발보다 발밑의 물길을 보라.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1085
   ],
   [
    1,
    0,
    543
   ]
  ]
 },
 "lvmeng": {
  "effect": "rush",
  "name": "백의도강",
  "line": "어제 읽은 한 줄이 오늘의 길을 바꾸는군.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1098
   ],
   [
    1,
    0,
    549
   ]
  ]
 },
 "dengai": {
  "effect": "rush",
  "name": "음평우회",
  "line": "길이 끊긴 곳에서 적도 경계를 멈춘다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "xiahouyuan": {
  "effect": "rush",
  "name": "급행기습",
  "line": "해가 지기 전에 한 고개를 더 넘겠다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1073
   ],
   [
    1,
    0,
    537
   ]
  ]
 },
 "xuhuang": {
  "effect": "rush",
  "name": "장구직입",
  "line": "길을 열고도 대오를 잃지 말라.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1235
   ],
   [
    1,
    0,
    617
   ]
  ]
 },
 "wangjian": {
  "effect": "rush",
  "name": "노장의인내",
  "line": "밭을 달라 청하는 뜻을 왕께서는 아실까.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "limu": {
  "effect": "rush",
  "name": "기병유인",
  "line": "오늘 지킨 말 한 필이 내일의 기병이다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "xuerengui": {
  "effect": "rush",
  "name": "백의선봉",
  "line": "흰옷을 입으면 뒤에서도 나를 찾겠지.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1485
   ],
   [
    1,
    0,
    743
   ]
  ]
 },
 "xuda": {
  "effect": "rush",
  "name": "중원진격",
  "line": "성문이 열리면 먼저 약탈을 막아라.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1131
   ],
   [
    1,
    0,
    566
   ]
  ]
 },
 "sanadaN": {
  "effect": "rush",
  "name": "사나다마루",
  "line": "오늘 밤에는 형님도 같은 달을 보실까.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1222
   ],
   [
    1,
    0,
    611
   ]
  ]
 },
 "shimazu": {
  "effect": "rush",
  "name": "적중돌파",
  "line": "후미의 한 사람이 모두의 길을 연다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1114
   ],
   [
    1,
    0,
    557
   ]
  ]
 },
 "honda": {
  "effect": "rush",
  "name": "잠자리창",
  "line": "주군의 말이 보이지 않아도 퇴로는 지켜야 한다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1106
   ],
   [
    1,
    0,
    553
   ]
  ]
 },
 "moriM": {
  "effect": "rush",
  "name": "섬의복병",
  "line": "물이 차면 섬은 성이 된다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "yuanKhan": {
  "effect": "rush",
  "name": "대칸의기동",
  "line": "산 너머에도 길을 묻는 사람이 있다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "antonius": {
  "effect": "rush",
  "name": "군단돌격",
  "line": "도망치던 독수리 깃발을 다시 세워라.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1069
   ],
   [
    1,
    0,
    535
   ]
  ]
 },
 "sulla": {
  "effect": "rush",
  "name": "콜리나반격",
  "line": "로마로 난 길이 오늘은 전장이구나.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "germanicus": {
  "effect": "rush",
  "name": "독수리회수",
  "line": "저 숲에 묻힌 이들에게 이름을 돌려주자.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "trajan": {
  "effect": "rush",
  "name": "다키아진군",
  "line": "길이 있어야 군단도 돌아온다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "skanderbeg": {
  "effect": "rush",
  "name": "산악매복",
  "line": "성 안의 군사와 산 밖의 군사가 서로의 방패다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "blackPrince": {
  "effect": "rush",
  "name": "흑기사",
  "line": "말에서 내려 궁수 곁에 서겠다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "guesclin": {
  "effect": "rush",
  "name": "브르타뉴기습",
  "line": "적이 정한 들판에서 싸울 필요는 없다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "hunyadi": {
  "effect": "rush",
  "name": "도나우역습",
  "line": "강이 막히면 성도 숨을 쉬지 못한다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "savoyE": {
  "effect": "rush",
  "name": "사부아기동",
  "line": "나를 받아 준 군대에 길을 내겠다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "ney": {
  "effect": "rush",
  "name": "후위의용기",
  "line": "마지막 병사가 지나야 내 차례다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1263
   ],
   [
    1,
    0,
    632
   ]
  ]
 },
 "jebe": {
  "effect": "volley",
  "name": "화살의기동",
  "line": "추격하는 적에게도 등 뒤는 있다.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1263
   ],
   [
    0,
    -1,
    379
   ],
   [
    1,
    0,
    379
   ]
  ]
 },
 "batu": {
  "effect": "rush",
  "name": "서정기병",
  "line": "서로 다른 깃발도 한 강을 건넌다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "jalal": {
  "effect": "rush",
  "name": "인더스돌파",
  "line": "강을 건넌 뒤에도 내 나라가 있을까.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    887
   ],
   [
    1,
    0,
    443
   ]
  ]
 },
 "ghazniM": {
  "effect": "rush",
  "name": "기마선봉",
  "line": "고개를 넘기 전에 말 먹이부터 확인하라.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "bajirao": {
  "effect": "rush",
  "name": "기마포위",
  "line": "적의 군대보다 그 내일의 식량을 보라.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "tipu": {
  "effect": "rush",
  "name": "호랑이반격",
  "line": "성밖에서 들리는 포성의 간격을 세어라.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1259
   ],
   [
    1,
    0,
    630
   ]
  ]
 },
 "uzunAq": {
  "effect": "rush",
  "name": "초원의창",
  "line": "먼 길을 온 적의 말부터 살펴라.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    954
   ],
   [
    1,
    0,
    477
   ]
  ]
 },
 "piye": {
  "effect": "volley",
  "name": "나일의활",
  "line": "강을 따라가면 성의 다른 문이 보인다.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "ahmoseI": {
  "effect": "volley",
  "name": "테베의활",
  "line": "물길을 되찾아야 두 땅을 이을 수 있다.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "samori": {
  "effect": "volley",
  "name": "기동사격",
  "line": "화약을 나르는 길을 끊겨서는 안 된다.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "menelikII": {
  "effect": "volley",
  "name": "고원일제사격",
  "line": "산길의 거리는 지도에 적힌 숫자와 다르다.",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1490
   ],
   [
    0,
    -1,
    447
   ],
   [
    1,
    0,
    447
   ]
  ]
 },
 "nzinga": {
  "effect": "rush",
  "name": "숲의결집",
  "line": "협상장에 앉을 자리도 스스로 만들겠다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "cortesC5": {
  "effect": "rush",
  "name": "원정돌파",
  "line": "통역을 거치지 않고는 한 걸음도 내디딜 수 없다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1289
   ],
   [
    1,
    0,
    644
   ]
  ]
 },
 "cuauhtemoc": {
  "effect": "rush",
  "name": "호수의방패",
  "line": "오늘 한 모금의 물을 누구에게 보낼 것인가.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "lautaro": {
  "effect": "rush",
  "name": "숲의파도",
  "line": "지친 병사를 바꾸면 적은 쉴 틈이 없다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "quangTrung": {
  "effect": "rush",
  "name": "설날의진군",
  "line": "설날의 길이 비어 있을 때 먼저 닿겠다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "alaung": {
  "effect": "rush",
  "name": "목책의왕",
  "line": "이 울타리 안에서 다시 시작한다.",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1192
   ],
   [
    1,
    0,
    596
   ]
  ]
 },
 "ismail": {
  "effect": "rush",
  "name": "붉은 모자의 돌격",
  "line": "모자만 보고 따라와라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1213
   ],
   [
    1,
    0,
    606
   ]
  ]
 },
 "shershah": {
  "effect": "formation",
  "name": "흙벽 가두기",
  "line": "삽을 내려라, 여기서 막는다!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "tuobatao": {
  "effect": "rush",
  "name": "다시 오른 안장",
  "line": "떨어졌으면 다시 탄다. 앞으로!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1195
   ],
   [
    1,
    0,
    597
   ]
  ]
 },
 "licunxu": {
  "effect": "pincer",
  "name": "갈대 한 짐",
  "line": "내가 앞에서 진다. 뒤를 받쳐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1203
   ],
   [
    0,
    1,
    361
   ],
   [
    0,
    -1,
    361
   ]
  ]
 },
 "rajendra": {
  "effect": "rush",
  "name": "어금니의 불꽃",
  "line": "코끼리를 앞세워라. 깃발은 뒤에 와도 된다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1446
   ],
   [
    1,
    0,
    723
   ]
  ]
 },
 "theodoric": {
  "effect": "rush",
  "name": "독수리의 깃발",
  "line": "다른 데 보지 마라. 내 깃발만 보고 달려라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1204
   ],
   [
    1,
    0,
    602
   ]
  ]
 },
 "clovis": {
  "effect": "rush",
  "name": "두 번 무는 도끼",
  "line": "앞을 치면 뒤까지 간다. 비켜라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1208
   ],
   [
    1,
    0,
    604
   ]
  ]
 },
 "yusuf": {
  "effect": "formation",
  "name": "사막의 북소리",
  "line": "북을 쳐라. 저들의 발이 먼저 듣게.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "abdrahman": {
  "effect": "pincer",
  "name": "쿠라이시의 매",
  "line": "날개가 둘이면 양쪽에서 덮칠 수 있네.",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1196
   ],
   [
    0,
    1,
    359
   ],
   [
    0,
    -1,
    359
   ]
  ]
 },
 "suppiluliuma": {
  "effect": "volley",
  "name": "폭풍의 전차",
  "line": "바퀴 자국을 나란히! 같은 곳을 쏴라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1719
   ],
   [
    0,
    -1,
    516
   ],
   [
    1,
    0,
    516
   ]
  ]
 },
 "samudragupta": {
  "effect": "volley",
  "name": "비나의 활줄",
  "line": "한 음도 어긋나지 말게. 다 같이, 놓게!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1767
   ],
   [
    0,
    -1,
    530
   ],
   [
    1,
    0,
    530
   ]
  ]
 },
 "ezana": {
  "effect": "pincer",
  "name": "밀 이삭의 창",
  "line": "이삭처럼 양옆으로 벌려라. 가운데는 내가 간다!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1528
   ],
   [
    0,
    1,
    458
   ],
   [
    0,
    -1,
    458
   ]
  ]
 },
 "henriIV": {
  "effect": "rush",
  "name": "하얀 깃의 돌격",
  "line": "길을 잃으면 하얀 깃을 봐라. 거기가 앞이다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1180
   ],
   [
    1,
    0,
    590
   ]
  ]
 },
 "seleukos": {
  "effect": "pincer",
  "name": "황소의 두 뿔",
  "line": "뿔은 두 개다. 양쪽을 다 봐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1241
   ],
   [
    0,
    1,
    372
   ],
   [
    0,
    -1,
    372
   ]
  ]
 },
 "kultegin": {
  "effect": "rush",
  "name": "세 번째 말의 돌격",
  "line": "말은 또 빌리면 돼. 가자!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1188
   ],
   [
    1,
    0,
    594
   ]
  ]
 },
 "trinring": {
  "effect": "pincer",
  "name": "어깨를 붙인 야크",
  "line": "어깨를 붙여라. 바람이 먼저 지친다.",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1310
   ],
   [
    0,
    1,
    393
   ],
   [
    0,
    -1,
    393
   ]
  ]
 },
 "murongke": {
  "effect": "formation",
  "name": "쇠사슬 방진",
  "line": "비키지 마. 묶인 채로 버티자.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "ghorid": {
  "effect": "volley",
  "name": "네 갈래의 활",
  "line": "부딪치지 마. 돌면서 쏴!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1172
   ],
   [
    0,
    -1,
    352
   ],
   [
    1,
    0,
    352
   ]
  ]
 },
 "sonniali": {
  "effect": "rush",
  "name": "달리의 창",
  "line": "“달리!” 하고 대답했으면, 이제 달려라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1176
   ],
   [
    1,
    0,
    588
   ]
  ]
 },
 "svyatoslav": {
  "effect": "rush",
  "name": "너희에게 간다",
  "line": "간다고 말했으니 가야지. 따라와!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1315
   ],
   [
    1,
    0,
    658
   ]
  ]
 },
 "charlesbold": {
  "effect": "rush",
  "name": "용담한 돌격",
  "line": "종이에 적힌 대로! 맨 앞은 나다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1172
   ],
   [
    1,
    0,
    586
   ]
  ]
 },
 "jagiello": {
  "effect": "pincer",
  "name": "겨울 숲의 몰이",
  "line": "사냥하듯 양쪽에서 몰아라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1156
   ],
   [
    0,
    1,
    347
   ],
   [
    0,
    -1,
    347
   ]
  ]
 },
 "askia": {
  "effect": "pincer",
  "name": "백 아들의 울타리",
  "line": "흩어지지 마라. 양쪽에서 감싸라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1160
   ],
   [
    0,
    1,
    348
   ],
   [
    0,
    -1,
    348
   ]
  ]
 },
 "jaume": {
  "effect": "formation",
  "name": "맨 앞의 천막",
  "line": "말뚝을 박아라! 이제 여기가 내 집이다!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "davit": {
  "effect": "rush",
  "name": "읽다 만 책",
  "line": "이 대목만 읽고… 아니, 지금 간다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1184
   ],
   [
    1,
    0,
    592
   ]
  ]
 },
 "alooma": {
  "effect": "volley",
  "name": "울타리 뒤의 총성",
  "line": "방패가 앞, 총이 뒤. 한꺼번에!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1184
   ],
   [
    0,
    -1,
    355
   ],
   [
    1,
    0,
    355
   ]
  ]
 },
 "kaloyan": {
  "effect": "formation",
  "name": "거짓 도망",
  "line": "등을 보여라. 천천히, 화가 날 만큼만!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "afonso": {
  "effect": "formation",
  "name": "빗장 걸기",
  "line": "문을 잠가라! 이번에는 제대로 걸어라!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "ranjit": {
  "effect": "pincer",
  "name": "다섯 손가락",
  "line": "다섯 손가락을 오므려라! 한꺼번에!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1184
   ],
   [
    0,
    1,
    355
   ],
   [
    0,
    -1,
    355
   ]
  ]
 },
 "bela": {
  "effect": "formation",
  "name": "돌의 성",
  "line": "돌을 쌓아라! 한 줄 더! 아무도 못 지나간다!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "dusan": {
  "effect": "rush",
  "name": "정오의 나팔",
  "line": "나팔을 불어라! 앞만 보고 달려!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1176
   ],
   [
    1,
    0,
    588
   ]
  ]
 },
 "ahmadshah": {
  "effect": "formation",
  "name": "산처럼 서기",
  "line": "산처럼 서라. 오게 두고, 보내지 마라.",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "ottokar": {
  "effect": "rush",
  "name": "철갑의 줄",
  "line": "철갑부터 세워라. 줄은 흐트러지지 않게!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1184
   ],
   [
    1,
    0,
    592
   ]
  ]
 },
 "eupator": {
  "effect": "formation",
  "name": "스물두 가지 외침",
  "line": "멈춰라! …이 말은 다 알아듣지?",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "mumin": {
  "effect": "pincer",
  "name": "한 번뿐인 북소리",
  "line": "욕심이 다 나왔다. 지금이다, 북을 쳐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1180
   ],
   [
    0,
    1,
    354
   ],
   [
    0,
    -1,
    354
   ]
  ]
 },
 "yaqub": {
  "effect": "rush",
  "name": "구리장이의 망치",
  "line": "이음매가 보인다. 한 점에 힘을 모아라!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1199
   ],
   [
    1,
    0,
    599
   ]
  ]
 },
 "yanggyu": {
  "effect": "volley",
  "name": "마지막 화살",
  "line": "묶인 사람들 앞을 비워라. 시위를 놓아라!",
  "rule": "육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해",
  "ms": 900,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1879
   ],
   [
    0,
    -1,
    564
   ],
   [
    1,
    0,
    564
   ]
  ]
 },
 "elcid": {
  "effect": "rush",
  "name": "추방자의 깃발",
  "line": "깃대를 낮춰라. 저들 사이로 길을 낸다!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1218
   ],
   [
    1,
    0,
    609
   ]
  ]
 },
 "hayreddinC5": {
  "effect": "wings",
  "name": "무풍의 함대",
  "line": "돛은 그대로 두어라. 양현의 노를 물에 넣어라!",
  "rule": "함선 사거리 내 적선 공격 · 인접 적선 최대 2척에 각각 30% 피해",
  "ms": 980,
  "impact": 0.6,
  "ship": "panok",
  "hits": [
   [
    0,
    0,
    1063
   ],
   [
    0,
    -1,
    319
   ],
   [
    1,
    0,
    319
   ]
  ]
 },
 "doriaC5": {
  "effect": "wings",
  "name": "제노바의 일제 포격",
  "line": "앞줄이 쏘면 뒤에서 당긴다. 밧줄을 팽팽히!",
  "rule": "함선 사거리 내 적선 공격 · 인접 적선 최대 2척에 각각 30% 피해",
  "ms": 980,
  "impact": 0.6,
  "ship": "panok",
  "hits": [
   [
    0,
    0,
    1065
   ],
   [
    0,
    -1,
    319
   ],
   [
    1,
    0,
    319
   ]
  ]
 },
 "cordobaAD": {
  "effect": "pincer",
  "name": "체리뇰라의 역습",
  "line": "창 사이로 길을 내라. 양익은 안으로 돌아선다!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1349
   ],
   [
    0,
    1,
    405
   ],
   [
    0,
    -1,
    405
   ]
  ]
 },
 "bayard": {
  "effect": "rush",
  "name": "몰라의 반격",
  "line": "수레가 빠질 때까지, 한 번만 더! 내 창 끝을 따라오시오!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1217
   ],
   [
    1,
    0,
    609
   ]
  ]
 },
 "cheok": {
  "effect": "pincer",
  "name": "가한촌 돌파",
  "line": "방패에 붙어! 내가 가운데를 열면 양옆을 쳐라!",
  "rule": "육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해",
  "ms": 820,
  "impact": 0.6,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1364
   ],
   [
    0,
    1,
    409
   ],
   [
    0,
    -1,
    409
   ]
  ]
 },
 "ganning": {
  "effect": "rush",
  "name": "백기야습",
  "line": "방울은 풀어라. 저 녹각을 넘으면 맨 안쪽까지 달려!",
  "rule": "육상 인접 적 공격 · 바로 뒤 적에 50% 피해",
  "ms": 720,
  "impact": 0.58,
  "ship": null,
  "hits": [
   [
    0,
    0,
    1157
   ],
   [
    1,
    0,
    579
   ]
  ]
 },
 "masayuki": {
  "effect": "formation",
  "name": "표리비흥",
  "line": "열어 준 문은 하나다. 저들이 찾을 때는 그마저 닫혀 있을 게다!",
  "rule": "3칸 이내 중심 적 한 턴 혼란·방어 −20% · 상하좌우 적 이동 봉쇄",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 },
 "xenophon": {
  "effect": "formation",
  "name": "철벽방진",
  "line": "빈 곳으로 방패를 붙여라! 맨 뒤 사람까지!",
  "rule": "3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능",
  "ms": 960,
  "impact": 0.56,
  "ship": null,
  "hits": [
   [
    0,
    0,
    null
   ],
   [
    0,
    -1,
    null
   ],
   [
    1,
    0,
    null
   ],
   [
    0,
    1,
    null
   ],
   [
    -1,
    0,
    null
   ]
  ]
 }
}
