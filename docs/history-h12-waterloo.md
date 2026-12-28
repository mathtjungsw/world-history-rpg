# H12 · 워털루의 세 시점

[사건 연표에서 ‘워털루’ 검색](history-h10.md)으로 1815년 6월 18일 하루를 나폴레옹 4개, 웰링턴 5개, 미셸 네 1개 임무에서 따라간다. 같은 사건의 앞뒤가 겹치는 임무도 있다. [영국 국립육군박물관의 전투 개요](https://www.nam.ac.uk/explore/battle-waterloo)에서 세 지휘관의 역할, 연합군의 구성, 능선 뒤 배치와 공격 순서를 대조했다.

## 전술을 읽는 순서

| 임무 | 전장에서 볼 것 | 확인한 근거 |
|---|---|---|
| 나폴레옹 `hougoumont` · 웰링턴 `hougoumontGate` | 영국 근위병과 나사우 병사가 지키는 농장으로 프랑스군이 다가온다. 포격으로 건물에 불이 붙는다. | [우구몽 북문](https://ageofrevolution.waterlooassociation.org.uk/200-object/lock-of-the-gate-of-hougoumont/)과 [우구몽 지형 조사, 곡사포와 농장 화재](https://projecthougoumont.com/wp-content/uploads/2017/02/Of_Hedges_Myths_and_Memories_A_historica.pdf#page=43) |
| 나폴레옹 `lahaye` · 웰링턴 `laHaye` | 라에생트의 국왕 독일군단 소총병이 왜 탄약을 따로 청해야 했는지 짚는다. 베이커 소총에는 보병의 일반 머스킷 탄환이 너무 컸다. 같은 장수를 ‘베어링’으로 통일했다. | [국왕 독일군단 수비대](https://www.nam.ac.uk/whats-on/men-who-decided-waterloo)와 [워털루 협회의 라에생트 공방전](https://www.waterlooassociation.org.uk/2018/06/03/struggle-for-la-haye-sainte/) |
| 웰링턴 `erlonAttack` | 데를롱의 보병을 덮친 영국 중기병이 프랑스군의 포대까지 추격한다. 돌아갈 때 프랑스 창기병이 왜 위험했는지 살펴본다. | [영국 중기병의 반격](https://www.nam.ac.uk/explore/famous-cavalry-charges)과 [영국 왕립 무기박물관의 워털루 무기 해설](https://royalarmouries.org/objects-and-stories/stories/waterloo-1815) |
| 웰링턴 `greatSquares` · 미셸 네 `ep165x11` | 프랑스 흉갑기병은 네 면에 총검을 내민 방진에 부딪힌다. 밀집한 보병은 포탄에 취약하다. 다른 포병이 방진 안으로 피하는 동안 머서가 포를 지킨 판단도 다룬다. | [워털루 협회의 방진과 머서의 기마포병대](https://www.waterlooassociation.org.uk/2018/06/05/french-calvary-assault/)와 [영국 국립육군박물관의 기병·기마포병 해설](https://www.nam.ac.uk/explore/cavalry-roles) |
| 나폴레옹 `plancenoit` | 뷜로의 프로이센군이 프랑스군 오른쪽으로 진출하면서 플랑스누아와 퇴로가 위협받는다. | [웰링턴의 6월 19일 보고와 전장 해설](https://www.napoleon-empire.org/en/battles/waterloo.php) |
| 나폴레옹 `guard` · 웰링턴 `lastGuard` | 프랑스 황제 근위보병과 영국 근위병·제52경보병연대가 마주한다. 치텐은 연합군 쪽에서 움직이는 프로이센 장군이다. | [영국 제52경보병연대](https://www.nam.ac.uk/explore/52nd-oxfordshire-regiment-foot-light-infantry)와 [치텐의 진로](https://www.napoleon-empire.org/en/battles/waterloo.php) |

## 게임에서 단순화한 부분

- 전투별 일반 병사의 이름으로 주된 역할을 드러낸다. 한 칸에 표시된 방진과 포대는 실제 대대 수나 정확한 자리를 나타내지 않는다. 농장 안팎의 부대와 시간대를 한 지도에 묶기도 한다. 도입부에 새로 쓴 명령과 문답은 각색이고, 실제 전술의 배경은 해설로 구분했다.
- 나폴레옹 편에서 영국군·독일계 부대 등이 함께 싸우는 세 임무는 ‘연합군’으로 보인다. 진영 ID는 `britain`을 유지한다. 플랑스누아에서는 기존 `prussia`를 쓴다. 프랑스군을 상대하는 웰링턴 편의 진영과 저장 ID도 그대로다.
- 웰링턴의 방진 임무에서는 머서의 기마포병대와 프랑스군 포대가 모두 포병으로 싸운다. 미셸 네의 워털루는 기병이 재집결할 때까지 버티는 임무다. 전장에 있는 ‘포대 엄호 총병’은 2칸 사격을 하는 보병이다. 이 임무의 포대는 전투 배경에만 등장한다. 새로운 방진 명령, 탄약 소모, 포격 효과를 추가하지 않았다.
- 미셸 네 편의 12개 전투에서는 총검을 든 보병과 사격을 맡은 총병을 역할에 따라 표시한다. 기존 임무의 지휘대·선봉대 표기는 목표와 맞춘다. 총검대장·총병대장·경기병대장은 이 열전을 위한 가상 장수다. 네를 포함한 장수의 고정 병과와 승급 경로, 공격 거리, 부대 ID는 유지한다.

## 검증

`node --test tests/h12-waterloo.test.js`로 10개 임무의 진영과 추천 편성, 보병 방진과 포병의 표기 및 역할, 미셸 네 편의 고정 병과·도감·기존 승리 조건을 확인한다. 이번 변경에서는 구판과 겹치지 않게 센 21개 전투의 편성·능력치·배치·AI·턴 효과·목표도 대조했다. 개별 부대의 전투 서열과 모든 대사의 원전 대조, 수동 난이도 검증은 이후 편별 검토에 남겨 둔다.
