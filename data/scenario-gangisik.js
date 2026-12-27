import { adapted, record, oral } from './stories/lines.js';

const voice = text => adapted('gangisik', text);
const source = '삼국사기 고구려본기 영양왕 9년';
export const book = {
  id:'gangisik', name:'강이식', years:'?~?, 598년에 활약', life:[590,618],
  home:{name:'평양',lon:125.75,lat:39.03}, era:'고구려', place:'평양, 요서, 임유관',
  side:'goguryeo', saveKey:'yeoljeon-gangisik',
  about:'같은 철군을 두고 엇갈린 기록 속에서 한 장군의 이름을 찾는다.',
  note:'이야기 전용 열전입니다. 강이식의 참전은 후대 기록에 전합니다. 대화는 각색이며 완독하면 다른 열전에 초빙할 수 있어요.',
  steps:[
    {id:'opening',name:'탁자에 놓인 국서',lines:[
      oral('후대에 전하는 강이식 이야기',null,'수에서 국서가 왔다. 붓을 들고 답서를 의논하는 자리에서 강이식이 칼을 들어야 할 때라고 주장했다는 이야기가 전한다.',{scene:'night'}),
      voice('말은 거두어들일 수 있어도 강을 건넌 병사들을 모두 데려오기는 어렵다.'),
      adapted(null,'장군이 문밖에서 기다리던 서기를 불렀다.',{choices:[
        {text:'군량을 세어라',reply:[voice('떠나는 길에 먹을 양과 돌아오는 길에 먹을 양을 따로 적어라.')]},
        {text:'이름을 적어라',reply:[voice('한 고을에서 나온 사람은 옆줄에 써라. 서로를 찾게 될 테니.')]}
      ]})]},
    {id:'west',name:'요서에서 시작된 전쟁',lines:[
      record(source,null,'598년 고구려가 말갈 병력과 함께 요서를 공격했다. 수 문제는 대군을 일으켜 육지와 바다 양쪽에서 고구려로 향하게 했다.',{scene:'frontier'}),
      adapted(null,'서기가 손가락으로 바다를 짚었다. “배가 많다는데, 여기는 몇 칸을 남길까요?”'),
      voice('바다에서 오는 배가 몇 척인지 묻기 전에 무엇을 싣고 오는지 알아야 한다.')]},
    {id:'rain',name:'비에 젖은 두루마리',lines:[
      record(source,null,'수의 군대는 장마와 질병에 시달렸다. 바다에서는 거센 바람에 배가 부서졌다. 군대는 큰 손실을 입고 철수했다.',{scene:'sea'}),
      adapted(null,'서기가 젖은 종이를 한 장씩 떼어 냈다. 먹이 번진 자리마다 이름 대신 검은 얼룩만 남았다.'),
      adapted(null,'“장군, 이러다가는 누구를 기다려야 하는지도 모르겠습니다.”'),
      voice('같은 고을에서 온 자를 찾아라. 글씨는 지워져도 같이 밥 먹던 사람 얼굴은 알 테니.')]},
    {id:'later',name:'다른 책에 남은 이름',lines:[
      oral('신채호의 조선상고사에 전하는 서술',null,'훗날 신채호는 강이식이 수의 보급을 끊고 퇴각하는 군대까지 추격했다는 이야기를 남겼다.',{scene:'river'}),
      record('국사편찬위원회 삼국사기 주석',null,'신채호가 근거로 든 서곽잡록은 지금 전하지 않는다. 삼국사기의 이 대목에는 강이식의 이름이 없다.')]},
    {id:'farewell',name:'빈칸',lines:[
      adapted(null,'서기가 마지막으로 물었다. “이 공을 누구의 이름으로 올릴까요?”',{scene:'night'}),
      voice('빈칸으로 두어라. 아직 돌아오지 않은 사람의 이름부터 다시 적자.')]}
  ]
};
