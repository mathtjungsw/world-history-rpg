// 시기와 전선에 따른 기본 후보. 전투 순번 대신 저장 ID를 써서 새 장을 끼워도 경계가 이동하지 않는다.
// 근거와 판단을 유보한 전역은 docs/history-h3-china.md, docs/history-h3-command.md 참조.
const standIn = { only: [] };
const only = keys => ({ only: keys.split(' ') });
const except = keys => ({ except: keys.split(' ') });
const afterGaegyeong = except('ep131Field ep131East ep131Haeju ep131Haepung ep131Gates ep131x9 ep131x10 ep131x11 ep131x12 ep131x13 ep131x14 ep131x15');
const beforeJingchu = except('ep117x0 ep117x1 ep117x2 ep117x3 ep117x4 ep117x5 ep117Yangping ep117Ruxu ep117Qikou ep117Mian ep117Shoushan ep117Liang');
const yiling = only('ep116x4 ep116Probe ep116x5 ep116x6');
const greece = only('gpDyr gpPha');
const positions = [
  ['dusan','스테판 두샨','nemanjic',[
    ['기마 선봉장','hreljaDU',standIn],
    ['근위 창병장','gjurasDU',standIn],
    ['전열 보병장','mladenDU',standIn],
    ['중군 기병장','vojnoDU',standIn],
    ['기병 정찰대장','palmanDU',standIn],
    ['근위 기병장','bogojeDU',standIn],
    ['보병 선봉장','karavidaDU',standIn],
    ['전열 창병장','sumaDU',standIn],
    ['호위 기병장','oliverDU',standIn],
    ['기마 척후장','vojihnaDU',standIn],
    ['중군 보병장','bratkoDU',standIn],
    ['군무 서기','bucaDU',standIn],
    ['후위 기병장','preljubDU',standIn],
    ['호위 보병장','dejanDU',standIn],
    ['우익 기병장','hlapenDU',standIn],
    ['좌익 기병장','borilDU',standIn],
  ]],
  ['ahmadshah','아흐마드 샤 두라니','durrani',[
    ['기마 선봉장','jahanAH',only('manupur ravi beas')],
    ['중군 기병장','shahwaliAH',only('cannon ravi mastung kalat panipat beas mashhad')],
    ['기병 정찰대장','pasandAH',only('manupur taraori panipat')],
    ['근위 기병장','barkhurdarAH',only('kalat panipat')],
    ['근위 창병장','samadAH',standIn],
    ['호위 기병장','nasirAH',only('beas')],
    ['궁기병 대장','darweshAH',standIn],
    ['전열 보병장','abdullahAH',standIn],
    ['총병 대장','najibAH',only('aligarh panipat')],
    ['군무 서기','yaqutAH',standIn],
    ['기마 척후장','anzalaAH',only('beas')],
  ]],
  ['ottokar','오타카르 2세','premysl',[
    ['전열 보병장','ctiborOT',only('muhldorf')],
    ['근위 창병장','hermanOT',standIn],
    ['기마 선봉장','vokOT',only('muhldorf marchfeld')],
    ['군무 서기','brunoOT',only('marchfeld')],
    ['보병 선봉장','benesOT',only('muhldorf')],
    ['중군 기병장','smilOT',only('muhldorf marchfeld')],
    ['전열 창병장','heinOT',standIn],
    ['장창 대장','burkOT',only('muhldorf marchfeld')],
    ['기병 정찰대장','jarosOT',only('marchfeld')],
    ['중군 보병장','paltOT',standIn],
    ['근위 기병장','ulriOT',standIn],
    ['호위 기병장','milotaOT',standIn],
    ['호위 보병장','ondraOT',standIn],
    ['기마 척후장','mikulOT',only('rab durnkrut')],
  ]],
  ['eupator','미트리다테스 6세','pontos',[
    ['기마 선봉장','gordiosEU',only('halys')],
    ['중군 기병장','dorylaosEU',only('kabeira')],
    ['전열 보병장','gaiosEU',standIn],
    ['근위 창병장','diophantosEU',standIn],
    ['전열 창병장','archelaosEU',standIn],
    ['기병 정찰대장','neoptolemosEU',standIn],
    ['근위 기병장','arkathiasEU',standIn],
    ['보병 선봉장','taxilesEU',only('kyzikos kabeira')],
    ['장창 대장','leonikosEU',only('rhodos')],
    ['중군 보병장','pelopidasEU',only('patara')],
    ['호위 기병장','princeEU',standIn],
    ['군무 서기','metrodorosEU',standIn],
    ['궁수 대장','aristonikosEU',standIn],
    ['호위 보병장','hermokratesEU',standIn],
    ['보병 부장','mariusEU',standIn],
    ['작전 참모','nikonidesEU',only('kyzikos')],
    ['중군 창병장','metrophanesEU',standIn],
    ['기마 척후장','menandrosEU',only('kabeira')],
    ['군의관','hermaiosEU',standIn],
    ['호위 창병장','bituitosEU',standIn],
    ['종군 의원','timotheosEU',only('zela')],
    ['후위 기병장','hypsikrateiaEU',only('dasteira')],
    ['우익 기병장','pharnakesEU',standIn],
  ]],
  ['mumin','압드 알무민','muwahhid',[
    ['기마 선봉장','hafsQM',only('oran fas marrakush')],
    ['군무 서기','bashirQM',only('bahira')],
    ['근위 창병장','ismailQM',only('fas')],
    ['전열 보병장','aznajQM',standIn],
    ['작전 참모','wahidQM',standIn],
    ['보병 선봉장','jamiQM',standIn],
    ['중군 기병장','yaghmurQM',only('miknasa')],
    ['전열 창병장','wanudinQM',only('sirat')],
    ['기병 정찰대장','barrazQM',standIn],
    ['장창 대장','anmarQM',standIn],
    ['근위 기병장','makhukhQM',only('sirat')],
    ['궁수 대장','atiyyaQM',standIn],
    ['중군 보병장','hasanQM',only('mahdia')],
    ['호위 기병장','abdullahQM',only('mahdia')],
  ]],
  ['alooma','이드리스 알로마','bornu',[
    ['기마 선봉장','kursuBO',only('maya')],
    ['총병 대장','turkBO',only('dankir')],
    ['중군 기병장','harunBO',only('mawa bani ngajim tusu aghafi delih milimilih')],
    ['군의관','nasarBO',only('agham')],
    ['종군 의원','umarBO',only('milimilih')],
    ['근위 창병장','biriBO',only('sansana')],
    ['기마 척후장','gasmaBO',only('sansana')],
    ['군무 서기','fartuaBO',only('mawa agham bani ngajim tusu aghafi kewal delih gharkuwa milimilih kenaniyya')],
    ['전열 보병장','bumaBO',standIn],
    ['근위 기병장','kadaiBO',standIn],
    ['궁수 대장','hirimaBO',standIn],
    ['전열 창병장','mulimaBO',standIn],
    ['궁기병 대장','yerimaBO',standIn],
    ['좌익 기병장','meydelaBO',standIn],
    ['후위 궁수장','hannuBO',standIn],
    ['방패 보병장','semhBO',standIn],
    ['우익 기병장','kuluymaBO',standIn],
    ['의무 대장','aishaBO',standIn],
    ['후위 기병장','birBO',standIn],
    ['중군 창병장','delatuBO',standIn]
  ]],
  ['kaloyan','칼로얀','asenid',[
    ['쿠만 궁기병장','kotzasKL',only('orestias')],
    ['군의관','basilKL',standIn],
    ['군무 서기','blasiusKL',standIn],
    ['기마 정찰궁수','manastrasKL',standIn],
    ['근위 창병장','shishmanKL',standIn],
    ['기마 선봉장','borilKL',standIn],
    ['후위 기병장','strezKL',standIn],
    ['중군 기병장','slavKL',standIn]
  ]],
  ['afonso','아폰수 1세','borgonha',[
    ['근위 창병장','egasAF',standIn],
    ['기마 선봉장','lidadorAF',standIn],
    ['근위 기병장','sueiroAF',standIn],
    ['우익 기병장','peroAF',standIn],
    ['후위 기병장','sanchoAF',standIn],
    ['군의관','joaoAF',only('valdevez lisboa')],
    ['전열 보병장','mendoAF',only('santarem')],
    ['보병 대장','mogueAF',only('santarem')],
    ['기마 척후장','goncaloAF',only('santarem')],
    ['중군 기병장','cativoAF',only('lisboa')]
  ]],
  ['ranjit','란지트 싱','khalsa',[
    ['근위 기병장','sadaRS',only('miani lahore batala amritsar kasurfort kangra')],
    ['근위 창병장','kalianRS',only('naraingarh')],
    ['기마 선봉장','fatehRS',only('kasur amritsar kasurAgain jhang doladhi mansurpur naraingarh naushera')],
    ['기마 척후장','nihalRS',only('multan')],
    ['우익 기병장','jodhRS',only('kasurfort')],
    ['좌익 기병장','nalwaRS',only('multan mankera')],
    ['보병 대장','desaRS',only('tosha')],
    ['후위 보병장','attarRS',only('multan')],
    ['후위 기병장','mithRS',only('tosha')],
    ['포병 대장','diwanRS',only('mankera')],
    ['전열 보병장','khushRS',only('mankera')],
    ['선봉 보병장','phulaRS',only('naushera')],
    ['전열 창병장','dalRS',standIn],
    ['군의관','azizRS',standIn],
    ['화포 대장','gausRS',standIn],
    ['군무 참모','mohkamRS',standIn],
    ['중군 기병장','kharakRS',standIn]
  ]],
  ['bela','벨러 4세','arpad',[
    ['근위 기병장','denesBE',only('bodon halics luck jaroslav mohi')],
    ['전열 기병장','paulBE',only('halics')],
    ['근위 창병장','herbordBE',only('halics luck')],
    ['기마 척후장','moricBE',only('mohi')],
    ['우익 기병장','ernyeBE',only('mohi')],
    ['전열 보병장','andrasBE',only('mohi')],
    ['장창대장','rolandBE',standIn],
    ['군무 서기','rogerBE',standIn],
    ['좌익 기병장','rastislavBE',standIn],
    ['보병 대장','lorincBE',only('krislo')],
    ['후위 보병장','mikudBE',only('krislo')],
    ['후위 기병장','gutBE',only('pettau')]
  ]],
  ['charlesbold','용담공 샤를','toison',[
    ['장갑 보병장','jacquesCT',only('poucques')],
    ['근위 기병장','antoineCT',only('gavere montlhery brustem liegeNight liegeStorm grandson morat nancy5')],
    ['궁정 기병장','marcheCT',only('rupelmonde poucques gavere montlhery liegeNight liegeStorm neussStorm neussField nancy5')],
    ['근위 창병장','auxyCT',only('gavere')],
    ['전열 기병장','saintpolCT',only('montlhery moret conflans')],
    ['기마 선봉장','crevecoeurCT',only('brustem')],
    ['보병 대장','contayCT',only('montlhery moret conflans')],
    ['화포 대장','geraudCT',only('moret conflans')],
    ['군무 서기','commynesCT',only('montlhery moret conflans brustem liegeNight liegeStorm picquigny amiens beauvais')],
    ['후위 보병장','bievresCT',only('dinant nancy1 nancy2 nancy5')],
    ['장창대장','jossetCT',only('nancy5')],
    ['중군 기병장','chimayCT',only('nancy2 nancy5')],
    ['궁기병 대장','quingeyCT',only('amiens')],
    ['군의관','mateuCT',only('neussStorm neussField nancy2 nancy5')],
    ['용병 기병장','galeottoCT',only('morat nancy2 nancy5')],
    ['후위 기병장','chateauguyonCT',only('grandson')],
    ['우익 기병장','romontCT',only('grandson moratStorm morat')],
    ['전열 창병장','engelbertCT',only('nancy5')],
    ['좌익 기병장','baudouinCT',standIn],
    ['장궁수 대장','middletonCT',standIn],
    ['궁수 대장','rosimbosCT',standIn]
  ]],
  ['jagiello','야기에우워','jagiellon',[
    ['리투아니아 기병장','skirgailaJG',only('trakai82 trakai83 wilkenberg marienwerder grodno')],
    ['성채 보병장','hanulJG',only('vilnius')],
    ['리투아니아 기마대장','vytautasJG',only('marienwerder grunwald malbork nidzica heilsberg holland bischofswerder brodnica drweca golub kowalewo')],
    ['기마 선봉장','spytekJG',only('wielun')],
    ['근위 기병장','zyndramJG',only('kamieniec grunwald')],
    ['장창대장','krystynJG',only('grunwald')],
    ['보병 대장','czajJG',only('grodno')],
    ['근위 창병장','januszJG',only('olsztyn grunwald')],
    ['중군 기병장','zbigJG',only('grunwald malbork')],
    ['군무 서기','mikolajJG',only('grunwald malbork')],
    ['우익 기병장','dobiesJG',only('grunwald')],
    ['후위 보병장','puchalaJG',only('brodnica')],
    ['장갑 기병장','zawiszaJG',only('grunwald')],
    ['루테니아 창병장','lingvenJG',only('grunwald')],
    ['궁기병 대장','jalalJG',only('grunwald')],
    ['군무 참모','olesJG',only('grunwald')],
    ['전열 기병장','goszczaJG',only('drweca')],
    ['루테니아 기병장','korybutJG',standIn],
    ['좌익 기병장','tarnowJG',standIn],
    ['중군 보병장','jaroJG',standIn],
    ['보급 서기','leszkoJG',standIn]
  ]],
  ['askia','아스키아 무함마드','songhai',[
    ['기마 선봉장','kuraAM',only('anfao')],
    ['근위 창병장','umarAM',only('kobi kanki zalen borgu zara')],
    ['군무 참모','salihAM',only('mossi')],
    ['강변 창병장','dendiAM',only('agadez leka')],
    ['보병 대장','alifulanAM',standIn],
    ['후위 보병장','karayAM',standIn],
    ['보급 서기','tulAM',standIn],
    ['군무 서기','katiAM',standIn],
    ['궁수 대장','kindaAM',standIn],
    ['전열 보병장','masonAM',standIn],
    ['근위 기병장','musaAM',standIn],
    ['기마 척후장','youbaboAM',standIn],
    ['중군 창병장','solimanAM',standIn],
    ['후위 기병장','yahyaAM',standIn]
  ]],
  ['jaume','하이메 1세','aragon',[
    ['보병 대장','alfaroJM',only('lizana')],
    ['기마 선봉장','atrosJM',only('santaponsa portopi cellas')],
    ['전열 창병장','pomarJM',only('cellas')],
    ['근위 창병장','peregJM',only('albarracin')],
    ['기마 척후장','ladroJM',only('cellas santaponsa')],
    ['중군 기병장','folchJM',only('cellas linyola')],
    ['중군 창병장','cerveraJM',only('balaguer')],
    ['근위 기병장','guillemJM',only('balaguer santaponsa portopi')],
    ['공성 대장','jaspertJM',only('portopi mallorca')],
    ['군의관','miguelJM',only('mallorca')],
    ['후위 창병장','carrozJM',only('mallorca')],
    ['우익 기병장','loveraJM',only('santaponsa xativa')],
    ['투석기 장인','nicoJM',only('burriana')],
    ['좌익 기병장','nunoJM',only('montcada portopi mallorca arta')],
    ['기사단 기병장','hughJM',only('arta burriana moncada russafa')],
    ['선발 기병장','rodrigoJM',only('cellas moncada')],
    ['장창대장','bernatJM',only('burriana')],
    ['장갑 기병장','urreaJM',only('burriana moncada')],
    ['전열 보병장','toviaJM',only('xativa')],
    ['기마 전령','jacmeJM',only('murcia')],
    ['수비 창병장','garciaJM',only('murcia')],
    ['군무 서기','exemenJM',standIn],
    ['측면 창병장','anglesJM',standIn],
    ['후위 보병장','vilanovaJM',standIn],
    ['함대 궁수장','marquetJM',standIn],
    ['전열 기병장','blascoJM',only('ahones')]
  ]],
  ['davit','다비트 4세','georgia',[
    ['군무 참모','giorgiDT',standIn],
    ['기마 선봉장','arishianDT',standIn],
    ['근위 창병장','baramDT',standIn],
    ['전열 창병장','kavtarDT',standIn],
    ['장창대장','teodoreDT',standIn],
    ['우익 기병장','abuletiDT',standIn],
    ['전열 기병장','ivaneDT',standIn],
    ['좌익 기병장','beshkenDT',standIn],
    ['궁기병 대장','atrakDT',standIn],
    ['후위 궁기병장','brotherDT',standIn],
    ['군무 서기','simonDT',standIn],
    ['군의관','arsenDT',standIn],
    ['근위 기병장','demetreDT',standIn]
  ]],
  ['trinring','가르친링','tubo',[
    ['기병 대장','tsenbaTR',only('lintao suluohan')],['기마 선봉장','staguTR',standIn],
    ['군무 참모','suheguiTR',standIn],['궁기병 대장','tsennyenTR',standIn],['기마 척후장','badisheTR',standIn],
    ['후위 궁기병장','gongrenTR',standIn],['군무 서기','zhongcongTR',standIn],['근위 창병장','mangpojeTR',standIn]
  ]],
  ['murongke','모용각','murong',[
    ['전열 기병장','liupeiMK',only('jicheng yuwen')],['보병 대장','muyugenMK',only('jicheng yuwen buyeo wuji')],
    ['기마 선봉장','murongchuiMK',only('biebu yuwen jinyong')],
    ['중군 보병장','murongjunMK',only('yuwen buyeo')],['장창대장','xianyuliangMK',only('ji')],
    ['수비 창병장','gaokaiMK',only('liantai')],['기마 척후장','yuewanMK',only('lukou')],
    ['군무 참모','yangwuMK',only('zishui guanggu wuyang')],['선봉 창대장','fuyanMK',only('yewang')],
    ['군정관','huangfuzhenMK',only('yewang')],['후위 궁기병장','fengyiMK',standIn],['궁수장','jiajianMK',standIn]
  ]],
  ['ghorid','고르의 무함마드','ghorid',[
    ['보병 대장','oathGH',only('raghzar')],['보병 부장','kharnakGH',standIn],
    ['궁기병 대장','yildizGH',standIn],['군무 참모','sirajGH',standIn],['후위 궁기병장','qubachaGH',standIn],
    ['군정관','qiwamGH',standIn],['장창대장','kharmilGH',only('ravi')],
    ['기마 선봉장','aibakGH',only('tarainAgain chandwar thangir jhelum jud')],['기마 척후장','tughrilGH',only('thangir')],
    ['수비 보병장','tulakiGH',only('tabarhinda quhistan')],['기마 호위장','khaljGH',only('tarain')],
    ['기병 부장','ayyahGH',only('andkhud')],['근위 기병장','iltutmishGH',only('jhelum')]
  ]],
  ['sonniali','손니 알리','songhai',[
    ['기마 선봉장','askiaSN',only('kobi')],['보병 대장','umarSN',only('kobi')],
    ['전열 보병장','afnunSN',only('kobi')],['궁수장','usmanSN',only('kobi')],['나루 창병장','wankiSN',only('jenne')],
    ['기마 척후장','baghnaSN',only('azawad')],['선단 보병장','bakarSN',standIn],['기마 호위장','mukhtarSN',standIn],
    ['군무 서기','ibrahimSN',standIn],['기병 대장','dirmaSN',standIn],['기병 부장','baruSN',standIn]
  ]],
  ['svyatoslav','스뱌토슬라프 1세','rusi',[
    ['기마 척후장','sveneldRU',standIn],['고참 보병장','asmudRU',standIn],['보병 대장','ikmorRU',only('ikmor')],
    ['선봉 보병장','sphengelRU',only('sphengel')],['군무 참모','kalokyrRU',standIn],['수비 창병장','preticzRU',standIn],
    ['궁기병 대장','boyRU',standIn]
  ]],
  ['samudragupta','사무드라굽타','gupta',[
    ['군무 참모','harishenaSG',standIn],['근위 보병장','dhruvabhutiSG',standIn],['기마 호위장','tilabhattakaSG',standIn]
  ]],
  ['ezana','에자나','aksum',[
    ['왕실 기병장','saizanaEZ',standIn],['고원 궁수장','hadefaEZ',standIn]
  ]],
  ['henriIV','앙리 4세','navarre',[
    ['기마 선봉장','condeH4',only('arnay coutras')],['총병 대장','vivansH4',only('cahors coutras')],
    ['후위 보병장','beauvoirH4',standIn],['수비 창병장','batzH4',only('eauze montdemarsan')],
    ['보병 대장','roquelaureH4',only('eauze cahors')],
    ['포병 대장','rosnyH4',only('mirande beaumont masVerdun marmande cahors fontenay coutras marans faubourg meulan ivry chartres aumale yvetot dreux laon amiens charbonnieres')],
    ['군무 참모','mornayH4',standIn],['총병 부장','aubigneH4',standIn],['돌격 보병장','lanoueH4',only('marmande ivry')],
    ['기마 척후장','turenneH4',only('coutras')],['근위 기병장','latremH4',only('coutras')],
    ['후위 총병장','montgomH4',only('coutras arques')],// 아르크의 샤티용은 출전 명단에 없고 6턴에 구원군을 이끌고 도착한다.
    ['선봉 총병장','chatillonH4',except('meulan ivry aisne')],
    ['용병 창대장','galatiH4',only('arques')],['전군 기병장','daumontH4',only('arques ivry')],
    ['장창대장','bironH4',only('arques ivry aisne rouen yvetot')],['정찰 보병장','chicotH4',only('bures')],
    ['기병 부장','baronH4',only('ivry aisne noyon rouen yvetot epernay laon fontaine amiens')],
    ['기마대장','givryH4',only('aumale laon')],['기마 전령','cureeH4',standIn],['기마 호위장','arambureH4',standIn],
    ['근위 보병장','crillonH4',only('rouen amiens')],['왕실 기병장','vitryH4',only('fontaine')]
  ]],
  ['seleukos','셀레우코스','macedon',[
    ['전열 보병장','ptolemaios',only('gaza')],['보병 부장','leonnatos',standIn]
  ]],
  ['seleukos','셀레우코스','seleucid',[
    ['군무 참모','berossosSL',standIn],
    ['수비 보병장','patroklesI',standIn],['고참 창병장','kallipposSL',only('babylon reeds media dawn indus ipsos')],
    ['방패대장','amaktionSL',only('shieldBearer')],['상륙 보병장','polykleitosSL',standIn],
    ['함대 창병장','menelaosSL',only('kyreneia kition')],['함대 보병장','myrmidonSL',standIn],
    ['장창대장','polyarchosSL',only('babylon')],['정찰 기병장','demodamasSL',standIn],
    ['기마 선봉장','antiochosP',only('ipsos')],['궁기병 대장','bactrianChief',standIn],
    ['동방 기병장','sibyrtios',standIn],['근위 창병장','lysiasSL',standIn],
    ['군의관','erasistratosSL',standIn],['기병 부장','apollonidesSL',standIn],
    ['기마 호위장','alexLySL',standIn],['근위 보병장','keraunosSL',standIn]
  ]],
  ['kultegin','퀼 테긴','turk',[
    ['기마 선봉장','tadikKT',standIn],['기마 호위장','yamtarKT',standIn],['궁기병 대장','yeginKT',standIn],
    ['창병 대장','apaKT',only('bolchu')],['후위 궁기병장','tongaKT',standIn],
    ['기병 부장','inelKT',only('bolchu')],['군무 참모','tonyukukKT',only('kyrgyz bolchu')]
  ]],
  ['theodoric','테오도리크','goth',[
    ['친위 보병장','astatTH',standIn],['창병 부장','inviliaTH',standIn],['기병 대장','soasTH',standIn],
    ['후위 기병장','theudimundTH',standIn],['동맹 기병장','fredericTH',standIn],['보병 대장','pitziaTH',standIn],
    ['장창대장','ibbaTH',standIn]
  ]],
  ['clovis','클로비스 1세','merovi',[
    ['왕의 참모','aurelianCL',standIn],['기마 호위장','sigivaldCL',standIn],['선봉 기병장','theudericCL',standIn]
  ]],
  ['yusuf','유수프','murabit',[
    ['기마 선봉장','sirYU',only('zallaqa')],['창병 대장','jadaliYU',standIn],['보병 부장','masufiYU',standIn],
    ['전군 보병장','mudrikYU',standIn],['선봉 창병장','dawudYU',only('zallaqa')],['보병 대장','salihYU',standIn],
    ['기마 호위장','mazdaliYU',standIn]
  ]],
  ['abdrahman','압드 알라흐만 1세','umayyad',[
    ['창병 대장','ubaydDK',only('musara')],['창병 부장','sabbahDK',only('musara')],['군무 참모','khalidDK',standIn],
    ['보병 부장','asimDK',only('musara')],['기병 대장','habibDK',only('musara')],['기마 전령','nuaymDK',only('musara')],
    ['궁기병 대장','shajraDK',only('musara')],['기마 척후장','tammamDK',standIn],['근위 보병장','badrDK',only('carmona')],
    ['전군 보병장','marwaniDK',standIn],['선봉 창병장','baziDK',only('bembezar')],
    ['보병 대장','qaqaaDK',standIn]
  ]],
  ['suppiluliuma','수필룰리우마 1세','hatti',[
    ['왕실 보병장','himuiliSP',standIn],['전차 부장','hannuttiSP',standIn],['근위 창병장','zitaSP',standIn],
    ['전군 창병장','kuwatnazitiSP',standIn],['보병 대장','lupakkiSP',standIn],['궁정 서기','hattusazitiSP',standIn],
    ['궁수 대장','antaratliSP',standIn],['보병 부장','urawanniSP',standIn],['선봉 보병장','tarhuntazalmaSP',standIn],
    ['전차 대장','arnuwandaSP',standIn],['창병 부장','piyasiliSP',standIn]
  ]],
  ['ismail','이스마일 1세','safavid',[
    ['추장 친위장','husaynLalaIS',only('sharur almaQulaq usta mahmudi')],['선봉 부장','abdalIS',only('sharur almaQulaq mahmudi')],
    ['군영 의관','healerIS',standIn],['기병 대장','bayramIS',only('kurFord sharur almaQulaq usta mahmudi')],
    ['군무 참모','khadimIS',only('almaQulaq chaldiran')],['사냥꾼 대장','hunterIS',standIn],
    ['군영 서기','scribeIS',standIn],['궁기병장','qarachaIS',standIn],
    ['기마 부장','muhammadUIS',only('baku sharur almaQulaq')],['창병 부장','abdiIS',only('sharur almaQulaq usta')],
    ['보병 장교','iliasIS',only('baku')],['참모장','najmGoldIS',only('firuzkuh')],['성문 공격대장','mahmudQIS',only('firuzkuh')],
    ['기마 선봉장','amirBegIS',only('mahmudi')],['작전 참모','najmSaniIS',only('mahmudi')]
  ]],
  ['shershah','셰르 샤','sur',[
    ['장창대장','nizamSS',standIn],['선봉 기병장','shujaatSS',only('kutbBengal chausa')],['궁수 대장','habibSS',only('kutbBengal gakkhar raisin')],
    ['기마 전령','qutbSonSS',standIn],['기병 부장','jalalSS',only('bilgram')],['기마 장교','adilSS',only('bilgram raisin')],
    ['보병 부장','isaHajibSS',only('raisin kalinjar')],['궁기병 대장','jalalJaluSS',only('chausa bilgram')],
    ['선임 기병장','haibatSS',only('chausa bilgram gakkhar')],['창병 부장','sarmastSS',only('chausa bilgram')],
    ['기마 척후장','qutbLodiSS',only('bilgram')],['후위 기병장','hajiSS',standIn],['보병 대장','azamSS',standIn],
    ['기마 호위장','husainJSS',only('bilgram')],['기병 지휘관','barmazidSS',standIn],['총병 대장','daryaSS',only('kalinjar')],
    ['궁수 부장','mahmudGSS',only('samel')]
  ]],
  ['tuobatao','탁발도','tuoba',[
    ['선봉 궁기병장','doudaitianTW',only('solstice tongwan lishui chungu helong')],['기병 부장','tuobaqiTW',only('tongwan helong')],
    ['궁기병 대장','heduoluoTW',only('tongwan guzang')],['기마 호위장','weijuanTW',standIn],
    ['전군 기병장','tuobajianTW',only('tongwan guzang')],['기마 부관','xijinTW',only('helong')],
    ['창병 부장','tuobapiTW',only('guzang')],['창병 대장','chenjianTW',only('bailong')],
    ['기마 선봉장','yuanheTW',only('bailong guzang')],['보병 부장','yifuTW',only('guzang')],['군영 참모','lixiaoboTW',standIn],['황제의 참모','cuihaoTW',only('tongwan guzang fenqu')]
  ]],
  ['licunxu','이존욱','hedong',[
    ['기마 선봉장','siyuanLX',only('sanchui baixiang weizhou yuancheng qicheng zhongdu')],
    ['전군 보병장','cunshenLX',only('sanchui pingyang yuancheng yangliu huliu qicheng')],
    ['보병 장교','cunzhangLX',only('sanchui baixiang')],['궁기병 부장','shijiantangLX',only('baixiang weizhou yuancheng')],
    ['창병 대장','jianjiLX',only('baixiang weizhou yuancheng yangliu huliu desheng')],['궁기병 대장','anjinquanLX',only('baixiang')],
    ['기병 부장','xingqinLX',only('dikeRing panzhang')],['보병 부장','luqiLX',only('weixian zhongdu')],
    ['기병 대장','jingtangLX',only('qingping yuancheng')],['창병 부장','yanbaoLX',only('huliu zhenzhou')],
    ['선봉 보병장','congkeLX',only('huliu qicheng zhongdu')],['기마 호위장','sizhaoLX',only('huliu wangdu')],
    ['군영 참모','chongtaoLX',only('zhenzhou yangliuDitch')],['선봉 창병장','fuxiLX',only('zhenzhou')],['보병 대장','cunjinLX',standIn],
    ['궁수 대장','yanqingLX',only('xingjiao')],['기마 척후장','yanxiaoLX',standIn]
  ]],
  ['rajendra','라젠드라 1세','chola',[
    ['남로 대장','ramanRJ',standIn],['왕실 기병장','vandiyaRJ',standIn],['선봉 창병장','chandranRJ',only('mannai')],
    ['기병 부장','nolambaRJ',standIn],['궁수 대장','manijaRJ',standIn],['기마 선봉장','sundaraRJ',standIn],
    ['전군 보병장','araiyanRJ',standIn],['창병 부장','arulmoliRJ',standIn],['보병 부장','pallavaRJ',standIn]
  ]],
  ['rajendra','오타 왕','odra',[
    ['산길 수비장','kulutaRJ',except('odda')]
  ]],
  ['baibars','바이바르스','bahri',[
    ['선봉 장교','sunqurBB',except('mansurah salihiyya')],['기병 부장','aidekinBB',standIn],['술탄의 전령','atabegBB',standIn],
    ['궁정 의관','nafisBB',standIn],['진중 서기','abdzahirBB',standIn],['군영 참모','khadirBB',standIn],
    ['보급 담당관','hannaBB',standIn],['기마 정찰장','isaBB',standIn],['우익 지휘관','mansurBB',only('ainJalut')]
  ]],
  ['gustav','구스타브 아돌프','vasa',[
    ['근위 기병장','larssonGA',only('vittsjo')],['군영 서기','skytteGA',standIn],['왕실 기병장','gyllenGA',standIn],['국왕 참모','axelGA',only('gaDuna riga')],['보급 참모','sadlerGA',standIn],['수비 부관','thurnGA',only('mewe')],['선임 부장','jakobGA',only('gdov gaPskov gaDuna riga wallhof')],['좌익 사령관','hornGA',except('dirschau stuhm oppenheim gaCastle')],['예비 기병장','bernardGA',except('breitenfeld')],['후위 보병장','lillieGA',except('gaDonau lech gaIngolstadt gaRevetment')],['본영 군목','fabriciusGA',standIn]
  ]],
  ['sobieski','얀 소비에스키','rzecz',[
    ['기마 부관','czarnieckiSO',only('warsaw soWarka')],['창기병 대장','polanowskiSO',only('podhajce podhajceNight')],['야전 참모','orchowskiSO',standIn],['우익 대장','wilczkowskiSO',only('podhajce podhajceNight')],['기병 부대장','potockiSO',only('cudnow soLubar soCudnow slobodyszcza chocim chocimBridge soProbe soRamp')],['야전 의관','jonasSO',standIn],['기마 전령','starhemSO',standIn],['왕실 기수','kalmukSO',only('parkanyFirst parkany')],['기병 선봉장','hanenkoSO',only('kalnik')],['정찰대장','sirkoSO',standIn],['근위 장교','matczSO',only('vienna soVienna')],['동맹 기병장','lorraineSO',only('vienna soVienna parkany')],['강변 척후장','ruszczycSO',only('niemirow')],['호위대장','jakubSO',only('vienna soVienna parkanyFirst parkany szecseny pererita soRoman')],['중군 지휘관','jablonSO',only('podhajce podhajceNight braclaw kalnik niemirow komarno kalusz soKrasno soNarol soHoryniec chocim chocimBridge soProbe soRamp bar leopol soJanow zurawno zurawnoRiver vienna soVienna parkanyFirst parkany steppe pererita soRoman')],['포병 장교','katskiSO',only('chocim chocimBridge soProbe soRamp bar leopol soJanow zurawno zurawnoRiver vienna soVienna parkany jazlowiec')],['예비대장','sieniawSO',only('braclaw kalnik chocim chocimBridge soProbe soRamp leopol zurawno zurawnoRiver vienna soVienna')]
  ]],
  ['bayinnaung','바인나웅','taungoo',[
    ['왕실 참모','tihathuBN',standIn],['근위 코끼리장','kamaniBN',only('duel bnTimber mound')],['따웅우 부장','minkhaungBN',only('ava kamphaeng longkali bnTimber mound bends openGate mekong')],['북로 부장','minsawBN',only('kamphaeng longkali bnTimber mound bends openGate mekong')],['남로 부장','tadoduBN',only('prome kamphaeng longkali')],['강변 수군장','payuBN',only('bnMartabanDitch martaban')],['몬 출신 참모','dalaBN',only('chiangmai bnTimber mound bends openGate mekong')],['용병 총대장','cayeyroBN',only('bnMartabanDitch martaban')],['포르투갈 총병장','soaresBN',only('duel')],['왕자 근위장','nandaBN',only('lakeElephant kamphaeng longkali bnTimber mound bends openGate mekong lastSnow')],['샨 출신 부장','mobyeBN',standIn],['측근 서기관','nawadeBN',standIn],['도성 수비장','sithuBN',standIn],['물길 대장','kyandawBN',only('mekong')],['시암 부장','thammaBN',only('bnTimber mound openGate')]
  ]],
  ['ieyasu','도쿠가와 이에야스','tokugawa',[
    ['미카와 보병장','honda',except('iyTerabe')],['선봉 창대장','sakakibara',except('mikawa')],['동맹 보병장','hirateN',standIn],['산길 수비장','okudaira',standIn],
    ['선봉 기병장','iiN',only('nagakute sekigahara')],['동군 기병장','fukushimaM',only('sekigahara')],['동군 참모','kurodaN',only('sekigahara')]
  ]],
  ['surena','수레나','parthia',[
    ['기마 전령','vagises',standIn],['친위 기병장','pomaxathres',only('goldenBridle')],
    ['우익 기병장','sillaces',except('seleuciaWall wallTop')],['사막 길잡이','abgarOs',only('abgarBehind')],['변경 궁기병장','alchaudonius',standIn]
  ]],
  ['abumuslim','아부 무슬림','abbasid',[
    ['호위 창병장','abuIshaqAm',standIn],['교외 순찰장','muhrizAm',standIn],['전위대장','taiAm',standIn],['진중 서기','kamilAm',standIn],['군무 참모','sulaymanAm',standIn],['척후 기병장','humaydAm',standIn],['연락 기병장','nizakAm',standIn]
  ]],
  ['krishnadevaraya','크리슈나데바라야','vijaya',[
    ['선봉 보병장','ramalingaVj',standIn],['경비 창대장','kamaVj',only('stonePrice ringOath lastFiveHundred twentyMuskets')],['기마 순찰장','ayyamarasuVj',standIn],['근위 궁병장','timmapaVj',only('stonePrice ringOath lastFiveHundred twentyMuskets')],['기병 부장','adapaVj',only('stonePrice ringOath lastFiveHundred twentyMuskets')],['후위 보병장','trimbakaVj',only('stonePrice ringOath lastFiveHundred twentyMuskets')],['진중 참모','timmarasuVj',only('boulderRoad saltFord kondavidu kondapalli stonePrice ringOath lastFiveHundred twentyMuskets')],['군영 참모','peddanaVj',standIn],['창병 부장','kondamarasuVj',only('stonePrice ringOath lastFiveHundred twentyMuskets')],['군량 참모','gopaVj',standIn],['코끼리 부대장','kumaraVj',only('stonePrice ringOath lastFiveHundred twentyMuskets')]
  ]],
  ['itzcoatl','이츠코아틀','mexica',[
    ['북문 궁수장','moctezumaIz',only('smallDrum antHill izTexcoco izCoatlichan izSecond acolhuaBridge izAcolman izNortheast coyoacanTemple')],['물가의 방패장','tlacaelelIz',only('smallDrum antHill coyoacanTemple')],['둑길의 창대장','cuauhtlatoaIz',only('canalDock threeDayDike antHill')],['산길 궁수장','xayacamachIz',standIn],['호수의 전사장','nezahualIz',except('smallDrum coyoacanTemple')],['전령대장','telpochIz',standIn],['후위 궁수장','totopillaIz',standIn],['중군 대장','tlacahuepanIz',only('smallDrum antHill coyoacanTemple')],['근위 창대장','cuatlecoatlIz',only('smallDrum antHill coyoacanTemple')],['선봉 대장','epcoatlIz',only('smallDrum antHill coyoacanTemple')],['궁수 대장','tlatolzacaIz',only('smallDrum antHill coyoacanTemple')]
  ]],
  ['charles5','카를 5세','kaiser',[
    ['군영 참모','granvelleC5',standIn],['야전 의관','matthysC5',standIn],['기마 부관','egmontC5',except('algiersHill stormBridge floodRiver')],
    ['동맹 기병장','mauriceC5',only('elbeFord lochauWood')],['용병 대장','alcibiadesC5',only('metzSnow')],['친위대장','navarreteC5',standIn]
  ]],
  ['guoziyi','곽자의','tang',[
    ['변방 장교','gaojun',standIn],
    ['별동대장','gongsunqiongyan',standIn],
    ['항양 부장','chenhuiguang',only('jiashanNoon')],
    ['중군 호위장','guoxi',only('jingyangRing')],
    ['기병 부장','zhangyongji',standIn],
    ['좌군 교위','wangzhongsheng',only('whiteCanal')],
    ['우군 교위','liruoyou',only('whiteCanal')],
    ['하동 교위','zhaofu',only('hedongNight gzCounter')],
    ['전군 부장','wangnande',only('gzChang xiangjiTemple')],
    ['진중 장교','malinT',standIn],
    ['기병 교위','hunshizhi',only('jiashanNoon whiteCanal')],
    ['삭방 부장','liguangbi',except('zhenwuPost jingbianFort gzYun')],
    ['보병대장','lisiye',except('anyangWind')],
    ['관중 부장','baiyuanguang',only('jingyangRing')],
    ['전위 장교','wangsili',only('gzChang xiangjiTemple')]
  ]],
  ['liyuanhao','이원호','tangut',[
    ['근위 기병장','yeliyuqi',standIn],
    ['왕족 장수','weimingshanyu',standIn],
    ['좌군 지휘관','yeliwangrong',standIn],
    ['선봉장','sunuer',standIn],
    ['기병장','eyuXia',standIn],
    ['부족 군관','chengbu',standIn],
    ['군정관','weimingshouquan',standIn],
    ['서기관','yelirenrong',standIn],
    ['순찰대장','kechengshang',standIn],
    ['수비대장','duoduomaXia',standIn],
    ['전위 장수','weijiXia',standIn],
    ['척후대장','duwoXia',standIn],
    ['변경 참모','yangshousu',standIn],
    ['중군 참모','zhangyuanXia',standIn],
    ['막료','wuhaoXia',standIn],
    ['보루 지휘관','yebuyishougui',standIn],
    ['부족장','nuoyishangdu',standIn],
    ['왕실 호위장','weiminglangbu',standIn],
    ['호위대장','yemielangluo',standIn],
    ['후군 장수','maiyixiangre',standIn],
    ['인주 길잡이','mieluo',only('linzhouSiege')]
  ]],
  ['aguda','완안아골타','wanyan',[
    ['완안 기병장','huolahu',only('womuhanWall')],
    ['씨족 원로','huandu',only('reedMarsh')],
    ['부족 전사','shahudai',only('cliffLeap')],
    ['부족 장수','wuyashu',only('reedMarsh xiaohailiFall')],
    ['전령 장교','pujianu',standIn],
    ['기병 교위','polhuo',except('womuhanWall cliffLeap reedMarsh shuaiRiver redOmen liukeNight agWuta xiaohailiFall zhaosanRefusal')],
    ['선봉 장수','zongxiong',except('xiaohailiFall zhaosanRefusal')],
    ['근위 기병장','zonggan',except('xiaohailiFall zhaosanRefusal')],
    ['군의 참모','zonghan',except('xiaohailiFall zhaosanRefusal ningjiangFall')],
    ['기마 부장','huonuJin',standIn],
    ['좌군 기병장','dihudie',only('hubudaRidge')],
    ['성벽 선봉','dumu',only('linhuangNoon')],
    ['우군 부장','menggua',only('hubudaRidge')],
    ['황실 호위장','zongwang',standIn],
    ['군중 서기','xiyin',standIn]
  ]],
  ['yangsu','양소','sui',[
    ['왕부 호위장','yuwenxinZhou',standIn],
    ['평양 장교','liangshiyan',only('jinzhouNight')],
    ['선등 교위','duanwenzhen',only('jinzhouNight')],
    ['회수 방면 장교','wangguiZhou',only('luliangWheels')],
    ['군중 서리','yangyue',standIn],
    ['별동대 지휘관','weixiaokuan',standIn],
    ['강상 교위','wangchangxi',only('wolfTailNight')],
    ['수군 부장','badan',standIn],
    ['강남 선봉','shiwansui',only('dongyangEmperor')],
    ['돌격 부장','laihuer',only('zhejiangSmoke yongjiaSea')],
    ['강변 초관','maitiezhang',only('jingkouLanding jinlingGovernors')],
    ['남로 교위','duyanSui',standIn],
    ['소주 부장','huangfuji',only('suzhouRelief')],
    ['기실 참모','fengdeyi',only('ysWater zhejiangSmoke yongjiaSea')],
    ['원수부 군관','yangxuangan',standIn],
    ['기병대장','zhouluohou',only('allCavalry qingyuanXiao jinyangAgain')],
    ['초원 선봉','liangmo',only('sixtyLi besideEnemy')],
    ['변경 기병장','licheSui',standIn],
    ['변경 사신','zhangsunsheng',only('sixtyLi besideEnemy kujieValley')],
    ['귀부 부장','qimin',only('sixtyLi besideEnemy kujieValley')],
    ['진중 교위','zhangxutuo',standIn]
  ]],
  ['xiuge','야율휴가','khitan',[
    ['남면 장교','yelvshanbu',standIn],
    ['북원 부장','yelvxidi',standIn],
    ['사하 기병장','xiaotaogu',standIn],
    ['북변 전령','yelvxianshi',standIn],
    ['성문 수비장','yelvxuegu',only('gaolianghe')],
    ['남경 장교','handerang',only('gaolianghe')],
    ['남부 장군','yelvsha',only('gaolianghe manchengFirst manchengHill')],
    ['남원 부장','xiezhen',only('gaolianghe manchengFirst manchengHill')],
    ['해족 부장','yelvmozhi',only('gaolianghe manchengFirst manchengHill xgYan')],
    ['선봉 기병장','talin',standIn],
    ['근위 장교','gaobaXg',standIn],
    ['호위 기수','gaoshiXg',standIn],
    ['해족 기병장','chouning',only('xgYan xgJuma zhuozhouBack qigouRain wagonRing shaheSmoke')],
    ['북원 기병장','punuling',only('xgJuma zhuozhouBack qigouRain wagonRing shaheSmoke')],
    ['남정 부장','puling',only('xgYan xgJuma zhuozhouBack qigouRain wagonRing shaheSmoke')],
    ['통군사 부장','pode',only('grainAmbush xgYan xgJuma zhuozhouBack qigouRain wagonRing shaheSmoke')],
    ['기병 교위','sosonnyeong',only('xgYan xgJuma zhuozhouBack qigouRain wagonRing shaheSmoke')],
    ['황실 기병장','sobaeap',only('wangduSnow passBeforeJunzi xgFront junziFrozen yizhouScout taizhouJune')],
    ['북부 부장','xiaoganBei',only('xgShiwei wuguWinter gaolianghe xgEast waqiaoEast waqiaoWater mozhouChase')]
  ]],
  ['baiqi','백기','qinguo',[
    ['관중 부장','renbi',standIn],['객장','simacuo',only('yuanAgain')],['정찰 장교','weiSili',standIn],
    ['전차 지휘관','mengwu',standIn],['서부 장교','zhangtang',standIn],['촉군 길잡이','zhangruo',standIn],
    ['위 전선 부장','huyangQin',except('twoTowns')],['함곡관 교위','mengao',standIn],
    ['전군 지휘관','wangheQin',except('xingWall taihangRoad yewangSurrender')],['선발대장','wanglingQin',standIn],['북로 장교','simageng',standIn]
  ]],
  ['nurhaci','누르하치','manju',[
    ['군중 서기','gongzhenglu',standIn],['산길 의원','ginsengHealer',standIn],['장계 서기','erdeni',standIn],
    ['문서 담당관','fanwencheng',standIn],['화포 부장','liyongfang',standIn],['몽골 기병장','unege',standIn],
    ['근위 기병장','yotoM',standIn],['선봉 장교','cuyen',only('hoifa')]
  ]],
  ['huoqubing','곽거병','han',[
    ['행군 참모','zhangqian',standIn],
    ['돌격 기수','mengyi',standIn],['호위 교위','gaobushi',only('qilianSlope ludePlain')],
    ['선봉 교위','puduo',only('qilianSlope ludePlain')],['궁기병장','xuziwei',only('zhangquCatch bijuqiFight hqLeft drumAndFlag gongluRiver leftWiseKing')],
    ['선발 장교','zhaoponu',except('hqRanks eightHundred hunyeCamp')]
  ]],
  ['qijiguang','척계광','daming',[
    ['연해 부장','yudayou',only('qiLongshan qiJinyun qiYanmen cenHarbor oneMonth pinghaiVan pinghaiNest qiMeiling wupingHall')],['수비 교위','lutang',only('qiRock')],
    ['공방 감독','wuchengqi',standIn],['행군 참모','tanlun',only('qiYanmen geBay pinghaiVan pinghaiNest stoneHorse eightTowers threeNests')],
    ['우초 부장','chendacheng',only('flowerStreet gualingRiver longSand')],['선봉 대장','dingbangyan',only('flowerStreet gualingRiver pineBranch oneLane baishuiyang longSand')],
    ['산길 초관','hushouren',only('horseNose fishBridge eightTowers')],['돌격 부장','zhangyuanxun',only('caipiRidge')],['정찰 장교','lounan',only('wisteriaPass longSand')],
    ['중군 장교','chenhao',only('flowerStreet pinghaiVan pinghaiNest threeNests wangcangPing')],['선발대장','zhaodahe',only('pineBranch oneLane baishuiyang longSand')],
    ['병비관','tangyaochen',only('pineBranch oneLane baishuiyang')],['호위 부장','wuweizhong',only('oneLane')],['전위 교위','wangrulong',only('horseNose eightTowers threeNests wangcangPing')],
    ['좌군 장교','zhujiulong',only('pinghaiVan pinghaiNest eightTowers')],['중군 부장','dingmao',only('pinghaiVan pinghaiNest eightTowers')],['좌초 지휘관','liuxian',only('pinghaiVan pinghaiNest')],
    ['감군','wangdaokun',only('horseNose stoneHorse eightTowers threeNests wangcangPing caipiRidge')],['추격대장','lichaoM',only('threeNests qiFuning yongningChase')],
    ['우군 부장','gengzongyuan',only('wangcangPing')],['대오 장교','jinke',standIn],['수군 장교','fuyingjia',standIn],['변장','shichen',standIn],['기병 장교','luoduan',standIn],['장성 수비장','qijimei',standIn]
  ]],
  ['liuyu','유유','beifu',[
    ['경구 기병장','liujingxuan',except('lyShibu lyDongyang dongyangHills yongjiaRiver jinanSea')],
    ['동정 장교','wangzhene',except('linquWagons linquCity')]
  ]],
  ['jayavarman','자야바르만 7세','khmer',[
    ['선봉대장','srindra',standIn],['왕실 기병장','princeIn',standIn],['의관','jayakirti',standIn],
    ['호위대장','nripasimha',standIn],['참모','jayamangala',standIn],['행군 장교','indraLavo',standIn],
  ]],
  ['shapur','샤푸르 1세','sasan',[
    ['왕실 전령','hormizdScribe',standIn],['야영지 관리관','kartir',standIn],['고원 기병장','hamazasp',standIn],
    ['서부 부장','hormizdArdashir',only('barbalissos')],['고원 수비대장','bahramGilan',standIn],['북부 장교','ardashirAdiabene',standIn],
    ['근위대 부장','papakHazaruft',except('hormozdgan hatraWalls')],['국경 장교','karenPeroz',only('hormozdgan hatraWalls nisibisWall shHarran')],
    ['기병 장교','surenSasan',only('hormozdgan hatraWalls nisibisWall shHarran')],
  ]],
  ['yuefei','악비','yuejia',[
    ['향병대장','tanghuai',standIn],['기록관','sunge',standIn],['보병 교위','jiqian',standIn],
    ['행군 참모','yaozheng',standIn],['전위대장','fuxuan',standIn],['후위대장','lishanYue',standIn],
    ['전초 장교','dongxian',standIn],['기병 부장','huqing',standIn],['군량 담당관','liruoxu',standIn],['막료','yupeng',standIn],
    ['선봉 기장','xuqing',standIn],['정찰대장','fuqing',standIn],['전령','yueheng',only('qingheSupply')],
    ['중군 부장','wanggui',only('houzhaoWounds xiangyangRiver dengchengHammer')],['우군 부장','zhangxian',only('beizangPass pengtouRidge dengchengHammer')],
    ['좌군 부장','niugao',only('xiangyangRiver luzhouBanner wheelShips')],['수비 교위','wangwanYue',only('xinyeBait yfXinye dengchengHammer')],
    ['돌격대장','yueyun',only('dengchengHammer yanchengHorses')],['기병 선봉','yangzaixing',only('yanchengHorses')],
    ['호위 교위','wanggang',only('yellowDust')],['보병 부장','huojian',only('yellowDust')],['수군 교위','yangqin',only('lakeNight')],
  ]],
  ['suvorov','수보로프','catherine',[
    ['기병대장','tekely',only('svMarsh')],['경기병장','medem',only('svMarsh')],['정찰 장교','durovCossack',only('landsbergGate')],
    ['행군 부장','kastelli',only('orzechowoFire')],['좌익 장교','shepelev',only('lanckoronaRidge')],['우익 장교','kiselevS',only('stolowiczeLamp stolowiczeDawn krakowPetard')],
    ['전열 대장','ribock',only('turtukaiNight turtukaiAgain')],['보병 소령','maurinov',only('turtukaiNight turtukaiAgain')],
    ['척탄병장','motchebelov',only('turtukaiNight turtukaiAgain hirsovaTrap')],['척후 장교','rosenHussar',only('hirsovaTrap')],
    ['요새 대장','reck',only('kinburnTrenches kinburnDusk')],['전위 장교','novikov',only('kinburnTrenches kinburnDusk')],
    ['기병 부장','karaczay',only('tirguCukuli svBogza rymnikForest')],['보병 대장','fersen',only('pragaLines')],['야전 장교','potemkinP',only('pragaLines')],
    ['공병 참모','chasteler',only('addaBridge tidoneMarch trebbiaSecond trebbiaStone')],['부관','fuchsE',standIn],['군의관','beloposki',standIn],
  ]],
  ['charlemagne','카롤루스 대제','karling',[
    ['보급관','fulrad',standIn],['길잡이','martinDeacon',standIn],['기병대장','bernard',only('paviaSiege')],
  ]],
  ['zhuyuanzhang','주원장','ming',[
    ['군량 담당관','mashi',standIn],['화주 부장','dengyu',except('hezhou')],
  ]],
  ['sundiata','순디아타','mali',[
    ['만딩 호위장','kolonkan',standIn],['연합군 전령','nanaTriban',standIn],
  ]],
  ['pachacuti','파차쿠티','inca',[
    ['산길 부장','lloqueYupanqui',except('sorasField vilcasRock')],['고개 수비장','tupacUasco',except('vilcasRock')],
  ]],
  ['ashurbanipal','아슈르바니팔','ashur',[
    ['야전 서기관','balasiA',standIn],['왕실 연락관','adadShum',standIn],['전장 의원','uradNanaya',standIn],
  ]],
  ['timur','티무르','timur',[
    ['천막 수비장','sarayMulk',standIn],['후방 호위장','aljaiT',standIn],['야전 의원','fazlullahT',standIn],
    ['군기 담당관','barakaS',only('kunduzcha')],['전위 지휘관','pirMuhammadJ',except('gangesDay')],['강변 지휘관','sulaymanShahT',except('gangesDay')],
  ]],
  ['tranhungdao','쩐흥다오','daiviet',[
    ['구호 담당관','thienthanh',standIn],['전령관','thikien',standIn],['포구 지휘관','khanhduT',standIn],
    ['산악 정찰장','hatatnang',standIn],['작전 서기','hansieuT',standIn],
  ]],
  ['babur','바부르','babur',[
    ['행군 참모','aisanD',standIn],['기병 장교','waisL',except('marghinan')],['별동대장','ibrahimSaru',except('marghinan')],
    ['예비대장','qasimQ',except('marghinan')],['호위대장','nasirB',except('aishHill hanguValley')],
  ]],
  ['hashiba','도요토미 히데요시','oda',[
    ['보급 담당관','sugiharaI',except('mitsukuriTorch hyShiga')],
    ['후위 무장','shibata',except('hyKaga hyTennoji')],['연락 무장','maeda',except('hyKaga hyTennoji')],
    ['가신단 부장','asanoN',except('mitsukuriTorch hyShiga')],
  ]],
  ['nelson','허레이쇼 넬슨','britain',[
    ['함대 군의관','jeffersonM',only('bastia calvi nileVan orientFire')],
    ['호위함장','troubridgeT',except('nileVan')],
    ['함대 연락관','hintonM',only('turksIsland melpomene caIra nlHyeres alassio nlFinale siegeTrain')],
  ]],
  ['eulji','을지문덕','goguryeo',[
    ['평양 지원대장','geonmu',standIn],
    ['군량 담당관','imunjin',standIn],['산성 수비장','gojeongui',standIn],['선봉장','eulmil',standIn],
    ['기병 대장','gangisik',standIn],['호위 장수','goseung',standIn],['후위 대장','yeontaejo',standIn],
  ]],
  ['ganggamchan','강감찬','goryeo',[
    ['기병 별장','jichaemun',standIn],['호위 낭장','hongyeop',standIn],['별동대장','jowon',standIn],
    ['전령 장교','gimjonghyeon',except('heunghwa yeonwi')],
  ]],
  ['suleiman','술레이만','osman',[
    ['궁정 근위장','kasimP',except('mohacsCharge mohacsKing')],
    ['전위 지휘관','ayasP',except('lowerTown greatTower')],
    ['기병 지휘관','baliBey',except('koszeg')],['지방군 지휘관','behramP',except('koszeg')],
  ]],
  ['gimyusin','김유신','silla',[
    ['군량 담당관','gimchunchu',except('okmun akseong jinrye')],
    ['기마 선봉장','gwanchang',except('hwangsan')],
    ['별동대장','bangul',except('hwangsan')],
    ['군사 참모','wonhyo',except('juryu')],
  ]],
  ['gyebaek','계백','baekje',[
    ['수비대장','heungsu',except('fourVictories twoYouths lastStand')],
  ]],
  ['jiangwei','강유','shu',[
    ['전위대장','zhangyiBoqi',only('ep132x6')],
    ['관문 수비장','wangping',only('ep132x0 ep132x1')],
    ['후위대장','liaohua',except('ep132x12 ep132x13 ep132Chengdu')],
    ['창병 교위','zhangyiBogong',except('ep132x12 ep132x13 ep132Chengdu')],
  ]],
  ['choiyeong','최영','goryeo',[
    ['기병 별장','anu',afterGaegyeong],
    ['군사 참모','gimdeukbae',afterGaegyeong],
    ['호위 별장','yibangsil',afterGaegyeong],
    ['궁수 별장','gimgwi',except('ep131Field ep131East ep131Haeju ep131Haepung ep131Gates ep131x10 ep131x11 ep131x12 ep131x13 ep131x14 ep131x15')],
  ]],
  ['zhangliao','장료','wei',[
    ['선봉대장','yuejin',except('ep120x7 ep120x8 ep120x9 ep120x10 ep120Pei ep120YeFirst ep120Coast ep120Cong ep120Jiangxia ep120Supply ep120Ruxu')],
    ['궁수 대장','lidian',except('ep120x10 ep120Pei ep120YeFirst ep120Nanpi ep120Coast ep120Cong ep120Jiangxia ep120Supply ep120Ruxu')],
    ['전위대장','xuhuang',except('ep120x10 ep120Pei ep120YeFirst ep120Ye ep120Coast ep120Cong ep120Jiangxia ep120Supply ep120Hefei ep120Ruxu')],
    ['호위대장','caoren',except('ep120x10 ep120Pei ep120YeFirst ep120Ye ep120Nanpi ep120Coast ep120Cong ep120Jiangxia ep120Supply ep120Hefei ep120Ruxu')],
  ]],
  ['gimchunchu','김춘추','silla',[
    ['기마 궁수장','beopmin',only('ep115Irye')],
    ['기병 대장','gimyusin',except('ep115Irye ep115South ep115Wang')],
    ['궁수 대장','cheonjon',except('ep115Irye ep115South ep115Wang')],
    ['창병 대장','heumsun',except('ep115Irye ep115South ep115Wang')],
  ]],
  ['simayi','사마의','wei',[
    ['기병 교위','zhanghe',except('ep117x5 ep117x6 ep117x7 ep117x8 ep117Yangping ep117Ruxu ep117Mian ep117Shoushan ep117Liang')],
    ['보병 교위','feiyao',except('ep117Yangping ep117Ruxu ep117Qikou ep117Mian ep117Shoushan ep117Liang')],
    ['호위 기장','simashi',beforeJingchu],
    ['정찰 기장','simazhao',beforeJingchu],
  ]],
  ['luxun','육손','wu',[
    ['기마 궁수장','handang',yiling],
    ['호위대장','xusheng',yiling],
    ['선봉대장','panzhang',only('ep116x4 ep116Probe ep116x5 ep116x6 ep116x7')],
    ['정찰 기장','zhuran',only('ep116x4 ep116Probe ep116x5 ep116x6 ep116x7 ep116x8')],
  ]],
  ['zhaoyun','조운','shu',[
    ['전위대장','liubei',except('zyWest zyJiang zyRide zyJi')],
    ['기병 교위','zhangfei',except('zyJiang zyRide zyJi')],
    ['궁수 대장','huangzhong',only('zyHan')],
    ['행군 참모','zhugeliang',except('zyTian zyBo zyJiang zyRide zyJi')],
  ]],
  ['zhangfei','장비','shu',[
    ['전위대장','liubei',only('zfBack zfBridge zfCheng')],
    ['기병 교위','zhaoyun',except('zfCamp zfFall zfBack zfRoad zfStand')],
    ['행군 참모','zhugeliang',except('zfCamp zfFall zfBack zfStand')],
    ['후위 기장','guanyu',only('zfFall zfBack')],
  ]],
  ['lvbu','여포','lu',[
    ['군사 참모','chengong',except('lbYang lbLuo lbChang lbStreet lbYan lbHao')],
    ['기병 교위','zhangliao',except('lbYang lbLuo lbIntercept lbNight')],
    ['호위 기장','chenglian',except('lbFinal lbNight')],
  ]],
  ['weiqing','위청','han',[
    ['중군 기장','gongsunao',only('wqYou wqFirst wqAgain wqRing wqWing wqNight')],
    ['좌군 기장','gongsunhe',only('wqYou wqFirst wqAgain wqRing wqWing wqNight')],
    ['보병 교위','sujian',only('wqHe wqPu wqFu wqYou wqFirst')],
    ['궁수 교위','liju',only('wqYou wqFirst wqAgain')],
  ]],
  ['shingen','다케다 신겐','takeda',[
    ['선봉 기장','yamagata',except('tsUeh tsSu tsAn tsNag tsKo')],
    ['기마대장','katsuyori',only('tsKura tsMin tsIiya tsSur tsSatta tsOmi tsHachi tsHoj tsOdaw tsMi tsKam tsHana tsToku tsFukaza tsFuta tsMika tsNoda')],
    ['창대장','okabe',only('tsHoj tsOdaw tsMi tsKam tsHana tsToku tsFukaza tsFuta tsMika tsNoda')],
  ]],
  ['lijingTang','이정','tang',[
    ['보병 교위','zhanggongjin',only('ljDing ljYin')],
    ['기마 궁수장','lishimin',only('ljWang')],
    ['기병 교위','yuchijingde',only('ljWang')],
    ['선봉대장','lishiji',only('ljDang ljGu ljScout ljYin')],
  ]],
  ['pompey','폼페이우스','pompey',[
    ['선임 백인대장','ahenobarbus',greece],
    ['보병 지휘관','scipioMetellus',only('gpPha')],
    ['군단 부관','afranius',only('gpLau gpVal gpSuc gpMem gpClu gpOsc gpLyc gpCau gpAba gpJer gpDyr gpPha')],
    ['후위대장','petreius',greece],
  ]],
];

export const relief = positions.flatMap(([book,hero,side,posts]) =>
  posts.map(([name,model,rule]) => ({
    id: book+'Relief_'+model, book, side, name, model, ...rule,
    bio: hero+' 휘하의 '+name+'. 전투 편성을 위해 만든 가상의 지휘관이다.',
  })));

// 예전 저장에서 진행 중인 전투만 원래 편성으로 복원한다. 후보 순서, 병과와 최초 합류 레벨은 그대로 둔다.
export function historicalFormation(book, key, battle) {
  const replacements = relief.filter(r => r.book === book && (r.only ? !r.only.includes(key) : r.except.includes(key)));
  if (!replacements.length) return battle;
  const { choose: former } = battle.muster;
  const choose = former.map(unit => {
    const post = replacements.find(r => r.model === unit.officer);
    return post ? { ...unit, officer: post.id } : unit;
  });
  return { ...battle, muster: { ...battle.muster, former, choose } };
}
