// 아직 읽지 않은 편에서도 보이는 비교 해설. 전투 배경은 본편 전투 ID에 따라 연결한다.
export const eastViews = [
  {
    id:'chibi', title:'적벽 대전', date:'208년',
    question:'강 위에서 싸울 군대는 누가 모았고, 불배를 쓸 기회는 누가 보았을까?',
    context:'조조가 형주에서 장강을 따라 내려오자 장판에서 밀려난 유비와 강동의 손권은 힘을 합칠지 결정해야 했다.',
    people:[
      {
        book:'caocao', scenes:['chibi','ccRed'], role:'남정에 나선 승상',
        text:'조조는 강릉에서 유비를 치러 나섰다. 막상 적벽에서 마주한 상대는 손권의 수군과 합류한 유비였다. 조조군 안에서는 병까지 돌고 있었다.',
        source:['『삼국지』 권1 무제기','https://zh.wikisource.org/wiki/三國志/卷01']
      },
      {
        book:'zhouyu', scenes:['chibi','zyCouncil','zyFirst','zyFast','zyReport'], role:'손권군 지휘관',
        text:'주유는 장수 정보와 함께 수군을 이끌고 유비와 합류했다. 조조의 배가 앞뒤로 잇닿은 모습을 보고 불배를 쓰자고 제안한 사람은 주유 휘하의 황개였다.',
        source:['『삼국지』 권54 주유전','https://zh.wikisource.org/wiki/三國志/卷54']
      },
      {
        book:'liubei', scenes:['redCliff','lusuMeets'], role:'강동과 손잡은 지휘관',
        text:'추격을 피해 가던 유비는 당양에서 손권의 사절 노숙을 만났다. 하구까지 간 뒤에는 제갈량을 손권에게 보내고 자신도 주유 등과 함께 조조군에 맞섰다.',
        source:['『삼국지』 권32 선주전','https://zh.wikisource.org/wiki/三國志/卷32']
      },
      {
        book:'zhugeliang', scenes:['crossbowSilk','redCliffWind'], role:'유비가 보낸 사절',
        text:'제갈량의 무대는 손권이 머무는 시상이었다. 먼 길을 달려온 조조군의 피로와 북방 병사들이 물싸움에 익숙하지 않다는 점을 들어 손권을 설득했다.',
        source:['『삼국지』 권35 제갈량전','https://zh.wikisource.org/wiki/三國志/卷35']
      },
      {
        book:'lvmeng', scenes:['ep143x1'], role:'오림에 출전한 장수',
        text:'여몽은 주유와 정보 등을 따라 오림에서 조조군과 싸웠다. 여몽전은 그가 누구를 따라 어디에서 싸웠는지 짧게 적고, 불배를 준비한 과정은 주유전이 전한다.',
        source:['『삼국지』 권54 여몽전','https://zh.wikisource.org/wiki/三國志/卷54']
      }
    ],
    note:'무제기는 역병을 짧게 기록한다. 주유전은 첫 교전부터 병자가 있었다고 전하며 황개의 계책도 자세히 소개한다. 제갈량이 제단에서 바람을 불렀다는 대목은 소설 속 이야기다.'
  },
  {
    id:'tenochtitlan', title:'테노치티틀란 포위전', date:'1521년 5~8월',
    question:'같은 수로를 한쪽은 왜 메우고 다른 쪽은 왜 다시 팠을까?',
    context:'호수 위 도시 테노치티틀란은 둑길로 육지와 이어졌다. 북쪽 틀라텔롤코 시장으로 가는 길에도 수로가 가로놓여 있었다.',
    people:[
      {
        book:'cortesC5', scenes:['ep178Canal','ep178x5','ep178Landing','ep178Square','ep178Houses','ep178Rubble','ep178x6'], role:'포위군을 이끈 원정대장',
        text:'코르테스는 틀락스칼라 등 원주민 동맹군과 함께 도시로 들어갔다. 앞선 병사들이 수로를 건너도 뒤따르는 기병과 돌아올 부대가 지나려면 돌과 흙벽돌로 빈틈을 메워야 했다.',
        source:['코르테스 · 세 번째 보고서','https://en.wikisource.org/wiki/Letters_of_Cortes_to_Emperor_Charles_V_-_Vol_2/Third_letter%2C_May_15%2C_1522']
      },
      {
        book:'cuauhtemoc', unread:{ep179Paddle:'호수 위의 카누'}, scenes:['ep179x1','ep179x0','ep179x2','ep179Owl','ep179x3','ep179Paddle'], role:'수도를 지키는 멕시카 통치자',
        text:'쿠아우테목이 지휘한 수비군은 포위군이 메운 수로를 다시 팠다. 둑길이 끊기면 앞서 온 적과 뒤따르는 병력 사이를 갈라놓을 수 있었다.',
        source:['멕시코 국립자치대 · 틀라텔롤코 포위전','https://www.noticonquista.unam.mx/sites/default/files/2021-07/arriaga-tlatelolco-final.pdf']
      }
    ],
    note:'코르테스가 황제에게 보낸 보고서와 멕시코 연구자의 해설을 함께 읽어 보자. 수비군의 움직임을 쿠아우테목 개인의 행동으로 단정하기는 어렵다.'
  },
  {
    id:'noryang', title:'노량 해전', date:'1598년 음력 11월 18~19일',
    question:'순천에 갇힌 군대를 두고 왜 두 함대가 노량에서 맞섰을까?',
    context:'조선과 명의 수군이 순천 왜교성 앞바다를 막았다. 철수할 길이 막힌 고니시 유키나가는 배 한 척을 보내 사천 방면에 도움을 청했다.',
    people:[
      {
        book:'yisunsin', unread:{'last-night':'출항 전야',star:'대장선 위에서'}, scenes:['noryang','last-night','star'], role:'조선 삼도수군통제사',
        text:'이순신은 명의 장수 진린과 함께 바다를 지키고 있었다. 순천의 일본군과 바깥의 구원 함대가 양쪽에서 덮칠 수 있어 노량으로 나가 구원 함대를 맞기로 했다.',
        source:['한국민족문화대백과사전 · 노량해전','https://encykorea.aks.ac.kr/Article/E0012716']
      },
      {
        book:'shimazu', scenes:['ep152x4'], role:'일본군 구원 함대 지휘관',
        text:'시마즈 요시히로는 사천에서 구원 요청을 받고 다른 일본군 장수들과 함께 배를 이끌고 나섰다. 순천의 고니시와 합세하려면 남해와 하동 사이의 좁은 물길을 지나야 했다.',
        source:['한국민족문화대백과사전 · 노량해전','https://encykorea.aks.ac.kr/Article/E0012716']
      }
    ],
    note:'두 편 모두 같은 현대 해설에 근거한다. 노량에서 구원 함대와 벌인 싸움과 순천의 고니시 부대가 택한 철수 경로를 나눠 살펴보자.'
  }
];
