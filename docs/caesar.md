# 카이사르 · 어제 한편이던 사람의 이름

25묶음, 7편. 기존 전장 42개 가운데 40개를 본편에 두고, 총독과 부하가 다른 위치에 있었던 두 차례 교전은 파견 장면으로 바꿨다. 24개 전장을 더해 본편 64전이다. 아래 표에 첫 장면과 맺음, 새 전장에 딸린 도입을 제외한 독립 이야기 66개도 함께 실었다. **굵은 글씨**는 새 전장이다.

## 참전과 서술을 구별한 기준

- 부하로 참전한 미틸레네에서는 테르무스 휘하에서 시민관을 받은 대목까지 확인된다. 해적에게 풀려난 뒤 직접 선박을 모은 일과 아시아에서 폰토스 왕의 지방관을 물리친 일도 각각 넣었다. 두리우스에서 가축 떼를 앞세운 기습과 해안 피란처를 둘러싼 싸움은 [디오 37권 52~53절](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/37%2A.html)에 따라 구분했다. 뒤이어 항복한 도시를 별도 전투로 만들지 않았다.
- 아라르강 기습은 [갈리아 전기 1권 12장](https://classics.mit.edu/Caesar/gallic.1.1.html)의 당사자 기록에 따라 유지한다. [플루타르코스 18장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)은 라비에누스의 전공으로 전한다. 어느 기록을 따랐는지 디비코와 만나는 장면에 명시했다.
- [베네티 3권 12~15장](https://classics.mit.edu/Caesar/gallic.3.3.html)에서 육군의 해안 요새 공격은 본편에 넣었다. 해전은 데키무스 브루투스가 지휘했다. [벨로바키 8권 18~20장](https://classics.mit.edu/Caesar/gallic.8.8.html)에서는 카이사르의 본대가 선발대의 싸움이 끝난 뒤 도착했다. `veneti`와 `bellovaci`는 같은 ID로 본편에서는 육상 관찰과 전장 도착 이야기, 완독 후에는 예전 전장 재현으로 남겼다.
- 옥토두루스의 갈바와 아퀴타니아의 젊은 크라수스([3권](https://classics.mit.edu/Caesar/gallic.3.3.html)), 루테티아의 라비에누스([7권](https://classics.mit.edu/Caesar/gallic.7.7.html)), 마실리아의 브루투스와 트레보니우스, 아프리카의 쿠리오([내전기 2권](https://classics.mit.edu/Caesar/civil.2.2.html))가 맡은 전투도 본편에 넣지 않았다. [6권 3~5장](https://classics.mit.edu/Caesar/gallic.6.6.html)의 약탈과 방화, 7권 11장의 벨라우노두눔 포위 후 항복은 구체적인 맞교전 여부가 불분명해 제외했다.
- 알레시아는 성 앞 기병전, 구원군이 온 뒤의 평지전, 밤의 방어선 돌파 시도와 북쪽 비탈 결전으로 구분했다. 군량이 떨어진 성에서 쫓겨난 주민들도 다룬다. 알렉산드리아에서는 증원선 호위, 항구 안 싸움, 파로스 상륙, 제방에서의 패주를 구분했다. [탑수스](https://classics.mit.edu/Caesar/african.html)는 전열을 정한 지휘와 실제 접전 중의 건강 이상 전승을 나누었다. 문다 뒤의 코르두바·히스팔리스는 [에스파냐 전쟁기 33~36장](https://classics.mit.edu/Caesar/spanish.html)에 지휘와 이동이 이어진다.
- 『갈리아 전기』 1~7권과 『내전기』는 카이사르의 자기 서술이다. 갈리아 제8권은 히르티우스의 속편이다. 이어지는 알렉산드리아·아프리카·에스파냐 전쟁기는 저자를 단정하지 않는다. 수치와 동기를 전승에 돌렸고, 개선식의 곡물 수급 명부가 줄어든 수를 내전 사망자 수로 읽지 않도록 구분했다. 지형·편성·선택 대화·개인 일화·전투 뒤 대화·턴 효과는 각색이다. 게임 목표를 달성해도 게르고비아와 디라키움에서 패한 사실은 그대로 이어진다.

[시나리오](../data/scenario-caesar.js) · [사건·탐구·완독 해설](../data/history/group25-caesar.js) · [검증](../tests/history-group25.test.js)

|장면·전장|시기·장소|상대|카이사르의 역할|근거|
|---|---|---|---|---|
|미틸레네 공성전 `mytilene`|기원전 80년 무렵 · 레스보스섬 미틸레네|미틸레네 수비대|테르무스 휘하의 젊은 군인|[수에토니우스 『율리우스』 2장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|오십 탈란톤 `ransom`|기원전 75~74년 겨울 무렵 · 파르마쿠사섬|이야기|로도스로 가던 피랍자|[플루타르코스 『카이사르전』 2장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 4장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|해적 소탕전 `pirates`|기원전 75~74년 겨울 무렵 · 파르마쿠사섬 부근|해적|몸값을 치르고 돌아온 포로|[플루타르코스 『카이사르전』 2장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|지킨 약속 `cross`|기원전 75~74년 겨울 무렵 · 페르가몬|이야기|해적의 처분에 개입한 청년|[플루타르코스 『카이사르전』 2장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 74장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|**로도스 건너편의 부대** `cjAsia`|기원전 74년 무렵 · 로마령 아시아|폰토스 왕의 지방관|보조군을 모은 로마인|[수에토니우스 『율리우스』 4장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|광장에 세운 두 사람 `cjRostra`|기원전 69~68년 무렵 · 로마 광장|이야기|친족을 위한 추도 연설자|[플루타르코스 『카이사르전』 5장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 6장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|알렉산드로스의 상 앞에서 `statue`|기원전 69~68년 무렵 · 가데스|이야기|에스파냐의 재무관|[수에토니우스 『율리우스』 7장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html) · [플루타르코스 『카이사르전』 11장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|제사장이거나 쫓겨난 사람이거나 `pontifex`|기원전 63년 무렵 · 로마|이야기|최고 제사장 후보|[플루타르코스 『카이사르전』 7장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 13장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|알프스의 작은 마을 `village`|기원전 61년 무렵 · 에스파냐로 가는 산길|이야기|임지로 가는 전직 법무관|[플루타르코스 『카이사르전』 11장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|루시타니아 원정 `lusitania`|기원전 61년 무렵 · 에스파냐 에르미니우스산|산지 주민|먼 에스파냐 총독|[디오 『로마사』 37권 52절](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/37%2A.html)|
|**두리우스의 가축 떼** `cjHerd`|기원전 61년 무렵 · 두리우스강 남쪽 일대|피란민과 함께 이동하던 전사들|대열을 유지한 총독|[디오 『로마사』 37권 52절](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/37%2A.html)|
|**산길을 바꾸다** `cjCoast`|기원전 61년 무렵 · 에르미니우스산에서 대서양 연안까지|산지의 잔여 세력|귀로를 바꿨다가 다시 공격한 총독|[디오 『로마사』 37권 53절](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/37%2A.html)|
|세 사람의 약속 `three`|기원전 60년 무렵 · 로마|이야기|집정관 선거에 나선 전직 총독|[플루타르코스 『카이사르전』 13장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 19장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|불태운 마을 `helvetii`|기원전 58년 무렵 · 레만호 일대|이야기|로마령으로 통하는 길을 지키는 총독|[카이사르 『갈리아 전기』 1권 1~8장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|**레만호 아래의 밤** `cjRhone`|기원전 58년 무렵 · 레만호에서 론강 상류|헬베티족|속주 통과를 저지한 총독|[카이사르 『갈리아 전기』 1권 7~9장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|벗이라고 부른 사람들 `cjAllies`|기원전 58년 무렵 · 아이두이 땅으로 가는 길|이야기|원군 요청을 받은 총독|[카이사르 『갈리아 전기』 1권 9~11장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|아라르강 전투 `arar`|기원전 58년 무렵 · 아라르강 동쪽 기슭|티구리니 집단|세 군단을 이끌었다고 쓴 지휘관|[카이사르 『갈리아 전기』 1권 12장](https://classics.mit.edu/Caesar/gallic.1.1.html) · [플루타르코스 『카이사르전』 18장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|늙은 디비코 `divico`|기원전 58년 무렵 · 아라르강 건너 진영|이야기|협상을 지휘한 총독|[카이사르 『갈리아 전기』 1권 13~14장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|비브락테 전투 `bibracte`|기원전 58년 무렵 · 비브락테로 가는 길|헬베티족과 동맹군|언덕에 군단을 세운 지휘관|[카이사르 『갈리아 전기』 1권 23~29장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|그리스 글자의 명부 `census`|기원전 58년 무렵 · 헬베티 진영|이야기|이주민 명부를 설명한 기록자|[카이사르 『갈리아 전기』 1권 29장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|10군단만 데리고 `vesontio`|기원전 58년 무렵 · 베손티오|이야기|겁먹은 군대를 설득하는 총사령관|[카이사르 『갈리아 전기』 1권 39~41장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|**작은 진영의 저녁** `cjMinor`|기원전 58년 무렵 · 아리오비스투스 진영 너머의 작은 진영|아리오비스투스의 별동대|두 진영을 운용한 총사령관|[카이사르 『갈리아 전기』 1권 49~50장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|보주 전투 `vosges`|기원전 58년 무렵 · 라인강 서쪽 평야|아리오비스투스군|오른쪽 날개를 맡은 총사령관|[카이사르 『갈리아 전기』 1권 51~53장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|세 번의 제비 `procillus`|기원전 58~57년 겨울 · 라인강 서쪽|이야기|사절을 구한 추격군 지휘관|[카이사르 『갈리아 전기』 1권 53장](https://classics.mit.edu/Caesar/gallic.1.1.html)|
|악소나강 전투 `axona`|기원전 57년 무렵 · 악소나강|벨가이 연합군|다리와 여울을 지킨 지휘관|[카이사르 『갈리아 전기』 2권 8~11장](https://classics.mit.edu/Caesar/gallic.2.2.html)|
|**수에시오네스의 노비오두눔** `cjSuessiones`|기원전 57년 무렵 · 수에시오네스의 노비오두눔|수에시오네스|곧바로 성을 공격한 지휘관|[카이사르 『갈리아 전기』 2권 12~13장](https://classics.mit.edu/Caesar/gallic.2.2.html)|
|상인을 들이지 않는 사람들 `nervii`|기원전 57년 무렵 · 네르비 땅으로 가는 길|이야기|현지 정보를 모으는 총독|[카이사르 『갈리아 전기』 2권 15~17장](https://classics.mit.edu/Caesar/gallic.2.2.html)|
|사비스강 전투 `sabis`|기원전 57년 무렵 · 사비스강|네르비와 동맹군|방패를 집어 들고 전열로 간 총사령관|[카이사르 『갈리아 전기』 2권 19~28장](https://classics.mit.edu/Caesar/gallic.2.2.html)|
|빌린 방패 `honour`|기원전 57년 무렵 · 사비스강의 늪|이야기|항복한 네르비를 처리한 총독|[카이사르 『갈리아 전기』 2권 25~28장](https://classics.mit.edu/Caesar/gallic.2.2.html)|
|아두아투키 공성전 `aduatuci`|기원전 57년 무렵 · 아두아투키의 요새|아두아투키족|포위 공사를 지휘한 총독|[카이사르 『갈리아 전기』 2권 30~33장](https://classics.mit.edu/Caesar/gallic.2.2.html)|
|보름의 감사제 `thanksgiving`|기원전 57~56년 겨울 · 갈리아 겨울 진영과 로마|이야기|원로원의 결정을 전해 들은 총독|[카이사르 『갈리아 전기』 2권 33~35장](https://classics.mit.edu/Caesar/gallic.2.2.html) · [카이사르 『갈리아 전기』 3권 7~9장](https://classics.mit.edu/Caesar/gallic.3.3.html)|
|**밀물이 삼킨 길** `cjCape`|기원전 56년 무렵 · 아르모리카의 여러 곶|베네티족|베네티의 육상 거점을 공격한 총독|[카이사르 『갈리아 전기』 3권 12~13장](https://classics.mit.edu/Caesar/gallic.3.3.html)|
|언덕에서 올려다본 돛 `veneti`|기원전 56년 무렵 · 아르모리카 해안|이야기|육상에서 함대전을 지켜본 총독|[카이사르 『갈리아 전기』 3권 14~15장](https://classics.mit.edu/Caesar/gallic.3.3.html)|
|젊은 크라수스 `aquitania`|기원전 56년 무렵 · 갈리아 해안과 아퀴타니아에서 온 보고|이야기|여러 부대의 소식을 모으는 총독|[카이사르 『갈리아 전기』 3권 16~27장](https://classics.mit.edu/Caesar/gallic.3.3.html)|
|**숲 안으로 사라진 군대** `cjMorini`|기원전 56년 무렵 · 모리니와 메나피의 숲|모리니와 메나피|진지를 구축하고 숲길을 연 총독|[카이사르 『갈리아 전기』 3권 28~29장](https://classics.mit.edu/Caesar/gallic.3.3.html)|
|모사강 진영 습격 `mosa`|기원전 55년 무렵 · 모사강과 라인강 합류부로 전하는 곳|우시페테스와 텡크테리|교섭단을 붙잡고 진영을 공격한 총독|[카이사르 『갈리아 전기』 4권 12~15장](https://classics.mit.edu/Caesar/gallic.4.4.html) · [플루타르코스 『카이사르전』 22장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|열흘 만의 다리 `bridge`|기원전 55년 무렵 · 라인강|이야기|다리 건설을 감독한 총독|[카이사르 『갈리아 전기』 4권 16~19장](https://classics.mit.edu/Caesar/gallic.4.4.html) · [플루타르코스 『카이사르전』 22장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|세상 끝의 섬 `island`|기원전 55년 무렵 · 갈리아 북쪽 해안|이야기|첫 해협 횡단을 준비한 총독|[카이사르 『갈리아 전기』 4권 20~23장](https://classics.mit.edu/Caesar/gallic.4.4.html)|
|브리타니아 상륙전 `britannia`|기원전 55년 무렵 · 브리타니아 남동쪽 해안|해안을 지키던 브리타니아인|첫 원정의 상륙을 지휘한 총독|[카이사르 『갈리아 전기』 4권 23~26장](https://classics.mit.edu/Caesar/gallic.4.4.html)|
|보름달 밀물 `tide`|기원전 55년 무렵 · 브리타니아 해안|이야기|손상된 선단을 수습하는 총독|[카이사르 『갈리아 전기』 4권 28~31장](https://classics.mit.edu/Caesar/gallic.4.4.html)|
|밀밭의 전차 `chariots`|기원전 55년 무렵 · 첫 상륙지 인근 밀밭|브리타니아 전차대|제7군단을 직접 구원한 지휘관|[카이사르 『갈리아 전기』 4권 32~34장](https://classics.mit.edu/Caesar/gallic.4.4.html)|
|**바닷가 진영 앞의 결전** `cjShore`|기원전 55년 무렵 · 브리타니아 첫 상륙지의 진영|브리타니아 연합군|진영 밖에 전열을 세운 총독|[카이사르 『갈리아 전기』 4권 34~36장](https://classics.mit.edu/Caesar/gallic.4.4.html)|
|자유로운 사람 `dumnorix`|기원전 54년 무렵 · 이티우스 항구|이야기|갈리아 유력자들의 동행을 결정한 총독|[카이사르 『갈리아 전기』 5권 5~8장](https://classics.mit.edu/Caesar/gallic.5.5.html)|
|**잘라 눕힌 나무들** `cjWood`|기원전 54년 무렵 · 두 번째 상륙지 내륙의 숲|브리타니아 전사들|야간 행군 뒤 강을 건넌 지휘관|[카이사르 『갈리아 전기』 5권 8~10장](https://classics.mit.edu/Caesar/gallic.5.5.html)|
|**두 대대 사이의 전차** `cjLaberius`|기원전 54년 무렵 · 카시벨라우누스군과 대치한 진영 앞|브리타니아 기병과 전차대|초병을 구원할 부대를 보낸 지휘관|[카이사르 『갈리아 전기』 5권 15~17장](https://classics.mit.edu/Caesar/gallic.5.5.html)|
|타메시스강 도하 `tamesis`|기원전 54년 무렵 · 타메시스강 여울|카시벨라우누스군|도하를 명한 총독|[카이사르 『갈리아 전기』 5권 18장](https://classics.mit.edu/Caesar/gallic.5.5.html)|
|푸른 물감 `paint`|기원전 54년 무렵 · 브리타니아 남동부|이야기|섬의 주민을 서술한 원정 지휘관|[카이사르 『갈리아 전기』 5권 14~19장](https://classics.mit.edu/Caesar/gallic.5.5.html)|
|카시벨라우누스의 요새 `stronghold`|기원전 54년 무렵 · 타메시스강 북쪽의 숲과 늪|카시벨라우누스군|두 방향에서 요새를 공격한 총독|[카이사르 『갈리아 전기』 5권 20~22장](https://classics.mit.edu/Caesar/gallic.5.5.html)|
|두 통의 편지 `letter`|기원전 54년 무렵 · 갈리아 겨울 진영들|이야기|가족의 죽음과 동료의 전멸 소식을 접한 지휘관|[카이사르 『갈리아 전기』 5권 24~37장](https://classics.mit.edu/Caesar/gallic.5.5.html) · [플루타르코스 『카이사르전』 23장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|풀로와 보레누스 `rivals`|기원전 54년 무렵 · 퀸투스 키케로의 겨울 진영|이야기|전령을 기다리던 구원군 지휘관|[카이사르 『갈리아 전기』 5권 44~48장](https://classics.mit.edu/Caesar/gallic.5.5.html)|
|키케로 진영 구원전 `relief`|기원전 54년 무렵 · 네르비 땅의 겨울 진영 인근|네르비와 동맹군|키케로를 구하러 온 총사령관|[카이사르 『갈리아 전기』 5권 46~52장](https://classics.mit.edu/Caesar/gallic.5.5.html)|
|자르지 않은 수염 `beard`|기원전 53년 무렵 · 갈리아 북동부와 라인강|이야기|반란을 추적하는 총독|[카이사르 『갈리아 전기』 6권 29~43장](https://classics.mit.edu/Caesar/gallic.6.6.html)|
|여섯 자의 눈 `uprising`|기원전 52년 무렵 · 케나붐과 케벤나산맥|이야기|겨울에 고개를 넘는 지휘관|[카이사르 『갈리아 전기』 7권 3~10장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|**케나붐의 한밤중** `cjCenabum`|기원전 52년 무렵 · 케나붐과 리게르강의 다리|카르누테스|야간에 성문을 공격한 총독|[카이사르 『갈리아 전기』 7권 11장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|노비오두눔 전투 `noviodunum`|기원전 52년 무렵 · 비투리게스의 노비오두눔|갈리아 연합 기병|성밖의 기병전을 지휘한 총독|[카이사르 『갈리아 전기』 7권 12~13장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|남겨 둔 성 `avaricum-eve`|기원전 52년 무렵 · 아바리쿰 성밖|이야기|군량 부족에 직면한 포위군 총사령관|[카이사르 『갈리아 전기』 7권 14~18장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|아바리쿰 공성전 `avaricum`|기원전 52년 무렵 · 비투리게스의 아바리쿰|갈리아 연합 수비군|공성 둑과 탑을 지휘한 총독|[카이사르 『갈리아 전기』 7권 17~28장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|지고도 커진 이름 `ashes`|기원전 52년 무렵 · 함락 뒤 아바리쿰|이야기|갈리아군의 반응을 전한 기록자|[카이사르 『갈리아 전기』 7권 28~31장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|**게르고비아 아래 작은 진영** `cjLower`|기원전 52년 무렵 · 게르고비아 아래 언덕|아르베르니 수비대|야간 기습대를 이끈 총독|[카이사르 『갈리아 전기』 7권 36장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|게르고비아 전투 `gergovia`|기원전 52년 무렵 · 게르고비아 성벽 아래|베르킨게토릭스군|후퇴를 수습한 총사령관|[카이사르 『갈리아 전기』 7권 45~53장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|신전에 걸린 칼 `lutetia`|기원전 52년 무렵 · 게르고비아를 떠나 다시 합류하는 길|이야기|라비에누스를 기다린 총사령관|[카이사르 『갈리아 전기』 7권 52~62장](https://classics.mit.edu/Caesar/gallic.7.7.html) · [플루타르코스 『카이사르전』 26장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|게르만 기병 `vingeanne`|기원전 52년 무렵 · 세콰니 쪽으로 가는 길 · 위치 이견|갈리아 연합 기병|행군 대열을 방어한 지휘관|[카이사르 『갈리아 전기』 7권 66~68장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|**알레시아 성문 앞의 말들** `cjInner`|기원전 52년 무렵 · 알레시아 성 아래 평원|성 안의 갈리아 기병|첫 기병전의 지원을 결정한 총사령관|[카이사르 『갈리아 전기』 7권 70~71장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|두 겹의 벽 `lines`|기원전 52년 무렵 · 알레시아 성과 포위선 사이|이야기|양면 방어선을 구축한 총사령관|[카이사르 『갈리아 전기』 7권 71~78장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|**바깥 성벽 너머의 원군** `cjOuter`|기원전 52년 무렵 · 알레시아 외곽 방어선 앞|갈리아 구원군|기병을 평원에 내보낸 지휘관|[카이사르 『갈리아 전기』 7권 79~80장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|알레시아의 밤 `alesia-night`|기원전 52년 무렵 · 알레시아의 포위선|성안 병력과 구원군|위급한 구간에 지원군을 돌린 총사령관|[카이사르 『갈리아 전기』 7권 81~82장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|붉은 망토 `last-day`|기원전 52년 무렵 · 알레시아 북쪽 고지|이야기|두 방향의 방어를 맡은 총사령관|[카이사르 『갈리아 전기』 7권 83~87장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|알레시아 전투 `alesia`|기원전 52년 무렵 · 알레시아의 북쪽 진영|갈리아 연합군|위기에 직접 나선 포위군 총사령관|[카이사르 『갈리아 전기』 7권 83~90장](https://classics.mit.edu/Caesar/gallic.7.7.html)|
|말없이 앉은 왕 `surrender`|기원전 52년 무렵 · 알레시아|이야기|항복을 접수한 총사령관|[카이사르 『갈리아 전기』 7권 89~90장](https://classics.mit.edu/Caesar/gallic.7.7.html) · [플루타르코스 『카이사르전』 27장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|여덟 번째 책 `last-tribes`|기원전 51년 무렵 · 벨로바키의 땅|이야기|겨울에도 병력을 이끈 총독|[히르티우스 『갈리아 전기』 8권 1~7장](https://classics.mit.edu/Caesar/gallic.8.8.html) · [수에토니우스 『율리우스』 56장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|늦게 도착한 사람 `bellovaci`|기원전 51년 무렵 · 벨로바키의 숲과 강 사이|이야기|선발대의 교전이 끝나고 도착한 총사령관|[히르티우스 『갈리아 전기』 8권 18~20장](https://classics.mit.edu/Caesar/gallic.8.8.html)|
|벼랑 속의 샘 `spring`|기원전 51년 무렵 · 욱셀로두눔|이야기|선발 부대에 합류해 지형을 살핀 총독|[히르티우스 『갈리아 전기』 8권 39~41장](https://classics.mit.edu/Caesar/gallic.8.8.html)|
|욱셀로두눔 공성전 `uxellodunum`|기원전 51년 무렵 · 욱셀로두눔의 샘|욱셀로두눔 수비군|선발 부대에 합류해 수원을 끊은 총독|[히르티우스 『갈리아 전기』 8권 39~44장](https://classics.mit.edu/Caesar/gallic.8.8.html)|
|조용해진 갈리아 `hands`|기원전 51년 무렵 · 욱셀로두눔에서 갈리아 각지로|이야기|처벌 뒤 민심을 수습하는 총독|[히르티우스 『갈리아 전기』 8권 44~49장](https://classics.mit.edu/Caesar/gallic.8.8.html)|
|주사위 `rubicon`|기원전 49년 무렵 · 루비콘강|이야기|이탈리아로 무장 진입한 총독|[플루타르코스 『카이사르전』 32장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 31~32장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|**코르피니움의 다리** `cjCorfinium`|기원전 49년 무렵 · 코르피니움 성밖의 다리|도미티우스 아헤노바르부스군|군단을 이끌고 접근한 지휘관|[카이사르 『내전기』 1권 16~23장](https://classics.mit.edu/Caesar/civil.1.1.html)|
|돌려보낸 짐 `clemency`|기원전 49년 무렵 · 코르피니움|이야기|적장을 풀어 준 지휘관|[카이사르 『내전기』 1권 22~23장](https://classics.mit.edu/Caesar/civil.1.1.html) · [플루타르코스 『카이사르전』 34장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|브룬디시움 항구 `brundisium`|기원전 49년 무렵 · 브룬디시움 항구|폼페이우스군|항구 봉쇄를 지휘한 공격군|[카이사르 『내전기』 1권 25~29장](https://classics.mit.edu/Caesar/civil.1.1.html)|
|장군 없는 군대 `treasury`|기원전 49년 무렵 · 로마 국고|이야기|서부 작전을 준비한 지휘관|[플루타르코스 『카이사르전』 35장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|일레르다 전투 `ilerda`|기원전 49년 무렵 · 일레르다 성과 진영 사이|아프라니우스와 페트레이우스군|높은 곳을 놓고 싸운 총사령관|[카이사르 『내전기』 1권 43~47장](https://classics.mit.edu/Caesar/civil.1.1.html)|
|떠내려간 다리 `flood`|기원전 49년 무렵 · 시코리스강|이야기|부서진 다리를 대신할 길을 찾는 지휘관|[카이사르 『내전기』 1권 48~54장](https://classics.mit.edu/Caesar/civil.1.1.html)|
|시코리스강 추격전 `sicoris`|기원전 49년 무렵 · 시코리스강 건너 산길|아프라니우스와 페트레이우스군|도하와 우회 추격을 지휘한 총사령관|[카이사르 『내전기』 1권 63~72장](https://classics.mit.edu/Caesar/civil.1.1.html)|
|서로의 천막 `brothers`|기원전 49년 무렵 · 일레르다 부근과 지중해에서 온 보고|이야기|항복 조건을 정하는 총사령관|[카이사르 『내전기』 1권 74~87장](https://classics.mit.edu/Caesar/civil.1.1.html) · [카이사르 『내전기』 2권 22~23장](https://classics.mit.edu/Caesar/civil.2.2.html)|
|카이사르의 운 `boat`|기원전 48년 무렵 · 아드리아해|이야기|지원군을 기다리던 총사령관|[플루타르코스 『카이사르전』 38장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [카이사르 『내전기』 3권 25~30장](https://classics.mit.edu/Caesar/civil.3.3.html)|
|9군단의 언덕 `dyrrhachium-hill`|기원전 48년 무렵 · 디라키움 외곽의 언덕|폼페이우스군|제9군단의 퇴각을 엄호한 총사령관|[카이사르 『내전기』 3권 45~46장](https://classics.mit.edu/Caesar/civil.3.3.html)|
|풀뿌리 빵 `roots`|기원전 48년 무렵 · 디라키움 포위선|이야기|식량이 모자란 공격군 지휘관|[카이사르 『내전기』 3권 47~49장](https://classics.mit.edu/Caesar/civil.3.3.html)|
|디라키움 전투 `dyrrhachium`|기원전 48년 무렵 · 디라키움 부근 옛 진영|폼페이우스군|역습 실패 뒤 병력을 수습한 지휘관|[카이사르 『내전기』 3권 66~72장](https://classics.mit.edu/Caesar/civil.3.3.html) · [수에토니우스 『율리우스』 62장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|가장 괴로운 밤 `night`|기원전 48년 무렵 · 디라키움을 떠나는 길|이야기|패잔병을 추스르는 지휘관|[플루타르코스 『카이사르전』 39장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [카이사르 『내전기』 3권 73~75장](https://classics.mit.edu/Caesar/civil.3.3.html)|
|곰피 공성전 `gomphi`|기원전 48년 무렵 · 테살리아 곰피|곰피 수비군|닫힌 성을 곧바로 공격한 지휘관|[카이사르 『내전기』 3권 80~81장](https://classics.mit.edu/Caesar/civil.3.3.html)|
|거두다 만 천막 `eve`|기원전 48년 무렵 · 테살리아 평원|이야기|진영을 옮기려다가 멈춘 지휘관|[카이사르 『내전기』 3권 85~87장](https://classics.mit.edu/Caesar/civil.3.3.html) · [플루타르코스 『카이사르전』 43장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|파르살루스 전투 `pharsalus`|기원전 48년 무렵 · 테살리아 파르살루스|폼페이우스군|예비대를 숨겨 배치한 총사령관|[카이사르 『내전기』 3권 88~99장](https://classics.mit.edu/Caesar/civil.3.3.html)|
|저들이 원했다 `wished`|기원전 48년 무렵 · 파르살루스의 패군 진영|이야기|포로와 전사자를 살피는 승자|[카이사르 『내전기』 3권 96~99장](https://classics.mit.edu/Caesar/civil.3.3.html) · [플루타르코스 『카이사르전』 46장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|낡은 배 조각 `pelusium`|기원전 48년 무렵 · 이집트 펠루시움 앞바다|이야기|도주한 폼페이우스를 뒤쫓는 추격자|[플루타르코스 『폼페이우스전』 77~80장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/pompey%2A.html) · [카이사르 『내전기』 3권 103~104장](https://classics.mit.edu/Caesar/civil.3.3.html)|
|말하는 자루 `carpet`|기원전 48년 무렵 · 알렉산드리아 왕궁|이야기|남매의 다툼에 개입한 집정관|[플루타르코스 『카이사르전』 48~49장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|알렉산드리아 시가전 `alexandria`|기원전 48년 무렵 · 알렉산드리아 왕궁과 항구|아킬라스군|이집트 왕실 분쟁에 개입한 집정관|[카이사르 『내전기』 3권 109~112장](https://classics.mit.edu/Caesar/civil.3.3.html) · [플루타르코스 『카이사르전』 49장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|짜진 우물 `wells`|기원전 48년 무렵 · 알렉산드리아의 로마 점령 구역|이야기|식수를 구하려는 지휘관|[『알렉산드리아 전쟁기』 5~9장](https://classics.mit.edu/Caesar/alexandrian.html) · [플루타르코스 『카이사르전』 49장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|**케르소네소스의 수송선** `cjCherson`|기원전 48년 무렵 · 알렉산드리아 부근의 케르소네소스|알렉산드리아 함대|수송선을 마중 나온 함대 지휘관|[『알렉산드리아 전쟁기』 9~12장](https://classics.mit.edu/Caesar/alexandrian.html)|
|에우노스토스 해전 `eunostos`|기원전 48년 말~47년 초 무렵 · 알렉산드리아 에우노스토스 항구|가니메데스의 함대|함대를 이끌고 진입한 총사령관|[『알렉산드리아 전쟁기』 13~16장](https://classics.mit.edu/Caesar/alexandrian.html)|
|**파로스의 모래톱** `cjIsland`|기원전 47년 무렵 · 파로스섬의 해안|파로스 수비군|해상 상륙을 지휘한 총사령관|[『알렉산드리아 전쟁기』 17~19장](https://classics.mit.edu/Caesar/alexandrian.html)|
|파로스섬 둑길 전투 `heptastadion`|기원전 47년 무렵 · 파로스와 도시를 잇는 둑길|알렉산드리아군|철수 중 직접 바다에 뛰어든 지휘관|[『알렉산드리아 전쟁기』 19~21장](https://classics.mit.edu/Caesar/alexandrian.html) · [플루타르코스 『카이사르전』 49장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|왕의 눈물 `cloak`|기원전 47년 무렵 · 알렉산드리아 항구|이야기|물에서 살아 돌아온 총사령관|[수에토니우스 『율리우스』 64장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html) · [『알렉산드리아 전쟁기』 21~24장](https://classics.mit.edu/Caesar/alexandrian.html)|
|나일강 전투 `nile`|기원전 47년 무렵 · 나일강 유역의 왕군 진지|프톨레마이오스 13세의 군대|구원군과 합류해 공격한 총사령관|[『알렉산드리아 전쟁기』 26~32장](https://classics.mit.edu/Caesar/alexandrian.html)|
|강이 시작되는 곳 `river`|기원전 47년 무렵 · 나일강과 알렉산드리아|이야기|이집트 왕실의 통치자를 정한 승자|[『알렉산드리아 전쟁기』 31~33장](https://classics.mit.edu/Caesar/alexandrian.html) · [플루타르코스 『카이사르전』 49장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|젤라 전투 `zela`|기원전 47년 무렵 · 폰토스 젤라|파르나케스 2세의 군대|제6군단과 함께 싸운 총사령관|[『알렉산드리아 전쟁기』 72~78장](https://classics.mit.edu/Caesar/alexandrian.html) · [플루타르코스 『카이사르전』 50장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|세 낱말 `veni`|기원전 47년 무렵 · 젤라에서 로마로 보낸 소식|이야기|승전 소식을 보낸 집정관|[플루타르코스 『카이사르전』 50장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 37장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|시민 여러분 `quirites`|기원전 47년 무렵 · 로마|이야기|전역을 요구하는 장병과 마주한 지휘관|[수에토니우스 『율리우스』 70장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|**하드루메툼에서 물러나는 길** `cjHadrum`|기원전 47년 말 · 당시 로마력 · 하드루메툼 성밖|수비대와 유바의 기병|상륙 직후 후위를 지킨 지휘관|[『아프리카 전쟁기』 3~7장](https://classics.mit.edu/Caesar/african.html)|
|루스피나 전투 `ruspina`|기원전 46년 무렵 · 루스피나 인근 평지|라비에누스와 누미디아 기병|군량을 구하다 포위된 지휘관|[『아프리카 전쟁기』 12~19장](https://classics.mit.edu/Caesar/african.html)|
|바닷말 `seaweed`|기원전 46년 무렵 · 루스피나 부근|이야기|군량과 말먹이를 구하는 지휘관|[플루타르코스 『카이사르전』 52장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [『아프리카 전쟁기』 20~36장](https://classics.mit.edu/Caesar/african.html)|
|우지타 전투 `uzitta`|기원전 46년 무렵 · 우지타 부근 산등성이|라비에누스의 기병과 경무장병|보루를 이으며 고지를 확보한 지휘관|[『아프리카 전쟁기』 37~40장](https://classics.mit.edu/Caesar/african.html)|
|**제타에서 돌아오는 짐수레** `cjZeta`|기원전 46년 무렵 · 제타에서 아가르 진영으로 가는 길|라비에누스와 아프라니우스군|습격에 맞서 귀환을 이끈 지휘관|[『아프리카 전쟁기』 68~70장](https://classics.mit.edu/Caesar/african.html)|
|**테게아의 넓어지는 날개** `cjTegea`|기원전 46년 무렵 · 테게아 일대|파키데이우스군|기병을 출격시키고 보병을 지원한 총사령관|[『아프리카 전쟁기』 78~79장](https://classics.mit.edu/Caesar/african.html)|
|코끼리 길들이기 `elephants`|기원전 46년 무렵 · 아프리카의 로마 진영|이야기|코끼리 대응 훈련을 시킨 지휘관|[『아프리카 전쟁기』 72장](https://classics.mit.edu/Caesar/african.html)|
|탑수스 전투 `thapsus`|기원전 46년 무렵 · 탑수스 일대|스키피오와 유바의 군대|공격을 준비한 총사령관 · 지휘 범위 이견|[『아프리카 전쟁기』 79~86장](https://classics.mit.edu/Caesar/african.html) · [플루타르코스 『카이사르전』 53장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|아까운 죽음 `cato`|기원전 46년 무렵 · 우티카|이야기|카토의 죽음을 전해 들은 승자|[플루타르코스 『카이사르전』 54장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [『아프리카 전쟁기』 88~90장](https://classics.mit.edu/Caesar/african.html)|
|네 번의 개선식 `triumph`|기원전 46년 무렵 · 로마 개선 행렬|이야기|네 차례 개선한 독재관|[수에토니우스 『율리우스』 37~41장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html) · [플루타르코스 『카이사르전』 55장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|열다섯 달의 한 해 `calendar`|기원전 46년 무렵 · 로마|이야기|달력을 개정한 최고 제사장|[수에토니우스 『율리우스』 40장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|폼페이우스의 아들들 `sons`|기원전 45년 무렵 · 에스파냐 코르두바 인근|이야기|두 아들의 세력과 맞선 총사령관|[『에스파냐 전쟁기』 2~5장](https://classics.mit.edu/Caesar/spanish.html)|
|**코르두바 앞의 좁은 다리** `cjBaetis`|기원전 45년 무렵 · 코르두바와 바에티스강|그나이우스 폼페이우스군|도시의 보급선을 노린 지휘관|[『에스파냐 전쟁기』 4~6장](https://classics.mit.edu/Caesar/spanish.html)|
|아테구아 공성전 `ategua`|기원전 45년 무렵 · 에스파냐 아테구아|폼페이우스파 수비군|야간에 이동해 성을 포위한 총사령관|[『에스파냐 전쟁기』 6~19장](https://classics.mit.edu/Caesar/spanish.html)|
|갈라선 형제들 `walls`|기원전 45년 무렵 · 아테구아와 인근 도시|이야기|성의 항복을 받은 지휘관|[『에스파냐 전쟁기』 17~23장](https://classics.mit.edu/Caesar/spanish.html)|
|소리카리아 전투 `soricaria`|기원전 45년 무렵 · 소리카리아 부근 고지|그나이우스 폼페이우스군|강과 언덕을 다툰 지휘관|[『에스파냐 전쟁기』 23~25장](https://classics.mit.edu/Caesar/spanish.html)|
|문다 전투 `munda`|기원전 45년 무렵 · 에스파냐 문다 부근|폼페이우스파와 라비에누스|비탈에서 결전을 지휘한 총사령관|[『에스파냐 전쟁기』 28~32장](https://classics.mit.edu/Caesar/spanish.html) · [플루타르코스 『카이사르전』 56장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|살려고 싸운 날 `for-life`|기원전 45년 무렵 · 문다의 전장|이야기|옛 부하의 죽음을 확인한 총사령관|[『에스파냐 전쟁기』 31~32장](https://classics.mit.edu/Caesar/spanish.html) · [플루타르코스 『카이사르전』 56장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
|**성 안에서 갈라진 코르두바** `cjCorduba`|기원전 45년 무렵 · 문다 전투 뒤 코르두바|폼페이우스파 잔여 병력|도시를 포위한 총사령관|[『에스파냐 전쟁기』 33~34장](https://classics.mit.edu/Caesar/spanish.html)|
|**히스팔리스의 불붙은 배** `cjHispalis`|기원전 45년 무렵 · 히스팔리스와 바에티스강 하류|루시타니아 병력과 폼페이우스파|성 밖에서 대응을 정한 총사령관|[『에스파냐 전쟁기』 35~36장](https://classics.mit.edu/Caesar/spanish.html)|
|두 번 물리친 띠 `diadem`|기원전 44년 무렵 · 로마 포룸|이야기|종신 독재관|[플루타르코스 『카이사르전』 60~61장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 79장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|이두스 전날 `omens`|기원전 44년 무렵 · 로마의 관저|이야기|원로원 출석을 망설인 독재관|[플루타르코스 『카이사르전』 63~64장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 81장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|3월의 이두스 `ides`|기원전 44년 3월 15일 · 폼페이우스 회의장|이야기|원로원에 출석한 독재관|[플루타르코스 『카이사르전』 65~66장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html) · [수에토니우스 『율리우스』 82장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html)|
|유언장 `will`|기원전 44년 무렵 · 로마 포룸|이야기|유언이 공개된 사망자|[수에토니우스 『율리우스』 83~85장](https://penelope.uchicago.edu/Thayer/e/roman/texts/suetonius/12caesars/julius%2A.html) · [플루타르코스 『카이사르전』 68장](https://penelope.uchicago.edu/Thayer/e/roman/texts/plutarch/lives/caesar%2A.html)|
