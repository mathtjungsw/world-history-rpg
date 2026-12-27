# 새 열전 제작 안내

이 문서는 Claude와 Codex가 함께 쓴다. 제72편 도쿠가와 이에야스까지의 기준은 [72편 점검 기록](audit-72.md)에 있다. 실제 현재 목록은 data/chronicles.js를 확인한다. 다음 인물은 사용자가 지정한 사람으로 한다. 과거 문서의 추천 후보를 새 요청으로 간주하지 않는다.

## 1. 어디서 시작할까

- 현재 브랜치, 미저장 변경, 원격 main과 열린 PR을 확인한다. 다른 작업을 덮어쓰지 않는다. 새 작업은 최신 main에서 시작한다.
- [공통 지침](../AGENTS.md), [최근 작업](../HANDOFF.md), [결정 목록](../IMPROVEMENTS.md), [보관 전투](../ARCHIVE.md)를 확인한다. 최신 사용자 지시가 우선이다. Claude는 열전 콘텐츠와 그 편에 필요한 등록을 맡고, Codex는 공통 엔진·화면을 맡는다.
- 인물별로 한 편씩 작업한다. 기준 예시는 [이에야스 제작 기록](ieyasu.md), [순서표](../data/scenario-ieyasu.js), [이야기](../data/stories/ieyasu.js), [전투](../data/battles/ieyasu.js), [전용 검사](../tests/ieyasu.test.js)다. 예시의 전투 수와 병력 수치는 그 인물에만 해당한다.
- 등록 전 주인공의 다른 이름과 기존 장수·화자·도감·초상화 ID를 찾는다. 같은 인물이 기존 열전의 적이나 조연이면 그 ID로 주인공을 등록한다. 별개의 동명이인은 이름이 같아도 서로 다른 ID와 그림을 쓴다. 소스 여러 개를 펼쳐 합치는 곳은 빌드가 중복을 모두 찾지 못하므로 원본 목록도 대조한다.

## 2. 이야기와 전투를 먼저 맞춘다

- 생몰년과 불확실한 연대, 활동 지역, 직접 참가·지휘한 사건, 사건 전후 상황과 결말을 조사한다. 자료명·권차·확인 가능한 링크 및 각색 범위를 docs/인물ID.md에 남긴다. 확정하기 어려운 주장은 단정하지 않는다.
- 인생의 변화가 드러나도록 짧은 도입과 전투 사이의 동기·결과, 마지막 장면을 쓴다. 2026-12-28 사용자 결정에 따라 **본인이 실제로 참전하거나 현장에서 지휘한 전투만, 그 안에서 최대한 많이** 수록한다.
- 첫 출전부터 마지막 출전까지 연대순으로 조사한다. 대표적인 승전 외에 패전, 소규모 교전, 공성·농성, 해전, 구원전, 추격·철수 중 실제 교전을 찾는다. 다른 열전과 같은 사건이어도 해당 인물의 참전이 확인되면 그 시점에서 다룬다. 분량에 상한을 두지 않는다.
- docs/인물ID.md에 전투별 시기·장소·주인공의 역할·참전 근거(자료와 해당 대목)·단계 ID 또는 제외 이유를 적는다. 출생·사망, 지위, 전쟁 명칭만으로 참전을 추정하지 않는다. 후방 명령, 부하만 보낸 원정, 일반적인 호송·치안 임무, 전승만 있고 실전 여부가 불명확한 사건은 이야기로 구분한다. 자료가 엇갈리면 보류 근거를 남긴다.
- 같은 전역의 서로 다른 전투는 별도 수록한다. 한 전투를 지형·목표 변경만으로 쪼개거나 가상 교전을 채워 넣지 않는다. 납품 전에 확인된 전투와 실제 단계 목록을 다시 대조하고 수록·보류·제외 수를 HANDOFF.md에 남긴다. 기존 편을 확장할 때는 저장 ID를 보존하고 삽입 지점 전후 및 완료 저장을 검증한다.
- 실제 패전은 탈출·철수 지원·시간 벌기 등 달성 가능한 국지 목표로 만든다. 전투 목표 달성의 의미를 보존하면서 사료의 결말로 이어 간다. 대화 선택지는 반응을 바꾸되 역사적 경로는 유지한다.
- 기존 보관 전투는 원본과 적용 인물·진영·목표·화자·유닛 ID를 대조한 후 새 객체로 변형한다. 기존 열전에서 제외한 차례는 삭제하지 않고 data/archive/와 ARCHIVE.md에 보존한다. next는 현재 순서표에 존재해야 한다.

