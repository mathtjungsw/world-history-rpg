import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group38-ieyasu.js';
import { commentary as explain, adapted as say } from './stories/lines.js';
import { at } from './battles/army.js';
import * as battles from './battles/ieyasu.js';
import * as scenes from './stories/ieyasu.js';

const story = (id,name) => ({id,name,lines:scenes[id]});
const fight = (id,delta) => {
  const data = battles[id];
  return {id,name:data.title,battle:at(data,data.muster.level,delta)};
};

export const steps = [
  story('hostage','두 번 묶은 매듭'),
  ...mission('iyTerabe','모토야스의 첫 출진','otaka','fort','leader','데라베 수비군','데라베 수비장',[
    explain('오카자키성 공원 · 1558년',null,'이마가와 요시모토가 스즈키 시게타쓰의 데라베성을 치라고 명했다. 슨푸에서 자란 모토야스가 처음 군사를 거느리고 나선 길이다.',{scene:'owariPlain'}),
    say('tadatsugu','저쪽에서 성주를 부르는데 우리 병사들까지 돌아봅니다. 다들 미카와 말이 익숙한 게지요.'),
    say('ieyasu','나도 돌아봤네. 내 이름을 부르는 줄 알았어.')
  ],'담장 아래서 두 길로 나눠라. 한곳에 몰리면 뒤엣사람은 문도 못 본다.'),
  story('rice','쌀을 진 사람의 걸음'),
  fight('otaka',.5),
  story('morning','어제 돌아온 길'),
  fight('fortRaid',-1),
  story('home','첫 번째 귀향 · 낮아진 문지방'),
  ...mission('iyNakajima','나카지마의 옛 깃발','fortRaid','plain','pair','이마가와 측','나카지마 부장',[
    explain('오카자키성 공원 · 1561년',null,'오카자키에 자리를 잡은 모토야스가 이마가와 편에 선 나카지마성주 이타쿠라 시게사다를 공격했다. 그해 서미카와의 세 성은 연표에 적힌 순서로 따라간다.',{scene:'ieCamp'}),
    say('ishikawaK','전에 군량을 실어 보낼 땐 저 깃발을 보고 수레를 세웠습니다.'),
    say('ieyasu','이젠 그 깃발을 든 사람이 우리 수레를 세우겠지.')
  ],'길을 가로막은 선봉부터 걷어내고 지휘관을 찾아라.'),
  ...mission('iyNishio','니시오의 두 이름','fortRaid','fort','leader','마키노군','니시오 수비장',[
    explain('오카자키성 공원 · 1561년',null,'모토야스는 마키노 집안이 지키는 니시오성도 쳤다. 사이조성이라고도 불리던 성이다.',{scene:'inabaCastle'}),
    say('tadatsugu','보고가 두 통입니다. 하나는 니시오를 쳐 달라 하고 하나는 사이조로 와 달랍니다.'),
    say('ieyasu','한 성을 두 번 칠 뻔했구나. 지도 한곳에 둘 다 적어 두게.')
  ],'두 길 중 먼저 열린 쪽으로 들어가 수비장을 끌어내라.'),
  ...mission('iyTojo','도조로 접어드는 길','fortRaid','grove','pair','기라군','기라 부장',[
    explain('오카자키성 공원 · 1561년',null,'사이조의 동쪽에는 도조성이 있었다. 모토야스는 그 성의 기라 요시아키를 상대로도 군사를 움직였다.',{scene:'anegawaRiver'}),
    say('ishikawaK','나루를 쓰려면 어느 집에 뱃삯을 내야 하느냐고 묻습니다.'),
    say('ieyasu','기라의 땅이지. 오카자키 성문 하나 열렸다고 미카와가 다 우리 말을 듣겠나.')
  ],'수풀에 숨은 선봉을 떼어 내라. 뒤에 있는 부장까지 몰아낸다.'),
  ...mission('iyKaminogo','가미노고의 해','fortRaid','fort','leader','우도노군','우도노 수비장',[
    explain('오카자키성 공원 · 1562년',null,'모토야스가 기요스에서 노부나가와 손을 잡은 해, 그는 가미노고성의 우도노 나가테루를 쳤다. 오다카성을 오가던 시절과 동맹의 방향이 뒤집혔다.',{scene:'odaRoom'}),
    say('tadatsugu','오다의 사람이 와서 길을 묻기에 대답하다 말았습니다. 하마터면 엉뚱한 길을 일러줄 뻔해서요.'),
    say('ieyasu','나도 아침마다 그대에게 그자를 잡아 오라고 시킬 뻔하네.')
  ],'기슭을 타고 성으로 붙어라. 문을 지키는 장수가 물러날 때까지 밀어라.'),
  story('split','어제까지 우리 편'),
  fight('mikawa',.5),
  story('name','명부에 남은 이름'),
  fight('kakegawa',1.5),
  story('allies','어제의 적'),
  ...mission('iyYoko','요코야마성의 구원군','ane','river','hold','아사쿠라군','구원대장',[
    explain('오타 규이치 『신장공기』 권3',null,'요코야마성을 포위하던 노부나가의 다쓰가하나 진지에 이에야스도 진을 쳤다. 아사쿠라 구원군이 오자 연합군은 성을 등지고 싸울 준비를 했다.',{scene:'anegawaRiver'}),
    say('nobunaga','성에 든 적을 끌어내려 했더니 엉뚱한 곳에서 군대가 나왔군.'),
    say('ieyasu','성안에선 저희를 보며 하루만 더 버티자고 할 겁니다.')
  ],'강가에 대오가 설 때까지 네 턴을 지켜라. 적을 따라 물로 들어가지 마라.'),
  fight('ane',2.25),
  story('pursuit','돌아선 기병'),
  fight('retreat',4),
  story('debt','두 번째 귀향 · 다시 읽은 이름'),
  fight('nagashino',5),
  story('hunger','성 밖에 선 사람'),
  ...mission('iyRing','쌀 한 짐이 지나는 틈','siege','grove','hold','다케다군','연락대장',[
    explain('가케가와시 · 다카텐진성 연표',null,'1580년. 오카베 모토노부가 원군을 청했다. 이에야스는 다카텐진성 둘레에 보루를 쌓아 감시를 강화했다. 산길마다 세운 보루 사이의 경계를 네 턴으로 옮겼다.',{scene:'ieRice'}),
    say('honda','저 좁은 길로는 말이 못 다닙니다.'),
    say('ieyasu','사람 하나는 지나갈 수 있겠지. 쌀을 한 짐 지고.')
  ],'보루를 비우고 쫓아가지 마라. 교대가 올 때까지 네 턴을 지켜라.'),
  fight('siege',6),
  story('flight','군대가 다니지 못하는 길'),
  fight('iga',6.25),
  story('rival','세 번째 귀향 · 이틀'),
  fight('nagakute',7.5),
  story('bow','밤의 손님, 낮의 손님'),
  ...mission('iyOdawara','간토의 들머리','sekigahara','plain','pair','호조군','호조 전초장',[
    explain('오카자키성 공원 · 1590년',null,'히데요시가 호조 가문의 오다와라성을 치러 갔다. 그 선봉을 맡은 이에야스는 간토의 길을 열어야 했다.',{scene:'ieCamp'}),
    say('honda','긴 행렬이 뒤따릅니다. 드디어 맨 앞에 서셨군요.'),
    say('ieyasu','어느 집 깃발을 따라 걷는지 뒤를 돌아보게. 오늘은 히데요시 님의 선봉일세.')
  ],'전초장과 선봉을 밀어내라. 뒷군이 천막을 펼 자리가 필요하다.'),
  story('fog','산 위의 깃발'),
  fight('sekigahara',2.75),
  story('succession','먼저 문이 열리는 방'),
  story('truce','차우스야마의 전령'),
  fight('winter',5),
  story('last','두 아버지의 두 아들'),
  fight('summer',5.25),
  story('books','마지막 짐'),
];
prepareCampaign(steps);
