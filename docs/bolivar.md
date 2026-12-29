# 31편 시몬 볼리바르 · 두 번의 카라보보와 두 번의 보고타

[30묶음](history-group30.md) · [장면 순서](../data/scenario-bolivar.js) · [사건별 해설과 자료](../data/history/group30-bolivar.js) · [앞부분](../data/stories/bolivar/young.js) · [뒷부분](../data/stories/bolivar/colombia.js)

베네수엘라 카라카스에서 1783년 7월 24일 태어나 1830년 12월 17일 산타마르타의 산페드로 알레한드리노 농장에서 숨졌다. [베네수엘라 역사사전의 전기](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/b/bolivar-simon/)와 [콜롬비아 공화국은행의 전기](https://enciclopedia.banrepcultural.org/Sim%C3%B3n_Bol%C3%ADvar)를 대조했다. 마지막 장의 [1842년 유해 귀향](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/r/repatriacion-de-los-restos-de-bolivar/)은 사후 사건이라 나이를 붙이지 않는다.

본편 전투 21개를 유지하고 18개를 더했다. 총 39전과 독립 이야기 33장에 탐구 72개를 붙였다. 새 임무 직전의 배경 18장은 전투와 사건표를 공유한다. 별도 재현으로 옮긴 전투는 없다. 첫 두 전투에서 그는 미란다 휘하의 장교이자 항구의 책임자였다. 뒤에는 다른 사람에게 최종 공격을 맡긴 현장도 있어 지휘 관계를 나누어 적었다.

## 전장 대조

표의 자료는 지명과 전역을 설명하는 대목에 연결된다. 새 ID는 `bv`로 시작한다. 시간 벌기, 제압할 부대 수, 타일별 위치와 전술 수치는 같은 사건에서 가능했을 행동을 구성한 게임 규칙이다.

|시기와 장소|단계 ID|현장과 상대를 확인한 대목|근거|
|---|---|---|---|
|1811년 7~8월 · 베네수엘라 발렌시아|`bvValencia`|미란다의 진압군에 장교로 참가해 왕당파와 교전했다.|[시몬 볼리바르](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/b/bolivar-simon/)|
|1812년 6월 말~7월 6일 · 푸에르토카베요|`bvCabello`|산펠리페 반란군이 포격하자 요지를 지키고 항복을 요구하다가 철수했다.|[푸에르토카베요의 반란](https://bibliofep.fundacionempresaspolar.org/_custom/static/cronologia_hv/zoom/s19/1812-10.html)|
|1812년 12월 하순 · 막달레나강 과말|`bvGuamal`|몸포스의 지원을 받아 강변 왕당파를 공격했다.|[독립 전쟁과 막달레나강](https://www.banrepcultural.org/biblioteca-virtual/credencial-historia/numero-291/el-rio-magdalena-en-la-guerra-de-independencia)|
|1812년 12월 28일 · 막달레나강 엘방코|`bvBanco`|엘방코 진지를 공격하자 수비대가 치리과나 방면으로 물러났다.|[독립 전쟁과 막달레나강](https://www.banrepcultural.org/biblioteca-virtual/credencial-historia/numero-291/el-rio-magdalena-en-la-guerra-de-independencia)|
|1813년 1월 1일 · 사파토사 늪과 치리과나로 가는 길|`chiriguana`|공화군이 사파토사 늪을 돌아가는 엘방코 수비대를 추격해 붙잡았다.|[독립 전쟁과 막달레나강](https://www.banrepcultural.org/biblioteca-virtual/credencial-historia/numero-291/el-rio-magdalena-en-la-guerra-de-independencia)|
|1813년 1월 초 · 막달레나강 타말라메케|`bvTamalameque`|강으로 복귀해 카프마니의 부대를 쳤다.|[독립 전쟁과 막달레나강](https://www.banrepcultural.org/biblioteca-virtual/credencial-historia/numero-291/el-rio-magdalena-en-la-guerra-de-independencia)|
|1813년 2월 · 아과다 고개|`bvAguada`|오카냐와 살라사르 사이에서 길을 막은 왕당파를 격퇴했다.|[1813년 해방 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-admirable/)|
|1813년 2월 28일 · 산호세 데 쿠쿠타|`cucuta`|쿠쿠타에서 라몬 코레아를 꺾고 진군 허가를 기다렸다.|[1813년 해방 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-admirable/)|
|1813년 7월 31일 · 타과네스 들판|`taguanes`|이스키에르도를 상대로 보병을 전진시키고 기병의 우회를 지휘했다.|[타과네스 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/t/taguanes-batalla-de/)|
|1813년 8월 30일 밤 · 푸에르토카베요 솔라노 고지|`bvSolano`|밤 10시 항구의 왕당파를 급습했다. 목책 뒤로 밀어냈으나 항구 전체를 얻지 못했다.|[푸에르토카베요 포위전](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/s/sitios-de-puerto-cabello/)|
|1813년 9월 30일 · 바르불라 고지|`barbula`|보바디야의 고지에 히라르도트 등 세 부대를 투입했다.|[바르불라 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/b/barbula-batalla-de/)|
|1813년 11월 10일 · 바르키시메토 동쪽 평지|`bvBarquisimeto`|세바요스에게 패해 산카를로스로 물러났다.|[1813~1814년 전역](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-de-1813-1814/)|
|1813년 11월 23~25일 · 비히리마 고지|`vigirima`|23일 저녁 볼리바르가 증원군과 합류했다. 리바스가 25일 살로몬에게 최종 공격을 가했다.|[비히리마 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/v/vigirima-batalla-de/)|
|1813년 12월 5일 · 아라우레|`araure`|세바요스와 야녜스를 함께 상대했다.|[1813~1814년 전역](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-de-1813-1814/)|
|1814년 2월 28일 · 산마테오 농장|`sanMateo`|농장 일대에 방어선을 두고 보베스를 막았다.|[1813~1814년 전역](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-de-1813-1814/)|
|1814년 3월 25일 · 산마테오의 농장 건물|`ingenio`|3월 25일 보베스의 별도 공격을 다시 방어했다.|[1813~1814년 전역](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-de-1813-1814/)|
|1814년 5월 28일 · 카라보보 평원|`carabobo1814`|마리뇨와 병력을 합쳐 카히갈을 꺾었다.|[1814년 카라보보 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/carabobo-batalla-de-1/)|
|1814년 6월 15일 · 라푸에르타 협곡|`laPuerta`|보베스에게 포위당해 라빅토리아 방면으로 물러났다.|[라푸에르타 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/l/la-puerta-batalla-de/)|
|1814년 8월 17일 · 아라과 데 바르셀로나|`bvAragua`|베르무데스를 도우러 와 모랄레스의 도하에 맞섰다. 패전 뒤 피신했다.|[아라과 데 바르셀로나 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/a/aragua-de-barcelona-batalla-de/)|
|1814년 12월 12일 · 산타페 데 보고타|`bvBogota`|누에바그라나다 연합 의회의 명으로 쿤디나마르카의 알바레스 정부를 제압했다.|[쿤디나마르카의 마누엘 베르나르도 알바레스](https://enciclopedia.banrepcultural.org/Manuel_Bernardo_%C3%81lvarez_del_Casal)|
|1816년 6월 1일 · 카루파노|`bvCarupano`|피니요스를 상대한 원정의 총지휘자였다. 마리뇨가 두 부대의 상륙을 이끌었다.|[카루파노와 해방령](https://bibliofep.fundacionempresaspolar.org/_custom/static/cronologia_hv/zoom/s19/1816-3.html)|
|1816년 7월 14일 · 오쿠마레 내륙 로스아과카테스|`bvAguacates`|수블레테를 구원하러 왔다가 모랄레스에게 패했다.|[로스아과카테스 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/l/los-aguacates-batalla-de/)|
|1817년 1월 9일 · 클라리네스|`bvClarines`|기만 작전 도중 히메네스에게 패해 바르셀로나로 돌아갔다.|[클라리네스와 과야나](https://bibliofep.fundacionempresaspolar.org/_custom/static/cronologia_hv/zoom/s19/1817-1.html)|
|1817년 2월 8일 · 베네수엘라 바르셀로나|`bvBarcelona`|마리뇨의 구원을 요청하고 수도원 일대에서 레알의 공격을 받았다.|[바르셀로나의 구원 요청](https://academiahistoria.org.co/boletines/BHA-284.pdf#page=25)|
|1817년 4~7월 · 오리노코강 앙고스투라|`bvAngostura`|피아르의 승리를 바탕으로 왕당파가 지키는 앙고스투라의 포위 지휘를 맡았다.|[과야나 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-de-guayana/)|
|1817년 7월 4일 · 카사코이마 늪지|`casacoima`|과야나의 수상 작전을 준비하던 중 왕당파의 기습을 받았다.|[카사코이마의 볼리바르](https://ahcarabobo.com/publicaciones/simon-bolivar-el-loco-de-casacoima)|
|1818년 2월 12일 · 칼라보소 근교의 초원|`calabozo`|파에스와 합류한 뒤 모리요를 초원에서 격퇴했다.|[1818년 중부 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-del-centro/)|
|1818년 2월 16일 · 과리코 엘솜브레로|`bvSombrero`|모리요를 추격해 맞붙었다. 아래 중부 원정 기사는 공화파 승리로 보고 연표의 판정은 미결이다.|[칼라보소와 엘솜브레로](https://bibliofep.fundacionempresaspolar.org/_custom/static/cronologia_hv/zoom/s19/1818-1.html)|
|1818년 3월 16일 · 세멘 협곡|`semen`|모랄레스의 선봉과 모리요의 주력을 차례로 맞아 패했다.|[1818년 중부 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-del-centro/)|
|1818년 3월 26일 · 오르티스|`bvOrtiz`|라토레를 추격해 교전한 뒤 양군이 각기 물러났다.|[1818년 중부 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-del-centro/)|
|1818년 4월 17일 밤 · 링콘 데 로스 토로스|`rincon`|레노발레스의 야습을 받고 숙영지를 벗어났다.|[1818년 중부 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-del-centro/)|
|1819년 3월 27일 · 아푸레의 가마라 압착장|`bvGamarra`|사탕수수 압착장 부근에서 페레이라를 상대해 뚜렷한 결론을 내지 못했다.|[가마라와 아라우카강](https://bibliofep.fundacionempresaspolar.org/_custom/static/cronologia_hv/zoom/s19/1819-3.html)|
|1819년 7월 11일 · 가메사와 토파가|`gameza`|바레이로와 싸운 뒤 가메사로, 상대는 토파가로 돌아갔다.|[누에바그라나다 해방 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-libertadora-de-la-nueva-granada/)|
|1819년 7월 25일 · 바르가스 늪|`vargas`|바레이로의 공세에 맞서 기병 등을 동원해 반격했다.|[바르가스 늪 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/p/pantano-de-vargas-batalla-de/)|
|1819년 8월 7일 · 테아티노스강 보야카 다리|`boyaca`|왕당파 선봉을 맡은 산탄데르와 본대를 상대할 안소아테기를 지휘했다.|[보야카 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/b/boyaca-batalla-de/)|
|1821년 6월 24일 · 카라보보 평원|`carabobo`|라토레의 진지를 우회하려 파에스의 사단을 움직였다.|[1821년 카라보보 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/carabobo-batalla-de/)|
|1822년 4월 7일 · 갈레라스 화산 기슭 봄보나|`bombona`|가르시아를 상대로 토레스에게 정면을, 발데스에게 사면의 길을 맡겼다.|[봄보나 전투](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/b/bombona-batalla-de/)|
|1823년 7월 17일 · 이바라|`ibarra`|파스토의 왕당파 지휘관 아구알롱고를 이바라에서 꺾었다.|[그란콜롬비아](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/g/gran-colombia/)|
|1824년 8월 6일 · 페루 후닌 고원|`junin`|칸테라크와 교전했다. 후방을 급습한 부대는 이시도로 수아레스의 기병이었다.|[1824년의 두 전투](https://bicentenario.gob.pe/biblioteca/storage/app/uploads/public/67b/f6c/e2c/67bf6ce2cbfcd145300336.pdf#page=16)|

## 다른 지휘관과 판단을 보류한 사건

- [1812~1813년 막달레나강](https://www.banrepcultural.org/biblioteca-virtual/credencial-historia/numero-291/el-rio-magdalena-en-la-guerra-de-independencia)에서 테네리페의 항복, 플라토와 삼브라노의 확보, 몸포스의 환영과 오카냐 입성까지 모두 전투로 세지 않았다. 무력 공격이 구체적으로 드러나는 과말·엘방코·치리과나 방면 추격·타말라메케를 각각 제시했다. 가짜 편지 이야기는 전기의 일화로 두고 아과다의 실전과 동일시하지 않는다.
- [1813년 해방 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-admirable/)에서 니키타오와 로스오르코네스의 전투는 리바스가 맡았다. [이후의 전역](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-de-1813-1814/)에서 라스트린체라스는 델루야르, 라빅토리아는 리바스, 보카치카는 마리뇨가 지휘했다. 1814년 2월 라푸에르타에서 패한 쪽은 캄포 엘리아스다. 볼리바르가 현장에 있었던 6월 전투를 수록했다.
- 1815년 카르타헤나는 [콜롬비아 공화국은행 전기](https://enciclopedia.banrepcultural.org/Sim%C3%B3n_Bol%C3%ADvar)가 내전 회피를 설명한다. 볼리바르가 지휘한 별개의 실전을 확정하기 어렵다.
- [레카이 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/e/expedicion-de-los-cayos-de-san-luis/) 중 로스프라일레스 해전의 함대 지휘는 브리온에게 있었다. 볼리바르가 배 위에서 직접 한 일을 두고 증언이 갈리므로 별도 전투로 만들지 않았다. [매그리거가 이끈 철수 부대](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/r/retirada-de-los-seiscientos/)가 1816년에 벌인 싸움도 분리한다.
- [바르셀로나](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/f/freites-pedro-maria/)에서 볼리바르는 3월에 떠났다. 4월의 마지막 방어는 프레이테스의 몫이다. [과야나 전역](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-de-guayana/)에서 앙고스투라 1월 공격과 산펠릭스는 피아르가 맡았다. 브리온 함대의 별도 교전도 볼리바르의 전투에 합산하지 않았다.
- [중부 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-del-centro/) 중 라우뇨사는 추격 부대와 볼리바르의 직접 지휘를 구별하기 어려워 보류했다. [케세라스 델 메디오](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/q/queseras-del-medio-batalla-de-las/)에서는 파에스가 기병을 이끌어 강을 건넜다. 이 장면은 가마라 직후 일화로 전한다.
- [안데스 원정](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/campana-libertadora-de-la-nueva-granada/)의 파야 등 고개 전초전은 선봉의 전과다. 코랄레스의 전초 교전은 주력의 현장 지휘를 확정하기 어려워 따로 올리지 않았다. 툰하 진입은 보야카 전의 기동으로 다룬다.
- [그란콜롬비아](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/g/gran-colombia/) 및 [페루 원정과 카야오의 항복](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/p/paises-bolivarianos/)에서 피친차·아야쿠초의 현장 지휘는 수크레, 카야오의 최종 포위 지휘는 살롬의 몫이다. 1828년 관저 습격은 암살 위기를 다룬 이야기로 남겼다.

## 이야기, 각색과 이설

- [피터의 1910년 전기](https://books.google.com/books?id=TasLAQAAIAAJ)와 [셔웰의 전기](https://www.gutenberg.org/cache/epub/8928/pg8928.html)에서 전하는 공놀이, 로마의 맹세, 잘못 울린 나팔과 전장에서 나온 말을 당사자가 남긴 속기록처럼 읽지 않는다. 사공이 노에 새긴 글자, 인쇄기의 활자, 장군들 사이의 대화와 편지 앞에서 보이는 반응 등은 각색이다. [산마테오의 리카우르테](https://publicaciones.banrepcultural.org/index.php/boletin_cultural/article/view/3949)는 폭발과 전사를 나눠 전승으로 표시했다.
- [아이티의 지원](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/e/expedicion-de-los-cayos-de-san-luis/), [1816년 카루파노의 포고와 입대 조건](https://bibliofep.fundacionempresaspolar.org/_custom/static/cronologia_hv/zoom/s19/1816-3.html), [베네수엘라의 1854년 노예제 폐지법](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/l/ley-de-abolicion-de-la-esclavitud/)은 시기와 효력이 다르다. 포고 한 장이 당장 모든 농장을 바꿨다고 서술하지 않았다.
- 1814년 보고타에 맞서 싸운 쪽도 독립 진영이었다. 1819년 보고타의 승리와 섞지 않는다. 게임의 진영 코드와 별개로 당시 지휘한 연합 의회군과 상대인 쿤디나마르카군을 구분했다. [자메이카 편지와 대륙 통합 구상](https://enciclopedia.banrepcultural.org/index.php/El_proyecto_grancolombiano)도 뒤에 세운 공화국의 실제 영토와 구분했다.
- 1817년 열대의 늪에서 살아남은 장면과 1818년 숙영지의 탈출은 지휘관의 생존이 목표다. 방어 성공으로 역사상 패전, 포기한 도시, 전사자의 결말이 달라지지 않는다. 보야카의 선봉과 본대가 떨어졌다는 전황은 기록을 따르며 두 부대의 능력치를 바꾼 것은 게임 효과다.
- 연대별 아군 명단과 적장 배치는 게임의 편성 규칙을 따른다. 바르불라에서는 상급자 몬테베르데가 적장으로 등장한다. 실제로 언덕에 자리 잡은 장교는 보바디야였다. 후닌은 기병의 접전이며 전투에 남아 있는 보병과 사엔스 등 선택 동료의 배치는 각색이다. 출전 명단만으로 참전을 뒷받침할 수 없다.
