@AGENTS.md
@docs/authoring.md

## Claude 작업 시작점

1. 최신 main과 열린 PR, HANDOFF.md 맨 위의 인계, IMPROVEMENTS.md의 사용자 결정을 대조한다. 이번 요청이 열전 추가이면 ARCHIVE.md부터 확인한다.
2. 새 인물 한 편의 근거, 이야기와 전투, 인물 자료, 초상화와 도트, 기술·고증 목록, 검사와 빌드까지 한 변경으로 관리한다. 공통 엔진 개편과 다른 열전의 난이도 조정은 섞지 않는다.
3. 확인한 자료와 각색 범위를 docs/인물ID.md에 남긴다. 저장 키와 기존 인물 ID를 보존한다. 주인공이 직접 참전하거나 현장에서 지휘한 실제 전투는 최대한 많이 수록한다. 생애 전체의 참전 후보와 근거, 수록 여부와 제외 이유를 먼저 표로 만들고 누락을 확인한다. 정책 결정·부하 파견·지역 수비 임무만으로 전투를 만들지 않는다.
4. HANDOFF.md에 결과와 미확인 사항을 기록한다. 사용자에게 브랜치·커밋 또는 PR, 실제 배포 여부를 알려 준다.
5. 생년 미상인 주인공은 출생 기록을 미상으로 보존한다. 당시 직책과 전후 행적을 살펴 기준 나이와 이유를 정하고 사건별 숫자 옆에 ‘게임상 가정’을 표시한다. 출생설에 따른 추정과 구분하고 [H4 기준](docs/history-h4.md)을 따른다.
6. 승리 화면의 ‘작전 성공’과 ‘역사 속 결과’를 분리한다. 새 전투는 주인공·전투 ID별로 실제 결과, 영향과 출처를 적고 해당 임무의 결말을 도입·실패 안내에 미리 쓰지 않는다. [H5 작성 기준](docs/history-h5.md)을 따른다. [H6 전후 장면](docs/history-h6.md)은 출전 동기와 전황을 먼저 보여 주고, 같은 임무 키로 전투 직후의 각색 지문·대사 2~3줄을 연결한다. 사망하거나 현장을 떠난 인물의 발언은 회상임을 밝힌다. [H7 인물과 관계](docs/history-h7.md)에 따라 현장·회상·편지·전언·독백을 구분한다. 관계와 근거를 확인한 대사에만 발화 맥락을 붙이고 기록·각색 표식을 따로 보존한다.
   - [H8 역사 탐구](docs/history-h8.md). H6 전투 뒤 장면과 같은 키로 두 해석과 선택별 근거를 쓴다. 일반 이야기에서는 해당 장면의 자료를 직접 붙인다. 선택은 자유이며 열전 진행·대사·저장·보상을 바꾸지 않는다.
   - [H9 지난 장 복습](docs/history-h9.md). 본편의 지난 장과 유효한 승리 보고서만 사용한다. 현재 장, 다른 저장, 자유 전투의 기록을 섞지 않는다. 함수형 결말과 선택별 답변은 표시만 하고 전투·성장·영입·저장을 실행하지 않는다.
   - [H10 사건 연표와 지도](docs/history-h10.md). 사건의 시점과 인물의 생년, 전장과 연고지를 구분한다. 같은 전투의 다른 제목과 인물은 표제·별칭을 맞춘다. 좌표는 전장 지명의 근거 자료가 있을 때만 적는다. 검색으로 진행을 건너뛰거나 보상을 얻을 수 없게 한다.
   - [H12 전장 장비](docs/history-h12.md). 같은 진영 코드도 시기와 전투마다 장비가 다를 수 있다. 양군과 합류 후보, 승선 부대의 무기·복식·공격 연출을 함께 대조한다. 고정 병과와 승급 경로를 유지하고, 실제 장비와 게임 분류의 차이를 명시한다.
   - [H13 지도와 임무](docs/history-h13.md). 전투에서 주인공이 직접 할 일을 먼저 적는다. 출전 안내·턴 대사·실제 통행과 승리 조건·결과 표현을 대조하고 임시 동쪽 끝 목표를 그대로 내보내지 않는다. 경유 순서와 방어 횟수, 옛 저장, 다음 전투까지의 경험치 영향을 확인한다.
   - [H14 전술 사건과 통행](docs/history-h14.md). 기록·해설·각색과 게임 효과를 구분하고 출처를 연결한다. 대상이 이미 퇴각한 경우와 사건 직후 이어하기, 전체 지도와 실제 통행을 확인한다. `node tools/check-passages.mjs`와 편별 연속 모의전으로 정체와 후속 전투까지 점검한다.
   - 4단계 개별 리마스터 [1묶음](docs/history-group1.md) · [2묶음](docs/history-group2.md) · [3묶음](docs/history-group3.md) · [4묶음](docs/history-group4.md) · [5묶음](docs/history-group5.md) · [6묶음](docs/history-group6.md) · [9묶음](docs/history-group9.md) · [7묶음](docs/history-group7.md) · [8묶음](docs/history-group8.md) · [10묶음](docs/history-group10.md) · [11묶음](docs/history-group11.md) · [12묶음](docs/history-group12.md) · [13묶음](docs/history-group13.md) · [14묶음](docs/history-group14.md) · [15묶음](docs/history-group15.md) · [16묶음](docs/history-group16.md) · [17묶음](docs/history-group17.md) · [18묶음](docs/history-group18.md) · [19묶음](docs/history-group19.md) · [20묶음](docs/history-group20.md) · [21묶음](docs/history-group21.md) · [22묶음](docs/history-group22.md) · [23묶음](docs/history-group23.md) · [24묶음](docs/history-group24.md) · [25묶음](docs/history-group25.md) · [26묶음](docs/history-group26.md) · [27묶음](docs/history-group27.md) · [28묶음](docs/history-group28.md) · [29묶음](docs/history-group29.md) · [30묶음](docs/history-group30.md) · [31묶음](docs/history-group31.md) · [32묶음](docs/history-group32.md) · [33묶음](docs/history-group33.md) · [34묶음](docs/history-group34.md) · [35묶음](docs/history-group35.md) · [36묶음](docs/history-group36.md) · [37묶음](docs/history-group37.md) · [38묶음](docs/history-group38.md). 인물 문서에 날짜·장소·상대·현장 지휘와 추가·제외 근거를 남긴다. 추가 임무가 끼어들어도 기존 ID·출전 레벨·진영과 저장한 전투를 보존한다. 완독 해설의 관련 장면 ID와 출처, 영입 전 비공개, 기존 완독 저장의 누락 임무 이어하기를 확인한다. [검수표](docs/history-review.md)는 실제 확인한 범위만 갱신한다.
