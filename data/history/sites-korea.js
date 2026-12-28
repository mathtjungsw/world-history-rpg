// 역사 자료는 시점과 역할을, 지리 자료는 전장 일대를 가리키는 대표점을 뒷받침한다.
// 동일 전투의 여러 국면에는 같은 대표점을 쓴다. docs/history-h10-korea.md 참조.
const aks = (name,id) => ['한국민족문화대백과사전 · '+name,'https://encykorea.aks.ac.kr/Article/'+id];
const heritage = title => ['한국학중앙연구원 HeritageWiki · '+title,
  'https://dh.aks.ac.kr/~heritage/wiki/index.php/'+title.replaceAll(' ','_')];
const encyves = title => ['한국학중앙연구원 Encyves · '+title,
  'https://dh.aks.ac.kr/Encyves/wiki/index.php/'+title];
const admiral = heritage('통영 한산도 이충무공 유적');
const noryang = {
  name:'노량 해전', aliases:['노량 대첩','노량해협','정유재란','Noryang'],
  loc:{lat:34.942958,lon:127.875923,label:'노량해협 일대',source:admiral}
};
const jinju = {
  name:'제1차 진주성 전투', aliases:['진주 대첩','진주성 대첩','진주 전투','임진왜란'],
  loc:{lat:35.1880365,lon:128.0744779,label:'진주성 일대',source:encyves('진주전투')},
  history:[1592,'1592년 음력 10월','진주성','진주목사',aks('진주전투','E0054918')]
};
const haengju = {
  name:'행주 대첩', aliases:['행주산성 전투','행주 전투','임진왜란'],
  loc:{lat:37.600083,lon:126.824786,label:'고양 행주산성 일대',source:encyves('행주산성')},
  history:[1593,'1593년 음력 2월 12일','행주산성','전라도관찰사',aks('행주대첩','E0062859')]
};
const doksan = {
  name:'독산성 전투', aliases:['독성산성 전투','임진왜란'],
  loc:{lat:37.18237,lon:127.02061,label:'오산 독산성 일대',source:['Mapcarta · 독산성 (OpenStreetMap)','https://mapcarta.com/N8558568138']},
  history:[null,'1592년 음력 12월 북상 이후','수원 독성산성 일대','전라도관찰사',
    ['국사편찬위원회 우리역사넷 · 권율','https://contents.history.go.kr/mobile/kc/view.do?levelId=kc_n301100']]
};
const hwangsan = {name:'황산벌 전투',aliases:['황산벌 싸움','황산 전투']};
const ansi = {name:'안시성 전투',aliases:['안시성 공방전','안시성 포위전','고구려 당 전쟁']};
const tang = {...ansi,history:[645,'645년','요동 안시성','당 황제 · 원정군 지휘',aks('안시성전투','E0034848')]};
const guju = place => ({
  name:'귀주 대첩',aliases:['구주 대첩','귀주 전투','고려 거란 전쟁'],
  history:[1019,'1019년',place,'고려군 상원수',aks('구주대첩','E0006043')]
});

