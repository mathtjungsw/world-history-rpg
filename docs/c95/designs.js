// Hand-picked silhouette, facial hair, hair colour, main colour, complexion and motif.
// These are game identifiers, not claims about the appearance of historical people.
const data=`
liubang board long black 633037 tan 판관 장식과 길게 갈라진 수염
xiangyu helm short black 344167 tan 금빛 이마 장식과 붉은 술
hannibal cheek short black b87929 bronze 둥근 청동빛 투구와 볼가리개
genghis fur full grey b38a45 bronze 흰 털테와 회색 수염
alexander wing none blond c78838 fair 양쪽 날개 장식과 금빛 곱슬머리
caesar laurel none grey 497740 fair 녹색 월계관과 짧은 잿빛 머리
yiseonggye helm greyjaw grey b3c4cf tan 은빛 투구와 붉은 목가리개
caocao board point black 68213b tan 붉은 관과 짧은 턱수염
lishimin tails short black 455374 tan 뒤로 뻗은 투구 장식과 붉은 끈
saladin wrap full black eae4cf bronze 흰 두건과 턱을 감싼 검은 수염
jeanne bob none black 46445d fair 짧은 단발과 일자로 자른 앞머리
wanggeon helm moustache brown c79044 tan 붉은 보석과 둥근 금빛 투구
nobunaga knot fork black 423146 tan 높게 묶은 상투와 갈라진 턱수염
washington queue none white c5cddd fair 흰 곱슬머리와 검은 묶음끈
liubei board moustache black 297052 tan 짙은 녹색 관과 가는 콧수염
wellington cocked none brown 2d364a fair 금색 테를 두른 군모와 갈색 구레나룻
richard crown full blond 43639b fair 푸른 보석 왕관과 황금빛 수염
scipio band none brown c39142 fair 금빛 머리띠와 갈색 곱슬머리
gyeonhwon helm greyjaw grey 44557c tan 옆으로 뻗은 뿔과 희끗한 수염
vercingetorix horn moustache blond 98733f fair 뿔 장식과 길게 내린 금발
hanxin helm point black b68029 tan 정수리의 붉은 보석과 긴 턱수염
gwanggaeto crown short black 9c7025 tan 금관 양옆의 붉은 깃과 검은 수염
gimyusin wing short black a16c81 tan 흰 날개와 분홍빛 관 장식
gyebaek tails point black 3c4555 tan 넓은 챙과 검은 목가리개
bolivar curl none black 674056 bronze 높이 솟은 곱슬머리와 짧은 옆머리
suleiman wrap full black f3eee0 bronze 풍성한 흰 두건과 높은 금장식
belisarius band full brown 99633d fair 갈색 곱슬머리와 짧게 다듬은 수염
timur veil point grey b98b38 bronze 금색 투구와 푸른 목가리개
tranhungdao crown long black b67c26 tan 꽃잎 모양 금관과 뾰족한 수염
babur wrap point black d8dbd2 bronze 비스듬한 두건과 녹색 깃
hashiba rays point black 473b38 tan 부채꼴 금빛 장식과 검은 투구
nelson cocked none white 233c60 fair 군모의 흰 깃과 밝은 옆머리
thutmose blue none black 1e69a1 bronze 푸른 왕관과 금색 이마 장식
lakshmibai wrap none black dce8ec bronze 흰 두건과 긴 머리, 금빛 귀고리
cyrus tower full black d3b166 bronze 높은 원통형 관과 층진 수염
chandragupta crown moustache brown cf8d36 deep 흰 천을 두른 관과 말린 콧수염
charlemagne crown greyjaw white b87622 fair 붉은 보석과 흰 턱수염
zhuyuanzhang wing point black d59a32 tan 금빛 날개 장식과 검은 턱수염
sundiata rays short black c58635 dark 갈색 깃과 붉은 머리띠
pachacuti sun none black c58235 bronze 태양 장식과 붉은 이마 술
ashurbanipal tower full black 8c5138 bronze 층진 원통관과 촘촘한 수염
jayavarman temple none black 956939 bronze 층층이 묶은 머리와 원형 귀고리
shapur crown full grey 368581 bronze 초승달 관과 잿빛 수염
yuefei helm point black c2cbd0 tan 은빛 투구와 붉은 술
suvorov queue none white d7e2ed fair 짧은 흰 머리와 뒷머리 매듭
baiqi tails moustache black 354055 tan 각진 검은 투구와 짧은 콧수염
nurhaci fur moustache black 3b4356 bronze 붉은 술과 검은 털테
huoqubing helm none black a6b7be tan 은빛 볼가리개와 푸른 술
qijiguang helm short black cd8e30 tan 길게 흘러내린 붉은 술과 금테
liuyu cheek point black a0adbc tan 은빛 투구와 검은 턱수염
guoziyi helm greyjaw white b48131 tan 금빛 투구와 백색 수염
liyuanhao veil short black e4ddd3 tan 흰 두건과 금색 이마띠
aguda fur short black 80533d bronze 갈색 털모자와 검은 수염
yangsu cheek long black c79744 tan 금빛 볼가리개와 긴 검은 수염
xiuge fur short brown 55617d bronze 붉은 술과 푸른 털모자
surena band fork black 257382 bronze 청록 띠와 길게 찢어진 턱수염
krishnadevaraya tower moustache black b5843c deep 높은 금빛 관과 휘어진 콧수염
charles5 helm short brown c5d0d3 fair 은빛 투구와 갈색 수염
baibars wrap short brown e4e5dc bronze 녹색 띠를 두른 흰 두건과 갈색 수염
gustav cocked fork blond 37583e fair 녹색 군모와 황금빛 턱수염
sobieski fur moustache brown 9d4450 fair 자주색 모자와 긴 콧수염
bayinnaung temple moustache black b28b30 bronze 층을 쌓은 금관과 붉은 테
ieyasu rays moustache black ad7f30 tan 넓은 금빛 잎 장식과 짧은 콧수염
zhouyu tails none black b53837 fair 두건과 흰 부채
yeon helm fork black 384972 tan 검은 투구와 갈라진 수염
guiscard cheek full blond 933836 fair 볼가리개와 금발의 수염
sunce helm none black bb542c tan 붉은 술과 젊은 얼굴
basilII crown full brown 733978 fair 자주색 관과 짙은 수염
shivaji wrap point black da7324 bronze 주황 두건과 뾰족한 수염
williamI cheek short brown 365f86 fair 코가리개와 짧은 수염
subutai fur short black 286863 bronze 털테와 굵은 눈썹
jangbogo tails moustache black 286899 tan 바다빛 머리띠와 콧수염
shaka rays none black 9e5528 dark 흰 깃과 가죽 띠
yungwan helm full black 296181 tan 남색 투구와 무성한 수염
gangisik helm full grey 853934 tan 붉은 투구 술과 흰 수염
naresuan temple moustache black b89232 bronze 황금빛 관과 붉은 깃
lvbu helm none black 9d2538 tan 붉은 말과 금빛 투구
zhaoyun helm none black 547ea9 fair 흰 술과 은빛 투구
vladIII fur moustache black 8c2437 fair 붉은 모자와 진주 장식
pyrrhus wing short brown 3c667d fair 청동 투구와 푸른 망토
mehmedII wrap short brown 952e39 fair 흰 터번과 진홍색 예복
bayezidY wrap full copper a52d42 bronze 흰 터번과 붉은 모자에 푸른 보석
koxinga board short black a13124 tan 검은 관의 녹색 옥과 붉은 갑옷, 두 폭의 돛을 단 깃발
aurelian crown short grey a8322d tan 주화에 나타난 방사관과 짧은 회색 수염, 태양 문장
goseonji helm short black 296791 tan 푸른 술을 단 투구와 짧은 검은 수염, 눈 덮인 고개 문장
deruyter curl short brown bd581e fair 어깨까지 내린 곱슬머리와 짧은 턱수염, 금목걸이와 흰 옷깃
philip helm full brown 8b3c67 tan 자줏빛 투구 술과 금빛 방패에 새긴 햇살
lythuongkiet helm none black 286b79 tan 청록 투구의 물결과 세 매듭의 붉은 실
frederick cocked none white 203d69 fair 검은 군모와 회백색 옆머리
nader fur full black ac3831 bronze 붉은 모자와 검은 수염
edwardI crown short brown 9e3541 fair 금관과 붉은 겉옷
zizka helm full white 38677b fair 철모와 회색 수염
marius helm none grey a64231 fair 회색 머리와 붉은 군단장 망토
staufen crown full brown a56b29 fair 붉은 수염과 황금빛 망토
kenshin wrap moustache black 344b75 tan 흰 두건과 남색 갑옷
zhangfei helm full black 31384b tan 검은 수염과 먹빛 투구
pompey band none brown 2a4c82 fair 푸른 망토와 짧은 곱슬머리
alfred crown short brown 437060 fair 금빛 머리띠와 녹색 겉옷
bruce crown short brown 285689 fair 푸른 전포와 짧은 갈색 수염
leonidas helm full black 9a3231 tan 청동 투구와 붉은 망토
tupacInca sun none black a44631 bronze 태양 장식과 붉은 직물
shingen horn moustache black 962f35 tan 흰 장식털과 붉은 투구
tecumseh band none black 753289 bronze 붉은 머리띠와 어깨에 두른 천
kimsimin helm short black 28486e tan 검푸른 군복과 철제 투구
weiqing helm short black 633647 tan 검붉은 술과 철제 투구
alpArslan helm full black 276b73 bronze 원뿔형 투구와 길게 기른 수염
yoshitsune kabuto moustache black 324677 tan 둥근 앞장식이 달린 남색 투구와 목가리개
masamuneD horn moustache black 263859 tan 초승달 장식과 남색 갑옷
themistocles helm full black 276595 tan 청동 투구와 푸른 외투
ramesses blue none black 205b99 bronze 푸른 왕관과 넓은 금빛 목걸이
hamilcar helm moustache black 316655 tan 카르타고 복식과 지휘관의 장비
spartacus helm moustache black 965337 tan 검투사봉기 복식과 지휘관의 장비
zhangliao helm moustache black 214672 tan 위 복식과 지휘관의 장비
jeongji helm moustache black 236474 tan 고려 복식과 지휘관의 장비
akbar wrap moustache black 247858 bronze 푸른 터번과 콧수염
banchao helm moustache black 983226 tan 후한 복식과 지휘관의 장비
garibaldi curl full grey ab3024 fair 붉은 셔츠와 회색 수염
leloi helm moustache black 914133 tan 대월 복식과 지휘관의 장비
peterI cocked moustache black 266244 tan 러시아 복식과 지휘관의 장비
charlesXII cocked none blond 255998 fair 푸른 군복과 밝은 머리
hodong knot none black 943431 tan 묶은 머리와 붉은 옷깃
haraldIII helm full blond 463872 fair 투구와 긴 턱수염
khalid wrap full black 946434 bronze 밝은 두건과 짙은 턱수염
choiyeong helm greyjaw grey 813141 tan 회색 턱수염과 붉은 갑주
jiangwei helm moustache black 337046 tan 촉 복식과 지휘관의 장비
kimjong board greyjaw grey 758232 tan 관과 흰 턱수염
ansiLord helm full black 773282 tan 성을 지키는 투구와 수염
heukchi helm point black 328260 tan 긴 턱수염
daejo fur full black 824932 tan 북방의 털모자
sinrip helm moustache black 323382 tan 군용 투구와 콧수염
gwakjaeu wrap point black 4a8232 tan 홍의와 두건
giryong helm moustache black 823261 tan 군용 투구와 콧수염
eungha helm none black 327882 tan 활잡이의 가벼운 투구
sunjian helm moustache black 827432 tan 군용 투구와 콧수염
zhanghe helm moustache black 5d3282 tan 군용 투구와 콧수염
lvmeng knot short black 328246 tan 짧은 수염과 상투
dengai helm moustache black 823236 tan 군용 투구와 콧수염
xiahouyuan helm moustache black 324d82 tan 군용 투구와 콧수염
xuhuang helm moustache black 648232 tan 군용 투구와 콧수염
wangjian helm greyjaw grey 82327c tan 노장의 회색 수염
limu helm full black 328270 tan 단단한 투구와 턱수염
xuerengui helm moustache black 825932 tan 군용 투구와 콧수염
xuda helm moustache black 423282 tan 군용 투구와 콧수염
sanadaN horn none black 3a8232 tan 사슴뿔 장식
shimazu helm greyjaw grey 823251 tan 노장의 흰 수염
honda horn moustache black 326882 tan 뿔 장식 투구
moriM helm moustache black 7f8232 tan 군용 투구와 콧수염
yuanKhan fur full black 6d3282 tan 털모자와 수염
antonius curl none black 328256 fair 이마에 드리운 짧은 검은 곱슬머리
sulla curl none grey 823f32 fair 짧은 잿빛 머리
germanicus curl none blond 323d82 fair 밝은 곱슬머리
trajan laurel none grey 548232 fair 월계관
skanderbeg helm full grey 82326b fair 긴 수염
blackPrince helm moustache black 328281 tan 군용 투구와 콧수염
guesclin helm moustache black 826932 tan 군용 투구와 콧수염
hunyadi helm moustache black 523282 tan 군용 투구와 콧수염
savoyE curl none grey 32823b fair 어깨에 닿는 회색 고리머리
ney curl none copper 823240 fair 구릿빛 머리와 길게 내린 구레나룻
jebe fur short black 325882 tan 기마궁수의 털모자
batu fur moustache black 6f8232 tan 털모자와 콧수염
jalal wrap full black 7d3282 tan 두건과 턱수염
ghazniM wrap full black 328266 bronze 두건과 검은 수염
bajirao wrap moustache black 824f32 bronze 터번과 콧수염
tipu wrap moustache black 383282 bronze 터번과 콧수염
uzunAq wrap full grey 448232 tan 흰색 수염과 두건
piye kush none black 335686 deep 둥근 관과 두 마리의 코브라 장식
ahmoseI nemes none black 255682 bronze 어깨에 드리운 줄무늬 왕의 두건
samori wrap full grey 827a32 bronze 두건과 흰 수염
menelikII wrap full black 623282 bronze 왕관형 두건과 검은 수염
nzinga wrap none black 32824b bronze 여왕의 두건
cortesC5 helm full black 823432 fair 투구와 수염
cuauhtemoc diadem none black 158886 bronze 청록색 모자이크 관과 둥근 귀 장식
lautaro woven none black 94383a bronze 붉은 직물 머리띠와 길게 늘어뜨린 검은 머리
quangTrung knot short black 823276 tan 자주색 띠로 묶은 상투와 짧은 수염
alaung wrap moustache black 328276 tan 왕의 두건
ismail wrap moustache copper 6b3aa8 fair 붉은 막대가 솟은 두건과 붉은 콧수염
shershah wrap full black 2b48b0 bronze 끝을 어깨로 늘인 흰 터번과 검은 깃, 넓은 수염
tuobatao fur short black 5f7f3a tan 털테를 두른 바람막이 모자와 한쪽으로 접은 풀빛 겉옷, 붕대 감은 손
licunxu helm short black b8862c bronze 새 깃을 세운 검은 투구와 어깨에 건 갈대 다발, 귀에 익은 노래를 적은 붉은 띠
rajendra tower moustache black c8452a deep 호랑이를 새긴 층층의 금관과 붉은 비단, 허리에 찬 작은 물항아리
theodoric band moustache blond 3f8fd0 fair 가지런한 금빛 앞머리와 붉은 돌을 단 띠, 어머니가 짠 수놓은 긴 옷과 독수리 걸쇠
clovis band moustache brown c23a5c fair 어깨 아래로 기른 긴 갈색 머리와 금관, 금벌을 단 붉은 겉옷, 던지는 도끼
yusuf veil none black 2f4a78 bronze 눈만 남기고 얼굴을 가린 검푸른 천, 흰 양털 옷, 하마 가죽 북과 긴 창
abdrahman wrap moustache brown e8e2cc tan 흰 터번 아래로 내려온 두 갈래 머리와 말아 올린 콧수염, 활과 터번을 맨 창
suppiluliuma band none black 31627c bronze 꼭 맞는 푸른 모자와 큰 귀고리, 수염 없는 얼굴과 뒤로 넘긴 긴 머리, 날개 달린 해를 붙인 전차
samudragupta crown moustache black 2c5cb4 deep 구슬 줄을 두른 꼭 맞는 모자와 가는 콧수염, 바다빛 긴 웃옷, 등에 멘 비나
ezana wrap short black 1c6e54 dark 뒤로 묶은 흰 머릿수건과 금띠의 원반, 술 달린 초록 옷, 등 뒤의 밀 이삭 두 줄기와 긴 창
henriIV helm full grey a8323a fair 투구 뒤로 길게 휘날리는 하얀 깃과 일찍 센 수염, 하얀 어깨띠
seleukos horn none brown 187286 fair 황소 뿔을 단 청동 투구와 수염 없는 넓은 턱
kultegin crown none black 2f7391 tan 흰 새를 세운 금관과 여러 갈래로 땋은 머리
trinring turban short black 962438 tan 붉은 비단을 높이 감은 모자와 붉은 흙을 칠한 볼
murongke fur point black a05c1c fair 흰 털을 댄 검은 투구와 옆으로 나온 금잎 하나
ghorid wrap full black 9e1c48 bronze 뾰족한 투구에 두른 석류빛 터번과 금색 옷깃
sonniali wrap full black 126e88 dark 물빛 천과 금 고리를 얹은 흰 터번, 가죽 부적 두 줄과 금 그은 바가지
svyatoslav queue moustache blond b2321e fair 민머리에 늘어뜨린 머리 한 가닥과 긴 콧수염, 한쪽 귀고리와 흰 옷
charlesbold helm none black 563094 fair 금빛 사자를 얹은 투구와 이마를 덮은 검은 머리, 검은 옷과 붉은 빗금 십자
jagiello crown short grey a8182e fair 벗어진 이마의 작은 금관과 짧은 잿빛 수염, 잿빛 양가죽 외투
askia turban full black 3a7a4a dark 초록 모자에 감은 흰 터번, 초록 겉옷과 짙은 수염
jaume crown short blond b8862a fair 투구 위에 얹은 낮은 금관과 붉은 줄, 짧은 금빛 수염
davit crown full black 9c1c48 tan 구슬 줄이 늘어진 둥근 왕관과 짙은 수염, 붉은 겉옷
alooma turban full black a03c1e dark 벽돌빛 천을 두른 흰 터번과 짙은 수염, 누빈 솜갑옷과 넓은 칼
kaloyan crown full brown 8e2238 fair 붉은 돌을 박은 금관과 짙은 갈색 수염, 포도줏빛 겉옷
afonso coif full brown 2450a0 fair 쇠사슬 두건과 갈색 수염, 흰 겉옷에 푸른 띠
ranjit wrap full brown d8921c bronze 높게 감은 사프란빛 터번과 갈색 수염, 흰 옷에 진주 한 줄
bela crown short brown b83048 bronze 단순한 금관과 짧은 갈색 수염, 붉고 흰 줄무늬의 겉옷
dusan crown point black b07c14 tan 둥근 금관과 길고 짙은 수염, 구슬 띠를 십자로 두른 금빛 겉옷
ahmadshah wrap point black 0f6e6a fair 숄을 크게 감은 터번에 꽂은 푸른 보리 이삭, 매우 검은 수염과 넓은 얼굴, 가죽 외투
ottokar crown point brown a8842a fair 사슬 두건 위의 금관, 갈색 턱수염, 꼬리가 둘인 흰 사자를 수놓은 금빛 겉옷
eupator diadem none brown 62386e fair 하얀 머리띠와 어깨까지 물결치는 갈색 머리, 금빛 비늘 갑옷, 별과 초승달을 수놓은 자줏빛 망토
mumin wrap short black b8782c fair 초록 보석을 단 흰 두건과 짧은 검은 수염, 모랫빛 겉옷, 허리에 찬 필통과 작은 칼
elcid helm short black 921e1e tan 코 가리개가 달린 투구와 사슬갑옷, 푸른 띠와 긴 기병창
doriaC5 fur full white 28384c tan 어두운 모자와 흰 수염, 제노바의 붉은 십자기와 측심줄
cordobaAD fur short grey 94461c tan 붉은 베레모와 금사슬, 철제 흉갑에 걸친 짧은 망토
bayard helm short brown 225694 fair 흰 깃 달린 투구와 강철 목가리개, 푸른 기병창 깃폭
cheok helm short black 22625d tan 붉은 깃의 쇠투구와 청록색 옷깃, 가죽끈을 꿴 둥근 방패
ganning helm moustache black b43325 tan 긴 깃과 가죽 투구, 방울을 단 장강의 무장
masayuki helm short black a72a3d tan 투구에 단 여섯 닢과 붉은 해가 그려진 부채
xenophon helm full black 197f85 tan 청록색 투구 술과 둥근 방패의 흰 물결
hayreddinC5 wrap full copper 194965 bronze 흰 터번과 붉은 수염, 짙은 푸른 옷과 닻 문양
yanggyu helm short black 23544b tan 흰 깃 쇠투구와 녹색 목도리, 활과 흰 깃 화살
yaqub wrap short black bd623c tan 푸른 두건과 뺨을 지나는 흉터, 짧은 수염과 구릿빛 망토, 긴 창
`
export const designs=Object.fromEntries(data.trim().split('\n').map(row=>{
 const [id,hat,beard,hair,color,skin,...words]=row.split(' ')
 return [id,{hat,beard,hair,color:'#'+color,skin,note:words.join(' ')}]
}))
