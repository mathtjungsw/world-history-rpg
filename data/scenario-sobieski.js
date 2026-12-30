import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group38-sobieski.js';
import { commentary as explain, adapted as say } from './stories/lines.js';
import { at } from './battles/army.js';
import { batoh, celadon, montwy, musketeer, runaways, storm, tombLine, twoOaths } from './stories/sobieski/youth.js';
import { barefoot, bisonBanner, crownOff, dismount, hanenko, kamieniec, rainNight } from './stories/sobieski/hetman.js';
import { elected, fourDaysBread, mountainMass, ragged, shield, sorcerer, twoDaggers } from './stories/sobieski/king.js';
import { christmasEve, cityKiss, garden, haystack, marietta, nineveh, queenLetter, stavaBene, trajanWall } from './stories/sobieski/sunset.js';
import { beresteczko, cudnow, slobodyszcza, warsaw } from './battles/sobieski/flood.js';
import { braclaw, kalnik, kalusz, komarno, niemirow, podhajce, podhajceNight } from './battles/sobieski/podolia.js';
import { bar, chocim, chocimBridge, leopol, trembowla, zurawno, zurawnoRiver } from './battles/sobieski/chocim.js';
import { esztergom, nussdorf, parkany, parkanyFirst, szecseny, vienna } from './battles/sobieski/vienna.js';
import { jazlowiec, pererita, steppe } from './battles/sobieski/evening.js';