export const koreaSites = {
  'yisunsin/okpo':{
    name:'옥포 해전',aliases:['옥포 대첩','임진왜란'],
    loc:{lat:34.892839,lon:128.708667,label:'거제 옥포 일대',source:admiral}
  },
  'yisunsin/happo':{name:'합포 해전',aliases:['임진왜란']},
  'yisunsin/jeokjinpo':{name:'적진포 해전',aliases:['임진왜란']},
  'yisunsin/sacheon':{name:'사천 해전',aliases:['거북선','임진왜란']},
  'yisunsin/dangpo-battle':{name:'당포 해전',aliases:['임진왜란']},
  'yisunsin/danghangpo':{name:'제1차 당항포 해전',aliases:['당항포 대첩','임진왜란']},
  'yisunsin/yulpo':{name:'율포 해전',aliases:['임진왜란']},
  'yisunsin/hansando':{
    name:'한산도 대첩',aliases:['한산 대첩','한산 해전','한산도 해전','학익진','견내량 유인','임진왜란','Hansan'],
    loc:{lat:34.781585,lon:128.484247,label:'한산도 일대',source:admiral}
  },
  'yisunsin/angolpo':{name:'안골포 해전',aliases:['임진왜란']},
  'yisunsin/jangnimpo':{name:'장림포 해전',aliases:['임진왜란']},
  'yisunsin/dadaepo':{name:'다대포 해전',aliases:['절영도','임진왜란']},
  'yisunsin/busanpo':{name:'부산포 해전',aliases:['부산포 대첩','부산 대첩','임진왜란']},
  'yisunsin/ungpo':{name:'웅포 해전',aliases:['임진왜란']},
  'yisunsin/gyeonnaeryang':{name:'견내량 방어전',aliases:['임진왜란']},
  'yisunsin/danghang-again':{name:'제2차 당항포 해전',aliases:['두 번째 당항포 해전','임진왜란']},
  'yisunsin/jangmunpo':{name:'장문포 해전',aliases:['임진왜란']},
  'yisunsin/eoran':{name:'어란포 해전',aliases:['정유재란']},
  'yisunsin/byeokpajin':{name:'벽파진 해전',aliases:['정유재란']},
  'yisunsin/myeongnyang':{
    name:'명량 대첩',aliases:['명량 해전','명량해협','울돌목','정유재란','Myeongnyang'],
    loc:{lat:34.571573,lon:126.306683,label:'울돌목 일대',source:admiral}
  },
  'yisunsin/jeorido':{name:'절이도 해전',aliases:['정유재란']},
  'yisunsin/yegyo':{
    name:'순천 왜교성 전투',aliases:['순천왜성 전투','예교성 전투','정유재란'],
    loc:{lat:34.90778,lon:127.58097,label:'순천왜성 일대',source:['GeoNames · 순천왜성','https://www.geonames.org/11823277/suncheonwaeseong.html']}
  },
  'yisunsin/noryang':noryang,
  'shimazu/ep152x4':{
    ...noryang,
    history:[1598,'1598년 음력 11월 18~19일','남해와 하동 사이 노량','일본군 구원 함대 지휘',aks('노량해전','E0012716')]
  },
  'shimazu/ep152x3':{
    name:'사천성 전투',aliases:['사천왜성 전투','사천 선진리성','정유재란'],
    loc:{lat:35.04402,lon:128.04192,label:'사천 선진리성 일대',source:['Mapcarta · 선진리성 (OpenStreetMap)','https://mapcarta.com/W1259687770']},
    history:[1598,'1598년 음력 10월','사천 선진리성','일본군 수비 지휘',aks('사천 선진리성','E0026014')]
  },
  'kimsimin/ksJin':jinju,
  'kimsimin/ksLast':jinju,
  'gwonyul/gyDok':doksan,
  'gwonyul/gyTrail':doksan,
  'gwonyul/gyWood':haengju,
  'gwonyul/gyFire':haengju,
  'sinrip/ep137x2':{
    name:'탄금대 전투',aliases:['충주 전투','충주 탄금대 전투','임진왜란'],
    loc:{lat:36.988586,lon:127.897982,label:'충주 탄금대 일대',source:heritage('사세충렬문')}
  },
  'gyebaek/leftCamp':hwangsan,
  'gyebaek/rightValley':hwangsan,
  'gyebaek/middleCamp':hwangsan,
  'gyebaek/fourVictories':hwangsan,
  'gyebaek/twoYouths':hwangsan,
  'gyebaek/lastStand':hwangsan,
  'gimyusin/hwangsan':{
    ...hwangsan,
    history:[660,'660년 음력 7월 9일','황산벌','신라군 지휘',aks('황산벌전투','E0065183')]
  },
  'ansiLord/ep134x0':ansi, 'ansiLord/ep134night':ansi,
  'ansiLord/ep134x1':ansi,
  'ansiLord/ep134x2':ansi,
  'lishimin/ansiNight':tang,
  'lishimin/ansiMound':tang,
  'ganggamchan/gujuField':guju('귀주 동쪽 들'),
  'ganggamchan/southWind':guju('귀주 동쪽 들'),
  'ganggamchan/stoneStream':guju('귀주 석천 일대'),
  'ganggamchan/banryeong':guju('반령 방면'),
  'eulji/salsu':{name:'살수 대첩',aliases:['살수 전투','고구려 수 전쟁']}
};
