# H5 · 파르살루스, 칸나이, 자마와 워털루

[결과 자료](../data/history/outcomes-west.js)는 본편 9편의 임무 26개에 연결한다. 같은 전투를 양쪽에서 경험하거나 여러 국면으로 나눈 곳도 포함한다. 군대의 역사적 성과와 손실은 당시 전황을 보여 주며, 게임에서 쓰러진 부대와 사상자 수로 역사적 결과를 정하지 않는다.

## 파르살루스 · 3개

- [카이사르 『내전기』 3권 88~99장](https://www.livius.org/articles/battle/pharsalus-48-bce)에서 안토니우스의 좌익 지휘, 카이사르의 네 번째 전열, 기병의 패퇴와 진영 함락, 라리사로의 탈출, 산에 남은 병력의 항복을 대조했다. 승자의 기록이므로 적군의 내심을 단정하지 않았다. [플루타르코스 『폼페이우스전』 69장](https://lexundria.com/plut_pomp/69/prr)은 여섯 대대가 10군단 뒤에 모습을 숨겼다고 적는다. 두 기록에서 폼페이우스 본인의 지휘 위치가 달라 그가 어느 날개에 있었는지는 단정하지 않는다.
- `caesar/pharsalus`는 3턴에 승리해도 뒤늦게 움직이는 부대와 항복을 글로 확인할 수 있게 했다. `pompey/gpPha`의 목표는 이탈이다. 진영을 탈출한 뒤의 행선지까지만 소개한다. `antonius/ep156x3`은 안토니우스가 맡은 좌익과 기병전이 벌어진 우익을 구별한다.

## 칸나이 · 2개

- [리비우스 『로마사』 22권 47~53장](https://classicsincontext.org/read/livy-22/)에서 `hannibal/cannae`의 포위와 집정관 전사, `scipio/cannaeRiver`의 패전 후 도주와 카누시움에서의 지휘 인수를 대조했다. 스키피오의 임무가 시작될 때 칸나이의 대패는 이미 일어난 사건이다. 스키피오가 작은 진영을 탈출한 병사 전원을 직접 이끌었다는 서술은 피했다. 제작용 전투 파일에만 남은 `cannaeWedge`는 본편 연결에서 제외했다.

## 서로 다른 두 자마 전쟁 · 6개

- [아피아노스 『포에니 전쟁사』 36~40절](https://www.livius.org/sources/content/appian/appian-the-punic-wars/appian-the-punic-wars-8/)의 전초전과 언덕 선점을 `scipio/zamaScouts`, `scipio/cillaHill`에 연결했다. 아피아노스의 전개를 따른다고 결과에 밝혔다. 킬라가 어느 쪽에 넘어갔는지는 [출전 전 설명](../data/battles/scipio/zama.js)에서 미리 알려 주지 않는다.
- [리비우스 『로마사』 30권 33~36장](https://classicsincontext.org/read/livy-30/)에서 `scipio/zama`는 로마군의 재정비까지만, `scipio/zamaVeterans`는 기병의 귀환과 승전 보고까지 다룬다. `hannibal/zama`에서 한니발은 전장 탈출에 성공해도 패전한 뒤 원로원에 화평을 권한다.
- `marius/gmZam`은 훨씬 뒤의 유구르타 전쟁이다. [살루스티우스 『유구르타 전쟁기』 56~61장](https://lexundria.com/sal_jug/56-62/r)에 따라 마리우스가 진영을 구하고도 메텔루스가 자마를 함락하지 못한 일을 함께 설명한다.

## 워털루로 가는 길 · 5개

- [영국 국립육군박물관](https://www.nam.ac.uk/explore/battle-waterloo)과 [영국 왕립무기박물관](https://royalarmouries.org/objects-and-stories/stories/waterloo-1815)을 대조했다. `napoleon/ligny`와 `ney/ep165x10`은 1815년 6월 16일 리니와 카트르브라에서 같은 날 싸운 군대의 입장이다. 프랑스가 프로이센을 격퇴했으나 연합군의 연락이 끊기지는 않았다는 점을 담았다.
- 웰링턴의 `quatreBrasDay`는 [카트르브라 전투의 증원 시점](https://www.napoleon-series.org/military-info/battles/hundred/c_chapter3.html), `quatreBrasEvening`은 교차로를 지켰어도 물러나야 했던 이유, `genappe`는 [영국 왕실기병박물관의 6월 17일 후위전 설명](https://householdcavalrymuseum.co.uk/blog/the-charge-of-the-1st-life-guards-at-genappe/)을 따른다.

## 워털루 당일 · 10개

- [영국 국립육군박물관의 전투 경과](https://www.nam.ac.uk/explore/battle-waterloo)와 [우구몽 농장 방어 자료](https://www.projecthougoumont.com/defence-of-hougoumont/)를 참고했다.
- 나폴레옹의 `hougoumont`, `lahaye`, `plancenoit`, `guard`는 우구몽의 견제 공격과 라에생트의 점령, 플랑스누아에 투입한 병력, 마지막 근위대의 후퇴와 퇴위를 구분한다.
- 웰링턴의 `hougoumontGate`, `laHaye`, `erlonAttack`, `greatSquares`, `lastGuard`는 북문 방어, 농장 상실, 중기병의 반격과 손실, 방진, 마지막 공세 격퇴를 다룬다. 농장 방어는 한낮부터 저녁까지 이어졌다. 게임이 농장 임무를 먼저 보여 주고 이른 오후의 보병전으로 시점을 되돌리는 구조라 두 임무의 해당 시각을 밝혀 두었다.
- `ney/ep165x11`은 기병 돌격, 증원 요청과 최종 패배를 연결한다. 전장의 여러 판단을 네 원수 한 사람의 책임으로 단정하지 않는다.