- 대역 장교를 추가할 때는 [편성](data/campaigns/relief.js)의 진영과 [초상화](src/art/portraits.js)의 편별 복식·얼굴 번호를 함께 확인한다. 다른 편의 번호가 밀리지 않게 하고, 대역 전체의 중복은 `node --test tests/history-group34.test.js`로 검사한다. 항복하기 전에 적으로 나오는 인물의 대사와 사건 대상도 원래 진영에서 대조한다.
- 사용자 지정으로 아흐모세 1세의 9묶음을 6묶음 직후에 진행했다. 이후 7·8·10묶음을 진행해 133~182편을 마쳤다. 이어서 11~14묶음(115~132편)과 15~18묶음(83~100편)을 마쳤다. 사용자 요청으로 18묶음 직후에 투트모세 3세가 속한 32묶음(39~43편)을 먼저 마쳤다. 원래 순서로 돌아와 19~21묶음(101~114편)과 22~23묶음(73~82편), 24~31묶음(1~38편), 33~38묶음(44~72편)을 마쳤다. 기준 182편의 개별 검수를 마쳤다. 다음은 5단계 세계사 전체 연결(H11·H15·H16·H19·H20)이다. 183편 이후의 신규 열전은 별도로 검수한다. 목록의 편 번호와 저장 키는 바꾸지 않는다.
7. 새 열전과 기존 전투의 자동 전투는 5~9패 후 승리가 목표다. 끝내 맞추기 어려울 때 사용자는 쉬운 쪽보다 어려운 쪽을 선호한다. docs/authoring.md의 난이도 기준에 따라 승리 여부와 예외를 확인한다.
