# 4단계 16묶음 · 한밤중에 길을 찾는 두 군대

[휴대폰 비교 화면 18장](https://mathtjungsw.github.io/world-history-rpg/docs/ui-group16/) · [검수표](history-review.md) · [앞선 15묶음](history-group15.md)

|편|사건과 근거|본편 임무 전 → 후|독립 이야기|전체 이야기|역사 탐구|
|---|---|---:|---:|---:|---:|
|87|[조운](zhaoyun.md)|6 → 8|5|15|13|
|88|[블라드 3세](vladIII.md)|6 → 9|6|17|15|
|89|[피로스](pyrrhus.md)|11 → 18|11|31|29|
|90|[메흐메트 2세](mehmedII.md)|11 → 21|11|34|32|
|91|[프리드리히 대왕](frederick.md)|19 → 27|10|39|37|
|합계|5편|53 → 83|43|136|126|

본편에 임무 30개를 더했다. 한 전역 안에서 주인공의 지휘 대상이나 현장 임무가 달라지는 국면을 구분했다. 기존 53개는 모두 본편에 남는다. 전체 이야기 수에는 전투 배경 83장과 다섯 편의 도입과 결말이 들어간다. 전투 결과와 독립 이야기 43장에 탐구를 붙였다.

## 기록과 각색을 가르는 대목

- **조운**은 강주에서 갈라져 강양으로 간다. 한수에서 장저를 구한 뒤 장익이 닫으려는 문을 연다. [진수의 본문과 배송지가 인용한 운별전](https://zh.wikisource.org/wiki/三國志/卷36)을 나누어 읽고, 기곡에서 병사들을 지키는 데 성공해도 패전과 강등이 남도록 했다. 출생년을 알 수 없어 장면의 나이는 게임상 가정이다.
- **블라드 3세**의 세 차례 통치는 장부와 인장으로 이어진다. [전과 보고와 처형 기록을 대조한 연구](https://www.cambridge.org/core/journals/transactions-of-the-royal-historical-society/article/counting-the-stakes-a-reassessment-of-vlad-iii-draculas-practice-of-collective-impalements-in-fifteenthcentury-southeastern-europe/F1B68C737C004D494BBE3B8B9B5E0FF7)를 바탕으로 피해의 규모가 불확실하다는 사실과 주민이 입은 피해를 함께 다룬다. 두 마을의 이름과 사라진 주민의 수는 서로 다른 증거다.
- **피로스**가 포위한 릴리바이온에는 바다로 물자가 들어왔다. [디오도로스의 시칠리아 전쟁 기록](https://sarata.com/history/diodorus-siculus/library/page.713.html)을 따라 성벽 뒤로 바다를 배치했다. [플루타르코스의 피로스전](https://classics.mit.edu/Plutarch/pyrrhus.html)을 대조해 마메르티니 징수대에 대한 처분은 이야기로 남겼다.
- **메흐메트 2세**는 왕자 때 종군한 전투와 직접 원정한 뒤의 지휘를 구분한다. [튀르키예 이슬람백과](https://islamansiklopedisi.org.tr/mehmed-ii)와 [왈라키아 연표](https://www.medievalists.net/2022/10/VLAD-IMPALER-TIMELINE/)를 참고했다. 트르고비슈테를 검색하면 1462년 6월 같은 밤에 상대가 된 두 주인공을 찾을 수 있다. 블라드는 잠입로를 거쳐 빠져나가고 술탄은 진영을 지킨다.
- **프리드리히 대왕**은 로이텐에서 낮은 언덕을 따라 군대를 옮긴다. [전쟁 기록과 서신](https://www.gutenberg.org/cache/epub/2118/pg2118-images.html), [국왕의 정치 유언장](https://germanhistorydocs.org/en/the-holy-roman-empire-1648-1815/ghdi:document-3548)과 [라이헨바흐 전투에 대한 해석](https://www.peilau.de/Die-Schlacht-am-Fischerberg.htm)을 나란히 읽는다. 초른도르프의 승패와 구원 병력이 도착한 효과에는 이설을 표시했다.

## 저장·전장·화면 확인

- [저장과 사건 검사](../tests/history-group16.test.js)에서 구판 53개 임무의 지형·편성·부대 레벨·목표와 경유지를 대조하고 1·2턴 저장을 복원했다. 기존 완독자는 기록과 성장을 유지하면서 빠진 임무부터 이어 간다. 20개 성벽 전장에서 벽과 통로를 검사했다.
- [다섯 전황](../data/campaigns/group16-fields.js)은 사료 해설과 수치 효과를 구별한다. 사건이 일어나는 턴·배치와 피해량, 직접 인용처럼 보일 수 있는 인물 대사는 각색이다. 진영에 맞는 복식과 동료 장비를 [장비 검사](../tests/history-gear.test.js)에서 확인했다.
- [자동 전투](../tests/difficulty.test.js)로 다섯 편 83개 임무를 차례대로 진행했다. 추천 편성에 초빙 없이 패배 경험치를 쌓는 경우 각 전투에서 5~9패 뒤 승리했다. 직접 지휘할 때 필요한 패배 횟수는 정해져 있지 않다. 198편의 연결과 통행, 대상 다섯 편의 초빙 16,339회와 편성 860가지를 확인했다.
- [Chrome 검사](../tests/history-group16-browser.py)에서는 격리된 검사용 저장으로 구판 한수와 야습의 재개, 유선을 둘러싼 이야기와 피해 집계 탐구, 완독 해설과 복습, 다섯 전장의 출전·둘째 턴·전황·재접속을 확인했다. 실제 휴대폰에서 다섯 편을 전부 수동으로 완주한 검사는 포함하지 않았다.

기준 182편 중 77편을 마쳤다. 다음은 17묶음 92~95편 나디르 샤·에드워드 1세·얀 지슈카·가이우스 마리우스다.