// 기존 장의 순서를 유지한다. 전기를 바탕으로 현장 전투를 끼우고 별동대의 성과는 본편에서 소식으로 전한다.
export const steps = [
  { id: 'storm', name: '폭풍 속의 아이', lines: storm },
  { id: 'tombLine', name: '무덤에 새긴 글', lines: tombLine },
  { id: 'musketeer', name: '파리의 총사', lines: musketeer },
  { id: 'runaways', name: '신발을 던진 병사들', lines: runaways },
  ...mission('soZborow','두 형제 사이의 포위망','beresteczko','river','hold','코사크·크림 연합군','연합군 기병장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1649년 8월 15일. 즈바라시 성에 갇힌 형에게 가는 길에 왕의 구원군이 습격을 받았다. 얀이 맡은 자리는 왼쪽 날개였다.',{scene:'soCamp'}),
    say('dragonSO','대장님, 말이 빠른 사람만 뽑아 주시면 형님께 소식을 전할 수 있습니다.'),
    say('sobieski','형에게 해 줄 좋은 소식부터 만들어야지. 여기서 왕의 군대가 버텼다는 소식 말이다.')
  ],'여울을 비우지 마라. 뒤따라오는 수레가 모두 건너야 한다.'),
  { id: 'beresteczko', name: '베레스테치코의 안개', battle: at(beresteczko, 1, 1) },
  { id: 'batoh', name: '바토흐', lines: batoh },
  ...mission('soZwaniec','즈바니에츠의 빈 그릇','warsaw','plain','hold','코사크·크림 연합군','포위대장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1653년 말, 드네스트르강가의 즈바니에츠. 왕의 진영을 에워싼 군대는 멀찍이서 식량을 들여올 길을 막았다. 얀은 기병 한 부대를 맡고 있었다.',{scene:'soTrench'}),
    say('chaplainSO','솥을 긁는 소리가 밤새 들리더군요. 사람들이 저녁을 두 번씩 먹는 줄 알았습니다.'),
    say('sobieski','국자로 물을 떠 보면 바닥에 붙은 보리알이 하나씩 달려 나온답니다.')
  ],'먹을 풀을 찾아 나간 말들이 돌아올 때까지 야영지 입구를 지켜라.'),
  ...mission('soOchmatow','오흐마투프의 얼어붙은 수레','warsaw','grove','pair','러시아·코사크 연합군','수레진 대장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1654년 얀은 사절단을 따라 이스탄불에 다녀왔다. 이듬해 1월 오흐마투프에서 연대를 맡았을 때는 어제까지 적이던 크림 기병이 왕의 편에 서 있었다.',{scene:'soOath'}),
    say('dragonSO','옆에서 달려오는 사람들이 손을 흔듭니다. 저 사람들한테 제 말을 빼앗긴 게 엊그제 같은데요.'),
    say('sobieski','나는 저 사람들 칸의 인질이었지. 손을 흔들어 주게. 오늘은 저쪽이 우리 옆구리를 지켜 줄 테니.')
  ],'수레 사이에서 총구가 나온다. 포위를 뚫으러 나온 선봉대까지 막아라.'),
  ...mission('soZarnow','자르누프의 젖은 깃발','warsaw','gorge','hold','스웨덴군','스웨덴 기병장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1655년 여름 스웨덴군이 연방을 침공했다. 9월 자르누프에서 얀이 맞닥뜨린 위기는 빗속에 길게 늘어선 왕의 군대를 어떻게 물리느냐였다.',{scene:'soCamp'}),
    say('dragonSO','진창에 군화가 박힙니다. 조금 전까진 발목이었는데 벌써 종아리입니다.'),
    say('sobieski','두 발이 빠진 사람부터 말에 올려. 군화는 볕이 난 뒤에 찾으러 오자.')
  ],'언덕 뒤로 보병이 빠질 동안 진흙길을 틀어막아라.'),
  ...mission('soWojnicz','보이니치의 나팔','warsaw','plain','hold','스웨덴군','추격대장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'10월 보이니치. 스웨덴의 진격은 멎지 않았다. 한차례 흩어진 기병들이 다시 모였지만 북쪽에서 내려온 군대는 벌써 코앞에 닿아 있었다.',{scene:'soOath'}),
    say('dragonSO','대장님, 나팔수가 뒤를 보며 붑니다. 우리가 어느 쪽으로 가야 합니까?'),
    say('sobieski','그 친구가 얼굴을 돌리는 쪽으로 가게. 아직 모이지 못한 사람들이 그쪽에 있다는 소리야.')
  ],'뒤처진 기병을 모아라. 추격대가 곧 닿는다.'),
  { id: 'twoOaths', name: '두 번의 맹세', lines: twoOaths },
  ...mission('soGolab','고웡프에서 알아본 얼굴','warsaw','river','lead','폴란드 왕당군','왕당파 기병장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1656년 2월 18일 고웡프. 스웨덴 왕 카를 10세 구스타브에게 충성을 맹세한 얀은 차르니에츠키가 이끄는 폴란드군을 상대로 싸웠다.',{scene:'soOath'}),
    say('dragonSO','저기 잿빛 말을 탄 사람, 저와 같은 동네입니다. 어릴 적에 저 말을 같이 길렀습니다.'),
    say('sobieski','그대는 내 곁에 남게. 내가 내린 명령이니, 저 얼굴들을 보는 일도 내가 맡아야지.')
  ],'저쪽에는 내 옛 동료가 있다. 기병장의 대열을 흩뜨리면 추격을 멈춰라.'),
  ...mission('soWarka','바르카의 두 번째 맹세','warsaw','grove','pair','스웨덴군','후미 기병장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'3월 말, 얀은 폴란드 왕의 군대로 돌아왔다. 4월 7일 바르카에서 그를 맞은 지휘관은 고웡프에서 적으로 마주쳤던 차르니에츠키였다.',{scene:'soCamp'}),
    say('czarnieckiSO','자네가 지난번에 내 기병을 쫓던 솜씨를 보았네. 그때처럼만 해 주게.'),
    say('sobieski','그날 뵌 분들께 사과를 드리고 싶습니다. 전부 돌아오셨습니까?')
  ],'바덴 변경백의 군대가 숲으로 든다. 선봉대와 후미를 갈라놓아라.'),
  { id: 'warsaw', name: '바르샤바의 사흘', battle: at(warsaw, 4, 1) },
  ...mission('soOstrow','차르니 오스트루프의 수레 자국','warsaw','plain','pair','트란실바니아군','행군대장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1657년 트란실바니아의 라코치 죄르지 2세가 침입했다. 동맹의 지원을 잃고 물러가는 그의 군대를 연방군이 차르니 오스트루프에서 따라잡았다.',{scene:'soCamp'}),
    say('dragonSO','작은 수레바퀴 자국이 큰 바퀴 사이에 끼어 있습니다. 저런 수레로 대포도 옮깁니까?'),
    say('sobieski','집 한 채에 넣을 살림을 싣기는 알맞겠지. 어느 집에서 실어 왔는지 물어봐야겠다.')
  ],'전리품을 실은 수레 곁을 비켜 호위병을 노려라.'),
  ...mission('soSztum','슈툼 성의 그림자','warsaw','fort','lead','스웨덴 수비군','성문 수비장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1658년 가을. 왕령 프로이센으로 올라간 얀은 코니에츠폴스키와 함께 슈툼을 포위했다. 기병이 성벽 가까이에서 할 수 있는 일은 들판에서와 달랐다.',{scene:'soTrench'}),
    say('dragonSO','말에서 내려 성까지 걸어가 보았습니다. 성벽 그림자보다 조금 더 먼 데까지 총알이 박힙니다.'),
    say('sobieski','자네 군화 자국이 끝나는 곳에 막대기를 꽂아 두게. 교대하러 올 병사들은 걸어가 볼 필요가 없게.')
  ],'가까운 성문 쪽에 사격이 뜸하다. 그곳 수비대를 밀어내라.'),
  ...mission('soDzierzgon','지에시곤에서 돌아올 길','warsaw','grove','lead','스웨덴군','정찰대장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'슈툼을 지나 지에시곤에 진을 쳤다. 얀은 진영에서 여러 번 출격해 스웨덴군을 괴롭혔다. 이 장면은 그 가운데 한 번의 출격을 그렸다.',{scene:'soCamp'}),
    say('dragonSO','장작을 패던 사람이 오늘은 정찰을 나간다며 도끼를 차고 왔습니다.'),
    say('sobieski','잘됐군. 숲길 나무에 금을 하나씩 내자. 다음에 나갈 친구도 해 지기 전에 돌아와야 하니.')
  ],'정찰대장을 치고 돌아간다. 놈들이 우리 진영까지 따라붙지 못하게 해라.'),
  ...mission('soLubar','류바르의 좁은 틈','cudnow','river','pair','러시아군','선두 기병장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1660년 올리바에서 스웨덴과 평화를 맺었다. 얀의 연대는 다시 동쪽으로 돌아섰다. 9월 16일 류바르에서 셰레메티예프의 군대가 길을 막았다.',{scene:'soCamp'}),
    say('dragonSO','고향으로 돌아가 봄밀을 베려 했더니 어느새 가을입니다. 러시아군의 수레에도 밀이 가득하군요.'),
    say('sobieski','저 수레를 따라다니는 사람들에게도 집에 추수할 밭이 있을 테지.')
  ],'수레들을 잇기 전에 건너편 기병과 선봉대를 떼어 내라.'),
  ...mission('soCudnow','추드누프로 움직이는 성','cudnow','plain','lead','러시아군','수레 호위장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'9월 27일, 셰레메티예프의 군대가 수레로 대열을 두른 채 류바르에서 추드누프로 물러났다. 수레가 멈출 때마다 연방군 기병을 향해 총구가 나왔다.',{scene:'soTrench'}),
    say('dragonSO','몇 번이나 따라잡았는데 도무지 들어갈 데가 없습니다. 저들은 성을 끌고 가는 셈입니다.'),
    say('sobieski','어디까지 끌고 가는지 보세. 저 큰 성도 방향을 바꿀 때는 틈이 벌어질 테니.')
  ],'수레가 도는 곳을 노려라. 길을 열어 주는 호위장을 먼저 친다.'),
  { id: 'slobodyszcza', name: '슬로보디셰의 언덕', battle: at(slobodyszcza, 5, 7) },
  { id: 'cudnow', name: '추드누프의 수레 성', battle: at(cudnow, 7, 9.25) },
  ...mission('soBoryspol','보리스필 성문에 먼저 닿은 말','cudnow','fort','pair','보리스필 수비군','문루 수비장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1663년 8월, 왕 얀 카지미에시가 드네프르강 동쪽으로 원정을 시작했다. 기병 육천을 이끌고 앞서 나간 얀은 러시아 측이 잡고 있던 보리스필에 닿았다.',{scene:'soCamp'}),
    say('dragonSO','뒤따라오는 본대에서 길이 얼마나 멀었느냐고 묻습니다.'),
    say('sobieski','한 뼘 남았다고 해 두게. 저 성문이 열리면 문짝 두께만큼 길이 늘어날 테니까.')
  ],'선봉대를 걷어 낸 뒤 성문을 지키는 지휘관을 쳐라.'),
  ...mission('soRomny','롬니의 닫힌 문','cudnow','river','lead','롬니 방어군','강변 방어장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'타타르 지원군과 파울로 테테랴를 따르는 코사크가 합류했다. 여러 고을이 큰 싸움 없이 넘어갔다. 롬니에서는 문을 열라는 요구에 거센 저항이 돌아왔다.',{scene:'soCossacks'}),
    say('dragonSO','다른 마을에서처럼 성문 열쇠를 받으러 갔더니 총소리부터 들렸습니다.'),
    say('sobieski','열쇠를 건네던 사람들도 속은 저랬을지 모르지. 다음 마을에서는 그들이 먼저 다가올 때까지 기다리게.')
  ],'강 너머 방어대를 밀어내되 마을에는 불을 놓지 마라.'),
  ...mission('soPryluky','프릴루키의 명부','cudnow','grove','hold','프릴루키 방어군','수비 기병장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'같은 원정에서 프릴루키도 완강하게 맞섰다. 전기는 두 곳의 저항을 한데 기록한다. 이곳에서는 시가지에 앞서 숲가에 멈춘 기병을 그렸다.',{scene:'soCamp'}),
    say('dragonSO','서기관이 벌써 차지한 고을 숫자를 세고 있습니다. 제가 거친 곳보다 열 군데나 많습니다.'),
    say('sobieski','자네가 간 길과 다른 길도 있으니까. 그래도 이 마을 이름 옆은 빈칸으로 두라 하게.')
  ],'보이지 않는 길로 깊이 들어가지 마라. 숲에서 튀어나오는 기병을 막아라.'),
  ...mission('soHlukhiv','흘루히우의 겨울 흙벽','cudnow','fort','lead','러시아·코사크 수비군','흙벽 수비장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'1664년 1월, 왕이 선봉대를 불러들였다. 얀은 코로프에서 본대에 합류해 흘루히우 포위에 나섰다. 얼어붙은 땅 아래에 화약을 묻는 공사가 이어졌다.',{scene:'soTrench'}),
    say('dragonSO','곡괭이 끝이 또 휘었습니다. 성 안에서도 똑같이 땅을 파는 소리가 들립니다.'),
    say('sobieski','우리가 파고드는 쪽을 알아챘군. 화약을 맡은 사람들에게 얼른 알려 주게.')
  ],'무너진 흙벽에 수비대가 돌아오기 전에 한 구간을 확보하라.'),
  ...mission('soSosnytsia','소스니차의 거꾸로 선 기수','cudnow','gorge','hold','추격군','추격 기병장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'흘루히우를 뒤로하고 북상한 왕의 군대는 리투아니아군을 만난 뒤 물러났다. 앞장서 왔던 얀이 이제 소스니차에서 후미를 맡았다.',{scene:'soTrench'}),
    say('dragonSO','기수만 거꾸로 서 있군요. 저 깃발을 보고 사람들이 돌아오면 어쩝니까?'),
    say('sobieski','저 뒤에서 오는 사람들이 우리를 보고 달려와야지. 마지막 부상자를 실은 말이 오면 깃발을 돌리게.')
  ],'길모퉁이에서 대열이 휘어진다. 마지막 수레가 보일 때까지 막아라.'),
  ...mission('soKopys','코피시니키의 세 번째 북소리','cudnow','grove','pair','추격군','후미 습격대장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'코피시니키에 이르러서도 후위대는 쉬지 못했다. 본대를 따라붙으려면 달라붙은 추격군을 한 차례 떼어 놓을 틈이 필요했다.',{scene:'soCamp'}),
    say('dragonSO','두 번 치면 앞으로, 세 번 치면 돌아오라고 했는데 북막이 터졌습니다.'),
    say('sobieski','가죽은 내 안장에서 잘라 가게. 나는 세 번을 쳐야 돌아올 수 있는 사람이라네.')
  ],'나란히 오는 두 부대를 갈라놓고 돌아선다. 세 번 울리는 북을 들어라.'),
  ...mission('soNovgorod','노우호로드의 수레 원','cudnow','plain','pair','브류호베츠키 측 코사크','코사크 기병장',[
    explain('빌라누프 왕궁박물관 · 얀 3세 전기',null,'원정이 저물 무렵, 얀은 이반 브류호베츠키의 코사크를 노우호로드시베르스키 부근의 왕군 쪽으로 유도했다. 두 편에 모두 코사크가 있었다.',{scene:'soCossacks'}),
    say('dragonSO','저편에서도 우리 쪽을 부릅니다. 여기 있는 코사크 친구가 말없이 손을 드는군요.'),
    say('sobieski','말은 서로 다 알아들을 텐데, 오늘 건네는 대답은 하필 저 총성이군.')
  ],'쫓아온 기병과 선봉대를 본대 앞에서 친다. 수레 원 안까지 들이밀지 마라.'),
  { id: 'celadon', name: '셀라동과 아스트레', lines: celadon },
  { id: 'montwy', name: '몬트비의 늪', lines: montwy },
  ...mission('soMatwy','몬트비의 막힌 사선','cudnow','river','hold','루보미르스키군','반란군 기병장',[
    explain('빌라누프 왕궁박물관 · 몬트비',null,'1666년 7월 13일. 강을 건넌 왕군 기병이 아군 용기병의 총구 앞을 가렸다. 야전 헤트만 얀은 기병을 돌려 반격을 시도했다.',{scene:'soMontwy'}),
    say('dragonSO','말 머리가 내려가면 뒤의 말이 나타납니다. 이대로 쏘면 우리 깃발부터 쓰러집니다.'),
    say('sobieski','총을 내려! 내 말이 옆으로 돌면 바로 그 틈으로 물러나게. 내가 앞을 막았으니 내가 비켜야지.')
  ],'좁은 다리에 몰리지 마라. 용기병이 물러날 자리를 벌려라.'),
  { id: 'podhajce', name: '포드하이체의 흙벽', battle: at(podhajce, 11, 12.25) },
  { id: 'podhajceNight', name: '구덩이와 냄비의 밤', battle: at(podhajceNight, 12, 14.75) },
  { id: 'dismount', name: '말에서 내린 헤트만', lines: dismount },
  { id: 'crownOff', name: '왕관을 벗은 왕', lines: crownOff },
  { id: 'braclaw', name: '브라츠와프의 추격', battle: at(braclaw, 14, 19.75) },
  { id: 'kalnik', name: '칼니크의 연못 둑', battle: at(kalnik, 17, 26.25) },
  { id: 'hanenko', name: '들어 올린 헤트만', lines: hanenko },
  { id: 'kamieniec', name: '카미에니에츠', lines: kamieniec },
  ...mission('soKrasno','크라스노브루트의 숲길','niemirow','grove','lead','크림 기병대','숲길 경비장',[
    explain('코르존 『얀 소비에스키의 영욕』 3권',null,'1672년 10월 6일. 하넨코의 코사크가 앞서 야습을 벌인 뒤였다. 소비에스키는 크라스노브루트의 숲에서 흩어진 약탈대를 뒤쫓았다.',{scene:'soKamieniec'}),
    say('peasantSO','등에 장작 지고도 반나절이면 지나는 숲입니다. 말 타고는 하루도 걸릴 수 있습니다.'),
    say('sobieski','그럼 말에서 내리지. 자네가 앞서고 내가 고삐를 잡겠네.')
  ],'야습에서 빠져나온 기병이 숲에 있다. 경비장을 쳐서 길을 열어라.'),
  ...mission('soNarol','나롤에서 갈라진 발자국','niemirow','river','pair','크림 기병대','약탈대장',[
    explain('코르존 『얀 소비에스키의 영욕』 3권',null,'나롤 부근에서는 두 무리가 사람들을 끌고 가고 있었다. 약탈대가 흩어져 움직이는 까닭에 한쪽을 치는 사이 다른 쪽이 자취를 감출 수 있었다.',{scene:'soFreed'}),
    say('peasantSO','가는 길에 아이들이 나무껍질을 떼어 놓았어요. 작은 손으로 벗기느라 손톱이 다 상했겠네요.'),
    say('sobieski','껍질 벗긴 자리를 잘 보게. 돌아올 때 그 아이들이 이 길을 찾을 테니.')
  ],'두 무리 다 놓칠 수 없다. 포로가 있는 곳을 피해 앞과 뒤의 지휘대를 친다.'),
  { id: 'niemirow', name: '니에미루프의 긴 행렬', battle: at(niemirow, 20, 24) },
  ...mission('soHoryniec','호리니에츠로 난 여울','niemirow','river','lead','크림 기병대','여울 기병장',[
    explain('코르존 『얀 소비에스키의 영욕』 3권',null,'니에미루프의 진지가 무너지자 물길을 따라 도주하는 무리가 있었다. 헤트만도 기병과 함께 호리니에츠 쪽으로 추격에 나섰다.',{scene:'soFreed'}),
    say('dragonSO','사람이 여울 한가운데 서서 신발을 찾고 있습니다. 물이 차서 발을 못 떼겠답니다.'),
    say('sobieski','내 안장 옆에 한 켤레 있네. 오래전에 누군가 내게 던진 것보다 조금 작긴 할 거야.')
  ],'건너편 기병이 물가로 돌아오지 못하게 하라. 사람들이 아직 강에 있다.'),
  { id: 'komarno', name: '코마르노의 끊어진 둑', battle: at(komarno, 22, 21.5) },
  { id: 'barefoot', name: '풀려난 사람들', lines: barefoot },
  { id: 'kalusz', name: '칼루시, 눕힌 깃발', battle: at(kalusz, 23, 29) },
  { id: 'bisonBanner', name: '황소 머리 깃발', lines: bisonBanner },
  ...mission('soProbe','호침의 대답 없는 들판','chocim','plain','lead','오스만 전위대','전초 지휘관',[
    explain('빌라누프 왕궁박물관 · 호침',null,'1673년 11월 9일. 호침의 오스만 진영 앞에서 헤트만은 싸움을 걸어 적을 넓은 땅으로 끌어내려 했다. 본대는 흙벽 뒤에서 움직이지 않았다.',{scene:'soBison'}),
    say('jablonSO','이만하면 모욕을 다 했습니다. 제일 목청 좋은 자를 보냈는데 돌아오는 건 메아리뿐이군요.'),
    say('sobieski','그 목청을 아껴 두게. 담을 넘게 되면 어디로 가야 할지 서로 고래고래 불러야 할 테니.')
  ],'밖에 나온 전초대를 쳐 보자. 안쪽 줄이 움직이는지 지켜보라.'),
  ...mission('soRamp','호침의 첫 발판','chocim','fort','hold','오스만 수비군','보루 수비장',[
    explain('빌라누프 왕궁박물관 · 호침',null,'11월 10일. 포성이 이어지는 사이 일부 부대가 흙벽에 달라붙었다. 좁은 발판에서 뒤를 받칠 병력을 기다리는 시간이 길어졌다.',{scene:'soRainNight'}),
    say('katskiSO','포를 더 올릴까요? 저 벽 아래로 들어가면 우리 병사들 머리만 보입니다.'),
    say('sobieski','거기서 멎으시오. 돌아올 사람들 발밑에 떨어질 포탄이라면 내일 쓸 몫으로 남깁시다.')
  ],'벽 아래 들어간 부대가 돌아올 때까지 자리를 지켜라.'),
  { id: 'rainNight', name: '대포 받침에 앉은 밤', lines: rainNight },
  { id: 'chocim', name: '호침의 새벽', battle: at(chocim, 26, 28.75) },
  { id: 'chocimBridge', name: '호침의 다리', battle: at(chocimBridge, 29, 29.75) },
  { id: 'elected', name: '들판에서 뽑힌 왕', lines: elected },
  { id: 'bar', name: '바르의 성벽', battle: at(bar, 31, 33) },
  { id: 'leopol', name: '르부프, 한여름의 눈', battle: at(leopol, 34, 38.25) },
  { id: 'twoDaggers', name: '단검 두 자루', lines: twoDaggers },
  ...mission('soJanow','트렘보블라로 향한 포성','leopol','gorge','pair','크림 기병대','길목 기병장',[
    explain('살방디 『얀 소비에스키 왕의 역사』 2권',null,'1675년 가을. 살방디는 구원군이 흩어진 기병대를 헤치고 전진한 뒤 언덕에서 대포를 쏘았다고 썼다. 아직 성을 조이는 포위군과 거리는 멀었다.',{scene:'soDaggers'}),
    say('sieniawSO','성벽이 보이지 않습니다. 이렇게 멀리서 포를 쏘면 사람들은 포탄이 떨어진 자리를 보고 웃을 겁니다.'),
    say('sobieski','웃을 기운이 있다면 더 바랄 게 없소. 바람이 성으로 부는 동안에 포를 올립시다.')
  ],'기병을 길에서 몰아내라. 포가 언덕에 올라가야 성 안에서 소리를 들을 수 있다.'),
  { id: 'trembowla', name: '트렘보블라를 구하다', battle: at(trembowla, 37, 40.75) },
  { id: 'zurawno', name: '주라브노의 흙벽', battle: at(zurawno, 39, 40.5) },
  { id: 'fourDaysBread', name: '나흘 치 빵', lines: fourDaysBread },
  { id: 'zurawnoRiver', name: '시비차 개울의 하루', battle: at(zurawnoRiver, 41, 43.5) },
  { id: 'sorcerer', name: '마법을 부리는 왕', lines: sorcerer },
  { id: 'shield', name: '하늘의 방패', lines: shield },
  { id: 'ragged', name: '적의 옷을 입는 부대', lines: ragged },
  { id: 'mountainMass', name: '산 위의 미사', lines: mountainMass },
  { id: 'nussdorf', name: '누스도르프의 포도밭', battle: at(nussdorf, 44, 48.25) },
  ...mission('soVienna','빈 숲을 빠져나오는 포차','vienna','grove','pair','오스만 차단군','숲가 수비장',[
    explain('빌라누프 왕궁박물관 · 빈 전투',null,'1683년 9월 12일. 연합군의 왼쪽 날개가 강을 따라 나아가는 사이, 오른쪽을 맡은 폴란드군은 숲과 골짜기를 지나 기병이 펼쳐질 들판을 찾아야 했다.',{scene:'soMass'}),
    say('katskiSO','말 여섯이 끌 때는 꼼짝도 않던 포가 바퀴를 한 뼘 돌리자 혼자 내려갑니다. 이제 말이 포를 쫓아갑니다.'),
    say('sobieski','포를 붙잡거든 자네도 잠시 걸음을 늦춰 주게. 포가 먼저 내려가면 보병들이 또 달려야 하잖나.')
  ],'숲가 두 진지를 걷어 내라. 보병이 먼저 나가고 기병은 들판에서 모인다.'),
  { id: 'vienna', name: '빈의 붉은 천막', battle: at(vienna, 48, 47.5) },
  { id: 'marietta', name: '천막에서 쓴 편지', lines: marietta },
  { id: 'cityKiss', name: '빈의 거리', lines: cityKiss },
  { id: 'queenLetter', name: '여왕의 편지', lines: queenLetter },
  { id: 'parkanyFirst', name: '파르카니의 패배', battle: at(parkanyFirst, 51, 54.75) },
  { id: 'haystack', name: '건초 더미 위의 왕', lines: haystack },
  { id: 'parkany', name: '파르카니의 다리', battle: at(parkany, 54, 58.75) },
  { id: 'esztergom', name: '에스테르곰의 바위', battle: at(esztergom, 56, 61.5) },
  { id: 'szecseny', name: '세체니의 흰 깃발', battle: at(szecseny, 59, 61.25) },
  { id: 'christmasEve', name: '크라쿠프의 성탄 전야', lines: christmasEve },
  { id: 'jazlowiec', name: '야즈워비에츠의 성', battle: at(jazlowiec, 62, 70) },
  { id: 'trajanWall', name: '책을 든 왕', lines: trajanWall },
  { id: 'steppe', name: '불타는 풀밭', battle: at(steppe, 66, 67.5) },
  { id: 'nineveh', name: '사십 일이 지나면', lines: nineveh },
  { id: 'pererita', name: '페레리타, 마지막 창', battle: at(pererita, 68, 69) },
  ...mission('soRoman','로만의 비 내리는 후미','pererita','plain','hold','크림 기병대','추격대장',[
    explain('빌라누프 왕궁박물관 · 몰다비아 원정',null,'1691년 가을 로만. 만나기로 한 제국군은 보이지 않고 도시에는 불이 났다. 식량이 모자란 데다 크림 기병이 거듭 덮쳐 왕은 철수를 택했다.',{scene:'soTrajan'}),
    say('jakubSO','아버지, 풀을 태워 우리 말을 굶기더니 이번에는 비가 내려 풀을 전부 눕혔습니다.'),
    say('sobieski','그해에는 불을 피해 달렸는데 오늘은 한 걸음 떼기도 어렵구나. 네가 말에서 내려 저 수레바퀴를 한번 밀어 보렴.')
  ],'젖은 길에서 수레를 두고 달아나지 마라. 후미를 지켜 함께 돌아간다.'),
  { id: 'garden', name: '빌라누프의 저녁', lines: garden },
  { id: 'stavaBene', name: '스타바 베네', lines: stavaBene },
];
prepareCampaign(steps);
