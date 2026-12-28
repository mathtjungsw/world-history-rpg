// 월·일은 당시 음력이다. 같은 출정 안에서도 전투 시점과 지휘 역할을 구분한다.
// 근거, 날짜 차이, 현장 지휘를 구분한 이유는 docs/history-h4-yi.md에 정리했다.
const aks = (title, id) => ['한국민족문화대백과사전 · ' + title, 'https://encykorea.aks.ac.kr/Article/' + id];
const admiral = aks('이순신', 'E0044900');
const danghang = aks('당항포해전', 'E0013958');
const hansan = aks('한산도대첩', 'E0061676');
const busan = aks('부산포해전', 'E0024286');
const navy = ['국사편찬위원회 우리역사넷 · 명량해전', 'https://contents.history.go.kr/mobile/kc/view.do?levelId=kc_i302300'];
const campaign = ['『군사』 127호 · 이순신의 주요 전투 현황', 'https://journal.kci.go.kr/imhc/archive/articlePdf?artiId=ART002966218#page=25'];
const sijeon = ['국립진주박물관 · 화력조선', 'https://www.museum.go.kr/MUSEUM/contents/M0701040000.do?arcId=17829&catCustomType=post&catId=93&cp=107&schM=view&sv='];

export const yiEvents = {
  yisunsin: {
    geonwon: [1583, '1583년', '함경도 건원보', '건원보 권관', admiral],
    noktundo: [1587, '1587년 음력 9월 24일', '두만강 하구 녹둔도', '조산보 만호', aks('녹둔도 사건', 'E0012969')],
    sijeon: [1588, '1588년 음력 정월', '두만강 너머 시전부락', '이일 휘하에서 백의종군', sijeon],
    okpo: [1592, '1592년 음력 5월 7일', '거제 옥포 앞바다', '전라좌수사', aks('옥포해전', 'E0038825')],
    happo: [1592, '1592년 음력 5월 7일', '합포', '전라좌수사', aks('합포해전', 'E0062376')],
    jeokjinpo: [1592, '1592년 음력 5월 8일', '적진포 앞바다', '전라좌수사', aks('적진포해전', 'E0049194')],
    sacheon: [1592, '1592년 음력 5월 29일', '사천 앞바다', '전라좌수사', admiral],
    'dangpo-battle': [1592, '1592년 음력 6월 2일', '당포 앞바다', '전라좌수사', admiral],
    danghangpo: [1592, '1592년 음력 6월 5일', '고성 당항포', '전라좌수사', danghang],
    yulpo: [1592, '1592년 음력 6월 7일', '율포 앞바다', '전라좌수사', aks('율포해전', 'E0042766')],
    hansando: [1592, '1592년 음력 7월 8일', '한산도 앞바다', '전라좌수사', hansan],
    angolpo: [1592, '1592년 음력 7월', '안골포', '전라좌수사', hansan],
    jangnimpo: [1592, '1592년 음력 8월', '낙동강 하구 장림포', '전라좌수사', campaign],
    dadaepo: [1592, '1592년 음력 9월 1일', '다대포에서 절영도까지', '전라좌수사', busan],
    busanpo: [1592, '1592년 음력 9월 1일', '부산포 앞바다', '전라좌수사', busan],
    ungpo: [1593, '1593년 초', '웅천 웅포', '전라좌수사', campaign],
    gyeonnaeryang: [1593, '1593년 여름', '거제와 통영 사이 견내량', '전라좌수사', navy],
    'danghang-again': [1594, '1594년 음력 3월 4일', '당항포와 견내량 일대', '삼도수군통제사 · 퇴로 차단', danghang],
    jangmunpo: [1594, '1594년 음력 9~10월', '거제 장문포', '삼도수군통제사', campaign],
    eoran: [1597, '1597년 음력 8월 28일', '해남 어란포', '삼도수군통제사', navy],
    byeokpajin: [1597, '1597년 음력 9월 7일', '진도 벽파진', '삼도수군통제사', navy],
    myeongnyang: [1597, '1597년 음력 9월 16일', '진도와 해남 사이 울돌목', '삼도수군통제사', aks('명량대첩', 'E0018250')],
    jeorido: [1598, '1598년 음력 7월 · 날짜 이설', '고흥 절이도 앞바다', '삼도수군통제사 · 송여종 파견', campaign],
    yegyo: [1598, '1598년 음력 10월 초', '순천 왜교성 앞바다', '삼도수군통제사', aks('순천왜성', 'E0032256')],
    noryang: [1598, '1598년 음력 11월 18~19일', '남해와 하동 사이 노량', '삼도수군통제사', aks('노량해전', 'E0012716')]
  }
};
