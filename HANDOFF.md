# 세계사 열전 인수인계

75편 guiscard 보강 완료. [참전 대조](docs/guiscard.md). 다음 76편.

76편 sunce 보강 완료. [참전 대조](docs/sunce.md). 다음 77편.

77편 basilII 보강 완료. [참전 대조](docs/basilII.md). 다음 78편.

78편 shivaji 보강 완료. [참전 대조](docs/shivaji.md). 다음 79편.

79편 williamI 보강 완료. [참전 대조](docs/williamI.md). 다음 80편.

80편 subutai 보강 완료. [참전 대조](docs/subutai.md). 다음 81편.

[고정 작업 순서](docs/queue.md) · 73 주유 13전 반영. 기존 단계 ID 유지. 이어하기에서 지나간 추가전은 처음부터 다시 할 때 등장한다. 전 편성 검사 200건과 초빙 출전 1049건 통과. 순차 자동전 패배 5~8회. 74 연개소문은 사수 1전 유지, 겨울 강변과 당 수군의 사정 반영. 다음 75 기스카르.

## 2026-12-28 · 제73~82편 참전 대조

[전투별 검토와 사료 링크](docs/review-73-82.md)에 기존 36전과 추가 후보 33전, 이야기 전환 권고 3전을 정리했다. 전투가 0개 될 수 있는 장보고의 처리 방식은 미정이다. 문서 검토만 진행했고 게임·저장·배포 파일은 그대로다. 후보 수는 제작 목표량이 아니다. 신규 편과 기존 편 보강 모두 직접 참전 근거를 우선한다.


## 2026-12-28 · 시대별 병사 외형과 참전 원칙