## 3. 등록할 파일과 확인할 연결

| 분야 | 작업 |
|---|---|
| 열전 | data/chronicles.js에서 id, name, 긴 이름의 short, years, life, home, era, place, about, side, note, saveKey, steps를 연결한다. home은 지도에 쓰는 연고지다. regionOf와 세계·지역 지도, 연대 보기에서 확인한다. |
| 순서 | data/scenario-인물ID.js에 고정된 단계 id와 name, lines 또는 battle을 둔다. 기존 id와 saveKey는 유지한다. end, list 및 키 구분용 슬래시 사용을 피한다. 신규 저장 키는 yeoljeon-인물ID 형식으로 다른 편의 자동·수동·자유 전투·백업 키와 겹치지 않게 한다. |
| 장수와 화자 | data/officers.js, data/people.js, data/bios/와 data/bios.js를 대조한다. 이야기에서만 만나는 인물도 도감에 나오려면 소개가 필요하다. 배경과 초상화는 src/art/scenes.js, src/art/portraits.js 및 개별 모듈에서 연결하고 전투 도트는 src/art/heroes.js와 src/art/units.js에서 확인한다. 신규 진영이면 규칙·팔레트·깃발도 확인한다. |
| 대사 | data/stories/lines.js의 기록·전승·소설·각색·안내를 구분한다. 기록·전승·소설에는 편명을 적고 창작 대사는 각색으로 표시한다. 첫 줄에 scene을 주며 선택지 답변과 결과별 대사도 검사한다. 유방전의 event, focus, farewell, expression은 필요한 장면에만 쓴다. |
| 전투 연결 | 연속 전투의 1턴에서는 첫 안내 앞에 배경 설명을 넣는다. 필요하면 data/interludes.js의 열전ID/단계ID 키로 보강한다. src/interlude.js가 대사를 옮기므로 사건 효과까지 옮기거나 같은 대사를 두 번 넣지 않는다. |
| 지도 | 가로 15칸, 세로 12칸 이내로 만든다. data/chronicles.js에서 data/sieges.js와 src/battle/rivers.js를 반영한 최종 맵을 확인한다. 성문·수비대·나루·상륙·탈출 칸과 실제 이동 경로가 맞아야 한다. 장식은 src/render/fields.js 등에서 분리하며 통행 판정을 바꾸지 않는다. |
| 출전과 성장 | 주인공과 필수 대사·사건·목표 대상은 필수 배치한다. 고정 병종과 단일 승급 경로를 유지한다. data/battles/army.js의 at에서 아군 레벨은 처음 합류할 때만 쓴다. 기존 장수를 단계별로 자동 보정하지 않는다. 다른 열전 영입 장수의 레벨과 경험치를 존중한다. |
| 기술 | [기술 표](skills.md)와 src/battle/roles.js, src/battle/signature.js, 병종 설정과 실제 발동·미리보기·효과·소리를 대조한다. 30레벨 고유 기술은 전투당 한 번이다. |
| 그래픽 | 지역·시대·착장 근거를 docs/c85/profiles.js, sources.js에 반영한다. docs/c9/kits.js와 docs/c95/designs.js 등에서 주인공 장비와 얼굴을 연결한다. src/render/period.js에서 복식 표를 실제 전장에 적용한다. 아군과 상대 진영의 시대·장비가 다르면 양쪽을 분리하고 보병, 궁병, 기병, 지원병, 전차를 같은 화면에서 대조한다. 실제 인물의 복식과 게임 각색을 구분하고 문명·시대에 맞는 무기, 소재, 학자 복식 등을 선택한다. |
| 저장 | 도감 전투 키는 열전ID/전투ID다. 같은 사건을 여러 열전에서 다뤄도 서로의 기록을 공개하지 않는다. 기존의 자동 저장, 수동 3칸, 완료·재도전·자유 전투, 백업 복원을 기준으로 호환성을 확인한다. |