- 사용자 결정. 다음 신규 열전은 주인공의 실제 참전 또는 현장 지휘가 확인되는 전투를 최대한 많이 넣는다. 대표전만 선택하지 않는다. [제작 안내](docs/authoring.md)에 참전 대조표 절차를 추가했다. 제73~82편의 전투 수와 근거는 재검토 대기다. 이번에는 전투 목록 및 저장을 바꾸지 않았다.
- src/app.js → src/ui/battle-screen.js → src/render/field-frame.js 경로로 열전 ID를 넘긴다. src/render/period.js가 docs/c85/profiles.js의 시대별 복식과 진영별 차이를 실제 전장에 연결한다. 일반 병사와 비주인공 장수, 전차의 승무원, 샤카의 창과 방패를 조정했다. 다른 열전 주인공의 고유 장비는 유지한다. 선박·포·신기전 및 훈련은 기존 그림이다.
- [휴대폰 비교](docs/period/)는 같은 조건에서 전장 렌더러로 뽑은 견본이다. 이집트 신왕국의 청동 무기와 목제 방패는 [Weapons in Ancient Egypt](https://www.worldhistory.org/article/1035/weapons-in-ancient-egypt/)의 New Kingdom 대목과 기존 src/art/units-nile.js를 참고했다. 같은 편의 이웃 세력은 기존 고증안과 그림을 바탕으로 단순화했다. 모든 시대의 개인 장비가 실증된 것은 아니다.
- tests/period.test.js 2건과 C 계열·지도·등록·PWA 등 159건 통과. Chrome에서 육상 배치와 후보를 열전·진영·병과·장수 여부로 묶은 2,851개 표본의 좌우 렌더링을 검사했다. 아루나·메기도·고클리·횡강 전투 진입, 320·390·1280 너비 비교 버튼 동작 확인. 실제 기기 테스트와 전체 난이도 검사는 제외했다.


## 2026-12-28 · 제73~82편 추가

- [주유부터 샤카까지 열 편의 목록과 근거](README.md#제7382편). data/scenario-인물ID.js와 data/campaigns/chronicle.js에서 56개 이야기, 36개 전투를 구성했다. 총 82편, 이야기 2,352개, 전투 1,959개다. 다음 인물은 아직 정하지 않았다.
- 주유와 수부타이는 기존 ID를 쓴다. 각 편에 고유 저장 키를 추가했다. 이전 저장의 초기화나 이관은 필요 없다. 주유의 강릉 공방은 유비 편 보관 전투 jianglingRear의 지형을 복사했다. 전투 배치·진영·목표를 다시 만들었고 보관 자료는 그대로다. 장보고의 해적 소탕과 호송은 청해진 임무를 재구성했다. 가상 동료는 도감에 표시했다.
- 인물과 기술 목록, 초상화·도트·함선 깃발 및 그래픽 목록을 갱신했다. 남아프리카 지형을 기존 Natural Earth 생성 도구로 추가했다. 지도에 이름표 여백을 확보하고 연대표 간격을 늘렸다. 주유전의 화공은 3턴에 발동한다.
- 전체 연결 검사, 신규 480개 편성·영입 출전 2,909건, 신규 10편 자동 진행 및 난이도 검사와 빌드 일치 검사를 통과했다. 추천 자동 전투는 매 전투 5~9패 후 승리했다. 수정 중 함선 외형 중복과 성 건축 양식 검사에서 발견한 문제는 수정하고 해당 검사를 다시 통과했다. 새 검사 파일은 tests/books73-82.test.js다.
- Chrome에서 임시 저장을 이용해 샤카와 기스카르 대화, 적벽·청해진 호송·사수·모히 전투 진입을 휴대폰 크기 및 PC로 나눠 확인했다. 실기기 수동 완주, 기존 72편 난이도 재검사, 시나리오의 초대형 편성 검사 2건은 제외했다. 이전 편의 난이도 차이는 별도 과제로 남아 있다.


## 2026-12-27 · 열전 추가 재개 전 인계

- 다음 담당자는 [제작 안내](docs/authoring.md), CLAUDE.md, AGENTS.md, ARCHIVE.md, [점검 기록](docs/audit-72.md)을 확인한다. 현재 72편이며 다음 인물은 아직 지정되지 않았다. Claude는 새 열전의 조사·제작·등록과 검증을 이어간다. 아래 예전 문서에 나온 다음 후보와 단계 번호는 과거 이력이다.
- 자료와 화면. data/people.js, data/stories, data/bios, src/art/portraits-*에서 두 선생과 두 강씨 부인을 분리했다. src/app.js와 src/album.js가 열전별 만남을 구분한다. 도감과 백업 검사를 추가했다. 저장 초기화나 수동 이전은 필요 없다.
- 전투. data/scenario-alexander.js의 카이로네이아 추천 장수 한 명을 바꿨다. 아군 첫 합류 레벨의 설명을 data/battles/army.js에서 바로잡았다. 기존 성장 규칙은 유지했다.
- tools/build.mjs는 중복 객체 키를 빌드 오류로 처리한다. tools/check-books.mjs에 열전별·전체 검사와 --all-guests, --lineups 옵션을 추가했다. game.js, index.html, sw.js를 다시 생성했다.
- 직전 확인. 72편, 1,923전, 이야기 2,296개 연결 검사 통과. 자동 전투에서 예상보다 빨리 승리하는 열전 71편은 별도 조율 사항이다. 장시간 스트레스 검사 2종은 완료하지 않았다. 실제 기기의 동작과 상세 결과는 점검 기록의 검증 범위를 참고한다.

## 전장 17차 · 화면 통일과 최적화

- 열전 카드와 도감, 메뉴, 결과창의 색상과 모서리, 설정 선택 표시를 정리했다. 도움말은 여섯 주제로 나눴다. 화면 회전 시 세계지도와 지역 지도의 위치와 이름표를 다시 계산한다.
- 대화 종료와 앱 숨김 때 미리 그리기를 중단한다. 앱을 숨기면 확대 캐시를 비우고 배경·초상화 캐시 면적 상한을 평소의 1/4로 줄인다. 전체 앱 메모리 절감률은 측정하지 않았다.
- Chrome 320×568, 390×844, 844×390, 1366×768 크기로 검색, 즐겨찾기, 지도와 연대, 도감, 도움말, 출전, 전황, 결과를 점검했다. 이전 버전의 시험용 슬롯에서 유방전 마지막 장을 불러와 완료와 영입을 확인했다. 풍읍 전투 자동 진행과 모바일 뒤로가기, 관련 검사 49개와 check-build 통과. docs/ui17/에 전후 5쌍을 남겼다.
- 실제 기기와 설치형 앱에서의 회전·메모리·뒤로가기는 별도 확인이 필요하다. 15차 개별 사건 연출과 16차 대상 밖 전장의 고유 그림은 추가 제작 범위다.

## 전장 16차 확장 · 일곱 주제 추가

- 조조 4개, 유비 2개, 한니발 2개, 스키피오 1개, 나폴레옹 5개, 웰링턴 5개에 적용했다. 명량과 한산도를 포함해 총 21개 전투다. 다음은 17차다.
- src/render/fields.js에서 열전과 전투 ID로 연결한다. 각색의 근거는 data/battles 아래 caocao의 jing·guandu, liubei의 jing, hannibal의 alps·cannae, scipio의 youth, napoleon의 egypt·waterloo, wellington의 waterloo에 기록된 시나리오와 주석이다.
- 화선과 군량 창고의 불길은 조조 적벽 1턴, 유비 적벽과 오소 3턴에 나타난다. 배경의 위치와 수량, 피란 행렬, 다리 파손, 설봉, 먼지, 피라미드, 농가와 진흙 자국은 시각적 각색이다. 이동 판정과 목표, 저장 형식은 유지한다.
- docs/ui16b/에서 휴대폰 크기 4턴 대표 12장면을 비교한다. 사진 24장 로딩과 전환, 전투 연결·배경·환경·지형 검사 8개, check-build 통과.

## 전장 16차 · 대표 해전 배경

- 명량의 거센 물살에 포말과 소용돌이를 넣고 기존 4턴 사건에 맞춰 방향을 반전한다. 한산도에는 해송과 옥빛 연안을 그린다. 지형 판정, 부대, 저장 형식은 유지한다.
- 기존 data/battles/yisunsin/myeongnyang.js와 hansando.js의 전투 자료를 사용했다. 소용돌이 모양과 위치, 해송과 수색은 시각적 각색이다. 다른 전장은 후보로 남긴다.
- docs/ui16/에서 휴대폰 전후 비교. 배경·환경·지형 검사 7개 및 check-build 통과. 다음은 17차 디자인 통일과 최종 최적화다.

## 전장 15차 · 시나리오와 대화 연출

- 공통 적용. 본편과 전투 사이 이야기에서 시대, 장별 첫 발언, 마지막 장 끝을 표시한다. 지도 · 연표는 연고지와 활동 지역, 현재까지의 사건을 보여 준다. 전투 좌표나 국경은 추정하지 않는다.
- 유방전에서 소하·조참 합류, 미소, 장락궁 추모를 시범 적용했다. 개별 사건 삽화 추가와 다른 열전의 합류·추모 지정은 남아 있다. 기존 삽화와 저장 형식을 유지한다.
- 휴대폰 크기 Chrome으로 이어서 하기, 대화록, 지도 닫기, 건너뛰기를 확인했다. 비교는 docs/ui15/ 참고. 다음은 16차 역사적 전장별 고유 배경이다.

## 전장 14차 · 장수 초상화와 인물 도감 완료

[모바일 전후 비교](docs/ui14/). 장수 도감 → 주인공 초상화에서 미영입 인물도 확인. 전장 모습과 복식 검색, 청년·중년·노년과 기본·결의·미소. 연령은 게임용 상상도이며 실제 나이, 레벨, 저장에 연결하지 않는다. 대화의 느낌표 끝 대사에는 결의 표정을 쓴다. 다음은 15차 시나리오와 대화 연출.

Codex. src/art의 초상화 모듈, src/app.js, src/ui/album-screen.js·story-screen.js, 생성본, style.css, docs/ui14 및 tests/portrait14.test.js. 72명 × 9개 조합 비교와 도감·편성 관련 테스트 14건 통과. 모바일 초상 전환, 검색, 편성 소개에서 복귀와 전투 진입 확인. 전장 모습은 C9.5 기본 자세다.


## 전장 13차 · 전투 화면과 시작 화면 완료

[모바일 전후 비교](docs/ui13/). 목재와 금속 메뉴, 양피지 정보창, 장수 초상 명령창, 병력 눈금과 이동 범위, 결과 보고. 시작 화면은 별빛과 범선, 앱 아이콘은 책과 나침반으로 변경했다. 다음은 15차 시나리오와 대화 연출.

Codex. style.css, src/art/dusk.js, src/ui/command.js·battle-screen.js, src/render/map-view.js·readability.js, icons와 tools/make-icons.mjs, 앱 설치 파일과 빌드 산출물, tests/command.test.js·pwa.test.js. npm run icons 후 npm run build, check-build. 관련 테스트 40건 통과. 출전 명단 인물 소개 및 복귀와 전투 진입 확인. 저장 형식·전투 판정 유지.


## 전장 12차 · 전투 연출 완료

[모바일 전후 비교](docs/fx12/) · [청룡참](docs/fx12/preview.png). 검·창·화살·돌격·방패·화공·함포 효과와 72명 고유 기술의 색과 문양. 치명타 판정이 없으므로 실제 퇴각에만 금빛 마무리 표시. 자동 전투는 추가 효과 생략, 결과 표시 최소 450ms. 다음은 14차 장수 초상화와 인물 도감.

Codex. src/render/effects.js, map-view.js, src/ui/battle-screen.js, 생성본, docs/c11/stage.js, docs/fx12, tests/effects.test.js. 관련 16건과 빌드 일치 통과. Chrome 모바일 비교 79장면 타격 프레임 대조, 320·390·430px 조작 확인. 훈련 장면의 피해는 C11 연습값이며 실제 전투 규칙과 저장은 유지.


## 전장 11.5차 · 소품 보완 완료

천막·보급 수레 확대, 눈 쌓인 지붕과 짐, 접지 그림자, 굽은 논밭과 풀 가장자리, 큰 소품의 길 위 배치 제외. [초원 비교](docs/scenery115/field-compare.png) · [설원 비교](docs/scenery115/snow-compare.png). 다음은 13차 전투 UI 전면 개편.

Codex. src/art/scenery.js, tests/scenery.test.js, 생성본과 비교 사진. 1,923개 전투 배치 검사 포함 22건 통과, 빌드 일치. 390×844 Chrome에서 2턴 50% 비교. 규칙·저장 변경 없음.


## 전장 11차 · 자연물과 전장 소품

- Codex. src/art/scenery.js, ground.js, tests/scenery.test.js, ground.test.js 및 생성본. 같은 시나리오의 평지에만 배경을 합성한다. 도로와 소품은 통행·방어·점령 효과가 없다. [대흥산](docs/scenery11/field.png) · [달로고성](docs/scenery11/snow.png)
- 지형 관련 테스트 21건 통과. 1,923개 전투 중 1,887개 배치. 평지·목표·성문과 다리 주변·획득물 좌표 검사. 관우·완안아골타·구스타브 전투 모바일 배율 전환 확인. 이전 C12 전수 검사의 장시간 편성 조합 테스트는 중단하여 미확인이다.
- 다음은 전장 12차 전투 이펙트와 고유 기술.

## C12 전장 통합 · 2026-12-27

- Codex. src/render/field-frame.js, map-view.js, src/art/index.js, src/ui/battle-screen.js, docs/c9/art.js, tools/build.mjs 및 생성본, tests/c12.test.js. docs/c1~c11 그림 모듈은 본편 빌드 의존성이므로 보존한다.
- [동일 전투 비교와 검증 범위](docs/c12/README.md). 빌드 일치, 관련 테스트 66건 통과. 전체 검사에서 자동 전투 난이도 71건 실패. 직전 78aec49에서도 같은 71건 실패를 재현했다. 이번 변경은 규칙·저장을 변경하지 않는다.
- 11차 완료 후 다음은 12차 전투 이펙트와 고유 기술. 장수별 초상 UI와 일반 병사 전원의 시대별 복식은 별도 과제다.

## 현재 상태

- 본편 전장 디자인은 10차다. 캐릭터 원본 128×128 확정. C9.5 주인공 72명 비교 시안 완료. C10 승급 외형 시연 완료. C11 고유 기술 자세 시연 완료. [C12 전장 통합](docs/c12/) 완료. [전장 11차](docs/scenery11/field.png) 완료. 다음은 12차 전투 이펙트와 고유 기술이다. C12 이후 기존 11차로 복귀한다.

- 유방 편, 항우 편, 한니발 편, 이순신 편, 칭기즈 칸 편, 알렉산드로스 편, 카이사르 편, 이성계 편, 조조 편, 나폴레옹 편, 이세민 편, 살라딘 편, 잔 다르크 편, 왕건 편, 오다 노부나가 편, 조지 워싱턴 편, 유비 편, 웰링턴 편, 리처드 편, 스키피오 편, 견훤 편, 베르킨게토릭스 편, 관우 편, 제갈량 편, 한신 편, 광개토대왕 편, 김유신 편, 계백 편, 을지문덕 편, 강감찬 편, 시몬 볼리바르 편, 술레이만 편, 벨리사리우스 편, 티무르 편, 쩐흥다오 편, 바부르 편, 도요토미 히데요시 편, 허레이쇼 넬슨 편, 투트모세 3세 편, 락슈미바이 편, 관중 편, 키루스 2세 편, 찬드라굽타 편, 카롤루스 대제 편, 주원장 편, 순디아타 케이타 편, 파차쿠티 편, 아슈르바니팔 편, 자야바르만 7세 편, 샤푸르 1세 편, 악비 편, 수보로프 편, 백기 편, 누르하치 편, 곽거병 편, 척계광 편, 유유 편, 곽자의 편, 이원호 편, 완안아골타 편, 양소 편, 야율휴가 편, 수레나 편, 아부 무슬림 편, 크리슈나데바라야 편, 이츠코아틀 편, 카를 5세 편, 바이바르스 편, 구스타브 아돌프 편, 얀 소비에스키 편, 바인나웅 편, 도쿠가와 이에야스 편을 구현했다. 편마다 전투와 이야기를 이어서 하고 저장할 수 있으며, 열전을 끝까지 보면 그 주인공을 얻어 다른 열전에서 쓴다. 만난 장수는 도감에 모인다. 자동 전투와 장수의 경험치·레벨이 있다. 확정 방향은 IMPROVEMENTS.md에 있다. GitHub Pages 공개 배포를 마쳤다. 열전 선택 화면과 직접 저장하는 칸 세 개가 있다. 크롬에서 앱으로 설치할 수 있다.
- 전투 방식은 격자 전술 SRPG로, 첫 열전은 유방이다. 테스트판(전투 3개와 홍문연)에서 시작해 일생 전체로 늘렸다.
- 그래픽은 코드 생성 도트다. 맵 타일은 96×96, 전장 부대 원본은 128×128, 이야기 배경과 초상화는 384×384(4배)로 확정했다.
- 96 픽셀 맵은 100%·50%·25% 확대·축소로 보여 주고, 웹 브라우저용 HTML/JavaScript 게임으로 GitHub Pages에 배포하기로 확정했다.
- 순수 JavaScript로 만들고 공개 배포하기로 확정했다. 개발 계획은 DEVELOPMENT_PLAN.md에 있다.
- [플레이](https://mathtjungsw.github.io/world-history-rpg/) · 공개 저장소의 main 최상위 폴더에서 자동 배포된다.
- 7단계 중 난이도 조정과 실제 휴대폰 확인은 남아 있다.

- 2026-12-25 저장 관리가 추가됐다. 열전 추가 시 고유한 saveKey를 유지하면 자동으로 백업 대상이 된다. 기록 형식을 바꿀 때는 src/backup.js의 호환성 검사와 tests/backup.test.js도 함께 확인한다.

## 작업 기록

### C11 고유 기술 자세

- [시연](docs/c11/) · [명단](docs/c11/ROSTER.md) · [영상](docs/c11/preview.mp4). 본편 72명의 기술을 여섯 동작 유형으로 구성했다. 레벨 50 평지 보병 또는 해전 세키부네 상대로 previewSkill 결과를 표시한다. node docs/c11/build.mjs로 skills.js와 명단을 갱신한다.
- docs/c5·c7·c85·c9·c95·c10의 선택형 위치 전달과 동작값을 이용한다. C11에서만 적용하며 본편과 저장은 변경하지 않았다. 본편 EFFECTS의 시간과 판정을 따르며 발동 이후의 연출 진행률은 자세에 맞춰 조정했다. 시연은 별도 전투 장면으로 기술 배너 대기·전투 정산은 생략한다.
- C7~C11, effects, signature 테스트 24개 통과. 좌우 10구간 1,440개 그림과 시작점, 320·390·1280px 조작을 점검했다. 다음은 C12 전장 통합 검증이다.


### C10 승급 외형

- [승급 도감](docs/c10/) · [대표 비교](docs/c10/compare.png) · [장식별 72명](docs/c10/ROSTER.md). 본편 promotion의 1·20·50레벨과 고유 병종 명칭을 반영했다. docs/c95/faces.js의 선택형 장식 함수를 사용한다. 기본 단계는 C9.5와 같다. 장식은 창작이고 전투 규칙과 게임 저장을 바꾸지 않는다.
- docs/c10/build.mjs를 node로 실행하면 routes.js와 ROSTER.md를 갱신한다. 시연 페이지의 저장 비교는 메모리 안에서만 createCollection을 실행한다. 실제 세이브나 출전 가능 여부를 읽지 않는다.
- C7~C10, promotion, corps 테스트 35개 통과. tests/c10.test.js에서 72명 승급과 19·20·49·50레벨 저장 복원 후 객장 편성을 확인했다. 320·390·1280px에서 화면과 조작 확인. C11 고유 기술 자세 시연 완료. 다음은 C12 전장 통합 검증이다.


### C9.5 주인공 72명

- [전장 도감](docs/c95/) · [72명 모음](docs/c95/compare.png). 기존 9명에 63명 추가. docs/c95/designs.js에 인물별 특징을 지정하고 details.js에서 관모·머리카락·수염을 그린다. faces.js는 기존 9명의 전용 그림과 신규 63명의 조합을 구분한다. 초상화는 이전 시안 비교에만 쓴다. 실제 복식·외모의 복원 자료가 아니다.
- gallery.js와 index.html에서 이름·병종 검색, 기존·신규 구분, 장수별 링크와 화면에 들어오는 그림만 그리는 기능을 지원한다. 예시 [잔 다르크](docs/c95/#jeanne). tests/c95.test.js에서 누락과 도트 중복을 검사한다. 관련 테스트 9개 통과. 320·390·1280px에서 검색과 동작을 확인하고 좌우 7동작 총 8,064프레임의 경계를 검사했다. 기존 9명은 이전 버전과 1,008프레임이 일치한다. 본편과 저장에는 변경이 없다. 다음은 C10이다.


### C9.5 책략가 학자복

- docs/c95/scholar.js와 faces.js에서 제갈량·을지문덕·강감찬·관중·아부 무슬림의 갑옷을 긴 겉옷과 넓은 소매, 허리띠와 부채로 대체했다. 복식은 역할을 드러내기 위한 각색이다. 비교 화면은 제갈량부터 표시한다. 본편과 저장은 그대로다.
- tests/c9.test.js에서 책략가 전원 연결 확인. 320·390·1280px에서 시연 페이지 확인. 시안 9명, 나머지 63명 대기.


### C9.5 전장 전용 옆얼굴

- [비교 시연](docs/c95/) · [비교 그림](docs/c95/compare.png). 관우·제갈량·이순신·나폴레옹·이츠코아틀 5명. docs/c9/art.js에 선택형 얼굴 그리기 함수를 연결하고 docs/c95/faces.js에서 픽셀로 옆얼굴을 그린다. C9 원본은 비교용이다. 본편·저장·초상화 변경 없음.
- 320·390·1280px에서 장수 선택과 동작, 방향 전환 및 한 장씩 보기를 확인했다. 나머지 67명은 시안 검토 후 진행한다.


### C9 전장 얼굴 피드백

- IMPROVEMENTS.md에 초상화의 특징만 살려 전장용 도트 얼굴을 따로 그리는 제안을 기록했다. 문서만 수정했고 시안과 본편은 그대로다.

### C9 열전의 주인공

- [시연](docs/c9/) · [72명 전체](docs/c9/compare.png). 72명 전원 전용 초상화에서 관모·얼굴·수염을 가져왔다. 몸체와 장비는 공통 부품이다. 전신을 따로 그린 인물은 없다. 개인별 조합은 docs/c9/kits.js에 기록한다. 관우의 장병도, 항우의 극 등은 게임 연출이다.
- docs/c9/build.mjs로 본편 초상화와 인물 소개에서 faces.png, cast.js를 만든다. 열전 추가 시 C8.5 목록 갱신 후 node docs/c9/build.mjs를 실행하고 kits.js에 장비를 추가한다. docs/c1, c5, c7, c8, c85의 선택형 그리기 기능을 재사용한다. 기존 시안은 기본 동작을 유지한다.
- C7~C9 테스트 7개 통과. 72×72 장수·열전 조합의 외형 선택과 320·390·1280px 검색, 관우를 조조 열전으로 옮겼을 때 그림 유지, 좌우 전환과 재생을 점검했다. 본편 전투·저장 변경 없음. 좌우 시안이며 뒷모습과 본편 통합은 별도 검토한다. C10 승급 외형 시연 완료. C11 고유 기술 자세 시연 완료. 다음은 C12 전장 통합 검증이다.


### C8.5 열전별 무장 검토

- [시연](docs/c85/) · [44종 전체](docs/c85/compare.png). 지도 13개 지역, 열전 72편에 각각 대표 부대 한 가지를 연결했다. docs/c8/index.html은 이전 자유 조합 실험임을 표시한다. 본편과 저장은 그대로다.
- docs/c85/profiles.js에 왕조·장비·근거 수준과 한계, sources.js에 출처를 기록했다. 44종 중 24종은 비교 자료에 의존한 추정이다. 유물 표기도 일부 장비에만 적용한다. C9에서 개인별 고증과 병종별 변형을 이어간다. C12 통합 전에는 전투별 적군·증원과 특수 이동, 시대가 다른 장수 출전을 따로 검토한다.
- 열전을 추가할 때 node docs/c85/export.mjs로 목록을 갱신하고 profiles.js에 주인공 ID와 출처를 연결한다. tests/c7.test.js, tests/c8.test.js, tests/c85.test.js 통과. 320·390·1280px에서 열전 선택과 동작 재생 확인. C8.5는 좌우 비교용이며 8방향 본편 그래픽 적용은 별도다.


### C8 문명과 시대

- [비교 시연](docs/c8/) · [52개 그림](docs/c8/compare.png). 13개 지역, 시대 3구간, 열전 72편. 연고지와 생애 마지막 해 기준이며 칭기즈 칸과 쩐흥다오는 별도 지정했다. 창작 디자인으로 실제 군복 복원이 아니다. 본편 변경 없음.
- docs/c3/gear.js, docs/c5/oriented.js, docs/c7/soldier.js의 선택 기능으로 일반 병종 투구를 교체한다. 고유 장비·함선은 형태를 유지한다. 새 열전 추가 후 node docs/c8/export.mjs로 목록을 갱신한다.
- tests/c7.test.js와 tests/c8.test.js 통과. 320·390·1280px에서 열전 선택, 지역 맞추기, 시대 변경, 동작 재생을 확인했다. 다음 C9에서 인물별 장비를 지정한다.


### C7 병종 도감

- [시연](docs/c7/) · [전체 그림](docs/c7/compare.png). 육상 13종, 함선 12종, 고유 병종 20종과 책략가·치료사 승선 모습 2개. 128×128, 8방향, 7동작. 본편 전투와 저장은 변경하지 않았다.
- docs/c7/registry.js에서 본편 병종을 대조한다. docs/c5/oriented.js는 선택형 장비 표현을 지원한다. 신규 병종 등록 시 node --test tests/c7.test.js로 확인한다. 다음 C8에서 지역별 복식과 마구를 구체화한다.


### C6 동작 시연 및 본편 저장 관리 초기화

- docs/c1~c5 렌더러의 선택형 자세와 docs/c6의 4병종·8방향·7동작 연습장. 이동과 공방, 방어·피격·퇴각·승리, 간소화·감속·한 장씩 보기. 시연용으로 본편의 타격 비율과 반격 전 대기 시간을 참고한다. 본편 전투 판정은 유지한다.
- 본편 src/backup.js, src/ui/backup-menu.js, src/ui/choices.js, style.css에서 게임 전용 저장 키와 자동 백업을 삭제하는 메뉴를 추가했다. 이전 상태와 달라지면 중단한다. 내려받은 파일은 유지하며 설정·즐겨찾기는 복원 대상이 아니다. README 및 계획 문서 갱신. game.js, index.html, sw.js 재빌드.
- tests/backup.test.js, tests/c5-directions.test.js, tests/c6.test.js 15건 및 빌드 일치 검사 통과. 격리한 Chrome 테스트용 저장에서 백업·취소·기록 변경 중단·삭제·자동 백업 제거·다른 게임 보존·파일 복원 확인. 실제 사용자 데이터로 테스트하지 않았다. 실기기와 전체 난이도 모의전은 미검증.


### C5 방향 시연

- docs/c5/에 4병종의 대기와 공격 각 8방향, 직교 이동과 목표 선택 시연을 제공한다. docs/c1~c4 그림에 선택형 방향·부품 처리를 추가했다. 본편은 10차 유지. 방향은 시연에서만 0~7을 쓰며 기존 facing ±1을 읽는 함수를 둔다. 실제 저장 이관이나 전투 판정 변경은 없다. 개선안과 개발계획 갱신.
- tests/c5-directions.test.js 3건, C1~C4 168개 출력 보존, C5 64개 출력 및 외곽 검사, Chrome 폭 320·390·1280에서 병종·방향 전환, 이동 후 대각선 공격 확인. 실제 단말과 본편 연동 미검증. 기본 동작 애니메이션은 C6에서 진행한다.


### C4 군마와 기수

- docs/c4/mount.js와 docs/c1/figures.js의 선택형 군마 그리기, docs/c4/index.html과 compare.png에 C3 대비 시안. 중장·경장과 갈색·회색·흑색은 디자인 비교용이다. C3 기수·복식 유지, 질주 8자세에서 몸통과 기수를 함께 이동하고 발굽은 지면 기준으로 그린다. 개선안과 개발계획 갱신. 본편은 10차 유지.
- 기존 C1~C3 96개 출력 보존, 2종 × 3색 × (4자세 + 측면 질주 8장) 72개 출력 구별과 128px 외곽 여백 확인. Chrome 폭 320·390·1280에서 설정 전환과 질주 재생·정지·이전·다음 확인. 실기기와 본편 전투는 미검증.


### C3 복식과 무기

- docs/c3/gear.js가 망토·화살통, 갑옷 장식, 투구·무기·손 순으로 그린다. docs/c1/figures.js에서 선택 적용하며 C2 신체를 유지했다. docs/c3/index.html과 compare.png에 정지 시안 4병종 4자세 비교. IMPROVEMENTS.md와 DEVELOPMENT_PLAN.md 진행 상태 갱신. 본편은 10차 유지.
- 기존 C1 64장·C2 16장 픽셀 일치, C3 16장 변경 확인. Chrome 320·390·1280px에서 전장·배율·병종·자세 전환 확인. 실기기 및 동작 연출은 미검증.


### C2 신체 비율과 입체감

- docs/c2/body.js, index.html, compare.png와 docs/c1/figures.js의 선택형 신체 그리기 함수를 사용했다. 장수·기병·보병·궁병의 4자세에 신체와 갑옷 기준 적용. 게임 본편은 10차 상태로 유지한다. 개발 계획과 개선안 갱신.
- 기존 C1 64개 픽셀 일치와 C2 16개 변경, Chrome 320·390·1280px에서 자세·배율·전장 전환 및 PNG 확인. 실기기·동작 애니메이션은 미검증.


### C1 해상도별 비교

- docs/c1/figures.js의 공통 윤곽을 각 해상도에서 직접 그리고 세부 표현을 추가했다. index.html에서 resolution.html로 연결한다. sheet.png는 측면 비교용이다. IMPROVEMENTS.md 갱신. 본편 변경 없음.
- 4병종 × 4자세 × 4크기 출력, 기존 64px 16개 픽셀 일치, Chrome 폭 320·390·1280에서 선택과 표시 크기를 확인했다. 실제 단말과 전투 애니메이션 성능은 미검증이다.


### C1 캐릭터 시제품

- docs/c1/index.html과 figures.js에 독립 시안 4종 × 정면·측면·후면·공격을 그렸다. 원화 좌표는 64칸으로 실험했고 C2에서 96×96 게임 적용을 검토한다. old.png는 10차 위 진영 기본 도트, webp 세 장은 정도의 봄·요관 전투·알프스의 좁은 길에서 뽑은 지형이다. 전장 비교는 동일 배경과 병력 막대를 합성한 정지 시연이다.
- Chrome 폭 320·390·1280에서 전장·배율·공격·병종·자세 전환, 페이지 넘침, 오류 여부 확인. 48·96px 고정, 좁은 화면 확대 시 전장만 가로 스크롤. 실기기 미검증. IMPROVEMENTS와 DEVELOPMENT_PLAN 상태 갱신. 게임·저장·번들 변경 없음.


### 2026-12-27 기존 디자인 계획 통합

- DEVELOPMENT_PLAN.md 맨 위에 전장 1~10차 → C1~C12 → 전장 11~17차를 한 표로 묶었다. IMPROVEMENTS.md에서 연결했다. 기존 첫 화면과 출전·도감·전투·이야기 화면 검증을 포함한다. 29단계 순서와 중복 여부를 확인했다. 문서만 수정했다.

### 2026-12-27 디자인 계획 개정

- IMPROVEMENTS.md와 DEVELOPMENT_PLAN.md에 C1~C12를 추가하고 인계 순서를 수정했다. 단계 누락과 중복을 확인했다. 문서만 변경하여 게임 테스트는 생략했다.

### 2026-12-27 그래픽 리마스터 10차

- src/art/{index,unit-parts,units}.js와 src/render/{unit-motion,map-view,effects}.js에서 공통 보행·군마·깃발, 기본 보병·창병·궁병·기병 공격, 피격·퇴각·승리를 표현한다. 전용 그림은 공통 부품과 위치 연출만 적용되는 경우가 있다. src/ui/{battle-screen,tactics}.js에서 동작 설정과 자동 전투 간소화 적용. 전투 계산과 세이브 형식 유지. game.js, index.html, sw.js 재빌드.
- tests/{controls,motion}.test.js 포함 선별 338건 통과(337건 후 도트 비교 테스트 자료형 수정 및 해당 파일 재검증). 빌드 일치, Chrome 390×844와 1280×800 이어하기·설정 저장·동작 줄이기 확인. 실기기와 전체 난이도 모의전 미검증. docs/motion10/은 9·10차 렌더러로 구성한 시연이다.
- 후속 순서는 상단 현재 상태를 따른다.

**그래픽 작업 전 [사용자가 확정한 17단계와 세부 범위](IMPROVEMENTS.md#전장-그래픽-리마스터-17단계)를 확인한다.** 8차는 원안의 마지막이며 전체 계획은 17차까지 확장했다. 기존 차수 번호를 변경하지 않는다.

### 2026-12-27 그래픽 리마스터 9차

- src/art/unit-parts.js, units.js, units-modern.js, heroes.js에서 공통 얼굴, 어깨·다리·팔, 갑옷과 무기, 진영 장식, 군마와 마구, 유방·항우·조조 세부 장식과 접지 그림자를 보강했다. 기존 진영 양식과 전용 도트를 활용했다. 신규 사료 고증이나 전 장수 개별 재제작은 하지 않았다. game.js, index.html, sw.js 재빌드.
- tests/sprites.test.js 포함 선별 336건과 빌드 일치 통과. 전체 진영·병과 렌더링과 병력 막대 공간, 영웅 구별, 좌우 실루엣, Chrome 390×844 및 1280×800 이어하기·확대·격자 복원 확인. 실제 기기 및 전체 난이도 모의전 미검증. docs/sprites9/에 전후 비교 5쌍.
- 다음은 10차 병종별 동작이다. 상단 17단계 표의 세부 내용을 확인한다.

### 2026-12-27 전장 그래픽 리마스터 정식 8차

- 사용자 승인으로 17차까지 확장. 다음은 9차 캐릭터 도트 전면 개선이며 10차 동작부터 17차까지 순서와 세부 내용은 IMPROVEMENTS.md 기준이다.
- src/render/readability.js, map-view.js, stage.js, src/art/index.js에서 이름·그림자·진영·병력, 전술 범위와 공격 표식 개선. 전장 배율 상한 2, 원본 320장 및 확대 그림 약 419만 픽셀 캐시, 유휴 환경 갱신 간격 조절. game.js, index.html, sw.js 갱신. 전투 규칙과 저장 형식 유지.
- tests/readability.test.js 등 선별 검사 323건 및 빌드 일치 통과. Chrome 360×800 DPR 3과 1280×800에서 확대·축소, 터치 선택·취소, 이어하기, 환경 설정과 동작 줄이기 확인. docs/readability8/에 비교 화면 8장. 실제 기기 전력·발열·속도와 전 난이도 모의전은 미측정.

### 2026-12-27 전장 그래픽 리마스터 정식 7차

- src/render/environment.js, map-view.js, stage.js와 src/ui/battle-screen.js, tactics.js에서 물결, 안개, 소나기, 눈, 야간 성 횃불 효과를 전술 표시 아래에 추가했다. 전황 설정은 브라우저에 저장한다. 게임 난수·전투 규칙·전투 저장 형식은 그대로다. game.js, index.html, sw.js 재생성.
- tests/environment.test.js 및 controls.test.js 포함 선별 검사 320건, 빌드 일치 통과. Chrome 390×844, 1280×800에서 오케하자마 전투 애니메이션·환경 효과 끄기·새로고침·동작 줄이기 확인. docs/weather7/에 게임 렌더러로 만든 무음 영상과 전후 사진. 실제 기기 배터리와 전체 모의전은 미검증.
- 다음 8차는 캐릭터 조화, 전투 가독성, 모바일 성능 최적화.

### 2026-12-27 전장 그래픽 리마스터 정식 6차

- 원래 8단계 표를 IMPROVEMENTS.md에 기록. 이전 바다 작업은 4차 보완. 다음 7차는 환경 효과, 8차는 부대 조화·가독성·모바일 최적화.
- src/art/landscape.js, ground.js, index.js, terrain.js, castles.js 및 src/ui/battle-screen.js에서 기존 시나리오 자료로 새 전투와 이어하기의 지역색, 나무, 계절, 마을을 결정한다. 전투 규칙과 저장 형식은 그대로다. game.js, index.html, sw.js 재생성.
- tests/landscape.test.js, ground.test.js 등 선별 321건과 빌드 일치 통과. Chrome 390×844 및 1280×800 정도의 봄 이어하기, 격자 복원. docs/regions6/에서 9개 전투 비교 가능. 실제 기기와 전체 난이도 모의전은 미검증.
- 1,923개 전투에 11가지 미술 양식 배정. 지역은 개별 고증이 아닌 미술 기본값. 계절은 설원 및 제목으로 구분한 106곳, 나머지는 지역 기본색. 전장 예외는 README 참고.

### 2026-12-27 전장 그래픽 리마스터 4차 보완 (당시 6차로 기록)

- 이전 단계에서 남겨둔 바다·해안·갑판을 대상으로 선정. src/art/ground.js에서 육지와 해상의 물결을 연결하고 거센 물살에 흰 파도 강조. src/art/index.js와 terrain.js에서 갑판 널과 뱃전, 돛대 분리. 규칙 및 저장 형식 유지. game.js, index.html, sw.js 갱신.
- tests/ground.test.js 포함 선별 검사 316건 통과, 빌드 일치. 명량 전투 Chrome 390×844와 1280×800에서 격자 및 이어하기 확인. docs/sea6/에 명량, 시데, 르두타블 비교 사진 6장. 실제 기기 성능과 전체 난이도 모의전 미측정.

### 2026-12-27 전장 그래픽 리마스터 5차

- src/art/fort.js, index.js, castles.js, terrain.js 및 src/render/map-view.js에서 성벽 방향과 망루·재질, 성문·개방로·돌파구, 건물 주변 포장과 음영 개선. 부대 위에 개방 턴 표시. 이동·개방 규칙 및 저장 형식 유지. game.js, index.html, sw.js 재빌드.
- tests/fort.test.js 포함 선별 315건 통과, 106개 공성전의 벽 연결 확인, 빌드 일치. Chrome 390×844 및 1280×800 저수조 전투 설정 확인. docs/fort5/에 진창, 저수조, 이름이 깨진 도시 전후 사진 6장. 실제 기기와 전체 난이도 모의전은 미검증.

### 2026-12-27 전장 그래픽 리마스터 4차

- src/art/ground.js에서 강둑과 물결을 연결한다. src/art/index.js와 terrain.js에서 다리와 나룻배만 물 위에 겹친다. 여울은 청록색, 깊은 강은 진한 물빛과 흰 파도. 해상과 갑판, 이동 규칙 및 저장 형식은 유지했다. game.js, index.html, sw.js 갱신.
- tests/ground.test.js 강 경계·명도·도하로 검사 추가. 선별 310건 통과, 빌드 일치. 타구스강·아르콜레·가스가이 렌더링, Chrome 390×844 및 1280×800에서 타구스강 설정 확인. docs/river4/에 비교 화면과 원본 4장. 실제 휴대폰 성능은 미측정.

- 3차 숲 전후 비교용 원본 PNG 두 장과 모바일 비교 페이지를 docs/forest3/에 추가. 원본 크기 확인, 게임 코드 변경 없음.

### 2026-12-27 전장 그래픽 리마스터 3차

- src/art/ground.js에서 이웃한 숲의 나무와 그림자를 이어 그린다. 활엽수·침엽수·어린 나무와 설원·건조 지대 색조 적용. src/art/index.js에서 기존 숲 중복 표시 방지. 규칙과 저장 형식 유지. game.js, index.html, sw.js 갱신.
- tests/ground.test.js 숲 경계·길 보호 검사 추가. 선별 검사 308건 통과 및 빌드 일치. 머논가힐라·코즐루자·페르시아 관문 화면 비교, Chrome 390×844 및 1280×800 격자 설정 확인. 숲이 많은 전장 최초 생성 시간 증가. 다음은 강.

### 2026-12-27 전장 그래픽 리마스터 2차

- src/art/ground.js에서 산악 칸을 연결해 능선과 절벽, 눈과 이끼를 지면에 그린다. src/art/index.js에서 기존 산 그림 중복 표시 방지. 전투 규칙과 저장 형식 유지. game.js, index.html, sw.js 갱신.
- tests/ground.test.js 6건 통과(한 칸 길, 성, 물 보호 포함), 빌드 일치. 도네 고개·화용도·페르시아 관문 렌더링, 관문 Chrome 390×844 및 1280×800 격자 설정 확인. 산이 많은 지도는 최초 생성 비용 증가. 다음은 숲.

### 2026-12-27 전장 그래픽 리마스터 1차

- src/art/ground.js와 art/index.js, terrain.js, render/map-view.js에서 육상 지면을 이어 그리고 지형과 그림자를 겹친다. 같은 지도는 재사용한다. 첫 진입 시 지면 생성 비용이 있다. 바다와 갑판은 기존 표현을 유지한다.
- src/ui/tactics.js에서 격자 표시를 기기에 저장한다. 전투 규칙과 저장 형식은 유지했다. tests/ground.test.js와 controls.test.js 추가·갱신, game.js·index.html·sw.js 재빌드.
- 빌드 일치, 선별 검사 311개 통과(전체 난이도 모의전 제외). 1,923개 전투 지도 규격 검사. Chrome 390×844 타구스강 이어하기·격자 유지·적 사거리, 1280×800 격자 복원 확인. 다음은 산과 절벽 표현.

### 제72편 도쿠가와 이에야스 · 두 번 묶은 매듭

- 사용자의 요청에 따라 Codex가 임시로 제작했다. 이후 열전 담당은 Claude 복귀 시 인계한다. 72편 1,923전이며 이번 편은 13전과 이야기 16장면이다. [출처 및 각색 범위](docs/ieyasu.md)와 ARCHIVE.md를 참고한다.
- data/chronicles.js, data/scenario-ieyasu.js, data/battles/ieyasu.js, data/stories/ieyasu.js, data/officers.js, data/people.js, data/bios/nobunaga.js에 등록했다. 기존 ieyasu ID를 유지했다. 기존 장수의 병종과 성장 수치는 유지하며 도감의 이에야스 진영을 도쿠가와로 정리했다.
- src/art/heroes.js 및 portraits-nobunaga.js, scenes-nobunaga.js에서 전용 유닛·배경 5개와 인물 4명 초상화를 추가했다. src/battle/roles.js와 docs/skills.md에 미카와의 그물을 추가했다. src/ui/atlas.js에서 이름 영역 확보를 위해 연대표 연결선 길이를 4픽셀 줄였다. README.md와 game.js, index.html, sw.js를 갱신했다.
- tests/scenario.test.js와 tests/ieyasu.test.js 포함 선별 301건, 별도 그림 4건 및 신규 열전 난이도 검사 통과. 기존 열전 전체의 난이도, 편성 조합 전수 검사는 제외했다. 이에야스는 기본 출전 조합과 타 열전 장수 자리, 전용 배경 1·4배, 고유기술, 모든 임무 자동 진행 확인. 추천 자동 전투 패배 횟수는 순서대로 5, 5, 7, 7, 5, 6, 9, 7, 7, 8, 6, 6, 8회였다.
- Chrome 360·1280px에서 검색, 도입부 선택, 추천 편성, 첫 전투와 재접속을 확인했다. 모의전 기록을 넣은 엔딩 직전 시험 저장으로 완료, 내 장수 레벨 1과 전투 골라 하기를 확인했다. 기존 tutor와 gangssi 인물 키 중복 경고는 별도 과제다.

### 30차 전투 사이 이야기와 관점 선택

- src/app.js, src/interlude.js, data/interludes.js, src/art/scenes.js에서 연속 전투 891구간의 첫 턴 도입을 열전 출전 앞으로 옮기고 기존 기록·소설·전승·각색 표기를 유지했다. 235곳에 새 각색 해설, 10곳에 두 관점의 짧은 대화를 추가했다. 이전 전투에서 승리 턴 뒤에 남은 마지막 기록 해설만 회상한다. 역사적 결말·전투 효과는 유지한다.
- 기존 전투 ID를 그대로 사용하고 introduced에 출전 전 감상 완료를 남긴다. 전투 재도전·이어하기·골라 하기에서 추가 대화가 반복되지 않는다. README.md, IMPROVEMENTS.md 및 game.js, index.html, sw.js 갱신.
- tests/interlude.test.js 포함 선별 298건 통과. Chrome에서 계백·유방·나폴레옹, 320·360·1280px, 빠른 승리 후 미열람 기록, 관점 선택, 건너뛰기, 출전 명단 및 재접속 점검. 모든 전투 사이 도입 존재와 첫 턴 효과·안내 보존을 자동 검사했다. 난이도와 전체 편성 전수 모의전은 제외했다. 신규 열전은 README의 전투 사이 이야기 규칙을 따른다. 기존 인물 키 중복 경고는 남아 있다.

### 29차 강 도하

기존 강이 있는 790전 중 167전에 다리와 나루터를 배치하고 162전에 깊은 강을 적용했다. 시나리오 원본과 구형 전투 저장의 지형은 유지한다. src/battle/rivers.js에서 전투별 예외와 다리 위치를 지정한다. 공성전과 직접 설계된 강은 자동 변경하지 않는다.

전체 1,910전 추천 배치 생성 확인. 27차 모의전의 각 전투 첫 출전 레벨과 경험치를 사용한 개별 모의전에서 변경 167전이 모두 승리했다. 최다 패배는 이소스 26회. 전체 연속 플레이 난이도 및 모든 편성 검증은 별개다. 선별 검사 295건과 지형 그림 검사 1건 통과. 타구스강 전투 모바일·PC 크기 확인.

### 28차 시작 화면 멈춤 완화

열전 자료나 게임 코드를 수정하면 npm ci로 도구를 준비하고 npm run build 후 game.js, index.html, sw.js 변경분을 원본과 함께 커밋한다. npm run check-build로 일치 여부를 확인한다. game.js는 직접 편집하지 않는다.

모바일 크기의 Chrome에서 시작 요청 1회 실패 후 자동 복구, 3회 실패 후 버튼으로 복구, 오프라인 재실행과 열전 선택을 확인했다. 기존 계백 전투 저장으로 공격과 재도전도 점검했다. 전체 열전 데이터는 여전히 첫 실행에 포함된다. 빌드에서 기존 data/people.js의 tutor, gangssi 키 중복 경고가 발생한다. 인물 자료는 변경하지 않았다.

### 27차 장수 성장

27차에서 열전 진행에 따른 아군 레벨 자동 보정을 없앴다. 첫 합류 때만 시작 레벨을 적용하고 이후에는 미출전 장수까지 레벨과 경험치를 유지한다. 기존 전투 저장 복원 시에만 구형 시작 상태를 대조한다. 강적 교전 가산과 반격 불가 시 방어 경험치를 적용하고 약한 적 감액을 완화했다. 출전 및 재도전, 전투 예상치와 모의전에도 반영했다.

- 선별 테스트 290건 통과. PC와 모바일 크기에서 계백 Lv.2 대 Lv.7 공격 예상 73과 패배 후 경험치 210 → 283 유지 확인.
- 추천 편성 71편 1,910전의 별도 자동 모의전에서 재도전 한도를 120회로 늘려 모두 통과했다. 목표 6~9패 미만 1,508전, 초과 145전으로 난이도 기준 미충족. 기존 검사 기준은 유지한다.
- 40패 초과는 alexander issos 47, lishimin hulaoScout 56, saladin sicilians 74, jeanne margny 111, liubei zhangfeiBridge 43, wellington badajozBreach 41, richard emmausSpring 45, richard jaffaLanding 43. 아군 보호 위주 모의전에서도 마지막 전투는 40회 내 통과하지 못했다.

### 26차 출전 전 인물 소개

- src/app.js, src/ui/muster-screen.js, src/ui/album-screen.js, style.css에서 이름·초상화 버튼과 편성 버튼을 분리하고 도감의 bios와 기존 대화상자를 재사용했다. 명단에서 소개를 봐도 도감 만남 기록과 저장은 변하지 않는다.
- 기본 명단 인물 2,051명 소개 누락 없음. Python Playwright와 Chrome으로 python tests/muster-browser.py 실행. 320·390·1280px에서 소개 열람, 정원 마감, 영입 장수, 검색·정렬과 위치 유지, 모바일 뒤로가기, 전투 진입을 점검했다. 회귀 검사 286개 통과. 장시간 전수 편성 2건과 난이도·미술 전체 검사는 제외했다.

### 25차 전장 방향 전환

- src/battle/actions.js에서 이동·취소·공격·반격·기술 방향을 반영한다. src/ui/battle-screen.js와 src/render/map-view.js는 이동 구간별 방향을 그린다. src/art/index.js에서 진영은 유지하고 도트 반전만 바꾼다. 기존 저장에 방향이 없으면 종전 진영별 방향을 쓴다.
- tests/battle.test.js 추가 검사 포함 286개 통과. 장시간 전수 편성 2건, 난이도·미술 전체 검사는 제외했다. Chrome 390px 시험 배치에서 양쪽 도트 반전과 2배속 자동 2턴 복귀 확인. 전투 수치와 열전 자료는 그대로다.

### 24차 긴급 수정 · 적군 턴 멈춤

- 71b627a의 ‘이름이 깨진 도시’ 1턴 자동 전투에서 openTurn의 지역 변수 announce가 턴 안내 함수를 가려 ReferenceError가 발생하는 현상을 Chrome에서 재현했다. src/ui/battle-screen.js의 성문 알림 콜백을 showOpenedPassages로 분리했다. 저장 형식과 전투 규칙은 유지했다.
- 저장소 루트에서 Python Playwright와 Chrome으로 python tests/turn-browser.py 실행. 390px, 2배속에서 이어하기 후 자동 전투와 수동 턴 종료 모두 적군 행동을 거쳐 2턴 아군 차례로 복귀했다. 공성전·PWA 검사 16개 통과.

### 24차 공성전 구현 · 2026-12-26

- data/chronicles.js에서 열전 ID와 단계 ID로 data/sieges.js를 결합한다. Claude가 열전 자료를 추가할 때 기존 키를 바꾸지 말고 해당 지도의 크기·배치·사건을 바꿀 때는 벽 번호와 문지기도 다시 확인한다. 원본 시나리오의 대사와 승패 규칙은 유지했다.
- src/battle/siege.js, state, actions, events, corps, discipline, overview, AI, 저장, 전장 지도와 전황, sw.js를 갱신했다. 단일 문 형식과 신규 지도 적용 전 저장을 구분한다. 새 규칙은 전투별 키로 분리했다.
- 최종 회귀 검사 285개 통과. 모든 출전 조합과 모든 영입 장수 순회 2건은 장시간 소요로 중단하고 tests/siege.test.js에서 신규 101전 최소·최대 편성과 영입 장수 출전을 별도 확인했다. 기본 1,910전·특수 1,128전 완주. 시범 5전은 Chrome 320·390·1280px에서 저장 복원, 확대·축소, 이름, 전황, 메뉴 복귀를 점검했다. 기기별 실물 테스트는 별도다.
- [개발계획 11절](DEVELOPMENT_PLAN.md#siege24)과 [판정표](docs/siege-24.csv)에 변경 내역을 남겼다. 미적용 38전 중 24전 재설계와 후속전 난이도는 IMPROVEMENTS.md 참고. 예전 난이도 기준 자체를 완화하지 않았다.

### 24차 공성전 상세계획 · 당시 기록

- DEVELOPMENT_PLAN.md 11절과 docs/siege-24.csv에 139전의 순서·유형·검증 기준을 작성하고 IMPROVEMENTS.md를 연결했다. 46전 안에 시범 5전이 포함된다. 원본 검토표와 열전명·전투 ID·기준 수치를 대조했다.
- 계획 문서만 변경했다. 게임과 배포 설정은 그대로이며, 구현은 다음 업데이트 지시 후 시작한다. 시작 전 새로 추가된 열전과 기존 기준선의 차이를 확인한다.

### Codex 성벽 통행 수정 및 전체 검토

- data/battles/thutmose/coast.js의 brokenName에만 siege를 지정했다. src/battle/state.js와 discipline.js, overview.js, corps.js, src/render/map-view.js, src/save.js에서 통행과 수비, 서문 표시, 이전 전투 복원을 처리한다. tests/gate.test.js에 회귀 검사를 추가했다.
- 기존 저장을 모사해 Chrome 390·1280 화면과 서문 표시를 확인했다. 관련 검사 포함 229개 통과. 기본 자동으로 71편 1,910전 완주, 해당 전투 5패 후 10턴 승리. 6~9패 범위 밖 737전이 있어 난이도 전반은 추가 조정 여지가 있다.
- tools/review-walls.mjs, docs/walls.md, docs/walls.csv에 전체 검토를 남겼다. 나머지 지도는 변경하지 않았다. 향후 다른 지도에서 siege를 쓸 때 모든 c가 벽이고 성문은 별도 평지 한 칸인 경우에만 적용한다.

### 2026-12-26 Claude: 바인나웅 편

- 브랜치: `claude/bayinnaung` (아직 main에 병합하지 않았다)
- 새 파일: data/scenario-bayinnaung.js, data/battles/bayinnaung/의 kit.js·rise.js·siam.js·throne.js·shan.js·elephants.js·last.js, data/stories/bayinnaung/의 youth.js·road.js·crown.js·empire.js·dusk.js, data/bios/bayinnaung.js, src/art/의 portraits-bayinnaung.js·scenes-bayinnaung.js·units-bayinnaung.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영 여덟), src/art/의 palette.js, headgear.js, units.js, ships.js(금빛 새 뱃머리), heroes.js, people.js(코끼리 살갗 색을 고를 수 있게), portraits.js, scenes.js, portraits-jayavarman.js·scenes-jayavarman.js(그림 도구를 함께 쓰도록 export를 붙이고, 궁궐 띠의 색을 고를 수 있게 했다), tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 연대보기: 16세기에 산 인물이 늘어 막대가 여덟 줄이 되었다. 좁은 휴대폰에서 이름이 넘치지 않도록 src/ui/atlas.js에서 막대 사이를 1픽셀 좁히고 한 해의 길이를 1에서 1.1로 늘렸다. 어느 세기든 길이가 같은 것은 그대로다.
- 사용자 요청: 바인나웅 편을 만든다.
- 내용: 전투 29개와 이야기 37개, 초상화 76장, 배경 37종, 전용 전투 그림과 깃발. 주인공의 병과는 코끼리다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~8번 지고 이긴다(기준 5~9번). Codex의 14~23차 개선을 합친 뒤 71편의 난이도 시험을 모두 다시 돌렸다. 바인나웅 편은 통과한다. 17차 뒤로 예전 다섯 전투(유방 편 해하 전투 4패, 유비 편 한발 늦은 화용도 4패, 조조 편 적벽의 불길 3패, 살라딘 편 아르수프의 북 1패, 스키피오 편 자마 3패)가 기준 5패에 못 미친다. main만 따로 돌려도 같다.
- 검증: `node --test`의 시험 363개 가운데 위에 적은 예전 다섯 편의 난이도를 뺀 358개가 통과했다(나누어 돌렸다). 화면을 띄워 전투 29개를 이야기와 함께 자동 전투로 모두 이기고 바인나웅을 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 17479장이 main과 같다. 11차 기준선 문서(docs/phase11)는 69편일 때의 기록이라 고치지 않았다.
- 고유 기술: 17차에서 예약해 둔 왕도의 돌진을 docs/skills.md의 배정표로 옮겼다.
- 남은 일: 예전 다섯 전투의 난이도 다시 맞추기, 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-26 Codex 전투 중 화면 켜짐 유지

- src/ui/battle-wake.js와 battle-screen.js에서 전투 시작·복귀 시 화면 유지를 요청하고 결과 표시·이탈·백그라운드 전환 시 해제한다. sw.js 캐시 목록에 추가했다. 게임 저장 형식은 유지했다.
- tests/battle-wake.test.js 및 PWA·훈련장·모바일 뒤로가기 16개 검사 통과. Chrome의 실제 화면 유지 API로 훈련 시작·자동 전투 종료·메뉴 이탈을 확인했고 pagehide/pageshow 이벤트로 복귀를 재현했다. 실물 휴대폰 절전 모드는 확인하지 않았다.

### 2026-12-26 Codex 18~23차 공통·지역 병종

- src/battle/corps.js가 배정과 전술 수치의 원본이다. state·discipline·combat·promotion·movement, 훈련장·전황·편성·도감·효과·군기 도트, sw.js, tests/corps.test.js를 갱신했다. 기존 열전과 장수 원본은 건드리지 않았다. [배정표](docs/corps.md) 참조.
- 첫 특수 전술 일괄 실험에서 알레시아·파테가 40패를 넘었다. 경기병·잉글랜드장궁병 등의 배정을 조정하고 본편 기본 자동은 17차와 같은 기초 병과 규칙으로 두었다. 전황에서 양측 특수 전술을 켜면 결과가 바뀐다. 직접 지휘와 훈련장은 특수 전술을 사용한다.
- 기존 70편 1,881전 기본 자동 결과 파일이 17차와 일치했다. 이후 배정 변경 대상 열전도 재검사했다. 기존 6~9패 범위 밖 722전은 남아 있다. 별도 특수 자동을 적용한 관련 열전 비교에서 모두 완주했으나 최대 18패가 남아 있어 다음 조정 때 살핀다.
- 신규 20종 × 4전장 모의전, 320·390·1280px 목록, 공성병과 개마무사 출전 및 복귀, 김유신 편의 특수 자동 선택 저장·재접속 확인. 별도 작업 중인 바인나웅 브랜치는 병합하지 않았다.

### 2026-12-26 Codex 17차 고유 기술 확대

- src/battle/roles.js와 signature.js에 기존 3명 외 67명의 기술을 추가했다. src/render/effects.js, src/sound.js, src/ui, style.css에서 포위·돌파·일제 사격을 연출한다. src/art/units.js와 promotion.js의 로마 군단병·마케도니아 팔랑크스는 외형과 호칭만 바뀐다. sw.js에 새 모듈을 등록했다.
- docs/skills.md에 배정표·출처·등록 방법을 정리했다. tests/registration.test.js는 주인공별 자료 유무와 기술 미리보기·실행을 확인한다. 바인나웅은 별도 브랜치에서 병합할 때 바로 사용할 수 있도록 왕도의 돌진만 예약했다. 병합 후 표의 대기 행을 옮기고 등록 검사를 실행한다.
- 규칙·등록 202개, 미술 14개 통과. 70편 1,881전 완주. 16차 대비 패배 횟수 변화 22전, 전체 18회 감소, 최대 증가 2회, 6~9패 범위 밖 718→722전. 자동 진행 수치이므로 직접 플레이 난이도는 별도로 점검한다.
- 임시 전투 저장으로 Chrome 390×844 한니발 포위섬멸과 1280×800 나폴레옹 대포병대의 미리보기·발동·사용 기록을 확인했다. 진행 중인 구버전 전투는 종전 규칙을 유지하며 새 전투부터 기술을 적용한다.

### 2026-12-26 Codex 16차 병종 훈련장

- 첫 화면에서 세 전장과 세 병종을 비교한다. 훈련 결과는 메모리에만 보관하고 저장·성장 콜백을 연결하지 않는다. 장수 데이터와 열전 파일은 그대로다.
- 새 열전은 장수에 shield 또는 mountain을 고정 배정할 수 있다. 승급·도트·배지·효과음·상성·지형 이동·승선·대기·전황·도감에 연결했다. 기존 돌진과 찌르기 연출을 재사용했다.
- 자동 전투 9조합 및 승선·방패 해제 검사 포함 131개, 미술 14개 통과. 70편 1,881전 비교 파일은 15차와 동일하다. 로컬 Chrome 390×844에서 방패병 방어, 1280×800에서 산악병 돌파와 훈련 중단 후 복귀를 확인했다.
- 다음 17차는 주인공 기술 배정표와 지역별 병종·외형, 신규 열전 등록 검사다.

### 2026-12-26 Codex 15차 고유 기술

- src/battle/signature.js에서 기술 정보·조준·예상 효과·적 예고를 관리한다. state·actions·combat·discipline, ai/decide, ui의 전투·명령·출전·도감·전황, render/effects·map-view, sound.js, style.css, sw.js를 갱신했다. 기존 저장에는 signature를 소급하지 않는다. 새 기술은 고유 장수 ID에 연결한다.
- tests/signature.test.js 등 관련 검사 128개 통과. tools/baseline.mjs로 1,881개 전투 비교. 상세 차이는 개발계획 10.5 참고. 전체 npm test는 이번에 재실행하지 않았다.
- Chrome 임시 저장에서 세 기술의 취소·발동·재접속, 아군 자동 사용·중단, 적 예고, 연출 중 뒤로가기, 1·2·4배속과 음소거·동작 줄이기 설정을 시험했다. 320×568, 390×844, 844×390, 1366×768 모의 화면을 사용했다. 실기기와 전체 수동 난이도는 미확인이다.
- 16차는 방패병·산악병 비교 실험이다. 기존 장수·열전 자료는 수정하지 않았다.

### 2026-12-26 Codex 14차 일반 공격과 기동

- src/battle/discipline.js와 state·combat·actions·movement·approach·overview, AI, 지도·명령·장수 화면, style.css와 sw.js를 변경했다. drill은 새 전투의 육상 성장 장수에게만 주며 directOrders는 직접 지휘 대기 시 켜고 자동 전투와 턴 종료 시 끈다. 구형 저장에는 소급하지 않는다.
- tools/simulate.mjs와 tools/compare-field.mjs로 자동 진행과 병종별 30회 비교를 수행했다. 13차와 1,881전 기록 일치. 자세한 값은 DEVELOPMENT_PLAN.md 10.4에 있다. tests/discipline.test.js 등 관련 122개 통과. 전체 npm test는 이번에 재실행하지 않았다.
- Chrome의 임시 전투 기록으로 계백·나폴레옹의 추가 피해 예측, 취소 후 공격, 실제 저장 병력 일치, 이순신의 3칸 사격과 자동 전투 중단 후 복귀를 확인했다. 320×568, 390×844, 844×390, 1366×768 모의 화면을 사용했다. 실기기와 전 열전 직접 지휘 난이도는 미확인이다.
- 다음 15차는 관우·제갈량·이순신 고유 기술이다. 역사 자료와 병종 ID는 변경하지 않았다.

### 2026-12-26 Codex 13차 책략 성장

- src/battle/lessons.js, state.js, growth.js, src/ai/decide.js와 UI 5종, sw.js를 갱신했다. 새 아군 장수만 lesson과 tacticMax를 가진다. 기존 tactics는 남은 횟수다. 구형 진행 전투에 lesson을 소급해 넣지 않는다. 자동 전투는 성장분 1회를 남긴다.
- 새 장수는 기존 자료만으로 역할을 판정한다. 별도 지정은 specialties에 추가한다. 기존 장수 자료·적·병사·위력·사거리·대상 규칙은 유지했다.
- tests/lessons.test.js 포함 관련 117개 통과. tools/baseline.mjs로 12차와 1,881전 기록 일치. 전체 npm test는 별도로 실행하지 않았다. Chrome 모의 화면 320×568, 390×844, 844×390, 1366×768에서 풍읍 전투 확인. 번쾌 화계·유방 회복 성장 및 회복 3/3 → 직접 사용 → 새로고침 후 2/3을 확인했다. 실제 휴대폰과 직접 지휘 전 열전 난이도는 미검증이다.
- 다음 14차는 일반 공격 범위 비교다.

### 2026-12-26 Codex 12차 고정 승급

- 얀 소비에스키 병합본 2a50bf0 기준. src/battle/promotion.js에서 장수의 기본 병종과 실제 레벨로 20·50 승급을 계산한다. src/render/map-view.js와 src/ui의 출전·전황·도감·결과, style.css와 sw.js를 갱신했다. 저장·전투 판정·열전 자료를 유지했다.
- tests/promotion.test.js와 tests/album.test.js에 경계값, 경로 검증, 해전, 레벨 건너뛰기, 검색 검사를 추가했다. 관련 검사 111개 통과. 70편 1,881전 자동 진행, 기존 1,854전은 11차 결과와 일치했다. 전체 npm test는 이번에 재실행하지 않았다.
- Chrome 모의 화면 320×568, 390×844, 844×390, 1366×768과 지도 25·50·100% 확인. 풍읍에서 19→20 및 49→50 동시 승급 결과 확인. 실제 휴대폰은 미확인. 다음 13차는 책략 습득과 횟수 관리다.

### 2026-12-26 Claude: 얀 소비에스키 편

- 브랜치: `claude/sobieski`. 사용자가 배포를 승인해 PR #80을 main에 병합했다(병합 커밋 2a50bf0). 공개 주소의 파일 972개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-sobieski.js, data/battles/sobieski/의 kit.js·flood.js·podolia.js·chocim.js·vienna.js·evening.js, data/stories/sobieski/의 youth.js·hetman.js·king.js·sunset.js, data/bios/sobieski.js, src/art/의 portraits-sobieski.js·scenes-sobieski.js·units-sobieski.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(크림 칸국·코사크 진영), src/art/의 palette.js, headgear.js, units.js, heroes.js, portraits.js, scenes.js, portraits-gustav.js·scenes-gustav.js(그림 도구를 함께 쓰도록 export만 붙였다), tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 얀 소비에스키 편을 만든다.
- 내용: 전투 27개와 이야기 31개, 초상화 81장, 배경 31종, 전용 전투 그림과 깃발. 주인공은 기병이다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~8번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 242개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 27개를 이야기와 함께 자동 전투로 모두 이기고 얀 소비에스키를 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 17311장이 main과 같다. 11차 기준선 문서(docs/phase11)는 69편일 때의 기록이라 고치지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-26 Codex 11차 개선

- 9aa3ac3 기준 [전투 비교표와 재현 절차](docs/phase11/README.md)를 추가했다. 게임 코드와 열전 자료는 그대로다. 12차는 장수별 단일 경로 승급 표시부터 시작한다.
- 706전은 5패 후 승리해 기존 검사를 통과하지만 6~9패 목표를 벗어난다. 영입 장수 고정 출전 시 장기 패배와 80턴 초과, 60레벨 영입 시 첫 전투 1턴 승리가 관측됐다. 신규 기능에 따른 변화와 구분한다.

### 2026-12-26 Claude: 구스타브 아돌프 편

- 브랜치: `claude/gustav`. 사용자가 배포를 승인해 PR #79를 main에 병합했다(병합 커밋 9aa3ac3). 공개 주소의 파일 957개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-gustav.js, data/battles/gustav/의 kit.js·youth.js·baltic.js·oder.js·lion.js, data/stories/gustav/의 youth.js·baltic.js·germany.js·lutzen.js, data/bios/gustav.js, src/art/의 portraits-gustav.js·scenes-gustav.js·units-gustav.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(스웨덴·덴마크·러시아·폴란드·황제군·가톨릭 동맹·에스파냐 진영), src/art/의 palette.js, headgear.js, units.js, heroes.js, portraits.js, scenes.js, tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 구스타브 아돌프 편을 만든다.
- 내용: 전투 21개와 이야기 36개, 초상화 86장, 배경 36종, 전용 전투 그림과 깃발. 주인공은 기병이다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 233개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 21개를 이야기와 함께 자동 전투로 모두 이기고 구스타브 아돌프를 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 16908장이 main과 같다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-26 Codex — 장기 육성 기준 반영

- DEVELOPMENT_PLAN.md 10절과 IMPROVEMENTS.md에 성장 간격 확대를 반영했다. 10~60레벨에 10레벨 간격으로 보상하는 안은 시험용이다. 68편의 주인공 배치 레벨을 다시 집계하고 영입과 다른 열전 출전 시 성장 유지 코드를 확인했다. 문서만 수정했다.

### 2026-12-26 Codex — 성장·병종 확대 상세계획 작성

- DEVELOPMENT_PLAN.md 10절에 11~18차 개발 순서, 기능 동작, 저장 호환, 비교 시험과 결정 시점을 추가하고 IMPROVEMENTS.md에서 연결했다. 현재 단계는 구현 대기다. 다음 업데이트 지시 시 11차 기준선 수집부터 진행한다.
- main 09a0f8d 기준 68편, 1,833개 전투, sea 표시 90개와 주인공의 배치 레벨 분포를 집계했다. 문서 구조·참조 파일·기존 내용 보존을 확인했다. 코드 변경, 전투 시뮬레이션 및 게임 배포는 하지 않았다.

### 2026-12-26 Codex — 장수 병종 고정 확정

- 사용자 설명에 따라 IMPROVEMENTS.md에 장수별 단일 경로 승급 도입을 확정했다. 분기 선택은 없으며 승급 조건과 단계 수는 미정이다. 문서만 변경했다.

### 2026-12-26 Codex — 성장 밸런스와 병종 확대 검토

- IMPROVEMENTS.md 대기 목록에 조정안과 병종 확대 아이디어를 보관했다. 현재 병종은 육상 11종과 함선 12종이다. 수치와 추가 병종은 미확정이며 문서만 변경했다.

### 2026-12-26 Codex — 고유 기술 연출과 일반 공격 성장 제안

- IMPROVEMENTS.md의 책략 성장 대기 항목에 두 제안을 추가했다. 구체적인 연출과 병과별 공격 방식은 미정이다. 문서만 변경했다.

### 2026-12-26 Codex — 책략 성장 제안

- 레벨에 따른 책략 습득을 IMPROVEMENTS.md에 대기 항목으로 기록했다. 현재 장수별 책략 복사와 레벨 상승 처리를 확인했다. 규칙 확정과 구현은 아직 하지 않았다.

### 2026-12-25 Claude: 바이바르스 편

- 브랜치: `claude/baibars`. 사용자가 배포를 승인해 PR #78을 main에 병합했다(병합 커밋 b876318). 공개 주소의 파일 943개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-baibars.js, data/battles/baibars/의 kit.js·youth.js·mongol.js·coast.js·north.js, data/stories/baibars/의 youth.js·sultan.js·north.js, data/bios/baibars.js, src/art/의 portraits-baibars.js·scenes-baibars.js·units-baibars.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(바흐리·카이로군·일 칸국·성전기사단·구호기사단·튜턴 기사단·안티오키아·킬리키아 진영), src/art/의 palette.js, headgear.js, units.js(포병을 투석기로 그리는 진영), heroes.js, portraits.js, scenes.js, tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 바이바르스 편을 만든다.
- 내용: 전투 19개와 이야기 33개, 초상화 82장, 배경 33종, 전용 전투 그림과 깃발. 주인공은 기병이다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~8번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 232개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 19개를 이야기와 함께 자동 전투로 모두 이기고 바이바르스를 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 16458장을 main과 견주어, 다른 것은 투석기로 바꾼 십자군·프랑크군의 포병 네 장뿐이다. 이 네 장은 지금까지의 전투에 나온 적이 없다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 카를 5세 편

- 브랜치: `claude/charles5`. 사용자가 배포를 승인해 PR #77을 main에 병합했다(병합 커밋 632b7a4). 공개 주소의 파일 930개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-charles5.js, data/battles/charles5/의 kit.js·africa.js·france.js·empire.js, data/stories/charles5/의 youth.js·sea.js·war.js·dusk.js, data/bios/charles5.js, src/art/의 portraits-charles5.js·scenes-charles5.js·units-charles5.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(황제군·바르바로사·알제·클레베·프랑스·신교 동맹 진영), src/art/의 palette.js, headgear.js, units.js, heroes.js, portraits.js, scenes.js(술레이만 편의 그림 도구를 함께 쓰도록 export만 붙였다), tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 카를 5세 편을 만든다.
- 내용: 전투 15개와 이야기 32개, 초상화 82장, 배경 32종, 전용 전투 그림과 깃발. 주인공은 기병이다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 231개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 15개를 이야기와 함께 자동 전투로 모두 이기고 카를 5세를 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 16102장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 이츠코아틀 편

- 브랜치: `claude/itzcoatl`. 사용자가 배포를 승인해 PR #76을 main에 병합했다(병합 커밋 5f5dd07). 공개 주소의 파일 917개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-itzcoatl.js, data/battles/itzcoatl/의 kit.js·tepanec.js·lake.js·crown.js, data/stories/itzcoatl/의 revolt.js·lords.js·crown.js, data/bios/itzcoatl.js, src/art/의 portraits-itzcoatl.js·scenes-itzcoatl.js·units-aztec.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(멕시카·테파넥·아콜우아·소치밀코·쿠이틀라우악·틀랄우이카·찰코 진영), src/art/의 palette.js, units.js, ships.js(호수의 통나무배), castles.js(층층이 오르는 신전의 성), heroes.js, portraits.js, scenes.js(파차쿠티 편의 그림 도구를 함께 쓰도록 export만 붙였다), tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 지도: 테노치티틀란이 미주 지도의 왼쪽 끝에 걸려 tools/make-regions.mjs에서 미주의 서쪽 끝을 -100도에서 -107도로 넓히고 data/regions.js를 다시 만들었다. 다른 지역의 자료는 그대로다.
- 사용자 요청: 이츠코아틀 편을 만든다.
- 내용: 전투 13개와 이야기 26개, 초상화 65장, 배경 26종, 전용 전투 그림과 깃발. 주인공은 보병이다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 230개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 13개를 이야기와 함께 자동 전투로 모두 이기고 이츠코아틀을 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 15699장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 크리슈나데바라야 편

- 브랜치: `claude/krishnadevaraya`. 사용자가 배포를 승인해 PR #75를 main에 병합했다(병합 커밋 ad8b7e6). 공개 주소의 파일 905개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-krishnadevaraya.js, data/battles/krishnadevaraya/의 kit.js·south.js·orissa.js·raichur.js, data/stories/krishnadevaraya/의 throne.js·kalinga.js·doab.js, data/bios/krishnadevaraya.js, src/art/의 portraits-krishnadevaraya.js·scenes-krishnadevaraya.js·units-krishnadevaraya.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(비자야나가르·우마투르·가자파티·비자푸르·포르투갈 진영), src/art/의 palette.js, headgear.js, units.js, units-india.js, heroes.js, portraits.js, scenes.js(찬드라굽타·술레이만 편의 그림 도구를 함께 쓰도록 export만 붙였다), tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 크리슈나데바라야 편을 만든다.
- 내용: 전투 13개와 이야기 26개, 초상화 64장, 배경 26종, 전용 전투 그림과 깃발. 주인공은 기병이다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 229개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 13개를 이야기와 함께 자동 전투로 모두 이기고 크리슈나데바라야를 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 15390장은 main과 한 점도 다르지 않다.
- 만드는 동안 main에 들어온 휴대폰 뒤로가기(dac1011)를 합친 뒤 화면 완주를 했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Codex — 휴대폰 뒤로가기

- src/ui/mobile-back.js, src/app.js, src/ui/{backup-menu,battle-screen,story-screen}.js, sw.js, tests/mobile-back.test.js 변경. 같은 문서 방문 기록 두 항목을 재사용한다. 뒤로가기 항목에 back: true를 붙이고 확인창에서는 취소만 실행한다. 저장 형식은 유지했다.
- 관련 검사 60건 통과. Chrome 휴대폰 에뮬레이션에서 반복 뒤로가기, 새로고침, 도감과 열전 선택, 대사 및 답변 변경, 저장 확인 취소, 하위 메뉴, 편성 및 전투 선택 취소와 이어하기를 확인했다. 물리 기기에서의 시스템 제스처는 미검증이다.

### 2026-12-25 Claude: 아부 무슬림 편

- 브랜치: `claude/abumuslim`. 사용자가 배포를 승인해 PR #74를 main에 병합했다(병합 커밋 f9ff805). 공개 주소의 파일 892개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-abumuslim.js, data/battles/abumuslim/의 kit.js·merv.js·oxus.js·nisibin.js, data/stories/abumuslim/의 banner.js·east.js·west.js, data/bios/abumuslim.js, src/art/의 portraits-abumuslim.js·scenes-abumuslim.js·units-abumuslim.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(아바스·우마이야·소그드·시리아 진영), src/art/의 palette.js, headgear.js, units.js, heroes.js, portraits.js, scenes.js, tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 아부 무슬림 편을 만든다.
- 내용: 전투 13개와 이야기 26개, 초상화 57장, 배경 26종, 전용 전투 그림과 깃발. 주인공은 책략가다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 225개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 13개를 이야기와 함께 자동 전투로 모두 이기고 아부 무슬림을 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 15128장은 main과 한 점도 다르지 않다.
- 만드는 동안 main에 들어온 이야기와 대화 연출(5ef0255), 출전 준비(71c155f), 열전 진행 화면(5c23da3)을 합친 뒤 시험과 화면 완주를 했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Codex — 10차 화면 통일과 저장 확인

- src/app.js, src/ui/choices.js, src/ui/backup-menu.js, style.css 변경. 소개의 전투 진행률은 목록의 overview를 재사용한다. sure가 있는 작업은 별도 dialog에서 취소를 기본으로 확인한다. 저장 형식과 전투 규칙은 그대로다.
- 관련 테스트 96건 통과. 독립 Chrome 시험 기록에서 PC와 휴대폰 크기, 계백 소개·이어서 하기, 덮어쓰기 취소와 실행, 불러오기, 지도·연대, 전투 골라 하기 목록, 파일 백업과 복원 취소·실행을 확인했다. 모든 열전이나 실물 휴대폰을 개별 점검하지는 않았다.

### 2026-12-25 Codex — 9차 출전 준비

- src/ui/muster-screen.js, style.css, tests/muster-ui.test.js 변경. 상성은 advantage와 shipIn, 추천은 기존 recommended를 사용한다. 병력 합계는 장수만 센다. 전투·저장·추천 규칙은 유지했다.
- 관련 검사 47건 통과. Chrome 독립 시험 기록으로 계백 편에서 최소 인원 제한, 추천 복원, 조조 검색과 교체, 전투 명단을 확인했다. PC 및 휴대폰 세로·가로 크기를 점검했다. 전체 열전 화면을 개별 확인하지는 않았다.

### 2026-12-25 Codex — 8차 이야기와 대화 연출

- index.html, src/app.js, src/ui/story-screen.js, style.css 변경. 현재 장면 대화록은 메모리에만 두며 큰 글씨 설정만 기기에 보관한다. 선택지와 대본·저장 구조는 유지했다. 수레나 편 병합본을 함께 반영했다.
- 관련 테스트 28건 통과. Chrome에서 계백 편 도입과 전투 대화, PC 및 휴대폰 세로·가로, 선택과 응답 기록, 장면 전환 시 비우기, 건너뛰기와 재접속을 확인했다. 모든 열전의 대사를 개별 확인하지는 않았다.

### 2026-12-25 Claude: 수레나 편

- 브랜치: `claude/surena`. 사용자가 배포를 승인해 PR #73을 main에 병합했다(병합 커밋 2abb1b0). 공개 주소의 파일 880개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-surena.js, data/battles/surena/의 kit.js·exile.js·carrhae.js·night.js·sinnaca.js, data/stories/surena/의 crown.js·sand.js·horse.js, data/bios/surena.js, src/art/의 portraits-surena.js·scenes-surena.js·units-surena.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(미트리다테스군·오스로에네·아르메니아 진영), src/art/의 palette.js, headgear.js, units.js, heroes.js, portraits.js, scenes.js, scenes-shapur.js(그림 도구를 함께 쓰게 내보냄), tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 수레나 편을 만든다.
- 내용: 전투 18개와 이야기 27개, 초상화 47장, 배경 27종, 전용 전투 그림과 깃발.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~8번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 222개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 18개를 이야기와 함께 자동 전투로 모두 이기고 수레나를 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 14913장은 main과 한 점도 다르지 않다.
- 만드는 동안 main에 들어온 전장 도트와 타격 섬광(7f51f7d), 전투 배속과 다음 부대 자동 선택(d337d8e), 장수 성장 보고(bb1c226), 도감 검색(7dfcc30)을 합친 뒤 시험과 화면 완주를 했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Codex — 7차 장수 도감

- src/app.js, src/ui/album-screen.js, index.html, style.css, tests/album.test.js 변경. 등록 인물과 영입 가능한 열전 주인공을 구별한다. 미영입은 books와 collection에서 계산하므로 새 열전이 자동 반영된다. 저장과 영입 조건은 그대로다.
- 관련 검사 34건 통과. Chrome 독립 시험 기록에서 신규 도감, 미영입 검색과 열전 왕복, 이름 공백 검색, 레벨순, 영입 장수와 이야기 인물 상세, 작은 화면 닫기 버튼을 확인했다. 전체 인물의 상세 내용을 개별 점검하지는 않았다.

### 2026-12-25 Codex — 6차 장수 성장 표시

- src/battle/growth.js, src/ui/{officer-card,battle-screen,tactics}.js, src/app.js, style.css, tests/growth.test.js 변경. 출전과 전황에서 경험치를 표시하며 결과는 레벨 상승과 획득량 순으로 정렬한다. 재도전 시 choose에 최신 roster를 넘긴다. 성장 규칙과 저장 형식은 유지했다.
- 관련 검사 59건 통과. 계백 첫 전투 시험 저장으로 승리 화면과 패배 후 재도전을 확인했다. 패배 결과, 재편성, 다시 시작한 전황의 경험치가 91로 일치했다. PC와 휴대폰 가로·세로 크기로 확인했고 전체 열전 플레이는 하지 않았다.

### 2026-12-25 Codex — 5차 배속과 다음 부대 선택

- src/app.js, src/render/stage.js, src/ui/battle-screen.js, src/ui/tactics.js, style.css, tests/controls.test.js 변경. 기기 설정 yeoljeon-battle-controls에 수동·자동 배속과 자동 선택 여부만 넣었다. 전투 저장 형식과 규칙은 유지한다.
- 관련 검사 62건 통과. Chrome 계백 시험 저장에서 작은 화면과 가로·PC 배치, 대기 후 도침 선택, 마지막 부대 행동 후 턴 유지, 새로고침 후 설정과 행동 복원, 자동 전투 중 배속 변경과 승리를 확인했다.

### 2026-12-25 Codex — 4차 전장 도트와 전투 연출

- src/art/terrain.js, src/render/map-view.js, src/render/effects.js, src/ui/battle-screen.js, tests/effects.test.js 변경. 이동 경로에서 흙먼지·눈·물결을 그리고 타격 시 섬광을 추가했다. 저장 형식, 전투 계산과 연출 시간은 유지했다.
- 관련 검사 63건 통과. Chrome에서 계백 8턴 시험 저장을 열어 모바일 부대 선택과 PC 자동 승리·기록을 확인했다. 땅과 물 이동 흔적, 참격과 포격은 별도 캔버스로 비교했다. 모든 열전을 플레이하지는 않았다.

### 2026-12-25 Claude: 야율휴가 편

- 브랜치: `claude/yelvxiuge`. 사용자가 배포를 승인해 PR #72를 main에 병합했다(병합 커밋 a7b66db). 공개 주소의 파일 867개가 main과 같은 것을 확인했다.
- 역할: Claude는 열전 추가, 화면 디자인은 Codex가 맡는다. (사용자 확정)
- 새 파일: data/scenario-xiuge.js, data/battles/xiuge/의 kit.js·youzhou.js·waqiao.js·caobin.js·north.js, data/stories/xiuge/의 rise.js·war.js·peace.js, data/bios/xiuge.js, src/art/의 portraits-xiuge.js·scenes-xiuge.js·units-xiuge.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js(완안아골타의 지도 이름 아골타 포함), data/bios.js, src/battle/rules.js(오고부 진영), src/ui/atlas.js(너비 280 아래에서 인물 이름표를 조금 낮게), src/art/의 headgear.js, units.js, heroes.js, palette.js, portraits.js, scenes.js, scenes-aguda.js·scenes-liyuanhao.js·scenes-suvorov.js(그림 도구를 함께 쓰게 내보냄), tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 야율휴가 편을 만든다.
- 내용: 전투 31개와 이야기 31개, 초상화 76장, 배경 31종, 전용 전투 그림과 깃발, 오고부의 두건.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~8번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 216개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 31개를 이야기와 함께 자동 전투로 모두 이기고 야율휴가를 레벨 1로 얻는 것까지 확인했다. 도감과 검색, 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 14792장은 main과 한 점도 다르지 않다.
- 만드는 동안 main에 들어온 전투 화면(262939d)과 첫 화면(7ea634c)을 합친 뒤 시험과 화면 완주를 다시 했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토. 중국 쪽 열전을 더하기 전에 중국 지도를 나눌지 정하기.

### 2026-12-25 Codex — 첫 화면과 긴 이름

- style.css에서 첫 화면 메뉴와 풍경을 넓은 화면에서 좌우로, 휴대폰에서는 위아래로 배치했다. src/render/map-view.js에서 장수 이름 생략을 없애고 5글자부터 두 줄로 표시한다. 25% 전체 지도는 기존처럼 이름을 숨긴다.
- 관련 테스트 27건 통과. Chrome에서 PC와 작은 휴대폰의 즐겨찾기, 열전 선택과 돌아오기, 별도 시험 저장에서 베르킨게토릭스 두 줄 그리기를 확인했다. 저장과 시나리오 변경 없음.

### 2026-12-25 Codex — 3차 전투 화면

- src/ui/tactics.js와 src/battle/overview.js를 추가하고 battle-screen.js, map-view.js, style.css, sw.js에 연결했다. 기존 열전 데이터를 사용한다. 전투 규칙과 저장 형식은 그대로다.
- tests/overview.test.js 포함 관련 테스트 62건 통과. Chrome에서 계백 첫 전투의 세로·가로·PC 화면, 전황과 미니맵, 선택 취소를 확인했다. 8턴 저장 예시로 적 사거리, 교전 기록, 자동 전투 승리 및 다시 열어 다음 이야기 진행을 확인했다.

### 2026-12-25 Codex — 2차 첫 화면과 열전 선택

- src/app.js, src/art/dusk.js, src/ui/library.js, src/ui/album-screen.js, style.css, sw.js, tests/library.test.js 및 문서 세 개를 변경했다. 목록은 chronicles에서 자동으로 생성한다. 추가 열전은 기존 방식으로 등록하면 된다.
- 즐겨찾기는 별도 기기 설정 yeoljeon-favorites에 저장한다. 전투 규칙, 진행 저장, 장수 자료, 연대 간격은 유지했다.
- 관련 자동 테스트 33개 통과. Chrome 1366×768, 390×844, 320×568, 844×390에서 검색과 정렬, 즐겨찾기, 상세 화면 복귀, 지도 및 연대 이동을 확인했다. 계백 편 시작 후 새로고침과 이어 하기도 확인했다. 실제 휴대폰과 Safari는 미확인이다.

### 2026-12-25 Codex — 1차 저장 안정성 및 백업

- src/app.js, src/save.js, src/ui/battle-screen.js, src/backup.js, src/ui/backup-menu.js, style.css, sw.js, tests/backup.test.js 및 문서 세 개를 변경했다. 기존 저장 키와 버전을 유지했다. 전투 규칙과 열전 자료는 그대로다.
- 시작 화면과 게임 메뉴에서 백업을 받고 전체 기록을 교체할 수 있다. 복원 전 사본과 중단 복구 표시를 두고, 하루 첫 실행의 기록은 IndexedDB에 한 벌 보관한다. 실패한 자동 저장은 현재 창에 보관해 수동 저장과 내보내기에 사용한다.
- 검증용 Chrome에서 390×844 터치로 저장 실패를 재현하고 수동 저장과 다운로드를 확인했다. 1366×768에서 손상 파일 거부, 계백 첫 전투 복원, 기존 유방 편 되돌리기를 확인했다. 계백 승리창에서 새로고침 후 다음 이야기로 진행했고 자동 백업으로 8턴을 복원했다. 모든 열전 첫 전투와 완료 저장의 파일 왕복을 테스트했다.
- 실제 휴대폰과 Safari는 미확인이다. 브라우저 데이터 삭제 전에는 파일 백업이 필요하다.

### 2026-12-25 Claude: 양소 편

- 브랜치: `claude/yangsu`. 사용자가 배포를 승인해 PR #71을 main에 병합했다(병합 커밋 a179515). 공개 주소의 파일 852개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-yangsu.js, data/battles/yangsu/의 kit.js·youth.js·river.js·south.js·north.js, data/stories/yangsu/의 youth.js·river.js·court.js, data/bios/yangsu.js, src/art/의 portraits-yangsu.js·scenes-yangsu.js·units-yangsu.js
- 바꾼 파일: data/officers.js, data/people.js(맥철장을 장수로 옮김), data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영 넷), src/art/의 headgear.js, units.js, heroes.js, palette.js, portraits.js, scenes.js, portraits-liuyu.js·portraits-guoziyi.js·portraits-aguda.js·scenes-liuyu.js·scenes-guoziyi.js·scenes-aguda.js(그림 도구를 함께 쓰게 내보냄), tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 양소 편을 만든다.
- 내용: 전투 36개와 이야기 41개, 초상화 94장, 배경 41종, 전용 전투 그림과 깃발, 북제·진나라·강남 봉기군·한왕 군의 투구.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 212개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 36개를 이야기와 함께 자동 전투로 모두 이기고 양소를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 14530장은 main과 한 점도 다르지 않다.
- 만드는 동안 main에 들어온 저장 백업(9cbbea6)과 새 첫 화면·열전 검색(a2435a2)을 합치고, 그 뒤 화면과 난이도·출전 장수 밖의 시험을 다시 돌렸다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 완안아골타 편

- 브랜치: `claude/aguda`. 사용자가 배포를 승인해 PR #70을 main에 병합했다(병합 커밋 5a7d819). 공개 주소의 파일 835개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-aguda.js, data/battles/aguda/의 kit.js·tribes.js·rise.js·empire.js, data/stories/aguda/의 tribes.js·rise.js·empire.js, data/bios/aguda.js, src/art/의 portraits-aguda.js·scenes-aguda.js·units-aguda.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영 하나), src/art/의 headgear.js, units.js, heroes.js, palette.js, portraits.js, scenes.js, portraits-liyuanhao.js·portraits-yuefei.js·scenes-liyuanhao.js(그림 도구를 함께 쓰게 내보냄), tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 완안아골타 편을 만든다.
- 내용: 전투 20개와 이야기 29개, 초상화 89장, 배경 29종, 전용 전투 그림과 깃발, 완안부의 투구와 땋은 머리.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~8번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 202개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 20개를 이야기와 함께 자동 전투로 모두 이기고 완안아골타를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 14409장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 이원호 편

- 브랜치: `claude/liyuanhao`. 사용자가 배포를 승인해 PR #69를 main에 병합했다(병합 커밋 f6d902b). 공개 주소의 파일 823개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-liyuanhao.js, data/battles/liyuanhao/의 kit.js·west.js·yan.js·river.js·north.js, data/stories/liyuanhao/의 rise.js·war.js·last.js, data/bios/liyuanhao.js, src/art/의 portraits-liyuanhao.js·scenes-liyuanhao.js·units-liyuanhao.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영 둘), src/render/effects.js(서하 포병은 돌을 쏜다), src/art/의 headgear.js, units.js, heroes.js, palette.js, portraits.js, portraits-yuefei.js(그림 둘을 함께 쓰게 내보냄), scenes.js, tests/의 scenario.test.js(저장 이름)·art.test.js(성)·effects.test.js(돌 효과), sw.js, 문서 네 개
- 사용자 요청: 이원호 편을 만든다.
- 내용: 전투 32개와 이야기 37개, 초상화 125장, 배경 37종, 전용 전투 그림과 깃발, 두 진영의 투구, 낙타 투석기.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 201개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 32개를 이야기와 함께 자동 전투로 모두 이기고 이원호를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 14241장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토, 『동헌필록』 원문 확인(혼을 부르는 어머니의 말).

### 2026-12-25 Claude: 곽자의 편

- 브랜치: `claude/guoziyi`. 사용자가 배포를 승인해 PR #68을 main에 병합했다(병합 커밋 17c39f8). 공개 주소의 파일 810개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-guoziyi.js, data/battles/guoziyi/의 kit.js·hebei.js·capital.js·north.js, data/stories/guoziyi/의 rise.js·fall.js·peace.js, data/bios/guoziyi.js, src/art/의 portraits-guoziyi.js·scenes-guoziyi.js·units-guoziyi.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영 셋), src/art/의 headgear.js, units.js, heroes.js, palette.js, portraits.js, scenes.js, tests/의 scenario.test.js(저장 이름)·art.test.js(성), sw.js, 문서 네 개
- 사용자 요청: 곽자의 편을 만든다.
- 내용: 전투 26개와 이야기 33개, 소개와 초상화 79명, 배경 33종, 전용 전투 그림과 깃발, 세 진영의 투구와 모자.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 200개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 26개를 이야기와 함께 자동 전투로 모두 이기고 곽자의를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 14026장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 유유 편, 연대보기의 간격

- 브랜치: `claude/liuyu`. 사용자가 배포를 승인해 PR #67을 main에 병합했다(병합 커밋 e0041c4). 공개 주소의 파일 798개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-liuyu.js, data/battles/liuyu/의 kit.js·sea.js·rise.js·yan.js·river.js·west.js, data/stories/liuyu/의 rise.js·north.js·throne.js, data/bios/liuyu.js, src/art/의 portraits-liuyu.js·scenes-liuyu.js·units-liuyu.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영 넷), src/ui/atlas.js와 style.css(연대보기), src/art/의 headgear.js, units.js, heroes.js, palette.js, portraits.js, scenes.js, portraits-huoqubing.js·portraits-qijiguang.js·scenes-qijiguang.js(그림 도구를 함께 쓰도록 export만 더함), tests/의 scenario.test.js(저장 이름)·art.test.js(성)·atlas.test.js(연대보기), sw.js, 문서 네 개
- 사용자 요청: 유유 편을 만든다. 연대보기에서 세기마다 간격이 다른 것을 같은 길이로 바꾼다.
- 내용: 전투 31개와 이야기 30개, 소개와 초상화 86명, 배경 30종, 전용 전투 그림과 깃발, 네 진영의 투구와 모자.
- 연대보기: 모든 세기를 100픽셀로 하고 막대는 태어난 해와 죽은 해에 그대로 맞춘다. 이름은 한 줄로 세워 선으로 잇는다. 이름은 제 해에서 많아야 71픽셀 밀리고, 전체 길이는 5868픽셀에서 3400픽셀로 줄었다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 199개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 31개를 이야기와 함께 자동 전투로 모두 이기고 유유를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 13764장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 척계광 편

- 브랜치: `claude/qijiguang`. 사용자가 배포를 승인해 PR #66을 main에 병합했다(병합 커밋 769907d). 공개 주소의 파일 784개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-qijiguang.js, data/battles/qijiguang/의 kit.js·first.js·taizhou.js·fujian.js·pinghai.js·xianyou.js·island.js·north.js, data/stories/qijiguang/의 sea.js·south.js·wall.js, data/bios/qijiguang.js, src/art/의 portraits-qijiguang.js·scenes-qijiguang.js·units-wokou.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영 둘), src/art/의 headgear.js, units.js, heroes.js, castles.js(새 성 둘), palette.js, portraits.js, scenes.js, portraits-nurhaci.js·scenes-nurhaci.js·scenes-huoqubing.js(그림 도구를 함께 쓰도록 export만 더함), tests/의 scenario.test.js(저장 이름)·art.test.js(새 성), sw.js, 문서 네 개
- 사용자 요청: 척계광 편을 만든다.
- 내용: 전투 34개와 이야기 30개, 소개와 초상화 82명, 배경 30종, 전용 전투 그림과 깃발, 왜구와 해적의 모자, 왜구의 소굴과 만리장성.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 197개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 34개를 이야기와 함께 자동 전투로 모두 이기고 척계광을 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 13596장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 곽거병 편

- 브랜치: `claude/huoqubing`. 사용자가 배포를 승인해 PR #65를 main에 병합했다(병합 커밋 0d2e562). 공개 주소의 파일 768개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-huoqubing.js, data/battles/huoqubing/의 kit.js·first.js·hexi.js·qilian.js·desert.js, data/stories/huoqubing/의 young.js·marquis.js·north.js, data/bios/huoqubing.js, src/art/의 portraits-huoqubing.js·scenes-huoqubing.js·units-hunnu.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/art/의 headgear.js, heroes.js, castles.js(천막 진영), palette.js, portraits.js, scenes.js, src/ui/atlas.js(연대보기의 줄 늘리기 횟수), tests/의 scenario.test.js(저장 이름)·art.test.js(천막 진영), sw.js, 문서 네 개
- 사용자 요청: 곽거병 편을 만든다.
- 내용: 전투 19개와 이야기 20개, 소개와 초상화 61명, 배경 20종, 전용 전투 그림과 깃발, 흉노의 모자와 천막 진영. 보관함(data/archive)에는 곽거병이 이끈 전투가 없었다.
- 연대보기: 열전이 55편이 되어 나폴레옹과 볼리바르의 이름이 좁은 휴대폰 화면을 넘쳤다. 줄을 늘려 자리를 찾는 횟수를 120번에서 200번으로 올려 고쳤다. 연대표의 길이는 2%쯤 길어졌다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 196개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 19개를 이야기와 함께 자동 전투로 모두 이기고 곽거병을 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 13475장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 누르하치 편

- 브랜치: `claude/nurhaci`. 사용자가 배포를 승인해 PR #64를 main에 병합했다(병합 커밋 2ca04f7). 공개 주소의 파일 755개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-nurhaci.js, data/battles/nurhaci/의 kit.js·rise.js·jurchen.js·ming.js·liao.js, data/stories/nurhaci/의 young.js·king.js·han.js, data/bios/nurhaci.js, src/art/의 portraits-nurhaci.js·scenes-nurhaci.js·units-manju.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/art/의 headgear.js, heroes.js, units.js, palette.js, portraits.js, scenes.js, src/ui/atlas.js(지역을 직접 적을 수 있게), tests/의 scenario.test.js(저장 이름)·atlas.test.js(지역), sw.js, 문서 네 개
- 사용자 요청: 누르하치 편을 만든다.
- 내용: 전투 39개와 이야기 29개, 소개와 초상화 94명, 배경 29종, 전용 전투 그림과 깃발, 만주와 끝 무렵 명나라의 투구. 보관함(data/archive)에는 누르하치가 이끈 전투가 없었다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 195개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 39개를 이야기와 함께 자동 전투로 모두 이기고 누르하치를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 13307장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 백기 편

- 브랜치: `claude/baiqi`. 사용자가 배포를 승인해 PR #63을 main에 병합했다(병합 커밋 635e4c9). 공개 주소의 파일 742개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-baiqi.js, data/battles/baiqi/의 kit.js·yique.js·wei.js·chu.js·east.js·changping.js, data/stories/baiqi/의 young.js·war.js·last.js, data/bios/baiqi.js, src/art/의 portraits-baiqi.js·scenes-baiqi.js·units-warring.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/art/의 heroes.js, units.js, units-zhou.js(전차에 탄 사람의 투구), palette.js, portraits.js, scenes.js, portraits-guanyiwu.js·scenes-guanyiwu.js(함수를 내보내기만 했다), tests/의 scenario.test.js·atlas.test.js(‘?~기원전 257년’처럼 적는 해를 받는다), sw.js, 문서 네 개
- 사용자 요청: 중국 쪽 열전을 한동안 만든다. 그 첫 편으로 백기 편을 만든다.
- 내용: 전투 31개와 이야기 26개, 소개와 초상화 68명, 배경 26종, 전용 전투 그림과 깃발, 전국시대 진·한·위·조의 투구. 보관함(data/archive)에는 백기가 이끈 전투가 없었다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~8번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 194개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 31개를 이야기와 함께 자동 전투로 모두 이기고 백기를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 13045장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 전투 효과와 효과음

- 브랜치: `claude/suvorov`. 수보로프 편과 같은 브랜치의 둘째 커밋이고, PR #62로 함께 main에 병합했다(병합 커밋 c8f887c).
- 새 파일: src/render/effects.js, src/sound.js, tests/effects.test.js
- 바꾼 파일: src/ui/battle-screen.js, src/render/map-view.js, src/app.js, src/main.js, index.html, style.css, sw.js, 문서 네 개
- 사용자 요청: 전투에 효과가 너무 없으니 활이 나가 맞는 효과, 칼을 휘두르는 효과, 책략의 효과를 넣고, 할 수 있으면 효과음도 넣는다.
- 내용: 병과와 책략마다 다른 효과, 맞은 부대의 번쩍임과 흔들림, 끄고 켤 수 있는 효과음. 전투의 규칙과 난이도는 그대로다. 경험치 글자가 옆 부대의 피해 글자를 가리지 않게 조금 올렸고, 폭 420픽셀 이하와 가로로 든 휴대폰에서는 배율 숫자를 빼고 소리 버튼을 두었다.
- 검증: `node --test`의 시험 193개가 모두 통과했다(나누어 돌렸다). 휴대폰 세로와 가로, PC 크기의 화면에서 자동 전투를 돌리며 효과가 보이고 소리가 만들어지는 것을 확인했다. 소리는 크기와 길이를 재기만 했고 귀로 듣지는 못했다.
- 남은 일: 실제 휴대폰에서 소리의 크기와 느낌 확인.

### 2026-12-25 Claude: 수보로프 편

- 브랜치: `claude/suvorov`. 사용자가 배포를 승인해 PR #62를 main에 병합했다(병합 커밋 c8f887c). 공개 주소의 파일 728개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-suvorov.js, data/battles/suvorov/의 kit.js·youth.js·danube.js·north.js·alps.js, data/stories/suvorov/의 youth.js·middle.js·last.js, data/bios/suvorov.js, src/art/의 portraits-suvorov.js·scenes-suvorov.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/regions.js와 tools/make-regions.mjs(동유럽 지역), src/battle/rules.js(새 진영), src/ui/atlas.js, src/art/의 heroes.js, units-modern.js, palette.js, portraits.js, scenes.js, tests/의 scenario.test.js·art.test.js, sw.js, 문서 네 개
- 사용자 요청: 악비 편을 배포하고 수보로프 편을 만든다.
- 내용: 전투 37개와 이야기 29개, 소개 110명, 배경 31종, 전용 전투 그림과 깃발, 18세기 러시아와 폴란드의 군사. 보관함(data/archive)에는 수보로프가 이끈 전투가 없었다.
- 지도보기: 모스크바가 어느 지역에도 들지 않아 동유럽을 더했다. 지역이 늘어 폭이 320픽셀보다 좁은 지도에서는 지역 이름 옆의 인물 수를 뺀다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 189개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 37개를 이야기와 함께 자동 전투로 모두 이기는 것을 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 12877장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 악비 편

- 브랜치: `claude/yuefei`. 사용자가 배포를 승인해 PR #61을 main에 병합했다(병합 커밋 7fcbe7e). 공개 주소의 파일 714개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-yuefei.js, data/battles/yuefei/의 kit.js·north.js·south.js·rebels.js·plains.js, data/stories/yuefei/의 north.js·south.js·last.js, data/bios/yuefei.js, src/art/의 portraits-yuefei.js·scenes-yuefei.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/art/의 heroes.js, headgear.js, units.js, palette.js, portraits.js, scenes.js, portraits-zhuyuanzhang.js·scenes-zhuyuanzhang.js(함수를 내보내기만 했다), tests/scenario.test.js, sw.js, 문서 다섯 개
- 사용자 요청: 샤푸르 1세 편을 배포하고 악비 편을 만든다.
- 내용: 전투 38개와 이야기 35개, 소개와 초상화 97명, 배경 35종, 전용 전투 그림과 깃발, 악가군·제·양요군의 투구. 보관함(data/archive)에는 악비가 이끈 전투가 없었다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~9번 지고 이긴다(기준 5~9번).
- 검증: `node --test`의 시험 188개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 38개를 이야기와 함께 끝까지 돌려 악비를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 12662장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 샤푸르 1세 편

- 브랜치: `claude/shapur`. 사용자가 배포를 승인해 PR #60을 main에 병합했다(병합 커밋 b77e774). 공개 주소의 파일 702개가 main과 같은 것을 확인했다.
- 새 파일: data/scenario-shapur.js, data/battles/shapur/의 kit.js·prince.js·gordian.js·syria.js·valerian.js·palmyra.js, data/stories/shapur/의 young.js·rome.js·emperor.js, data/bios/shapur.js, src/art/의 portraits-shapur.js·scenes-shapur.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/art/의 heroes.js, headgear.js, units.js, palette.js, portraits.js, scenes.js, portraits-belisarius.js(옷과 모자 함수를 내보내기만 했다), tests/의 scenario.test.js·art.test.js, sw.js, 문서 네 개
- 사용자 요청: 자야바르만 7세 편을 배포하고 샤푸르 1세 편을 만든다. 모든 왕조마다 적어도 한 편을 만들며 주인공이 꼭 왕일 필요는 없다.
- 내용: 전투 17개와 이야기 27개, 소개와 초상화 67명, 배경 34종, 전용 전투 그림과 깃발, 파르티아·하트라·팔미라의 투구. 보관함(data/archive)에는 샤푸르가 이끈 전투가 없었다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 5~8번 지고 이긴다(새 기준 5~9번).
- 검증: `node --test`의 시험 187개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 17개를 이야기와 함께 끝까지 돌려 샤푸르 1세를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 12447장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-25 Claude: 난이도를 5번 기준으로 낮추기

- 브랜치: `claude/shapur`. 샤푸르 1세 편과 같은 브랜치의 첫 커밋이고, PR #60으로 함께 main에 병합했다(병합 커밋 b77e774).
- 바꾼 파일: data/의 scenario*.js 전부(레벨), data/battles/의 liubei/jing.js·xiangyu/more.js·richard/crown.js·richard/march.js(적 배치), tests/difficulty.test.js, 문서 세 개
- 사용자 요청: 난이도가 너무 높으니 자동 전투 기준을 10번에서 5번으로 낮춘다.
- 내용: 열전 49편의 모든 전투 레벨을 다시 맞추었다. 자동 전투만 돌리면 전투마다 5~9번 지고 이긴다. 레벨만으로 맞지 않는 전투 여섯은 적의 배치를 조금 바꾸었다(DEVELOPMENT_PLAN.md의 난이도 절).
- 알아 둘 것: 예전 기준으로 키운 진행 중 저장은 이미 레벨이 높아 남은 전투가 한동안 쉽다. 보관한 전투(data/archive)의 레벨은 바꾸지 않았다.
- 검증: 난이도 시험은 추천 구성으로 5~9번인지 확인하며 모든 열전이 통과했다. 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 남은 일: 사람이 해 본 난이도 의견.

### 2026-12-24 Claude: 자야바르만 7세 편

- 브랜치: `claude/jayavarman` (PR #59로 main에 병합했고(67996ae) 공개 주소의 파일 689개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-jayavarman.js, data/battles/jayavarman/의 kit.js·young.js·lake.js·champa.js, data/stories/jayavarman/의 exile.js·king.js·stone.js, data/bios/jayavarman.js, src/art/의 portraits-jayavarman.js·scenes-jayavarman.js·units-khmer.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/regions.js와 tools/make-regions.mjs(동남아시아 지역, 아주 좁은 지도의 짧은 이름), src/battle/rules.js(새 진영), src/ui/atlas.js, src/art/의 castles.js(크메르의 성), ships.js(긴 싸움배), heroes.js, units.js, palette.js, portraits.js, scenes.js, tests/의 scenario.test.js·art.test.js, sw.js, 문서 네 개
- 사용자 요청: 아슈르바니팔 편을 배포하고, 세계의 왕조마다 한 편씩 만드는 여덟째 편으로 자야바르만 7세 편을 만든다.
- 내용: 전투 7개와 이야기 20개, 새 인물과 초상화 50명, 배경 31종, 전용 전투 그림과 깃발, 크메르와 참파의 군사와 배, 얼굴 탑의 성. 보관함(data/archive)에는 자야바르만이 이끈 전투가 없었다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 14~22번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 186개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 7개를 이야기와 함께 끝까지 돌려 자야바르만 7세를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 12279장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 아슈르바니팔 편

- 브랜치: `claude/ashurbanipal` (PR #58로 main에 병합했고(8d86015) 공개 주소의 파일 677개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-ashurbanipal.js, data/battles/ashurbanipal/의 kit.js·west.js·elam.js·last.js, data/stories/ashurbanipal/의 youth.js·brothers.js·world.js, data/bios/ashurbanipal.js, src/art/의 portraits-ashurbanipal.js·scenes-ashurbanipal.js·units-ashur.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/art/의 castles.js(아시리아의 성), heroes.js, units.js, palette.js, portraits.js, scenes.js, portraits-cyrus.js(옷과 모자 함수를 내보내기만 했다), tests/의 scenario.test.js·art.test.js, sw.js, 문서 네 개
- 사용자 요청: 파차쿠티 편을 배포하고, 세계의 왕조마다 한 편씩 만드는 일곱째 편으로 아슈르바니팔 편을 만든다.
- 내용: 전투 16개와 이야기 33개, 새 인물과 초상화 71명, 배경 33종, 전용 전투 그림과 깃발, 다섯 진영의 군사와 낙타를 탄 아랍 기병, 사자, 유약 벽돌과 날개 달린 황소의 성.
- 난이도: 추천 구성으로 자동 전투를 돌리면 11~27번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 185개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 16개를 이야기와 함께 끝까지 돌려 아슈르바니팔을 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 11923장은 main과 한 점도 다르지 않다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토. 이름만 기록에서 가져온 장수들의 자료를 더 찾기.

### 2026-12-24 Claude: 파차쿠티 편

- 브랜치: `claude/pachacuti` (PR #57로 main에 병합했고(199ea0f) 공개 주소의 파일 665개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-pachacuti.js, data/battles/pachacuti/의 kit.js·cusco.js·empire.js, data/stories/pachacuti/의 cusco.js·empire.js, data/bios/pachacuti.js, src/art/의 portraits-pachacuti.js·scenes-pachacuti.js·units-inca.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/regions.js와 tools/make-regions.mjs(안데스 지역), src/battle/rules.js(새 진영), src/art/의 castles.js(돌담 성), heroes.js, units.js, palette.js, portraits.js, scenes.js, src/ui/atlas.js(지역의 색), tests/의 scenario.test.js·art.test.js, sw.js, 문서 네 개
- 사용자 요청: 순디아타 편을 배포하고, 세계의 왕조마다 한 편씩 만드는 여섯째 편으로 파차쿠티 편을 만든다.
- 내용: 전투 16개와 이야기 28개, 새 인물과 초상화 59명, 배경 28종, 전용 전투 그림과 깃발, 여섯 진영의 머리쓰개와 방패, 맞물린 돌담의 성.
- 난이도: 추천 구성으로 자동 전투를 돌리면 13~19번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 184개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 16개를 이야기와 함께 끝까지 돌려 파차쿠티를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 10687장은 main과 한 점도 다르지 않다. 지역이 열한 개가 되어 260픽셀 너비에서 이름이 겹치던 것은 ‘아메리카’를 좁은 지도에서 ‘미주’로 줄여 풀었다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.
- 발견한 문제(고치지 않았다): 예전 열전끼리 같은 이름을 쓴 배경과 인물이 있어 뒤에 만든 것이 앞의 것을 가린다. 배경은 brokenBridge(잔 다르크), burnedVillage(이세민), desertMarch(알렉산드로스, 카이사르), notreDame(나폴레옹)에서 다른 열전의 그림이 나오고, 인물은 gangssi(이성계 편의 강씨)와 tutor(알렉산드로스 편의 리시마코스)가 다른 열전의 이름과 얼굴로 나온다. 이름을 나누고, 겹치면 실패하는 시험을 더하면 된다.

### 2026-12-24 Claude: 순디아타 케이타 편

- 브랜치: `claude/sundiata` (PR #56으로 main에 병합했고(39bd7f1) 공개 주소의 파일 655개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-sundiata.js, data/battles/sundiata/의 kit.js·return.js·kirina.js·empire.js, data/stories/sundiata/의 exile.js·king.js, data/bios/sundiata.js, src/art/의 portraits-sundiata.js·scenes-sundiata.js·units-mande.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/regions.js와 tools/make-regions.mjs(서아프리카 지역), data/stories/lines.js(‘전승’), src/battle/rules.js(새 진영), src/art/의 castles.js(진흙 성), heroes.js, units.js, palette.js, portraits.js, scenes.js, src/ui/atlas.js(지역의 색, 좁은 화면의 지역 이름), tests/의 scenario.test.js·art.test.js, sw.js, 문서 네 개
- 사용자 요청: 주원장 편을 배포하고, 세계의 왕조마다 한 편씩 만드는 다섯째 편으로 순디아타 케이타 편을 만든다.
- 내용: 전투 10개와 이야기 29개, 새 인물과 초상화 44명, 배경 29종, 전용 전투 그림과 깃발, 다섯 진영의 모자와 투구, 진흙 벽돌 성.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~23번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 183개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 10개를 이야기와 함께 끝까지 돌려 순디아타를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 10687장은 main과 한 점도 다르지 않다. 지역이 열 개가 되어 260픽셀 너비에서 지역 이름이 겹치던 것은 좁은 화면에서 인물 수를 빼서 풀었다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토. 순자타 서사시는 책 전체가 아니라 요약과 논문으로 읽었으니, 책을 구하면 대사를 다시 맞추어 본다.

### 2026-12-24 Claude: 주원장 편

- 브랜치: `claude/zhuyuanzhang` (PR #55로 main에 병합했고(82ab56e) 공개 주소의 파일 644개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-zhuyuanzhang.js, data/battles/zhuyuanzhang/의 kit.js·rise.js·river.js·kings.js, data/stories/zhuyuanzhang/의 rise.js·river.js·emperor.js, data/bios/zhuyuanzhang.js, src/art/의 portraits-zhuyuanzhang.js·scenes-zhuyuanzhang.js·units-ming.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/art/의 headgear.js, heroes.js, palette.js, portraits.js, scenes.js, ships.js(진우량의 누선), src/ui/atlas.js(연대보기의 이름 사이), tests/scenario.test.js, sw.js, 문서 네 개
- 사용자 요청: 카롤루스 대제 편을 배포하고, 세계의 왕조마다 한 편씩 만드는 넷째 편으로 주원장 편을 만든다.
- 내용: 전투 21개와 이야기 39개, 새 인물과 초상화 74명, 배경 39종, 전용 전투 그림과 깃발, 세 진영의 두건과 투구, 진우량의 세 층 누선.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~24번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 182개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 21개를 이야기와 함께 끝까지 돌려 주원장을 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 10687장은 main과 한 점도 다르지 않다. 연대보기는 이름 사이를 줄여 표가 전보다 짧아졌다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 카롤루스 대제 편

- 브랜치: `claude/charlemagne` (PR #54로 main에 병합했고(6af7c23) 공개 주소의 파일 632개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-charlemagne.js, data/battles/charlemagne/의 kit.js·south.js·saxony.js·east.js, data/stories/charlemagne/의 king.js·emperor.js, data/bios/charlemagne.js, src/art/의 portraits-charlemagne.js·scenes-charlemagne.js·units-frank.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/art/의 castles.js(통나무 울타리), headgear.js, heroes.js, units.js, palette.js, portraits.js, scenes.js, tests/의 scenario.test.js·art.test.js, sw.js, 문서 네 개
- 사용자 요청: 찬드라굽타 편을 배포하고, 세계의 왕조마다 한 편씩 만드는 셋째 편으로 카롤루스 대제 편을 만든다.
- 내용: 전투 15개와 이야기 36개, 새 인물과 초상화 67명, 배경 36종, 전용 전투 그림과 깃발, 여섯 진영의 투구와 모자, 통나무 울타리 성.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~21번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 181개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 15개를 이야기와 함께 끝까지 돌려 카롤루스를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 10687장은 바뀌지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토. 교황 연대기와 노발레사 연대기의 원문은 읽지 못해 뒤에 견주면 좋다.

### 2026-12-24 Claude: 찬드라굽타 편

- 브랜치: `claude/chandragupta` (PR #53으로 main에 병합했고(7bc33ef) 공개 주소의 파일 621개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-chandragupta.js, data/battles/chandragupta/의 kit.js·rise.js·magadha.js·west.js, data/stories/chandragupta/의 rise.js·king.js, data/bios/chandragupta.js, src/art/의 portraits-chandragupta.js·scenes-chandragupta.js·units-india.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/battle/state.js(설명), src/art/의 castles.js(인도 나무 성벽), heroes.js, units.js, palette.js, portraits.js, scenes.js, tests/의 scenario.test.js·art.test.js, sw.js, 문서 네 개
- 사용자 요청: 키루스 2세 편을 배포하고, 세계의 왕조마다 한 편씩 만드는 둘째 편으로 찬드라굽타 편을 만든다.
- 내용: 전투 9개와 이야기 29개, 새 인물과 초상화 48명, 배경 29종, 전용 전투 그림과 깃발, 두 진영의 터번과 상투·소가죽 방패·긴 활, 인도 나무 성벽.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~24번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 180개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 9개를 이야기와 함께 끝까지 돌려 찬드라굽타를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 6835장은 바뀌지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토. 비문과 『밀린다왕문경』의 원문은 읽지 못해 뒤에 견주면 좋다.

### 2026-12-24 Claude: 키루스 2세 편

- 브랜치: `claude/cyrus` (PR #52로 main에 병합했고(ca6bd9b) 공개 주소의 파일 610개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-cyrus.js, data/battles/cyrus/의 kit.js·revolt.js·lydia.js·king.js, data/stories/cyrus/의 young.js·king.js, data/bios/cyrus.js, src/art/의 portraits-cyrus.js·scenes-cyrus.js·units-persia.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/regions.js와 tools/make-regions.mjs(중동 지도를 이란까지 넓힘), src/battle/rules.js(새 진영), src/art/의 heroes.js, units.js, palette.js, portraits.js, scenes.js, tests/의 scenario.test.js·art.test.js, sw.js, 문서 네 개
- 사용자 요청: 관중 편을 배포하고, 세계의 왕조마다 한 편씩 만드는 첫 편으로 키루스 2세 편을 만든다.
- 내용: 전투 11개와 이야기 29개, 새 인물과 초상화 55명, 배경 29종, 전용 전투 그림과 독수리 깃발, 다섯 진영의 모자와 투구.
- 난이도: 추천 구성으로 자동 전투를 돌리면 11~37번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 179개가 모두 통과했다(나누어 돌렸다). 화면을 띄워 전투 11개를 이야기와 함께 끝까지 돌려 키루스를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 6835장 가운데 페르시아 책략가와 치료사 4장만 일부러 바꿨다.
- 알아 둘 것: 페르시아 책략가와 치료사의 모자를 다른 페르시아 병과와 같은 것으로 바꿨다. 알렉산드로스 편에서도 이 그림이 쓰인다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토. 니콜라오스·폴리아이노스·스트라본의 원문은 읽지 못해 뒤에 견주면 좋다.

### 2026-12-24 Claude: 관중 편

- 브랜치: `claude/guanzhong` (PR #51로 main에 병합했고(114fb9d) 공개 주소의 파일 599개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-guanyiwu.js, data/battles/guanyiwu/의 kit.js·princes.js·north.js·lords.js, data/stories/guanyiwu/의 young.js·lord.js, data/bios/guanyiwu.js, src/art/의 portraits-guanyiwu.js·scenes-guanyiwu.js·units-zhou.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js(새 진영), src/art/의 heroes.js, units.js, palette.js, portraits.js, portraits-hanxin.js(소품을 내보냄), scenes.js, tests/scenario.test.js, sw.js, 문서 네 개
- 사용자 요청: 락슈미바이 편을 배포하고 춘추시대의 관중 편을 만든다.
- 내용: 전투 9개와 이야기 20개, 새 인물과 초상화 55명, 배경 17종, 전용 전투 그림과 깃발, 춘추시대의 청동 투구와 전차 탄 사람, 북쪽 사람의 털가죽 모자.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~23번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 178개가 모두 통과했다. 화면을 띄워 전투 9개를 이야기와 함께 끝까지 돌려 관중을 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 6835장은 바뀌지 않았다.
- 알아 둘 것: 열전 이름표(id)는 guanyiwu다. guanzhong은 이미 진영 이름(관서)으로 쓰고 있다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 락슈미바이 편

- 브랜치: `claude/lakshmibai` (PR #50으로 main에 병합했고(32c3905) 공개 주소의 파일 588개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-lakshmibai.js, data/battles/lakshmibai/의 kit.js·jhansi.js·north.js, data/stories/lakshmibai/의 jhansi.js·gwalior.js, data/bios/lakshmibai.js, src/art/의 portraits-lakshmibai.js·scenes-lakshmibai.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/regions.js와 tools/make-regions.mjs(인도 지역, 좁은 화면용 짧은 지역 이름), src/ui/atlas.js, src/battle/rules.js(새 진영), src/art/의 heroes.js, units-modern.js, palette.js, portraits.js, scenes.js, tests/의 art·scenario, sw.js, 문서 네 개
- 사용자 요청: 이야기 배경을 배포하고 락슈미바이 편을 만든다.
- 내용: 전투 10개와 이야기 16개, 새 인물과 초상화 56명, 배경 16종, 전용 전투 그림과 깃발, 지도보기의 인도 지역.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~24번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 177개가 모두 통과했다. 화면을 띄워 전투 10개를 이야기와 함께 끝까지 돌려 락슈미바이를 레벨 1로 얻는 것까지 확인했다. 도감과 지도보기, 연대보기도 화면으로 보았다. 기존 지형과 유닛 그림 6835장은 바뀌지 않았다.
- 알아 둘 것: 세계지도의 ‘중국과 이웃’은 좁은 화면에서 이름이 겹쳐 ‘중국’으로 줄여 적고, 확대한 지도에서는 그대로 적는다. 지도 폭 256(화면 폭 316쯤) 아래에서는 여전히 겹칠 수 있다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 이야기 배경 다 보이기

- 브랜치: `claude/story-scene` (PR #49로 main에 병합했고(e41cbd8) 공개 주소에 반영된 것을 확인했다)
- 바꾼 파일: index.html, style.css, src/main.js, src/ui/story-screen.js, 문서 세 개
- 사용자 요청: 배경이 글 상자 위로 다 보이게 한다.
- 검증: 창 크기 여섯 가지(320×568, 360×640, 412×915, 667×375, 844×390, 1280×800)에서 이야기 하나를 끝까지 넘기며 그림이 가려지지 않는 것을 확인했고, 전투 중 대화는 예전 배치 그대로다. 화면만 바꾸었으므로 느린 시험(scenario, difficulty)은 다시 돌리지 않았고 나머지 시험은 모두 통과했다.
- 남은 일: 실제 휴대폰 확인.

### 2026-12-24 Claude: 지역으로 나눈 지도보기

- 브랜치: `claude/thutmose` (PR #48로 main에 병합했다(4bfa51a))
- 새 파일: data/regions.js, tools/make-regions.mjs
- 바꾼 파일: src/ui/atlas.js, src/app.js, style.css, tests/atlas.test.js, sw.js, 문서 네 개
- 사용자 제안: 지도를 나눠 영역만 표시하고, 누르면 확대한 지도에 이름이 뜨게 한다.
- 내용: 세계지도에는 지역 여덟 곳만 놓고, 누르면 강까지 그린 확대 지도에 인물 이름이 나온다. 옆으로 밀던 지도와 창 밖 이름 단추는 없앴다. 이름을 한 장에 다 놓느라 1초 안팎 걸리던 것이 0.1초 안으로 줄었다(이 컴퓨터에서 잰 값).
- 검증: 창 폭 260~940에서 이름이 겹치지 않는 것을 시험으로 확인했고, 휴대폰 세로·가로와 컴퓨터 화면에서 여덟 지역을 눌러 열전까지 들어갔다 돌아왔다.
- 남은 일: 실제 휴대폰 확인.

### 2026-12-24 Claude: 투트모세 3세 편

- 브랜치: `claude/thutmose` (PR #48로 main에 병합했고(4bfa51a) 공개 주소의 파일 579개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-thutmose.js, data/battles/thutmose/의 kit.js·megiddo.js·coast.js·euphrates.js·last.js, data/stories/thutmose/의 young.js·reach.js·dusk.js, data/bios/thutmose.js, src/art/의 units-nile.js·portraits-thutmose.js·scenes-thutmose.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/battles/army.js, src/battle/rules.js(전차와 새 진영), src/battle/movement.js(병과마다 다른 이동 비용), src/art/의 heroes.js, units.js, castles.js(levant), palette.js, index.js, portraits.js, scenes.js, tests/의 art·battle·scenario, sw.js, 문서 네 개
- 사용자 요청: 넬슨 편을 배포하고 투트모세 3세 편을 만든다.
- 내용: 전투 20개와 이야기 31개, 새 인물과 초상화 60명, 배경 31종, 전용 전투 그림과 깃발, 새 병과 전차, 가나안의 성.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~22번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 174개가 모두 통과했다. 화면을 띄워 전투 20개를 이야기와 함께 끝까지 돌려 투트모세 3세를 레벨 1로 얻는 것까지 확인했다. 기존 지형과 유닛 그림 6835장은 바뀌지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 허레이쇼 넬슨 편

- 브랜치: `claude/nelson` (PR #47로 main에 병합했고(97b0e03) 공개 주소의 파일 565개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-nelson.js, data/battles/nelson/의 kit.js·young.js·agamemnon.js·captain.js·admiral.js, data/stories/nelson/의 young.js·captain.js·glory.js, data/bios/nelson.js, src/art/portraits-nelson.js, src/art/scenes-nelson.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/bios/wellington.js, src/art/portraits-wellington.js(넬슨을 한 사람으로 합쳤다), data/battles/army.js, src/battle/rules.js(무장 보트), src/battle/state.js와 src/ui/battle-screen.js(갑판의 지형 이름), src/art/의 heroes.js, ships.js, terrain.js(갑판), index.js, portraits.js, scenes.js, src/ui/album-screen.js, src/ui/atlas.js(좁은 화면의 지도 아래 바다를 넓혔다. 연대표에서 같은 해에 태어난 사람은 짧은 이름부터 놓는다), tests/art.test.js, tests/scenario.test.js, sw.js, 문서 네 개
- 사용자 요청: 도요토미 히데요시 편을 배포하고 넬슨 편을 만든다.
- 내용: 전투 22개와 이야기 25개, 새 인물과 초상화 106명, 배경 24종, 넬슨 전용 전투 그림과 깃발, 배의 갑판 싸움터, 새 병과 무장 보트.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~22번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 172개가 모두 통과했다. 휴대폰 세로·가로와 컴퓨터 화면에서 전투 22개를 이야기와 함께 끝까지 돌려 넬슨을 레벨 1로 얻는 것까지 확인했다. 기존 지형과 유닛 그림 6835장은 앞 편까지의 것과 같다. 지도보기는 폭 260~700을 한 칸씩 재어 이름이 겹치지 않고, 도감과 연대보기도 화면으로 확인했다.
- 알아 둘 것: 지도보기는 창 폭 312~440에서 아메리카의 두 이름만 창 밖에 놓인다. 폭 300 안팎(휴대폰 폭 360)에서는 노부나가도 창 밖에 놓이고 가장자리 단추로 알린다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토, 확인 필요로 적은 이름의 대조.

### 2026-12-24 Claude: 도요토미 히데요시 편

- 브랜치: `claude/hideyoshi` (PR #46으로 main에 병합했다(691b5c8))
- 새 파일: data/scenario-hideyoshi.js, data/battles/hideyoshi/의 kit.js·climb.js·heir.js·realm.js, data/stories/hideyoshi/의 rise.js·realm.js·dusk.js, data/bios/hideyoshi.js, src/art/portraits-hideyoshi.js, src/art/scenes-hideyoshi.js
- 바꾼 파일: data/officers.js(새 장수 43명, `hashiba`의 이름을 도요토미 히데요시로), data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js와 src/art/palette.js(다섯 진영의 이름과 빛깔), src/art/의 headgear.js, heroes.js, portraits.js, scenes.js, portraits-nobunaga.js·scenes-nobunaga.js(그림 도구를 함께 쓰도록 내보내기만 했다), src/ui/album-screen.js(도감의 주인공 소속을 자기 열전에 맞춘다), tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, ARCHIVE.md, HANDOFF.md
- 사용자 요청: 도요토미 히데요시 편을 만든다. 임진왜란은 일으키는 장면에서 전쟁이 끝나기 전에 죽는 장면까지 짧은 이야기로 넘긴다.
- 내용: 전투 27개(노부나가 편의 것 8개를 다시 씀)와 이야기 31개, 새 인물과 초상화 53명, 배경 27종, 히데요시 전용 전투 그림과 표주박 깃발, 다섯 진영.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~22번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 171개가 모두 통과했다. 휴대폰 세로·가로와 컴퓨터 화면에서 전투 27개를 이야기와 함께 끝까지 돌려 히데요시를 레벨 1로 얻는 것까지 확인했다. 기존 지형과 유닛 그림 6835장은 바부르 편까지의 것과 같다. 도감, 지도보기, 연대보기도 화면으로 확인했다.
- 알아 둘 것: 화면 폭 380 아래의 휴대폰에서는 지도보기 이름이 창에 다 들어가지 않아 많은 이름이 창 밖에 놓이고, 이름을 놓는 계산도 컴퓨터에서 2~3초 걸린다(앞 편부터 그랬다). 밀거나 가장자리 단추로 볼 수 있지만, 열전이 더 늘기 전에 배치를 고치는 것이 좋다. (Claude 제안)
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토, 자료 원문 대조.

### 2026-12-24 Claude: 바부르 편

- 브랜치: `claude/babur` (PR #45로 main에 병합했고(752aa3f) 공개 주소의 파일 542개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-babur.js, data/battles/babur/의 kit.js·dawn.js·kabul.js·hind.js, data/stories/babur/dawn.js와 dusk.js, data/bios/babur.js, src/art/portraits-babur.js, src/art/scenes-babur.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js와 src/art/palette.js(세 진영의 이름과 빛깔), src/art/의 headgear.js(세 진영의 투구와 모자), units.js, heroes.js, portraits.js, scenes.js, portraits-timur.js·scenes-timur.js(그림 도구를 함께 쓰도록 내보내기만 했다), tests/scenario.test.js, tests/art.test.js(바부르 편의 성은 이슬람식), sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 쩐흥다오 편을 배포하고 바부르 편을 만든다. 두 편을 함께 만들지 않고 하나씩 만든다.
- 내용: 전투 30개와 이야기 37개, 새 인물과 초상화 80명, 배경 37종, 바부르 전용 전투 그림과 깃발, 세 진영의 투구.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~24번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 170개가 모두 통과했다. 휴대폰 세로·가로와 컴퓨터 화면에서 전투 30개를 이야기와 함께 끝까지 돌려 바부르를 얻는 것까지 확인했다. 기존 지형과 유닛 그림 6835장은 main과 같다. 지도보기는 잰 모든 폭에서 이름이 겹치지 않는다. 도감과 연대보기도 화면으로 확인했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 쩐흥다오 편

- 브랜치: `claude/tranhungdao` (PR #44로 main에 병합했고(aea8579) 공개 주소의 파일 532개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-tranhungdao.js, data/battles/tranhungdao/의 kit.js·first.js·second.js·third.js, data/stories/tranhungdao/dawn.js와 dusk.js, data/bios/tranhungdao.js, src/art/portraits-tranhungdao.js, src/art/scenes-tranhungdao.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js와 src/art/palette.js(대월의 이름과 빛깔), src/art/의 headgear.js(대월의 삿갓과 투구), units.js, heroes.js, portraits.js, scenes.js, src/ui/atlas.js(창이 아주 좁아 이름이 다 들어가지 않으면 창 밖까지 써서 놓는다), tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 티무르 편을 배포하고 쩐흥다오 편을 만든다.
- 내용: 전투 19개와 이야기 28개, 새 인물과 초상화 51명, 배경 28종, 쩐흥다오 전용 전투 그림과 깃발, 대월의 삿갓과 연꽃잎 투구.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~23번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 169개가 모두 통과했다. 휴대폰 세로·가로와 컴퓨터 화면에서 전투 19개를 이야기와 함께 끝까지 돌려 쩐흥다오를 얻는 것까지 확인했다. 기존 지형과 유닛 그림 6835장은 main과 같다. 지도보기는 폭 260~700px을 모두 재어 277px과 278px에서 이름이 겹치는 것을 찾아 고쳤고, 그 뒤 모든 폭에서 겹치지 않는다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 티무르 편

- 브랜치: `claude/timur` (PR #43으로 main에 병합했고(18fdc8d) 공개 주소의 파일 522개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-timur.js, data/battles/timur/의 여섯 파일, data/stories/timur/dawn.js와 dusk.js, data/bios/timur.js, src/art/portraits-timur.js, src/art/scenes-timur.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js와 src/art/palette.js(네 진영의 이름과 빛깔), src/art/의 headgear.js(새 투구), units.js, heroes.js, portraits.js, scenes.js, portraits-suleiman.js·portraits-belisarius.js·scenes-suleiman.js·scenes-steppe.js(그림 도구를 함께 쓰도록 내보내기만 했다), tests/scenario.test.js, tests/art.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 벨리사리우스 편을 배포하고 티무르 편을 만든다.
- 내용: 전투 29개와 이야기 39개, 새 인물과 초상화 87명, 배경 39종, 티무르 전용 전투 그림과 깃발, 티무르·이란 제후·킵차크·조지아의 투구.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~25번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 168개가 모두 통과했다. 휴대폰 세로·가로와 컴퓨터 화면에서 전투 29개를 이야기와 함께 끝까지 돌려 티무르를 얻는 것까지 확인했다. 기존 지형과 유닛 그림 6835장은 main과 같다. 지도보기는 폭 260~700을 한 칸씩 재어 이름이 겹치지 않고, 연대보기·도감도 확인했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 벨리사리우스 편

- 브랜치: `claude/belisarius` (PR #42로 main에 병합했고(13fd9a3) 공개 주소의 파일 510개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-belisarius.js, data/battles/belisarius/의 다섯 파일, data/stories/belisarius/dawn.js와 dusk.js, data/bios/belisarius.js, src/art/portraits-belisarius.js, src/art/scenes-belisarius.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js와 src/art/palette.js(다섯 진영의 이름과 빛깔), src/art/의 headgear.js(새 투구), units.js, heroes.js, portraits.js, scenes.js, src/ui/atlas.js(이름표가 끝내 겹치면 더 먼 자리까지 넓혀 다시 놓는다), tests/scenario.test.js, tests/art.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 술레이만 편을 배포하고 벨리사리우스 편을 만든다.
- 내용: 전투 25개와 이야기 38개, 새 인물과 초상화 88명, 배경 38종, 벨리사리우스 전용 전투 그림과 깃발, 동로마·페르시아·반달·고트·반란군의 투구.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~38번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 167개가 모두 통과했다. 휴대폰 세로·가로와 컴퓨터 화면에서 전투 25개를 이야기와 함께 끝까지 돌려 벨리사리우스를 얻는 것까지 확인했다. 기존 지형과 유닛 그림 6835장은 main과 같다. 지도보기는 폭 260~700을 한 칸씩 재어 이름이 겹치지 않고, 연대보기·도감도 확인했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 술레이만 편

- 브랜치: `claude/suleiman` (PR #41로 main에 병합했고(be3a697) 공개 주소의 파일 499개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-suleiman.js, data/battles/suleiman/의 다섯 파일, data/stories/suleiman/dawn.js와 dusk.js, data/bios/suleiman.js, src/art/portraits-suleiman.js, src/art/scenes-suleiman.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js(술레이만, 그리고 광개토대왕과 오다 노부나가의 짧은 이름표), data/bios.js, src/battle/rules.js와 src/art/palette.js(다섯 진영의 이름과 빛깔), src/art/의 headgear.js(새 모자), units.js, heroes.js, portraits.js, scenes.js, src/ui/atlas.js(엉킨 이름표를 더 오래 푼다), tests/scenario.test.js, tests/art.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 배경과 초상화 4배를 배포하고 술레이만 편을 만든다.
- 내용: 전투 18개와 이야기 29개, 새 장수 55명, 초상화 65종, 배경 29종, 술레이만 전용 전투 그림과 깃발, 오스만·헝가리·기사단·합스부르크·사파비의 모자.
- 난이도: 추천 구성으로 자동 전투를 돌리면 11~25번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 166개가 모두 통과했다. 휴대폰 세로·가로와 컴퓨터 화면에서 전투 18개를 이야기와 함께 끝까지 돌려 술레이만을 얻는 것까지 확인했다. 기존 지형과 유닛 그림 6835장은 main과 같다. 지도보기는 폭 260~940에서 이름이 겹치지 않고, 연대보기·도감도 확인했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 배경과 초상화 4배, 팔다리와 세부 묘사

- 브랜치: `claude/fine-art` (PR #40으로 main에 병합했고(bebd663) 공개 주소의 파일 488개가 main과 같은 것을 확인했다)
- 새 파일: src/art/people.js(배경 속 사람과 말, 코끼리), src/art/beasts.js(소, 사슴, 낙타, 선 말)
- 바꾼 파일: src/art/의 pixels.js(곱게 찍기), index.js(4배 그리기, 기억하는 양, 미리 그리기), portrait-parts.js(눈, 코, 입, 눈썹, 수염, 미늘), scene-parts.js(불꽃과 연기), palette.js(그을린 얼굴 빛깔 umber), terrain.js, castles.js, 모든 scenes*.js, portraits-west.js, portraits-nobunaga.js, portraits-wellington.js, src/ui/story-screen.js, src/ui/album-screen.js, src/app.js, tests/art.test.js, sw.js, IMPROVEMENTS.md, DEVELOPMENT_PLAN.md, HANDOFF.md
- 사용자 요청: 전투 장면의 캐릭터 해상도는 그대로 두고 배경과 초상화의 해상도를 올린다. 견본을 본 뒤 4배로 정했다. 배경 속 사람에게 팔다리를 그리고 더 자세히 그릴 수 있는 것은 자세히 그린다.
- 내용: 배경 744장과 초상화 1832장을 4배로 그린다. 배경 속 사람에게 얼굴, 팔, 손, 다리, 신발이 생겼고 앉거나 눕거나 무릎 꿇은 사람, 말, 소, 사슴, 낙타, 코끼리, 불꽃, 나뭇잎을 새로 그렸다. 초상화는 눈, 눈썹, 코, 입, 머리카락, 수염, 갑옷 미늘을 다시 그렸다.
- 함께 고친 것: 없는 색 이름(umber)을 써서 기본 피부색으로 나오던 초상화 17종의 얼굴빛. 야스케는 짙은 갈색으로 했다.
- 검증: 시험 165개 통과. 지형과 유닛은 main과 한 점도 다르지 않다. 배경과 초상화는 모두 그림으로 훑어보았다. 폭 360 휴대폰 크기에 CPU를 4배 느리게 하고 재니 ‘다음’을 누른 뒤 멈추는 시간이 0.05초에서 0.01초로 줄었고, 전투 화면은 main과 같다.
- 남은 일: 실제 휴대폰 확인.

### 2026-12-24 Claude: 시몬 볼리바르 편

- 브랜치: `claude/bolivar` (PR #39로 main에 병합했고(89acd0d) 공개 주소의 파일 486개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-bolivar.js, data/battles/bolivar/의 다섯 파일, data/stories/bolivar/young.js와 colombia.js, data/bios/bolivar.js, src/art/portraits-bolivar.js, src/art/scenes-bolivar.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/battles/wellington/kit.js(아군 진영을 고를 수 있게 함), src/battle/rules.js와 src/art/palette.js(독립군의 이름과 빛깔), src/art/의 units-modern.js(밀짚모자 군복), heroes.js, portraits.js, scenes.js, src/ui/atlas.js(짧은 이름표, 폭 600보다 좁으면 작은 이름표), tests/scenario.test.js, tests/art.test.js, tests/atlas.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 강감찬 편을 배포하고, 한국사에서 전체 세계사로 나가 시몬 볼리바르 편을 만든다.
- 내용: 전투 21개와 이야기 33개, 새 장수 68명(독립군 45, 왕당파 23), 초상화 71종, 배경 33종, 볼리바르 전용 전투 그림과 깃발, 독립군 군복.
- 난이도: 추천 구성으로 자동 전투를 돌리면 11~27번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: `node --test`의 시험 163개가 모두 통과했다. 휴대폰 세로·가로와 컴퓨터 화면에서 전투 21개를 이야기와 함께 끝까지 돌려 볼리바르를 얻는 것까지 확인했다. 기존 열전 30편의 자료, 배경 677장, 유닛과 초상화 4175장은 main과 같다. 지도보기·연대보기·도감도 확인했다
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-24 Claude: 강감찬 편

- 브랜치: `claude/ganggamchan` (PR #38로 main에 병합했고(a5ced7f) 공개 주소의 파일 475개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-ganggamchan.js, data/battles/ganggamchan/guju.js, data/stories/ganggamchan/tale.js, data/bios/ganggamchan.js, src/art/portraits-ganggamchan.js, src/art/scenes-ganggamchan.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, src/battle/rules.js와 src/art/palette.js(송나라의 이름과 빛깔), src/art/의 heroes.js, portraits.js, scenes.js, tests/scenario.test.js, tests/art.test.js(성이 없는 열전을 받아들임), sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 을지문덕 편을 배포하고 강감찬 편을 만든다.
- 내용: 전투 6개와 이야기 21개, 새 장수 14명(고려 8, 거란 6), 초상화 21종, 배경 21종, 강감찬 전용 전투 그림과 별 깃발.
- 난이도: 추천 구성으로 자동 전투를 돌리면 13~30번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: 시험 161개 통과. 전투 6개를 화면에서 자동 전투로 이어서 완주했고, 장면과 전투 14곳을 세로·가로 화면으로, 새 초상화 21종과 배경 21종을 그림으로 확인했다. 열전 선택의 지도와 연대보기, 소개 화면, 도감을 확인했다. 이야기 자료와 배경은 다른 열전 29개가 main과 같다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토, 강조의 정변(『고려사절요』 권2)과 흥국사 석탑의 글 원문 확인.

### 2026-12-24 Claude: 을지문덕 편

- 브랜치: `claude/eulji` (PR #37로 main에 병합했고(7cf8213) 공개 주소의 파일 463개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-eulji.js, data/battles/eulji/salsu.js, data/stories/eulji/tale.js, data/bios/eulji.js, src/art/portraits-eulji.js, src/art/scenes-eulji.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/battles/liubei/kit.js(수나라의 부대 이름), src/ui/atlas.js(연대보기의 자리 찾기 한도), src/art/의 heroes.js, portraits.js, scenes.js, portraits-gwanggaeto.js와 scenes-gwanggaeto.js(그리는 도구를 함께 쓰도록 export만 더함), tests/scenario.test.js와 tests/atlas.test.js(`?~?, 612년에 활약`을 받아들임), sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 계백 편을 배포하고 을지문덕 편을 만든다.
- 내용: 전투 7개와 이야기 20개, 새 장수 18명(고구려 8, 수나라 10), 초상화 27종, 배경 20종, 을지문덕 전용 전투 그림과 물결 깃발.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~24번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: 시험 160개 통과. 전투 7개를 화면에서 자동 전투로 이어서 완주했고, 장면과 전투 14곳을 세로·가로 화면으로, 새 초상화 27종과 배경 20종을 그림으로 확인했다. 열전 선택의 세 가지 보기와 도감을 확인했다. 이야기 자료와 배경은 다른 열전 28개가 main과 같다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토, 연태조·고정의·을밀·우문화급 이야기의 원문 확인.

### 2026-12-24 Claude: 계백 편

- 브랜치: `claude/gyebaek` (PR #36으로 main에 병합했고(a613fad) 공개 주소의 파일 457개가 main과 같은 것을 확인했다)
- 새 파일: data/scenario-gyebaek.js, data/battles/gyebaek/hwangsan.js, data/stories/gyebaek/tale.js, data/bios/gyebaek.js, src/art/portraits-gyebaek.js, src/art/scenes-gyebaek.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/battles/liubei/kit.js(신라의 부대 이름), src/art/의 heroes.js, portraits.js, scenes.js, portraits-gimyusin.js와 scenes-gimyusin.js(그리는 도구를 함께 쓰도록 export만 더함), tests/scenario.test.js와 tests/atlas.test.js(태어난 해를 모르는 `?~660년`을 받아들임), sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 김유신 편을 배포하고 계백 편을 만든다.
- 내용: 전투 6개와 이야기 18개, 새 장수 6명, 초상화 12종, 배경 17종, 계백 전용 전투 그림과 연꽃 무늬 깃발.
- 난이도: 추천 구성으로 자동 전투를 돌리면 11~18번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: 시험 159개 통과. 전투 6개를 화면에서 자동 전투로 이어서 완주했고, 장면과 전투 14곳을 세로·가로 화면으로, 새 초상화 12종과 배경 17종을 그림으로 확인했다. 열전 선택의 세 가지 보기와 도감을 확인했다. 이야기 자료와 배경은 다른 열전 27개가 main과 같다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토, 『동사강목』의 안정복 평가와 호랑이 전설의 원문 확인.

### 2026-12-24 Claude: 김유신 편

- 브랜치: `claude/gimyusin` (PR #35로 main에 병합했고(88c6465) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-gimyusin.js, data/battles/gimyusin/, data/stories/gimyusin/, data/bios/gimyusin.js, src/art/portraits-gimyusin.js, src/art/scenes-gimyusin.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/battles/liubei/kit.js와 src/battle/rules.js(비담군 진영), src/art/의 heroes.js, headgear.js, palette.js, portraits.js, scenes.js, tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 김유신을 만든다.
- 내용: 전투 17개와 이야기 31개, 새 장수 53명, 초상화 71종, 배경 31종, 비담군 진영, 신라의 고깔 관모와 새 날개 투구, 김유신 전용 전투 그림과 북두칠성 깃발. 신라 진영의 새 모자는 견훤 편과 광개토대왕 편처럼 신라군이 나오는 다른 열전에도 보인다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~29번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: 시험 158개 통과. 전투 17개를 화면에서 자동 전투로 이어서 완주했고, 장면과 전투 14곳을 세로·가로 화면으로, 새 초상화 71종과 배경 31종을 그림으로 확인했다. 열전 선택의 세 가지 보기와 도감을 확인했다. 이야기 자료와 배경은 다른 열전 26개가 main과 같다. 답변 안의 기록 문장 네 곳을 선택지 밖으로 뺀 것은 화면 완주 뒤에 고쳤고, 시험으로만 확인했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토, 본문을 받지 못한 『파한집』 확인.

### 2026-12-24 Claude: 광개토대왕 편

- 브랜치: `claude/gwanggaeto` (PR #34로 main에 병합했고(5083cff) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-gwanggaeto.js, data/battles/gwanggaeto/, data/stories/gwanggaeto/, data/bios/gwanggaeto.js, src/art/portraits-gwanggaeto.js, src/art/scenes-gwanggaeto.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/battles/liubei/kit.js(새 진영의 부대 이름)와 src/battle/rules.js(백제·왜·가야·거란·동부여·후연 진영), src/art/의 heroes.js, headgear.js, palette.js, portraits.js, scenes.js, src/ui/atlas.js(지도보기), tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 광개토대왕을 만든다.
- 내용: 전투 14개(바다 싸움 2개 포함)와 이야기 26개, 새 장수 27명, 초상화 38종, 배경 29종, 새 진영 여섯과 백제·왜·가야·부여의 모자, 광개토대왕 전용 전투 그림과 세 발 까마귀 깃발. 이 편의 왜는 초록빛 새 진영(yamato)이고, 이순신 편의 왜(wa)는 그대로다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~25번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 지도보기: 열전이 스물여섯이 되어 몇몇 휴대폰 폭에서 이름표 둘이 겹쳐, 이름표를 조금 더 먼 자리까지 놓아 보게 하고 겹침이 남으면 더 풀게 했다. 좁은 화면에서는 지도 아래에 바다를 조금 더 그려, 창 밖 이름을 알리는 노란 단추가 이름표를 가리지 않는다. 폭 260~940을 4씩 늘려 가며 겹침이 없는 것을 확인했다.
- 검증: 시험 157개 모두 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 모든 이야기가 화면에 들어가고, 전투 14개를 이긴 뒤 다음 단계로 이어지며, 끝에 레벨 1 광개토대왕을 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 앞 스물다섯 열전의 순서와 전투 자료, 배경 그림은 main과 같다. 실제 휴대폰은 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토, 원문을 받지 못한 모두루 묘지·덕흥리 무덤·호우총 그릇의 글 확인.

### 2026-12-23 Claude: 한신 편

- 브랜치: `claude/hanxin` (PR #33으로 main에 병합했고(307fd09) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-hanxin.js, data/battles/hanxin/, data/stories/hanxin/, data/bios/hanxin.js, src/art/portraits-hanxin.js, src/art/scenes-hanxin.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/battles/liubei/kit.js(우리 진영을 고를 수 있게)와 src/battle/rules.js(조나라 진영), src/art/의 heroes.js, palette.js, portraits.js, scenes.js, tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 한신을 만든다.
- 내용: 전투 14개(모두 한신이 지휘)와 이야기 24개, 새 장수 22명, 초상화 25종, 배경 23종, 조나라 진영의 색, 한신 전용 전투 그림과 깃발. 한신의 새 전투 그림은 유방 편에 나오는 한신에게도 똑같이 쓰인다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 11~25번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: 시험 156개 모두 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 모든 이야기가 화면에 들어가고, 전투 14개를 이긴 뒤 다음 단계로 이어지며, 끝에 레벨 1 한신을 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 앞 스물네 열전의 순서와 전투 자료, 배경 그림은 main과 같다. 실제 휴대폰은 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-23 Claude: 지도보기가 멈추지 않게 하기

- 브랜치: `claude/faster-map` (PR #32로 main에 병합했고(99c6292) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 바꾼 파일: src/ui/atlas.js, HANDOFF.md
- 사용자 요청: 지도보기를 누르면 멈추는 것을 고친다.
- 까닭: 이름표가 겹치지 않는 자리를 찾느라 모든 이름을 처음부터 다시 놓기를 최대 900번 되풀이했다. 한국과 중국에 이름이 몰리면서 늘 끝까지 되풀이했다.
- 내용: 한 번 놓은 뒤 엉킨 이름과 그 이웃만 떼었다가 다시 놓는다. 이름의 자리는 전과 달라졌다.
- 검증: 시험 155개 모두 통과. 네 배 느리게 한 Chromium에서 지도보기를 눌러 다시 그려질 때까지 4.0~6.6초에서 0.2~0.5초로 줄었다. 폭 11가지의 배치 계산이 평균 1.7초에서 0.1초로 줄었고, 엇갈리는 선은 85곳에서 36곳, 이름 위를 지나는 선은 108곳에서 52곳으로 줄었다. 휴대폰 세로·가로와 PC 크기 화면을 보았다. 실제 휴대폰은 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인.

### 2026-12-23 Claude: 제갈량 편

- 브랜치: `claude/zhugeliang` (PR #31로 main에 병합했고(4336020) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-zhugeliang.js, data/battles/zhugeliang/, data/stories/zhugeliang/, data/bios/zhugeliang.js, src/art/portraits-zhugeliang.js, src/art/scenes-zhugeliang.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/bios/caocao.js(사마의 소개 한 줄), data/battles/liubei/kit.js와 src/battle/rules.js(남중 진영), src/art/의 headgear.js, heroes.js, palette.js, portraits.js, scenes.js, tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 책략가 장수가 필요하니 제갈량 편을 만든다.
- 내용: 전투 31개(모두 제갈량이 이끔, 3개는 유비 편의 전투를 다시 씀)와 이야기 34개, 새 장수 40명, 초상화 48종, 배경 31종, 남중 진영의 색과 차림, 수레를 탄 전용 전투 그림과 깃발. 제갈량의 새 전투 그림은 유비 편과 관우 편에 나오는 제갈량에게도 똑같이 쓰인다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~25번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: 시험 155개 모두 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 모든 이야기가 화면에 들어가고, 전투 31개를 이긴 뒤 다음 단계로 이어지며, 끝에 레벨 1 제갈량을 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 앞 스물세 열전의 순서와 전투 자료, 배경 그림은 main과 같다. 실제 휴대폰은 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-23 Claude: 관우 편

- 브랜치: `claude/guanyu` (PR #30으로 main에 병합했고(84bac21) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-guanyu.js, data/battles/guanyu/, data/stories/guanyu/, data/bios/guanyu.js, src/art/portraits-guanyu.js, src/art/scenes-guanyu.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/battles/liubei/kit.js(동탁군 부대 이름), src/art/의 heroes.js, palette.js, portraits.js, scenes.js, tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, ARCHIVE.md, HANDOFF.md
- 사용자 요청: 관우 편을 만든다.
- 내용: 전투 25개(모두 관우가 이끔, 11개는 유비 편의 전투를 다시 씀)와 이야기 25개, 새 장수 11명, 초상화 13종, 배경 15종, 소개 13명, 전용 전투 그림과 깃발. 관우의 새 전투 그림은 유비 편과 조조 편에 나오는 관우에게도 똑같이 쓰인다.
- 난이도: 추천 구성으로 자동 전투를 돌리면 10~30번 지고 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다.
- 검증: 시험 153개 모두 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 모든 이야기가 화면에 들어가고, 전투 25개를 이긴 뒤 다음 단계로 이어지며, 끝에 레벨 1 관우를 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 앞 스물두 열전의 순서와 전투 자료, 배경 그림은 main과 같다. 실제 휴대폰은 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-23 Claude: 주인공이 이끌지 않은 전투를 따로 모으기

- 브랜치: `claude/archive-battles` (PR #29로 main에 병합했고(c478721) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: ARCHIVE.md, data/archive/, src/shelf.js, 여덟 편의 data/stories/<열전>/bridge.js
- 바꾼 파일: 여덟 편의 순서표(data/scenario-wanggeon.js, -nobunaga, -washington, -liubei, -wellington, -richard, -scipio, -gyeonhwon), data/chronicles.js, src/app.js, src/album.js, tests/scenario.test.js, tests/album.test.js, sw.js, AGENTS.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 지침에 맞게 앞 열전을 줄이되, 지우지 말고 따로 모아 두어 다른 열전에서 주인공만 바꾸어 쓴다.
- 전투 수: 왕건 41→26, 오다 노부나가 70→38, 조지 워싱턴 73→20, 유비 75→43, 웰링턴 116→87, 리처드 104→90, 스키피오 78→33, 견훤 74→43. 뺀 전투 251개와 이야기 9개는 `data/archive/`에 원래 id와 이름, 레벨 그대로 있다. 전투 자료(`data/battles/`)와 이야기, 장수, 그림은 하나도 지우지 않았다.
- 화면에 주인공이 없어도 그날 그 자리의 군대를 지휘한 전투 38개는 남겼다. 목록은 DEVELOPMENT_PLAN.md 5절에 있다.
- 끊기는 곳은 짧은 이야기 17개로 이었다. 내용은 뺀 전투의 기록에서 가져왔다.
- 하던 저장: 뺀 차례에서 멈춘 저장은 남아 있는 다음 차례로 옮긴다(`skipShelf`). 도감은 뺀 전투와 이야기까지 살펴 만난 사람을 그대로 보여 준다(`everyStep`). 예전에 뺀 전투를 지나며 레벨을 높인 저장은 뒤의 전투가 전보다 쉬울 수 있다.
- 난이도: 여덟 편의 남은 전투 380개를 레벨 1부터 순서대로 다시 맞추었다. 추천 구성으로 자동 전투를 돌리면 10~45번 지고 이긴다. 리처드 편의 짧은 전투 7개(leMans, caesareaLance, roundCistern, jaffaLanding, andely, saintValery, vernon)는 자동 전투가 끝내 이기지 못해, 적의 보병·창병·궁병이 제자리를 지키게(guard) 고쳤다.
- 검증: 시험 153개 모두 통과. 여덟 편을 브라우저에서 자동으로 끝까지 해 보아 다음 단계로 이어지고 글이 넘치지 않는 것, 네 편의 예전 저장이 뺀 차례에서 다음 차례로 이어지고 레벨·기록·도감 수가 그대로인 것을 확인했다. 다른 열네 편은 main과 단계가 모두 같다. 직접 조작과 실제 휴대폰은 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견.

### 2026-12-23 Claude: 베르킨게토릭스 편

- 브랜치: `claude/vercingetorix` (PR #28로 main에 병합했고(2458407) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-vercingetorix.js, data/battles/vercingetorix/, data/stories/vercingetorix/, data/bios/vercingetorix.js, src/art/portraits-vercingetorix.js, src/art/scenes-vercingetorix.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/battles/caesar/revolt.js(백인대장 이름 표기), src/art/의 heroes.js, portraits.js, scenes.js, scenes-rome.js(도구 내보내기), tests/scenario.test.js, tests/art.test.js, sw.js, AGENTS.md, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 베르킨게토릭스가 참여하거나 지휘한 전투만으로 만들고, 열전은 짧아도 된다는 기준을 지침에 적는다. AGENTS.md와 IMPROVEMENTS.md에 적었다.
- 내용: 전투 18개(모두 본인이 이끔)와 이야기 20개, 새 장수 19명, 초상화 21종, 배경 11종, 소개 21명, 전용 전투 그림과 깃발.
- 카이사르 편 게르고비아 전투의 대사 한 곳에서 백인대장 ‘페트레이우스’를 라틴어 원문의 이름인 ‘페트로니우스’로 고쳤다. 그 밖에 앞의 스물한 열전은 순서와 전투 자료가 main과 같은 것을 비교해 확인했다.
- 난이도: 자동 전투로 11~22번 만에 이긴다(기준 10~45번). 직접 조작은 사용자 결정에 따라 점검하지 않았다. 사람이 해 본 값은 아니다.
- 검증: `npm test` 150개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 모든 이야기가 화면에 들어가고, 전투 18개를 이긴 뒤 다음 단계로 이어지며, 끝에 베르킨게토릭스를 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-23 Claude: 견훤 편

- 브랜치: `claude/gyeonhwon` (PR #27로 main에 병합했고(f5a1357) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-gyeonhwon.js, data/battles/gyeonhwon/, data/stories/gyeonhwon/, data/bios/gyeonhwon.js, src/art/portraits-gyeonhwon.js, src/art/scenes-gyeonhwon.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/bios/wanggeon.js(견훤과 박영규 소개), src/art/의 heroes.js, portraits.js, scenes.js, 함께 쓰는 도구를 내보낸 portraits-wanggeon.js, scenes-wanggeon.js, tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 왕건의 반대편으로 견훤 편을 만든다.
- 내용: 전투 74개와 이야기 37개, 새 장수 50명, 초상화 55종, 배경 16종, 소개 55명, 견훤 전용 전투 그림과 깃발. 앞 스무 열전의 순서와 전투 자료는 main과 같은 것을 비교해 확인했다.
- 왕건 편의 이야기에만 나오던 박영규가 장수가 되었다.
- 견훤이 직접 이끌지 않은 전투 32개는 실제로 간 장수가 이끈다. 마지막 다섯 전투는 우리 편이 고려(`mine: 'goryeo'`)다.
- 소개는 위의 책들과 널리 알려진 역사 지식으로 썼다. 김총의 기록은 원문을 확인하지 못했다. 틀린 곳이 보이면 `data/bios/gyeonhwon.js`에서 고친다.
- 난이도: 추천 구성으로 자동 전투를 돌려 74개 모두 10~39번 진 뒤 이긴다. 가장 많이 진 것은 사화진에서 돌아가는 길(39번), 진도의 물길(32번), 저수봉을 지키다(31번)이다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작은 사용자 결정에 따라 점검하지 않았다. 사람이 해 본 값은 아니다.
- 검증: `npm test` 149개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 견훤 편의 모든 이야기가 화면에 들어가고, 전투 74개를 이긴 뒤 다음 단계로 이어지며, 끝에 견훤을 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-23 Claude: 스키피오 편

- 브랜치: `claude/scipio` (PR #26으로 main에 병합했고(a16b552) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-scipio.js, data/battles/scipio/, data/stories/scipio/, data/bios/scipio.js, src/art/portraits-scipio.js, src/art/scenes-scipio.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/bios/hannibal.js(스키피오 소개), src/battle/rules.js(진영 누미디아, 시리아), src/art/의 heroes.js, palette.js, headgear.js, units.js, portraits.js, scenes.js, tests/scenario.test.js, tests/art.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 한니발의 반대편으로 스키피오 편을 만든다.
- 내용: 전투 78개와 이야기 40개, 새 장수 79명, 초상화 85종, 배경 38종, 소개 86명, 스키피오 전용 전투 그림과 깃발. 앞 열아홉 열전의 순서와 전투 자료는 main과 같은 것을 비교해 확인했다.
- 한니발 편의 이야기에만 나오던 동생 하스드루발과 안티오코스가 장수가 되었다. 안티오코스의 이야기 바탕색은 시리아의 물빛으로 바뀌었다.
- 스키피오가 직접 이끌지 않은 전투 50개는 실제로 간 장수가 이끈다.
- 소개는 위의 책들과 널리 알려진 역사 지식으로 썼다. 한 사람씩 원문을 다시 대조한 것은 아니므로 틀린 곳이 보이면 `data/bios/scipio.js`에서 고친다.
- 난이도: 추천 구성으로 자동 전투를 돌려 78개 모두 10~43번 진 뒤 이긴다. 가장 많이 진 것은 갈라의 노병들(43번), 여덟 해 만의 사군툼(41번), 안개 낀 검은 돌(40번)이다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작은 사용자 결정에 따라 점검하지 않았다. 사람이 해 본 값은 아니다.
- 검증: `npm test` 148개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 스키피오 편의 모든 이야기가 화면에 들어가고, 전투 78개를 이긴 뒤 다음 단계로 이어지며, 끝에 스키피오를 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-23 Claude: 리처드 편

- 브랜치: `claude/richard` (PR #25로 main에 병합했고(f6b985f) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-richard.js, data/battles/richard/, data/stories/richard/, data/bios/richard.js, src/art/portraits-richard.js, src/art/scenes-richard.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/bios/saladin.js(리처드 소개), src/battle/rules.js(진영 리처드 편, 헨리 2세, 아키텐, 프랑스, 키프로스, 메시나), src/art/의 heroes.js, palette.js, headgear.js, units.js, portraits.js, scenes.js, 함께 쓰는 도구를 내보낸 portraits-saladin.js, portraits-jeanne.js, scenes-saladin.js, scenes-jeanne.js, tests/scenario.test.js, tests/art.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 살라딘의 반대편으로 리처드 편을 만든다.
- 내용: 전투 104개와 이야기 46개, 새 장수 114명, 초상화 121종, 배경 43종, 소개 121명, 리처드 전용 전투 그림과 깃발. 앞 열여덟 열전의 순서와 전투 자료는 main과 같은 것을 비교해 확인했다.
- 리처드가 직접 이끌지 않은 전투 17개는 실제로 간 장수가 이끈다.
- 소개는 위의 책들과 널리 알려진 역사 지식으로 썼다. 한 사람씩 원문을 다시 대조한 것은 아니므로 틀린 곳이 보이면 `data/bios/richard.js`에서 고친다.
- 난이도: 추천 구성으로 자동 전투를 돌려 104개 모두 10~31번 진 뒤 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 프로그램은 모두 이겼고 대부분 0~9번 졌으며 ‘갑옷 입은 주교’가 14번으로 가장 많다. 사용자 결정에 따라 앞으로는 이 흉내를 하지 않고 자동 전투만 점검한다. 사람이 해 본 값은 아니다.
- 검증: `npm test` 147개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 리처드 편의 모든 이야기가 화면에 들어가고, 전투 104개를 이긴 뒤 다음 단계로 이어지며, 끝에 리처드를 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-23 Claude: 웰링턴 편

- 브랜치: `claude/wellington` (PR #24로 main에 병합했고(99d5b40) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-wellington.js, data/battles/wellington/, data/stories/wellington/, data/bios/wellington.js, src/art/portraits-wellington.js, src/art/scenes-wellington.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/bios.js, data/bios/napoleon.js(웰링턴 소개), src/ui/atlas.js, src/battle/rules.js(진영 마이소르, 마라타, 덴마크), src/art/의 heroes.js, palette.js, portraits.js, scenes.js, units-modern.js, tests/scenario.test.js, tests/art.test.js, tests/atlas.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 나폴레옹의 반대편으로 웰링턴 편을 만든다.
- 내용: 전투 116개와 이야기 42개, 새 장수 235명, 초상화 247종, 배경 26종, 소개 247명, 웰링턴 전용 전투 그림과 깃발. 앞 열일곱 열전의 순서와 전투 자료는 main과 같은 것을 비교해 확인했다.
- 연대보기에서 워싱턴, 나폴레옹, 웰링턴이 같은 때라 좁은 휴대폰에서 넘쳤다. 사람이 몰린 세기만 길게 늘리고 이름 아래 빈 자리도 쓰게 고쳤다. 지도보기의 가장자리 단추는 지도를 밀 때마다 다음 이름으로 바뀐다(src/ui/atlas.js).
- 웰링턴이 직접 이끌지 않은 전투 72개는 실제로 간 장수가 이끈다.
- 소개는 위의 책들과 널리 알려진 역사 지식으로 썼다. 한 사람씩 원문을 다시 대조한 것은 아니므로 틀린 곳이 보이면 `data/bios/wellington.js`에서 고친다.
- 난이도: 추천 구성으로 자동 전투를 돌려 116개 모두 10~37번 진 뒤 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 프로그램은 0~7번 지고 모두 이겼고 74개는 첫 판에 이겼다. ‘해 질 녘의 아르가움’이 7번으로 가장 많다. 사람이 해 본 값은 아니다.
- 검증: `npm test` 146개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 웰링턴 편의 모든 이야기가 화면에 들어가고, 전투 116개를 이긴 뒤 다음 단계로 이어지며, 끝에 웰링턴을 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-23 Claude: 유비 편과 도감의 인물 소개

- 브랜치: `claude/liubei` (PR #23으로 main에 병합했고(92d6c72) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-liubei.js, data/battles/liubei/, data/stories/liubei/, data/bios.js, data/bios/, src/art/portraits-liubei.js, src/art/scenes-liubei.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, src/album.js, src/app.js, src/main.js, src/ui/album-screen.js, style.css, src/art/의 heroes.js, portraits.js, scenes.js, 함께 쓰는 도구를 내보낸 portraits-caocao.js, tests/album.test.js, tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 기존 열전 인물의 반대편으로 유비 편을 만든다. 도감에서 장수를 누르면 어떤 인물인지 보여 준다.
- 유비 편: 전투 75개와 이야기 37개, 새 장수 119명, 초상화 132종, 배경 9종, 유비 전용 전투 그림과 깃발. 앞 열여섯 열전의 순서와 전투 자료는 main과 같은 것을 비교해 확인했다.
- 유비가 직접 이끌지 않은 전투 37개는 실제로 간 장수가 이끈다.
- 도감: 모든 장수와 이름 있는 이야기 인물 1,654명의 소개를 넣었다. 이야기에만 나오는 사람(소하, 순욱, 클레오파트라 등)도 그 이야기를 읽으면 도감의 ‘이야기’ 칸에 실린다. 저장 `yeoljeon-album`에 읽은 이야기 목록(heard)이 더해졌고, 예전 저장은 그대로 읽는다.
- 소개는 앞 편들을 만들 때 찾은 자료와 널리 알려진 역사 지식으로 썼다. 한 사람씩 원문을 다시 대조한 것은 아니므로 틀린 곳이 보이면 `data/bios/`에서 고친다.
- 난이도: 추천 구성으로 자동 전투를 돌려 75개 모두 10~30번 진 뒤 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 프로그램은 0~8번 지고 모두 이겼고 57개는 첫 판에 이겼다. ‘여남의 채양’과 ‘부수의 네 장수’가 8번으로 가장 많다. 사람이 해 본 값은 아니다.
- 검증: `npm test` 145개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 유비 편의 모든 이야기가 화면에 들어가고, 일흔다섯 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 유비를 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견, 소개글 검토.

### 2026-12-23 Claude: 얻은 장수를 레벨 1부터, 끝낸 열전의 전투 골라 하기

- 브랜치: `claude/level-one` (PR #22로 main에 병합했고(6db7b54) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 바꾼 파일: src/collection.js, src/app.js, src/save.js, src/battle/muster.js, tests/scenario.test.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 열전을 끝내고 얻은 인물은 레벨 1부터 시작한다. 끝낸 열전에 다시 들어가면 그 레벨 1의 내 장수로 시작해 키운다.
- 내용: 끝냈을 때의 레벨 대신 레벨 1로 얻는다. 끝낸 열전에 ‘완료’와 도전 목표 달성 수를 표시하고 ‘전투 골라 하기’를 더했다. 전투 골라 하기와 ‘처음부터’ 모두 주인공이 내 장수로 싸우고 자란다. 규칙은 DEVELOPMENT_PLAN.md 4절에 있다.
- 이미 얻은 장수도 레벨 1로 바뀐다. 예전 저장 `yeoljeon-officers`는 지우지 않고 두며 새 저장은 `yeoljeon-mine`이다. 예전 판에서 내 장수를 데리고 하던 전투는 그 전투의 처음부터 다시 한다.
- 검증: `npm test` 142개 통과. Chromium 휴대폰 크기에서 예전 저장의 유방이 레벨 1로 바뀌고, 끝낸 유방 편의 전투를 골라 져도 이겨도 경험치가 내 장수에 쌓이며, 도중에 나갔다가 이어 하고, 본 저장은 바뀌지 않는 것을 확인했다. 완료 표시와 전투 목록은 휴대폰 세로·가로와 PC 크기에서 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인.

### 2026-12-23 Claude: 조지 워싱턴 편

- 브랜치: `claude/washington` (PR #21로 main에 병합했고(fbad3e8) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-washington.js, data/battles/washington/, data/stories/washington/, src/art/portraits-washington.js, src/art/scenes-washington.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/battles/army.js(배 병사), src/battle/rules.js(진영 여섯 개, 프리깃과 전열함), src/art/의 palette.js, heroes.js, ships.js, units-modern.js, index.js, portraits.js, scenes.js, 함께 쓰는 도구를 내보낸 portraits-napoleon.js·scenes-napoleon.js, src/ui/album-screen.js(배 병과 목록), src/ui/atlas.js와 style.css(지도에서 화면 밖 이름을 알려 주는 단추), tests/scenario.test.js, tests/art.test.js, tests/atlas.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 조지 워싱턴을 만든다. 기준은 앞 편과 같다.
- 내용: 전투 73개와 이야기 47개, 초상화 208종, 배경 25종, 워싱턴 전용 전투 그림과 깃발, 18세기 병사 그림, 새 배 두 가지. 앞 열다섯 열전의 순서와 전투 자료는 main과 같은 것을 비교해 확인했다. 도감에는 저절로 들어간다.
- 워싱턴이 가지 않은 전투 61개는 실제로 간 장수가 이끈다.
- 지도보기는 아메리카가 처음 들어와 휴대폰 폭에서는 한 화면에 다 담기지 않는다. 그래서 폭 480 아래에서는 화면 밖 이름을 가장자리 단추로 알려 주고, 시험의 기준도 ‘폭 296부터 모두 보인다’에서 ‘폭 480부터 모두 보이고, 그 아래는 단추가 알려 준다’로 바꾸었다.
- 노예제와 원주민 마을을 태운 일은 말로 전하고 전투로 만들지 않았다. 기준은 DEVELOPMENT_PLAN.md 5절에 있다.
- 난이도: 추천 구성으로 자동 전투를 돌려 73개 모두 10~30번 진 뒤 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 프로그램은 0~8번 지고 모두 이겼고 58개는 첫 판에 이겼다. 서배너가 8번으로 가장 많다. 사람이 해 본 값은 아니다.
- 출처: 어빙·마셜의 『워싱턴의 생애』, 피스크의 『미국 독립 혁명』 등 프로젝트 구텐베르크의 책. 각색한 것은 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 138개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 워싱턴 편의 모든 이야기가 화면에 들어가고, 일흔세 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 조지 워싱턴을 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 같은 크기들에서 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견.

### 2026-12-23 Claude: 오다 노부나가 편

- 브랜치: `claude/nobunaga` (PR #20으로 main에 병합했고(78c9a3a) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-nobunaga.js, data/battles/nobunaga/, data/stories/nobunaga/, src/art/portraits-nobunaga.js, src/art/scenes-nobunaga.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, src/battle/rules.js(진영 열 개, 철갑선), src/battle/state.js(자리마다 배를 정할 수 있게), src/art/의 palette.js, headgear.js, heroes.js, ships.js, units.js, index.js, portraits.js, scenes.js, src/ui/album-screen.js(배 병과 목록), src/ui/atlas.js(이름 배치), tests/scenario.test.js, tests/art.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 오다 노부나가를 만든다. 기준은 앞 편과 같다.
- 내용: 전투 70개와 이야기 50개, 초상화 171종, 배경 31종, 노부나가 전용 전투 그림과 깃발, 새 진영의 투구, 철갑선. 앞 열네 열전의 순서와 전투 자료는 main과 같은 것을 비교해 확인했다. 도감에는 저절로 들어간다.
- 노부나가가 가지 않은 전투 39개는 실제로 간 장수가 이끈다.
- 지도보기는 인물이 열다섯으로 늘어 이름 자리를 찾는 데 1~3초가 걸렸다. 이미 찾은 것보다 못한 차례는 바로 그만두고 계산을 가볍게 하여 0.4초 아래로 줄였다. 이름이 겹치지 않는 것은 그대로다.
- tests/scenario.test.js의 느린 시험 두 개를 고쳤다. ‘내 장수’ 시험은 한 명씩 대신 여러 명을 묶어 데려가지만 모든 장수를 모든 전투에서 한 번씩 확인하는 것은 같다.
- 학살은 말로 전하고, 사람이 죽는 모습을 그리거나 전투로 만들지 않았다. 기준은 DEVELOPMENT_PLAN.md 5절에 있다.
- 난이도: 추천 구성으로 자동 전투를 돌려 70개 모두 10~25번 진 뒤 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 프로그램은 0~15번 지고 모두 이겼고 31개는 첫 판에 이겼다. 다도산이 15번으로 가장 많다. 사람이 해 본 값은 아니다.
- 출처: 『신장공기』, 프로이스의 『일본사』와 선교사들의 편지, 『삼하물어』, 『다몬인 일기』 등. 각색한 것과 넣지 않은 이야기는 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 137개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 노부나가 편의 모든 이야기가 화면에 들어가고, 일흔 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 오다 노부나가를 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 같은 크기들에서 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견.

### 2026-12-23 Claude: 왕건 편

- 브랜치: `claude/wanggeon` (PR #19로 main에 병합했고(d6c075b) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-wanggeon.js, data/battles/wanggeon/, data/stories/wanggeon/, src/art/portraits-wanggeon.js, src/art/scenes-wanggeon.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, data/battles/army.js(배 병사), src/battle/rules.js(후백제와 신라, 누선과 쾌선), src/art/의 palette.js, headgear.js, heroes.js, ships.js, index.js, portraits.js, scenes.js, 함께 쓰는 도구를 내보낸 portraits-tang.js·portraits-goryeo.js·scenes-tang.js·scenes-steppe.js, src/ui/album-screen.js(배 병과 목록, 소속), tests/album.test.js, tests/scenario.test.js, tests/art.test.js, tests/battle.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 왕건을 만든다. 기준은 앞 편과 같다.
- 내용: 전투 41개와 이야기 39개, 장수 95명, 초상화 115종, 배경 34종, 왕건 전용 전투 그림과 깃발, 후백제 투구, 새 배 두 가지. 앞 열세 열전의 순서와 전투 자료는 main과 같은 것을 비교해 확인했다. 도감에는 저절로 들어간다.
- 왕건이 가지 않은 전투 열다섯은 실제로 간 장수가 이끈다. 주인공이 나오지 않는 전투가 있는 열전은 처음이다.
- 도감의 소속은 처음 만난 전투가 아니라 가장 나중에 만난 전투의 편 이름을 따르게 했다. 왕건이 끝까지 궁예군으로 나오던 것을 고쳤고, 유방(패공군→한)과 이세민(수→당)도 함께 바뀐다.
- 난이도: 추천 구성으로 자동 전투를 돌려 41개 모두 10~24번 진 뒤 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 프로그램은 0~12번 지고 이겼고 22개는 첫 판에 이겼다. 웅주와 강주 바다가 12번으로 가장 많다. 사람이 해 본 값은 아니다.
- 출처: 『고려사』, 『삼국사기』, 『삼국유사』(위키문헌). 각색한 싸움과 넣지 않은 이야기는 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 136개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 왕건 편의 모든 이야기가 화면에 들어가고, 마흔한 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 왕건을 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감도 같은 크기들에서 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견.

### 2026-12-23 Claude: 잔 다르크 편

- 브랜치: `claude/jeanne` (PR #18로 main에 병합했고(cc0c662) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-jeanne.js, data/battles/jeanne/, data/stories/jeanne/, src/art/portraits-jeanne.js, src/art/scenes-jeanne.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, src/battle/rules.js(진영 세 개), src/art/의 palette.js, headgear.js, units.js, heroes.js, portraits.js, portraits-saladin.js(함께 쓰는 도구 내보내기), scenes.js, src/ui/atlas.js(이름표 자리), tests/scenario.test.js, tests/art.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 잔 다르크를 만든다. 기준은 앞 편과 같다.
- 내용: 전투 24개와 이야기 33개, 장수 67명, 초상화 84종, 배경 30종, 잔 다르크 전용 전투 그림과 깃발, 세 진영의 투구와 수도사 모습. 앞 열두 열전의 순서와 전투 자료는 main과 같은 것을 비교해 확인했다. 도감에는 저절로 들어간다.
- 지도보기는 유럽에 이름이 늘어 300픽셀 안팎의 좁은 지도에서 이름이 겹쳤다. 겹치지 않는 자리가 없으면 먼저 선이 엇갈리게 놓게 했다. 너비 260~940에서 겹침이 없는 것을 확인했다.
- 난이도: 추천 구성으로 자동 전투를 돌려 24개 모두 12~31번 진 뒤 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 프로그램은 0~7번 지고 이겼고, 파테의 울타리만 13번 졌다. 사람이 해 본 값은 아니다.
- 출처: 재판 기록과 복권 재판 증언(머레이 영어판), 카니의 연대기, 아나톨 프랑스의 『잔 다르크의 생애』. 각색한 싸움과 질 드 레를 뺀 까닭은 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 134개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 잔 다르크 편의 모든 이야기가 화면에 들어가고, 스물네 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 잔 다르크를 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감은 360×640, 844×390, 1280×800에서 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견.

### 2026-12-23 Claude: 서양과 이슬람의 성 그림

- 브랜치: `claude/saladin` (살라딘 편과 함께 PR #17로 main에 병합했고(1325579) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: src/art/castles.js
- 바꾼 파일: src/art/(terrain.js, pixels.js, palette.js, index.js), src/battle/state.js, data/battles/army.js(`built`), data/battles/의 napoleon/kit.js, saladin/kit.js, saladin/egypt.js, genghis/empires.js, data/의 scenario-hannibal.js, scenario-alexander.js, scenario-caesar.js, scenario-napoleon.js, tests/art.test.js, sw.js, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 서양 성과 이슬람 성을 따로 그린다.
- 내용: 성을 짓는 방식 셋(유럽, 그리스·로마, 이슬람)을 더하고 전투마다 정했다. 맵과 규칙, 난이도는 바꾸지 않았다. 동아시아 성 그림은 그대로다. 하던 전투를 저장해 둔 사람도 이어 하면 새 그림이 나온다.
- 검증: `npm test` 133개 통과. 동아시아 성 그림 256가지와 앞 열한 열전의 순서와 전투 자료가 main과 같은 것을 비교해 확인했다(`build`만 더해짐). Chromium에서 휴대폰 세로·가로와 PC 크기로 살라딘, 카이사르, 나폴레옹 편의 전투를 열어 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 갈리아, 페르시아, 인도도 그리스·로마 그림을 함께 쓴다.

### 2026-12-23 Claude: 살라딘 편

- 브랜치: `claude/saladin` (PR #17로 main에 병합했고(1325579) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: data/scenario-saladin.js, data/battles/saladin/, data/stories/saladin/, src/art/portraits-saladin.js, src/art/scenes-saladin.js
- 바꾼 파일: data/officers.js, data/people.js, data/chronicles.js, src/battle/rules.js(진영 여섯 개), src/art/의 palette.js, headgear.js, units.js, heroes.js, portraits.js, scenes.js, src/ui/atlas.js(이름표 자리를 더 여러 번 찾기), src/battle/muster.js(고른 장수 자료만 만들기), tests/scenario.test.js, sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 살라딘을 만든다. 기준은 앞 편과 같다.
- 내용: 전투 52개와 이야기 35개, 장수 83명, 초상화 91종, 배경 35종, 살라딘 전용 전투 그림과 깃발, 새 진영의 터번과 투구. 앞 열한 열전의 전투 자료와 난이도는 그대로다. 도감에는 저절로 들어간다.
- 장수가 849명으로 늘어 ‘내 장수를 모든 전투에 데려가 보는’ 시험이 3분 가까이 걸렸다. 전투를 시작할 때 고른 장수 자료만 만들게 하여 줄였다. 하는 일과 검사 항목은 그대로다.
- 난이도: 추천 구성으로 자동 전투를 돌려 52개 모두 10~29번 진 뒤 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 프로그램은 0~7번 지고 이겼다. 사람이 해 본 값은 아니다.
- 출처: 이븐 샤다드의 살라딘 전기와 이븐 알아시르의 『완전한 역사』 아랍어 원문, 노게이트의 『사자심왕 리처드』. 자세한 기준과 확인하지 못한 이야기는 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 131개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 살라딘 편의 모든 이야기가 화면에 들어가고, 쉰두 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 살라딘을 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기, 도감은 360×640, 844×390, 1280×800에서 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견.

### 2026-12-23 Claude: 이세민 편과 장수 도감

- 브랜치: `claude/lishimin` (PR #16으로 main에 병합했고(1d637df) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 새 파일: src/album.js, src/ui/album-screen.js, tests/album.test.js (도감), data/scenario-lishimin.js, data/battles/lishimin/, data/stories/lishimin/, src/art/portraits-tang.js, src/art/scenes-tang.js (이세민 편)
- 바꾼 파일: 도감은 src/app.js, src/main.js, src/ui/battle-screen.js, index.html, style.css. 이세민 편은 data/officers.js, data/people.js, data/chronicles.js, src/battle/rules.js(진영 열 개), src/art/의 palette.js, headgear.js, units.js, heroes.js, portraits.js, scenes.js, src/ui/atlas.js(이름표 자리 찾기), tests/scenario.test.js. 함께 sw.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 이세민을 만든다. 도감을 만들어 내 장수의 상세 정보를 보여 주고, 우리 편으로 써 봤거나 적으로 만난 장수는 회색으로 하되 상세 정보를 볼 수 있게 하며 어떻게 만났는지 표시한다.
- 내용: 전투 41개와 이야기 35개, 장수 88명, 초상화 98종, 배경 34종, 이세민 전용 전투 그림과 깃발. 도감은 전투를 시작할 때 만난 장수를 적어 두고, 예전 저장에서는 지나온 전투로 찾아 채운다. 앞 열 열전의 전투 자료와 난이도는 그대로다.
- 지도보기는 중국에 이름이 넷이 되어 좁은 화면에서 이름이 겹쳤다. 이름표를 더 멀리까지 놓아 보고, 겹치는 것이 남으면 더 여러 번 해 보게 했다.
- 난이도: 추천 구성으로 자동 전투를 돌려 41개 모두 10~25번 진 뒤 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 프로그램은 0~10번 지고 이겼다. 사람이 해 본 값은 아니다.
- 출처: 『구당서』, 『자치통감』, 『수당가화』, 『삼국사기』 원문을 위키문헌에서 찾아 옮겼다. 자세한 기준은 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 130개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 이세민 편의 모든 이야기가 화면에 들어가고, 마흔한 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 이세민을 얻는 것을 확인했다(전투 연결을 보려고 레벨을 높여 돌렸다). 지도보기와 연대보기는 360×640, 844×390, 1280×800에서 열한 사람의 이름을 모두 눌러 보았고, 도감은 같은 크기에서 넘침이 없는지와 상세 정보가 뜨는지 보았다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 나폴레옹 편과 총병·포병, 열전을 고르는 세 가지 보기

- 브랜치: `claude/napoleon` (PR #15로 main에 병합했고(3e85a86) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: data/(scenario-napoleon.js, battles/napoleon/, battles/army.js, stories/napoleon/, chronicles.js, officers.js, people.js, world.js), src/ui/atlas.js, src/app.js, src/main.js, index.html, style.css, src/art/(portraits-napoleon.js, scenes-napoleon.js, units-modern.js, units.js, heroes.js, index.js, palette.js, portraits.js, scenes.js), src/battle/(rules.js, muster.js), sw.js, tests/(atlas.test.js, battle.test.js, scenario.test.js), README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md
- 사용자 요청: 다음 열전으로 나폴레옹을 만든다. 기록된 전투를 되도록 모두 넣고 난이도 기준은 앞 편과 같다. 열전을 고르는 화면에 목록보기, 지도보기, 연대보기 버튼을 두고, 지도와 연대표에는 이름만 놓아 누르면 자세한 내용이 나오게 한다.
- 내용: 전투 90개와 이야기 41개, 초상화 195종, 배경 43종, 진영 열하나, 새 병과 총병과 포병, 나폴레옹 전용 전투 그림, 세계지도와 연대표. 앞 아홉 열전의 전투 자료와 난이도는 그대로다.
- Claude 제안: 장면과 전투 구성, 새 병과와 수치, 생김새(DEVELOPMENT_PLAN.md 4절, 5절, 7절). 이름난 말 가운데 찾아본 책에 없는 것은 각색이라고 적었다.
- 난이도: 추천 구성의 자동 전투는 전투마다 10~25번 지고 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 가상 플레이어는 앞 전투까지 키운 장수로 0~11번 지고 이겼다. 사람이 해 본 난이도는 아직 모른다.
- 검증: `npm test` 124개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 모든 이야기가 화면에 들어가고, 아흔 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 나폴레옹을 얻는 것을 확인했다. 지도보기와 연대보기는 360×640, 844×390, 1280×800에서 열 사람의 이름을 모두 눌러 보고 보던 방식으로 돌아오는 것까지 확인했다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 조조 편

- 브랜치: `claude/caocao` (PR #14로 main에 병합했고(2d9c401) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: data/(scenario-caocao.js, battles/caocao/, stories/caocao/, chronicles.js, officers.js, people.js), src/art/(portraits-caocao.js, scenes-caocao.js, portraits.js, portraits-goryeo.js, portraits-chuhan.js, scenes.js, scenes-goryeo.js, heroes.js, headgear.js, palette.js), src/battle/rules.js, sw.js, tests/scenario.test.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md
- 사용자 요청: 다음 열전으로 조조를 만든다. 기록된 전투를 되도록 모두 넣고 난이도 기준은 앞 편과 같다.
- 내용: 전투 54개와 이야기 39개, 초상화 129종, 배경 37종, 진영 열(조조, 황건, 동탁, 군벌, 여포, 원소, 유비, 손권, 오환, 관서), 조조 전용 전투 그림. 앞 여덟 열전의 전투 자료와 난이도는 그대로다.
- Claude 제안: 장면과 전투 구성, 병과, 생김새(DEVELOPMENT_PLAN.md 5절과 7절). 정사 『삼국지』를 따르고 『삼국지연의』의 일화는 연의라고 밝혔다.
- 난이도: 추천 구성의 자동 전투는 전투마다 10~25번 지고 이긴다. 맞출 때 가장 많이 데려가는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 가상 플레이어는 0~12번 지고 이겼고, 복양의 흑산 도적만 15번 졌다. 사람이 해 본 난이도는 아직 모른다.
- 검증: `npm test` 118개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기를 번갈아 쓰며 모든 이야기가 화면에 들어가고, 쉰네 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 조조를 얻는 것을 확인했다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 이성계 편과 열전 목록 설명

- 브랜치: `claude/yi-seonggye` (PR #13으로 main에 병합했고(bf168e8) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: data/(scenario-yiseonggye.js, battles/yiseonggye/, stories/yiseonggye/, chronicles.js, officers.js, people.js), src/art/(portraits-goryeo.js, scenes-goryeo.js, portraits.js, portraits-joseon.js, portraits-mongol.js, scenes.js, heroes.js, headgear.js, palette.js, units.js), src/battle/rules.js, src/app.js, src/ui/choices.js, style.css, sw.js, tests/scenario.test.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md
- 사용자 요청: 다음 열전으로 이성계를 만든다. 열전을 고를 때 이름 옆에 연도, 시대, 배경, 간단한 인물 설명을 보여 준다.
- 내용: 전투 35개와 이야기 33개, 초상화 75종, 배경 16종, 진영 다섯(고려, 원, 홍건적, 왜구, 우왕 편), 이성계 전용 전투 그림. 열전 여덟 편에 모두 설명을 붙였다. 앞 일곱 열전의 전투 자료와 난이도는 그대로다.
- Claude 제안: 장면과 전투 구성, 병과(이성계는 궁기병), 생김새, 목록의 문구(DEVELOPMENT_PLAN.md 5절과 7절)
- 난이도: 추천 구성의 자동 전투는 전투마다 10~30번 지고 이긴다. 맞출 때 고를 수 있는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 가상 플레이어는 0~13번 지고 이겼다. 사람이 해 본 난이도는 아직 모른다.
- 검증: `npm test` 117개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기로 모든 이야기가 화면에 들어가고, 서른다섯 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 이성계를 얻는 것을 확인했다. 열전 목록은 360×640, 390×780, 844×390, 1280×800에서 확인했다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 카이사르 편

- 브랜치: `claude/caesar` (PR #12로 main에 병합했고(aff5c35) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: data/(scenario-caesar.js, battles/caesar/, stories/caesar/, chronicles.js, officers.js, people.js), src/art/(portraits-caesar.js, scenes-rome.js, portraits.js, scenes.js, scenes-hellas.js, heroes.js, headgear.js, palette.js, units.js), src/battle/rules.js, sw.js, tests/scenario.test.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md
- 사용자 요청: 다음 열전으로 카이사르를 만든다. 기록된 전투를 되도록 모두 넣고 난이도 기준은 앞 편과 같다.
- 내용: 전투 42개와 이야기 64개, 초상화 114종, 배경 21종, 진영 셋(갈리아, 폼페이우스 편, 이집트), 카이사르 전용 전투 그림. 앞 여섯 열전의 전투 자료와 난이도는 그대로다.
- Claude 제안: 장면과 전투 구성, 병과, 생김새(DEVELOPMENT_PLAN.md 5절과 7절)
- 난이도: 추천 구성의 자동 전투는 전투마다 10~29번 지고 이긴다. 맞출 때 고를 수 있는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 가상 플레이어는 대부분 0~12번 지고 이겼다. 파로스 둑길만 흉내 방식에 따라 2~15번으로 갈렸다. 사람이 해 본 난이도는 아직 모른다.
- 검증: `npm test` 116개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기로 모든 이야기가 화면에 들어가고, 마흔두 전투를 이긴 뒤 다음 단계로 이어지며, 끝에 카이사르를 얻는 것을 확인했다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 지배 영역(zone of control)과 난이도 다시 맞추기

- 브랜치: `claude/zone-of-control` (PR #11로 main에 병합했고(af4ad4e) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: src/battle/movement.js, data/(scenario*.js, battles/army.js, battles/feng.js, battles/yisunsin/, battles/genghis/), tests/(battle, scenario), README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md
- 사용자 요청: 적 옆 칸에서 멈추는 규칙을 아군과 적 모두에게 넣고, 전투 160개의 난이도를 다시 맞춘다.
- 내용: 적의 상하좌우 옆 칸에 들어서면 그 턴에는 더 나아가지 못한다. 알렉산드로스 편도 다른 편처럼 순서표의 `at()`에서 레벨을 정하게 했다.
- 고친 실수: 이순신 편과 칭기즈 칸 편의 새 전투 12개에서 `weaken`에 남는 비율 대신 줄어드는 비율을 적어, PR #10으로 배포한 판에서 적 일부가 너무 약해졌다. 다시 생기지 않게 시험을 넣었다.
- 함께 바꾼 전투: 시전부락은 여덟째 턴에 추장이 나오게 했고(40턴 넘게 끝나지 않는 판이 있었다), 두 번째 당항포는 어영담이 퇴각해도 지지 않게 했다(새 규칙에서 첫 턴에 끝나 버렸다).
- 난이도: 추천 구성의 자동 전투는 전투마다 10~33번 지고 이긴다. 맞출 때 고를 수 있는 모든 구성이 10번 이상 지는 것을 확인했다. 직접 조작을 흉내 낸 가상 플레이어를 전투 32개에 견줘 보니 가운데값으로 예닐곱 번 지고 이겼고, 앞 판보다 한두 번 늘었다. 사람이 해 본 난이도는 아직 모른다.
- 검증: `npm test` 115개 통과. Chromium에서 160개 전투를 이긴 뒤 다음 단계로 이어지는 것과, 적 사이의 빈 칸 뒤로는 이동할 칸이 나오지 않는 것을 확인했다. 실제 휴대폰에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 행동 메뉴를 빈 곳에 띄우기

- 브랜치: `claude/alexander` (PR #10으로 main에 병합했고(53b0488) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: src/ui/command.js, tests/command.test.js(새 파일), README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md
- 사용자 요청: 해 본 사람의 의견을 반영한다. 메뉴가 바로 앞의 칸을 가려 한 칸 앞으로 가기 어렵고, 적이 가려질 때도 있다.
- 내용: 부대의 네 옆에서만 고르던 자리를 화면 전체에서 찾는다. 바로 앞의 칸과 공격할 수 있는 적을 가장 먼저 비워 둔다.
- 검증: 자리 고르기 시험 3개. Chromium에서 360×780, 360×640, 844×390, 1280×800 크기와 50%·100% 배율로 확인했다. 실제 휴대폰에서는 아직 모른다.

### 2026-12-22 Claude: 앞 다섯 열전의 전투 늘리기

- 브랜치: `claude/alexander` (PR #10으로 main에 병합했고(53b0488) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: data/(battles/liubang/(rise, war, empire), battles/xiangyu/more, battles/hannibal/(young, italy, exile), battles/yisunsin/(north, imjin, later), battles/genghis/(tribes, empires) 새 파일, battles/army.js, stories/, scenario.js와 scenario-*.js, officers.js, people.js), src/art/(portraits-chuhan.js, portraits-rome.js 새 파일, portraits-joseon.js, portraits-mongol.js, 나머지는 등록), sw.js, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md
- 사용자 요청: 앞에 만든 열전도 전투 챕터를 최대한 늘리고, 기록된 전투는 모두 넣는다.
- 내용: 새 전투 90개(유방 17, 항우 11, 한니발 25, 이순신 17, 칭기즈 칸 20). 다섯 편은 모두 130개, 알렉산드로스 편까지 160개다. 긴 이야기는 전투 사이로 나누고 모자란 이야기를 더했다.
- 저장: 이미 배포한 단계의 id는 그대로라 하던 저장을 이어서 할 수 있다. 다만 앞쪽에 전투가 늘어 뒤쪽 전투의 적 레벨이 전보다 많이 높다. 뒤쪽까지 진행한 저장은 전투에 정한 레벨까지 장수를 올려 준다.
- Claude 제안: 어떤 전투를 넣고 뺄지, 묶은 전투, 구성과 목표(DEVELOPMENT_PLAN.md 5절)
- 원문 대조: 위키문헌의 『사기』, 『이충무공전서』, 『원조비사』, 『원사』, 『신원사』와 영어로 옮긴 폴리비오스, 리비우스, 네포스. 각색한 부분은 전투 파일의 주석에 있다.
- 난이도: 추천 구성의 자동 전투는 전투마다 10번 이상 지고 이긴다. 맞출 때 고를 수 있는 모든 구성이 10번 이상 지는 것을 확인했다. 장수와 적의 레벨은 편마다 끝으로 갈수록 100을 넘기도 한다. 사람이 해 본 난이도는 아직 모른다.
- 검증: `npm test` 113개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기로 다섯 편의 130개 전투를 이긴 뒤 다음 이야기로 이어지고, 이야기가 화면에 들어가며, 끝에 주인공을 얻는 것을 확인했다. 실제 기기에서는 아직 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 알렉산드로스 편, 창병과 지중해의 배

- 브랜치: `claude/alexander` (PR #10으로 main에 병합했고(53b0488) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: data/(battles/alexander/, battles/army.js, stories/alexander/, scenario-alexander.js 새 파일, chronicles.js, officers.js, people.js), src/battle/(rules.js, state.js), src/ui/muster-screen.js, src/art/(portraits-alexander.js, scenes-hellas.js, headgear.js 새 파일, 나머지 그림 파일), sw.js, tests/(art, battle, scenario), README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 알렉산드로스를 만든다. 앞 열전까지 전투 챕터를 최대한 늘리고, 기록된 전투는 모두 넣는다.
- 내용: 전투 30개와 이야기 51개, 초상화 79종, 배경 37종, 창병 병과, 삼단노선과 오단노선, 진영마다 다른 투구, 알렉산드로스 전용 전투 그림. 앞 다섯 열전의 전투 자료와 난이도는 그대로다.
- Claude 제안: 장면과 전투 구성, 창병과 배의 규칙(DEVELOPMENT_PLAN.md 4절), 알렉산드로스의 생김새(7절)
- 원문 대조: 아리아노스와 플루타르코스의 영어 번역. 각색한 부분은 DEVELOPMENT_PLAN.md 5절과 전투 파일의 주석에 있다.
- 난이도: 추천 구성의 자동 전투는 전투마다 10~41번 지고 이긴다. 맞출 때 고를 수 있는 모든 구성이 10번 이상 지는 것을 확인했다. 전투가 많아 끝의 레벨은 100쯤이다. 사람이 해 본 난이도는 아직 모른다.
- 검증: `npm test` 110개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기로 모든 이야기가 화면에 들어가고, 서른 전투를 이긴 뒤 다음 이야기로 이어지며, 끝에 알렉산드로스를 얻는 것을 확인했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 칭기즈 칸 편과 궁기병

- 브랜치: `claude/genghis-khan` (PR #9로 main에 병합했고(88ade63) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: data/(battles/genghis/, stories/genghis/, scenario-genghis.js 새 파일, chronicles.js, officers.js, people.js), src/battle/(rules.js, muster.js, state.js), src/art/(portraits-mongol.js, scene-parts.js, scenes-steppe.js 새 파일, 나머지 그림 파일), sw.js, tests/(art, battle, scenario), README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 칭기즈 칸을 만든다.
- 내용: 전투 8개와 이야기 24개, 초상화 36종, 배경 14종, 모래 맵, 궁기병 병과, 칭기즈 칸 전용 전투 그림. 앞 네 열전의 전투 자료와 난이도는 그대로다.
- Claude 제안: 장면과 전투 구성, 궁기병 규칙(DEVELOPMENT_PLAN.md 4절), 칭기즈 칸의 생김새(7절)
- 원문 대조: 위키문헌의 『원조비사』, 『원사』, 『신원사』, 『장춘진인서유기』, 『몽달비록』, 『성무친정록』. 각색한 부분과 기록이 다른 곳은 DEVELOPMENT_PLAN.md 5절에 있다.
- 난이도: 추천 구성의 자동 전투는 전투마다 10~25번 지고 이긴다. 고를 수 있는 모든 구성이 10번 이상 진다. 직접 조작을 흉내 내면 0~12번 지고 이긴다. 사람이 해 본 난이도는 아직 모른다.
- 검증: `npm test` 107개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기로 모든 이야기가 화면에 들어가고, 여덟 전투를 이긴 뒤 다음 이야기로 이어지며, 끝에 칭기즈 칸을 얻는 것을 확인했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 캐릭터를 눌러 행동하기, 버튼이 안 보이는 버그

- 브랜치: `claude/tap-actions` (PR #9로 main에 병합했다)
- 변경 파일: src/(viewport.js, battle/approach.js, ui/command.js 새 파일, main.js, ui/battle-screen.js, render/map-view.js), index.html, style.css, sw.js, data/battles/feng.js(조작 안내), tests/(battle, pwa), README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 설치한 앱의 전투 화면에 “행동을 고르세요”만 나오고 버튼이 없다. 캐릭터를 누르면 행동과 대기가 뜨고, 공격할 수 있는 상대를 눌러 공격하게 한다.
- 원인: 사진을 재 보니 화면이 상태 표시줄 높이(약 42픽셀)만큼 아래로 넘쳐 버튼 줄이 잘렸다. 설치한 앱에서 브라우저가 알려 준 화면 높이가 실제로 보이는 높이보다 길었던 것으로 보인다.
- 내용: 높이가 화면 전체와 같게 나오면 상태 표시줄 몫을 빼고, 버튼 줄을 안내문 위로 올렸다. 부대 옆 행동 메뉴, 붉은 적 표시, 적을 눌러 다가가 공격하기를 넣었다. 규칙, 난이도, 저장은 그대로다.
- 검증: `npm test` 99개 통과. Chromium에서 411×960(설치한 앱처럼), 360×640, 844×390, 1280×800 크기로 부대 고르기, 이동, 대기, 적을 눌러 다가가기, 한 번 더 눌러 공격하기를 확인했다. 실제 휴대폰에서는 확인하지 않았다.
- 남은 일: 버튼이 보이는지 사용자의 휴대폰에서 확인

### 2026-12-22 Claude: 이순신 편, 바다 전투, 주인공 전용 모습

- 브랜치: `claude/yi-sunsin` (PR #8로 main에 병합했고(da83c66) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: data/(battles/yisunsin/, stories/yisunsin/, scenario-yisunsin.js, chronicles.js, officers.js, people.js), src/battle/(rules.js, state.js, events.js), src/ui/muster-screen.js, src/art/(ships.js, heroes.js, unit-parts.js, portraits-joseon.js 새 파일, units.js, scenes.js, terrain.js, portraits.js, palette.js, index.js), sw.js, tests/(art, battle, scenario), README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 다음 열전으로 이순신을 만든다. 열전 주인공은 병종이 같아도 전투 캐릭터가 달라 보이게 하고 앞 열전에도 반영한다.
- 내용: 전투 8개(땅 1, 바다 7)와 이야기 22개, 초상화 34종, 배경 9종, 배 그림. 유방·항우·한니발·이순신의 전투 그림을 땅과 배 모두 따로 그렸다. 앞 세 열전은 이 그림만 바뀌고 능력치, 전투 자료, 난이도, 저장은 그대로다.
- Claude 제안: 장면과 전투 구성, 바다 전투와 배의 규칙(DEVELOPMENT_PLAN.md 4절), 주인공의 생김새(7절)
- 원문 대조: 위키문헌 『이충무공전서』와 대조했다. 각색한 부분은 DEVELOPMENT_PLAN.md 5절에 있다.
- 난이도: 추천 구성의 자동 전투는 전투마다 14~23번 지고 이긴다. 고를 수 있는 모든 구성이 10번 이상 진다. 직접 조작을 흉내 내면 0~7번 지고 이긴다. 사람이 해 본 난이도는 아직 모른다.
- 검증: `npm test` 97개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기로 출전 화면, 자동 전투, 도중에 다시 열기, 다른 열전의 장수를 배에 태우기를 확인했다. 모든 이야기가 화면에 들어가고, 여덟 전투를 이긴 뒤 다음 이야기로 이어지며, 끝에 이순신을 얻는 것도 확인했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 새로고침 버튼과 새 판 알림

- 브랜치: `claude/refresh-button` (PR #7로 main에 병합했고(7297c2f) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: src/(update.js 새 파일, app.js, main.js), style.css, sw.js, tests/pwa.test.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 설치형이라 업데이트되면 새로고침할 버튼이 있어야 한다.
- 내용: 처음 화면과 메뉴에 ‘새로고침’을 두었다. 새 판이 나오면 ‘새 판으로 바꾸기’로 바뀌고 메뉴 버튼에 점이 생긴다. 저절로 새로고침하지는 않는다. 저장할 수 없는 브라우저에서는 한 번 더 묻는다.
- 검증: `npm test` 88개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기로, 전투 중에 새 판을 올려 알림, 바꾸기, 진행 이어 하기, 인터넷이 끊긴 채 누르기를 확인했다.
- 남은 일: 실제로 설치한 앱에서 확인

### 2026-12-22 Claude: 난이도 올리기

- 브랜치: `claude/harder-battles` (PR #6으로 main에 병합했고(78e4f37) 공개 주소의 파일이 main과 같은 것을 확인했다)
- 변경 파일: data/battles/의 모든 전투(sample.js 제외), src/battle/(growth.js, combat.js, rules.js, muster.js), src/ai/decide.js, src/ui/(battle-screen.js, muster-screen.js), src/app.js, src/collection.js, tests/(difficulty.test.js 새 파일, scenario.test.js, ai.test.js), README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 자동 전투로 다 이기면 안 된다. 져도 남는 경험치로 레벨을 올리며 이겨 나가게 한다. 자동 전투로만 돌리면 10번 넘게 해야 이기고, 직접 조작하는 사람은 덜 지고 이긴다. 경험치는 똑같이 준다. 이름 없는 아군 부대는 뺀다.
- Claude 제안: 적 레벨과 경험치 수치, 레벨 차이에 따른 피해 배율, 자동 전투를 단순하게 싸우게 한 것, 하한 레벨, 탈출 전투의 길목을 지키는 적, 결과 창의 경험치와 출전 화면의 적 레벨. 자세한 규칙은 DEVELOPMENT_PLAN.md 4절에 있다.
- 달라진 것: 이름 없는 아군 부대가 맡던 알프스의 도전은 장수 전원 생존으로 바꿨다. 이름 없는 코끼리 부대도 없어졌고 코끼리는 수루스만 남았다. 자마에서 코끼리가 놀라는 일은 이야기로만 나온다.
- 측정: 추천 구성의 자동 전투는 전투마다 10~25번 지고 이긴다. 고를 수 있는 모든 구성이 10번 이상 진다. 한 부대씩 여러 수를 두어 보고 고르는 가상 플레이어(직접 조작 흉내)는 0~8번 지고 이긴다. 사람이 해 본 난이도는 아직 모른다.
- 난이도를 다시 맞추는 도구는 저장소에 넣지 않았다. 전투 자료나 규칙을 바꾸면 `tests/difficulty.test.js`가 추천 구성이 너무 쉽거나 이길 수 없게 된 것을 알려 준다.
- 예전 저장: 진행과 레벨은 이어진다. 전투 도중의 저장은 출전 화면부터 다시 한다. 이미 얻은 주인공의 레벨은 바뀌지 않는다.
- 검증: `npm test` 87개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기로 일곱 전투의 첫 패배와 경험치 저장을, 풍읍·요관·옹구·알프스에서 마지막 패배 뒤 다시 해서 이기는 것까지 확인했다.
- 남은 일: 실제 휴대폰 확인, 사람이 느끼는 난이도
- 확정: 다른 열전에서 얻은 주인공은 레벨을 낮추지 않고 그대로 데려간다. 초반 전투가 쉬워지는 것은 받아들인다.

### 2026-12-22 Claude: 한니발 편과 코끼리

- 변경 파일: data/(battles/hannibal/, stories/hannibal/, scenario-hannibal.js, chronicles.js, officers.js, people.js, stories/lines.js), src/battle/(rules.js, combat.js, events.js, state.js), src/art/(portraits-west.js, portrait-parts.js, portraits.js, units.js, scenes.js, palette.js, terrain.js, index.js), src/render/map-view.js, sw.js, tests/, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 한니발 편을 만든다. 장면과 전투의 구성, 코끼리 병과, 밤과 안개 맵은 Claude 제안이다. 구성은 DEVELOPMENT_PLAN.md 5절에 있다.
- 내용: 전투 8개와 이야기 17개. 새 초상화 28종, 배경 7종, 진영 3개(카르타고, 로마, 부족)를 그렸다. 코끼리는 상성과 지형 규칙에 넣었다. 전투 사건은 진영 전체 말고 정해 준 부대에만 일어나게도 할 수 있다.
- 초상화 파일을 셋으로 나눴다. 유방 편과 항우 편의 그림, 전투 자료, 저장은 바꾸지 않았다.
- 원전 대조: 폴리비오스와 리비우스 등의 번역본과 대조했다. 각색한 부분은 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 84개 통과. 한니발 편의 모든 출전 구성이 자동 전투로 이기고, 추천 구성은 도전 목표도 이룬다. 유방 편과 항우 편은 모든 구성의 자동 전투 결과가 main과 똑같다. Chromium에서 휴대폰 세로·가로와 PC 크기로 전투 8개를 자동 전투로 이어서 끝내고, 이야기와 출전 화면, 도중에 다시 열기, 한니발 얻기를 확인했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 난이도 참고: 아군 행동의 20%를 아무렇게나 움직이면 승률이 가장 많은 인원으로 93% 이상, 가장 적은 인원으로 75~100%다. 자마의 도전(장수 전원 생존)은 자동 전투로는 절반쯤만 이룬다. 사람이 해 본 난이도는 아직 모른다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 항우 편, 내 장수, 책략가와 치료사

- 변경 파일: data/(battles/xiangyu/, stories/xiangyu/, scenario-xiangyu.js, chronicles.js, officers.js, people.js, battles/baideng.js, battles/chencang.js), src/(collection.js, app.js, main.js), src/ui/(officer-card.js, muster-screen.js, battle-screen.js), src/battle/(rules.js, combat.js, muster.js, actions.js, state.js), src/ai/decide.js, src/art/, src/render/map-view.js, index.html, style.css, sw.js, tests/, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 사용자 요청: 항우 편을 만든다. 열전을 끝내면 그 주인공을 최종 레벨로 얻어 모든 열전에서 쓴다(처음에는 그 열전의 장수 모두였다가, 너무 많아질 것 같다는 의견에 따라 주인공만으로 바꿨다). 전투에 져도 경험치가 남는다. 책략 위주의 병과와 치료하는 병과를 더한다.
- Claude 제안: 항우 편의 장면과 전투 구성, 병과의 이름과 수치, 장량·진평·범증을 책략가로, 노관·항백을 치료사로 바꾼 것. 세부 규칙은 DEVELOPMENT_PLAN.md 4절과 5절에 있다.
- 유방 편에서 달라진 것: 위 네 사람(장량, 진평, 노관, 항백)의 병과가 바뀌었다. 진창의 장한과 궁병 한 부대의 레벨을 1씩, 보병 한 부대와 궁병 한 부대의 레벨도 1씩 낮췄다. 백등산의 추천 순서에서 장량을 역상 앞으로 옮겼다. 자동 전투에서 퇴각하면 지는 장수가 더 조심한다.
- 예전 저장: 진행과 레벨은 이어진다. 이미 유방 편을 끝냈으면 새 판을 열 때 유방을 얻는다. 장수 레벨 기록이 없는 아주 오래된 저장도 열린다. 전투 도중의 저장은 추천 구성 기준으로 풍읍과 회추만 이어지고, 병과나 레벨이 바뀐 장수와 적이 있는 전투는 출전 장수를 고르는 데서 다시 시작한다.
- 원문 대조: 위키문헌 『사기』와 대조했다. 각색한 부분은 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 78개 통과. 두 열전의 모든 출전 구성을 자동 전투로 돌려, 이어서 하는 경우 진창에서 5명으로 나가는 20가지 가운데 1가지를 빼고 모두 이겼다. 추천 구성은 16개 전투를 모두 이기고 도전 목표도 이룬다. Chromium에서 휴대폰 세로·가로와 PC 크기로 두 열전의 자동 전투 진행, 유방 편 전투의 직접 조작, 장수 얻기와 다른 열전에 데려가기, 진 뒤에 경험치가 남는 것, 저장과 불러오기, 인터넷 없이 열기를 확인했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 난이도 참고: 아군 행동의 20%를 아무렇게나 움직이면 승률이 가장 많은 인원으로 90% 이상, 가장 적은 인원으로 73~100%다. 많이 키운 내 장수를 데려가면 더 쉬워지며 한도는 두지 않았다. 사람이 해 본 난이도는 아직 모른다.
- 배포 확인: 앞 작업의 PR #4는 main에 병합했고(1c2cf5c), 공개 주소의 파일이 main과 같으며 출전 화면과 설치, 인터넷 없이 열기가 되는 것을 Chromium으로 확인했다. 이번 변경은 PR #5로 병합했고(bb27ef8) 공개 주소에 반영된 것을 확인했다.
- 남은 일: 실제 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 출전 장수 고르기

- 변경 파일: src/battle/(muster.js, state.js), src/ui/(muster-screen.js, battle-screen.js), src/app.js, src/main.js, src/save.js, src/art/portraits.js, data/battles/, data/officers.js, data/people.js, data/stories/youth.js, index.html, style.css, sw.js, tests/scenario.test.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 내용: 전투 규모에 따라 출전 장수 수가 다르고, 필수 장수와 고르는 장수를 나눴다(사용자 요청). 규모별 인원, 필수 장수, 추천 순서는 Claude 제안이다. 고를 사람을 늘리려고 노관과 역상을 장수로 더했다. 해하와 백등산은 규모에 맞게 적을 늘렸다. 구성은 DEVELOPMENT_PLAN.md 5절에 있다.
- 앞으로: 사용자가 소유한 장수를 모든 열전에 참전시키겠다고 정했다. 아직 구현하지 않았고 IMPROVEMENTS.md에 적었다.
- 예전 저장: 끝낸 진행과 레벨은 유지된다. 전투 도중의 저장은 요관만 이어지고, 다른 전투는 출전 장수를 고르는 데서 다시 시작한다.
- 검증: `npm test` 71개 통과. 전투마다 가능한 구성을 모두 자동 전투로 돌려 이어서 하는 경우 전부 이겼다. Chromium에서 휴대폰 세로·가로와 PC 크기로 고르기, 다시 고르기, 저장 후 이어 하기, 전투 8개 완주를 확인했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 난이도 참고: 아군 행동의 20%를 아무렇게나 움직이면 승률이 가장 많은 인원으로 95% 이상, 가장 적은 인원으로 82~97%다. 사람이 해 본 난이도는 아직 모른다.
- 배포 확인: PR #3을 main에 병합했고(6c5548e), 공개 주소의 파일이 main과 같으며 설치 조건을 만족하는 것을 Chromium으로 확인했다. 이번 변경은 아직 병합하지 않았다.
- 남은 일: 병합, 실제 휴대폰에서 설치와 화면 확인, 난이도 의견

### 2026-12-22 Claude: 앱 설치와 유방의 일생 에피소드

- 변경 파일: data/(battles/, stories/, scenario.js, officers.js, people.js, chronicles.js), src/(app.js, main.js, install.js, save.js), src/ai/decide.js, src/battle/(events.js, rules.js, state.js), src/art/, src/render/map-view.js, src/ui/battle-screen.js, sw.js, manifest.webmanifest, icons/, tools/make-icons.mjs, index.html, style.css, package.json, tests/, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 내용: 크롬 설치형과 에피소드 늘리기는 사용자 요청이고, 전투와 장면의 구성은 Claude 제안이다.
  - 앱 설치: 설치 정보와 아이콘, 처음 화면의 ‘앱으로 설치’ 버튼, 인터넷 없이 여는 기능을 넣었다.
  - 에피소드: 전투 5개(풍읍, 진창, 형양 탈출, 백등산, 회추)와 이야기 장면을 늘려 전투 8개가 되었다. 초상화 11종, 배경 3종, 흉노 진영, 눈 덮인 맵을 그렸다.
- 예전 저장: 장면 id와 기존 전투의 배치는 바꾸지 않아 하던 진행은 그대로 이어진다. 끝까지 본 저장은 새 이야기의 처음부터 잇고 이미 이긴 전투는 건너뛴다.
- 원문 대조: 위키문헌 『사기』와 대조했다. 각색한 부분은 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 67개 통과. Chromium에서 휴대폰 세로·가로와 PC 크기로 전투 8개를 모두 자동 전투로 이겼고, 풍읍·요관·백등산은 직접 조작으로도 끝냈다. 앱 설치 조건을 만족하고, 인터넷을 끊은 뒤 새로 고쳐도 전투까지 열리는 것을 로컬 서버에서 확인했다. 실제 기기에 설치해 보지는 않았고, 공개 주소와 Safari에서도 확인하지 않았다.
- 난이도 참고: 아군 행동의 20%를 아무렇게나 움직이면 승률이 여덟 전투 모두 85~100%다. 50%면 백등산을 뺀 후반 전투는 42~63%다. 사람이 해 본 난이도는 아직 모른다.
- 파일을 더하거나 지우면 sw.js의 목록도 고쳐야 한다. 빠뜨리면 테스트가 실패한다.
- 남은 일: main 병합과 공개 주소 확인, 실제 휴대폰에서 설치 확인, 난이도 의견

### 2026-12-22 Claude: 열전 선택과 세이브 기능

- 변경 파일: data/chronicles.js, src/(app.js, main.js, save.js), src/art/index.js, src/ui/(choices.js, battle-screen.js, story-screen.js, panel.js), index.html, style.css, tests/scenario.test.js, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 내용: 처음 화면에서 ‘열전 선택’으로 유방을 고른다. 항우는 ‘준비 중’으로 보이고 고를 수 없다(사용자 요청). 전투와 이야기에 ‘메뉴’를 두어 세 칸에 저장하고 불러오거나 처음 화면으로 갈 수 있다(세이브는 사용자 요청, 칸 수와 메뉴 구성은 Claude 제안). 저절로 저장하는 기능과 예전 저장은 그대로 쓴다.
- 새 열전 추가: data/chronicles.js의 항목에 note, saveKey, steps를 적으면 고를 수 있다.
- 검증: `npm test` 55개 통과. Chromium에서 휴대폰 세로(360, 320)와 가로, PC 크기로 열전 선택, 저장, 덮어쓰기, 불러오기, 처음 화면으로 가기를 확인했다. 세 전투의 자동 진행과 요관 직접 조작도 다시 확인했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 배포 확인: GitHub의 배포 기록에서 main 최신 커밋(ee01c3d)이 github-pages로 배포된 것을 확인했다. 이번 변경은 main에 병합해야 공개 주소에 반영된다.
- 남은 일: 병합, 난이도 의견, 실제 휴대폰 확인

### 2026-12-22 Codex — GitHub Pages 공개 배포

- PR #1이 병합된 main(06dee3f)을 확인하고 사용자 동의에 따라 저장소를 Public으로 전환했다. Pages에서 Deploy from a branch, main, / (root)를 설정했다.
- 공개 주소에서 Chrome으로 PC 1366×768은 클릭, 휴대폰 390×844는 터치 에뮬레이션으로 확인했다. 두 화면 모두 HTTP 200으로 열렸고 시작하기와 다음 8회를 거쳐 요관 전투 1턴 아군 차례에 도달했다. 지도와 부대가 표시됐고 페이지 실행 오류나 HTTP 오류 응답이 없었다.
- 변경 파일은 HANDOFF.md뿐이다. 게임 코드는 그대로 유지했다. 실물 휴대폰과 Safari, 전투 완료 이후 진행은 이번 검증 범위에 포함하지 않았다.

### 2026-12-22 Claude: 배포 준비

- 변경 파일: .nojekyll, HANDOFF.md
- 내용: 사용자가 배포를 요청했다. GitHub Pages가 파일을 그대로 내보내도록 .nojekyll을 넣었다. 저장소 공개 전환과 Pages 설정은 Claude 작업 환경에서 막혀 있어 사용자가 직접 해야 한다.
- 검증: 커밋한 파일만 꺼내 /world-history-rpg/ 하위 주소에서 열어 첫 화면, 이야기, 요관 전투가 뜨고 빠진 파일이 없는지 Chromium으로 확인했다. 실제 공개 주소에서는 아직 확인하지 않았다.
- 남은 일: 저장소 공개 전환, Pages 설정, 공개 주소에서 PC와 휴대폰 확인, 난이도 의견

### 2026-12-22 Claude: 경험치와 레벨 구현

- 변경 파일: src/battle/(growth.js, state.js, actions.js), src/ai/decide.js, src/app.js, src/save.js, src/ui/battle-screen.js, data/officers.js, data/battles/(pengcheng.js, gaixia.js), tests/(growth.test.js, battle.test.js, scenario.test.js), README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 내용: 장수가 경험치를 얻어 레벨이 오르고 다음 전투로 이어진다(사용자 요청, 세부 수치는 Claude 제안). 팽성과 해하의 적 레벨을 높이고 난이도를 다시 맞췄다. 규칙은 DEVELOPMENT_PLAN.md 4절에 있다.
- 검증: `npm test` 53개 통과. Chromium에서 PC와 휴대폰 세로·가로 크기로 요관을 직접 조작으로, 세 전투를 자동 전투로 진행해 저장된 레벨과 경험치가 규칙 계산과 같은지 확인했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 난이도 참고: 아군 행동의 20%를 아무렇게나 움직이면 승률이 요관 100%, 팽성 95%, 해하 90%쯤이다. 한 전투에 장수마다 1레벨 안팎이 오른다. 사람이 해 본 난이도는 아직 모른다.
- 참고: 레벨이 생기기 전에 전투 도중 저장한 것은 그 전투의 처음부터 다시 한다. 끝낸 전투와 이야기 진행은 유지된다. 장수를 추가하면 data/officers.js에 growth도 적어야 한다.
- 남은 일: 난이도 의견, 실제 휴대폰 확인, 저장소 공개 전환, 7단계 배포

### 2026-12-22 Claude: 자동 전투와 6단계(팽성, 해하, 에필로그) 구현

- 변경 파일: data/(battles/pengcheng.js, battles/gaixia.js, stories/pengcheng.js, stories/gaixia.js, stories/epilogue.js, officers.js, people.js, scenario.js), src/ai/decide.js, src/battle/(state.js, actions.js, events.js, movement.js), src/ui/(battle-screen.js, panel.js), src/app.js, src/save.js, src/render/map-view.js, src/art/, style.css, tests/, README.md, DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 내용: 자동 전투와 멈추기, 휴대폰에서 자동 확대 끄고 시작(둘 다 사용자 요청), 팽성 탈출(두 아이 구출, 큰 바람), 해하 전투(사면초가), 에필로그(전투별 결과)를 만들었다. 한신과 관영의 초상화, 두 아이, 배경 2종을 그렸다.
- 원문 대조: 새 장면의 기록 대사와 출전 장수를 위키문헌 『사기』와 대조했다. 각색한 부분은 DEVELOPMENT_PLAN.md 5절에 있다.
- 검증: `npm test` 46개 통과. Chromium에서 PC와 휴대폰 세로·가로 크기로 자동 전투를 켜고, 도중에 멈추고, 새로 고침한 뒤 이어서 에필로그까지 진행했다. 요관은 직접 조작으로도 다시 끝까지 했다. 팽성과 해하는 화면에서 자동 전투로만 끝까지 해 보았다. 실제 기기와 Safari에서는 확인하지 않았다.
- 난이도 참고: 자동 전투는 요관 5턴, 팽성 5턴, 해하 4턴에 이긴다. 아군 행동의 20%를 아무렇게나 움직이면 60판 가운데 요관 60판, 팽성 59판, 해하 52판을 이긴다. 사람이 해 본 난이도는 아직 모른다.
- 참고: 5단계까지 끝낸 예전 저장은 팽성 앞 이야기부터 이어진다. 전투를 추가하면 예전에 끝까지 본 저장도 같은 방법으로 이어진다(src/save.js의 catchUp).
- 남은 일: 난이도 의견, 실제 휴대폰 확인, 저장소 공개 전환, 7단계 배포

### 2026-12-22 Claude: 5단계 요관과 홍문연 구현

- 변경 파일: data/(battles/yaoguan.js, stories/, people.js, scenario.js, officers.js, battles/sample.js), src/app.js, src/save.js, src/main.js, src/battle/(events.js, state.js, rules.js), src/ui/(story-screen.js, battle-screen.js), src/render/, src/art/, index.html, style.css, tests/scenario.test.js, tests/art.test.js, README.md, DEVELOPMENT_PLAN.md, HANDOFF.md
- 내용: 처음 화면, 요관 앞 이야기, 요관 전투(장량의 안내, 깃발 계책, 도전 목표), 함양 이야기, 홍문연(선택지 두 번)을 이었다. 진행 상황은 브라우저에 저장된다. 진나라 진영, 초상화 6종, 배경 4종, 깃발을 그렸다.
- 원문 대조: 위키문헌 『사기』로 요관과 홍문연의 기록 대사, 초상화 구절 세 개, 출전 장수를 확인했다. 자세한 내용은 DEVELOPMENT_PLAN.md 5절과 7절에 있다.
- 검증: `npm test` 42개 통과. Chromium에서 PC, 360픽셀 휴대폰, 휴대폰 가로 화면으로 처음부터 홍문연 끝까지 버튼을 눌러 진행했고, 전투 중 새로 고침한 뒤 이어 했으며, 다른 휴대폰 크기로 패배와 다시 하기를 확인했다. 매 턴 모든 부대의 병력이 규칙 계산과 같았다. 실제 기기와 Safari에서는 확인하지 않았다.
- 난이도 참고: 양쪽을 컴퓨터에게 맡기면 5턴에 전원 생존으로 이긴다. 아군 행동의 20%를 아무렇게나 움직이면 60판 모두 이기고 42판이 전원 생존, 50%면 52판을 이기고 11판이 전원 생존이다. 사람이 해 본 난이도는 아직 모른다.
- 참고: data/scenario.js의 장면 id는 저장에 쓰므로 바꾸지 않는다. 전투의 맵이나 배치를 바꾸면 그 전투의 중간 저장은 버리고 처음부터 시작한다. data/battles/sample.js는 이제 테스트에서만 쓴다.
- 남은 일: 6단계, 자동 확대 기본값 결정, 난이도 의견, 실제 휴대폰 확인, 저장소 공개 전환

### 2026-12-22 Claude: 4단계 도트 그림 구현

- 변경 파일: src/art/, src/render/, src/ui/, src/battle/state.js, src/main.js, data/officers.js, index.html, style.css, tests/art.test.js, README.md, DEVELOPMENT_PLAN.md, HANDOFF.md
- 내용: 지형 5종, 병과 3종(진영별, 장수와 일반 부대 구분), 초상화 7종을 96×96 코드 도트로 그리고 임시 그림을 없앴다. 부대를 고르거나 적이 움직일 때 초상화가 보인다.
- 검증: `npm test` 32개 통과. Chromium에서 PC와 휴대폰 크기로 세 배율의 화면을 눈으로 확인하고, 승리와 패배까지 다시 진행했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 참고: 새 장수를 추가하면 src/art/portraits.js에 같은 이름의 초상화가 있어야 한다. 없으면 테스트가 실패한다.
- 남은 일: 『사기』 구절 세 개 원문 확인(zh.wikisource.org와 ctext.org가 Claude 작업 환경에서 막혀 있음), 자동 확대 기본값 결정, 실제 휴대폰 확인, 5단계, 저장소 공개 전환

### 2026-12-22 Claude: 3단계 조작 화면과 적 행동 구현

- 변경 파일: src/ai/decide.js, src/ui/, src/render/, src/battle/movement.js, src/battle/state.js, src/main.js, index.html, style.css, data/battles/sample.js, tests/ai.test.js, README.md, DEVELOPMENT_PLAN.md, HANDOFF.md
- 내용: 부대 선택, 이동과 취소, 공격과 책략, 예상 피해 확인, 턴 종료, 적의 차례, 이동·공격 연출, 승패 화면과 다시 하기를 만들었다. 적은 점수를 따져 스스로 움직인다.
- 검증: `npm test` 26개 통과. Chromium에서 PC, 360픽셀 휴대폰, 휴대폰 가로 화면으로 승리까지, 다른 휴대폰 크기로 패배까지 실제 버튼과 맵을 눌러 진행했다. 매 턴 모든 부대의 병력이 규칙 계산과 같았다. 끌기, 집기, 휠도 다시 확인했다. 실제 기기와 Safari에서는 확인하지 않았다.
- 참고: 화면 흐름은 src/ui/battle-screen.js, 적의 판단은 src/ai/decide.js에 있다. 진행 중 저장은 5단계에서 만든다. 난이도는 조정하지 않았고, 임시 맵은 양쪽을 모두 컴퓨터에게 맡기면 4턴에 한군이 이긴다.
- 남은 일: 자동 확대 기본값 결정, 실제 휴대폰 확인, 4단계 도트 그림, 저장소 공개 전환

### 2026-12-22 Claude: 2단계 전투 규칙 구현

- 변경 파일: src/battle/, data/officers.js, data/battles/sample.js, src/main.js, src/render/map-view.js, tests/, README.md, DEVELOPMENT_PLAN.md, HANDOFF.md
- 내용: 이동 범위, 공격과 반격, 상성과 지형, 책략 세 가지, 퇴각, 턴, 승패 판정을 만들었다. 유닛을 누르면 병력도 보인다. 장수 능력치와 세부 규칙은 Claude 제안이다.
- 검증: `npm test` 20개 통과. 임시 맵에서 무작위 행동으로 200판을 끝까지 진행하며 병력 범위, 유닛 겹침, 예상 피해와 실제 피해의 일치, 저장 후 이어 하기를 검사했다. 1단계 화면 조작도 Chromium에서 다시 확인했다.
- 참고: 화면에서는 `src/battle/actions.js`의 함수로만 상태를 바꾼다. 난이도 균형은 조정하지 않았다.
- 남은 일: 3단계 조작 화면과 적 행동, 실제 휴대폰 확인, 저장소 공개 전환

### 2026-12-22 Claude: 1단계 맵과 확대·축소 구현

- 변경 파일: index.html, style.css, package.json, src/, data/battles/sample.js, tests/camera.test.js, README.md, DEVELOPMENT_PLAN.md, HANDOFF.md
- 내용: 임시 맵(14×12칸)과 임시 그림으로 세 배율, 끌기, 휠, 두 손가락 집기, ＋/－ 버튼, 키보드 조작을 만들었다. 유닛을 누르면 100%로 확대되고 25%에서는 진영 색 점과 병과 아이콘으로 보인다.
- 검증: `npm test` 8개 통과. Chromium에서 PC(1280×800)와 휴대폰 세로·가로 크기로 모든 조작을 확인했다. 휴대폰 확인은 흉내 낸 화면이며 실제 기기와 Safari에서는 확인하지 않았다.
- 참고: 지형과 유닛 배치는 시험용이고 실제 전투와 관계없다. 임시 그림은 4단계에서 교체했다.
- 남은 일: 실제 휴대폰 확인, 2단계 전투 규칙, 저장소 공개 전환

### 2026-12-22 Claude: 개발 계획서 작성

- 변경 파일: DEVELOPMENT_PLAN.md, IMPROVEMENTS.md, HANDOFF.md
- 내용: 순수 JavaScript 사용과 공개 배포 결정을 기록하고 유방 편 테스트판 개발 계획을 작성했다. 전투 수치, 파일 구조, 출전 장수는 Claude 제안이다.
- 검증: 문서만 변경했고 실행할 코드는 없다. 계획을 IMPROVEMENTS.md의 확정 사항과 대조했다. 출전 장수와 일화는 『사기』 원문과 아직 대조하지 않았다.
- 공개 전 점검: 전체 커밋과 PR에서 비밀번호나 키는 발견되지 않았다. 커밋 작성자 정보에 이메일이 있으며, 사용자가 확인하고 공개에 동의했다.
- 남은 일: 저장소 공개 전환, 1단계 구현, 장면별 원문 대조

### 2026-12-22 Claude: 확대·축소 규칙과 개발 환경 기록

- 변경 파일: IMPROVEMENTS.md, HANDOFF.md
- 내용: 확대·축소 3단계 규칙과 웹 브라우저(HTML/JavaScript, GitHub Pages) 개발 환경을 기록했다. 게임 라이브러리 선택과 비공개 저장소 배포 문제는 Claude 제안으로 표시했다.
- 검증: 문서만 변경했고 실행할 코드는 없다. GitHub 공식 문서에서 무료 요금제는 공개 저장소에서만 GitHub Pages를 쓸 수 있음을 확인했다.
- 남은 일: DEVELOPMENT_PLAN.md 작성, 게임 라이브러리 결정, 배포 방법 결정

### 2026-12-22 Claude: 그래픽 규격 기록

- 변경 파일: IMPROVEMENTS.md, HANDOFF.md
- 내용: 대화에서 16·32·48·96 픽셀 견본을 비교한 뒤 사용자가 고른 96×96 규격과 표현 기준, 진영 색을 기록했다. 맵 크기 재검토와 그림 데이터 분리는 Claude 제안으로 표시했다. 견본 코드는 대화 안에서만 그렸고 저장소에는 넣지 않았다.
- 검증: 문서만 변경했고 실행할 코드는 없다. 기록 내용을 대화의 확정 사항과 대조했다.
- 남은 일: 개발 환경 결정, 96 픽셀 기준 맵 크기와 화면 스크롤 결정, DEVELOPMENT_PLAN.md 작성

### 2026-12-21 Claude: 전투 방식과 첫 열전 확정 내용 기록

- 변경 파일: IMPROVEMENTS.md, HANDOFF.md
- 내용: 사용자가 대화에서 확정한 전투 방식, 첫 주인공 유방, 테스트판 구성, 초한 편 출처 기준을 기록했다. Claude 제안은 미확정으로 표시했다.
- 검증: 문서만 변경했고 실행할 코드는 없다. 기록 내용을 대화의 확정 사항과 대조했다.
- 남은 일: 도트 그래픽 조달 방법 결정(2026-12-22 완료), 개발 환경 결정, DEVELOPMENT_PLAN.md 작성

## 이전 기록

- Codex가 공동 지침과 기획 메모를 독립 저장소에 정리했다.

- 전장 11차 전후 비교. 직전 eec05ec과 1c52b88의 동일한 시험 저장, 2턴 50% 배율. [초원](docs/scenery11/field-compare.png) · [설원](docs/scenery11/snow-compare.png). 이후 디자인 변경도 같은 조건의 전후 사진을 함께 제공한다.

- [11차와 11.5차 모바일 비교](docs/scenery115/index.html). 전·반반·후 및 좌우 슬라이더, #snow 설원 바로가기. Chrome 모바일 너비 320·390·430px 확인. 이후 전후 비교에도 휴대폰용 링크를 함께 제공한다.