## 4. 검사와 전달

Node.js 22 이상에서 저장소 루트에 들어가 npm ci를 실행한다. 새 열전 등록 후 아래 순서로 해당 생성물을 갱신한다. 그래픽 목록의 순서는 본편 등록 순서와 일치시킨다.

~~~sh
node docs/c8/export.mjs
node docs/c85/export.mjs
node docs/c9/build.mjs
node docs/c10/build.mjs
node docs/c11/build.mjs
npm run build
npm run check-build
~~~

빠른 검사 예시에서 ieyasu를 새 열전 ID로 바꾼다. 마지막 명령은 전체 열전 검사다.

~~~sh
node tools/check-books.mjs ieyasu
node tools/check-books.mjs ieyasu --all-guests --lineups
node --test tests/registration.test.js tests/album.test.js tests/atlas.test.js tests/interlude.test.js tests/backup.test.js tests/pwa.test.js
node --test tests/c8.test.js tests/c85.test.js tests/c9.test.js tests/c95.test.js tests/c10.test.js tests/c11.test.js tests/portrait14.test.js
node tools/check-books.mjs
~~~

- 빠른 검사는 원본 자료의 연결, 추천 편성·영입 예시, 저장 복원과 턴 사건을 검사한다. 선택 사항인 --all-guests는 각 전투에서 영입 가능한 모든 열전 주인공을 나눠 출전시켜 레벨과 경험치도 검사한다. --lineups는 본래 출전 후보의 모든 조합에서 배치 위치, 중복, 선택 복원을 대조한다. 이 검사는 모든 조합의 전투를 끝까지 실행하거나 사료의 진위를 검증하지 않는다. 새 열전 전용 테스트에서 선택 가능한 최소·최대 편성, 불리한 출전 조합, 이벤트, 실제 승패와 구버전 저장을 더 확인한다.
- 자동 전투 점검은 tools/simulate.mjs의 campaign을 사용한다. 기존 난이도 검사는 각 편의 첫 기준 이탈에서 멈춘다. 이전부터 실패하는 편이 있으므로 수정 전후와 새 편 결과를 구분한다. 기존 규칙이나 테스트 기준을 임의로 완화하지 않는다.

~~~sh
node --input-type=module -e "import {books,campaign} from './tools/simulate.mjs';console.table(campaign(books.find(b=>b.id==='ieyasu')).map(({id,losses,turns})=>({id,losses,turns})))"
npm test
~~~

- npm start로 앱을 열어 목록·검색·지도·연대, 도입, 대화 뒤로가기·건너뛰기, 출전·목표·저장·복원·패배 재도전, 마지막 이야기·도감 영입·다른 편 출전을 확인한다. 휴대폰 세로·가로와 PC에서 긴 이름과 버튼을 확인한다. 테스트는 격리한 브라우저 저장 공간에서 한다.
- game.js는 직접 편집하지 않는다. 모듈은 import를 통해 묶인다. 별도 정적 파일만 오프라인 캐시 필요 여부를 검토한다. 생성한 game.js, index.html, sw.js와 관련 변경만 함께 올린다.
- HANDOFF.md 상단에 새 인물, 근거 문서, 전투·이야기 수, 보관 전투 재사용, 저장 영향, 검증 결과와 미확인 범위를 적는다. 최신 main과 비교하고 담당 파일만 커밋·푸시한다. 브랜치와 커밋 또는 PR을 전달하고 병합과 공개 배포 여부를 나누어 보고한다.
