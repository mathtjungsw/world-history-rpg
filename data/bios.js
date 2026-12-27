// 도감에 나오는 사람 소개. { id: 한두 문장 }
// 책과 유물에서 확인되는 일을 적고, 소설에만 나오거나 게임에서 만든 사람과 이름이 전하지 않는 사람은 그렇다고 밝힌다.
import liubang from './bios/liubang.js';
import xiangyu from './bios/xiangyu.js';
import hannibal from './bios/hannibal.js';
import yisunsin from './bios/yisunsin.js';
import genghis from './bios/genghis.js';
import alexander from './bios/alexander.js';
import caesar from './bios/caesar.js';
import yiseonggye from './bios/yiseonggye.js';
import caocao from './bios/caocao.js';
import napoleon from './bios/napoleon.js';
import lishimin from './bios/lishimin.js';
import saladin from './bios/saladin.js';
import jeanne from './bios/jeanne.js';
import wanggeon from './bios/wanggeon.js';
import nobunaga from './bios/nobunaga.js';
import washington from './bios/washington.js';
import liubei from './bios/liubei.js';
import wellington from './bios/wellington.js';
import richard from './bios/richard.js';
import scipio from './bios/scipio.js';
import gyeonhwon from './bios/gyeonhwon.js';
import guanyu from './bios/guanyu.js';
import zhugeliang from './bios/zhugeliang.js';
import hanxin from './bios/hanxin.js';
import gimyusin from './bios/gimyusin.js';
import gyebaek from './bios/gyebaek.js';
import eulji from './bios/eulji.js';
import ganggamchan from './bios/ganggamchan.js';
import bolivar from './bios/bolivar.js';
import suleiman from './bios/suleiman.js';
import belisarius from './bios/belisarius.js';
import gwanggaeto from './bios/gwanggaeto.js';
import timur from './bios/timur.js';
import babur from './bios/babur.js';
import hideyoshi from './bios/hideyoshi.js';
import nelson from './bios/nelson.js';
import thutmose from './bios/thutmose.js';
import lakshmibai from './bios/lakshmibai.js';
import guanyiwu from './bios/guanyiwu.js';
import cyrus from './bios/cyrus.js';
import chandragupta from './bios/chandragupta.js';
import charlemagne from './bios/charlemagne.js';
import zhuyuanzhang from './bios/zhuyuanzhang.js';
import sundiata from './bios/sundiata.js';
import pachacuti from './bios/pachacuti.js';
import ashurbanipal from './bios/ashurbanipal.js';
import jayavarman from './bios/jayavarman.js';
import shapur from './bios/shapur.js';
import yuefei from './bios/yuefei.js';
import suvorov from './bios/suvorov.js';
import baiqi from './bios/baiqi.js';
import nurhaci from './bios/nurhaci.js';
import huoqubing from './bios/huoqubing.js';
import qijiguang from './bios/qijiguang.js';
import liuyu from './bios/liuyu.js';
import guoziyi from './bios/guoziyi.js';
import liyuanhao from './bios/liyuanhao.js';
import aguda from './bios/aguda.js';
import yangsu from './bios/yangsu.js';
import xiuge from './bios/xiuge.js';
import surena from './bios/surena.js';
import abumuslim from './bios/abumuslim.js';
import krishnadevaraya from './bios/krishnadevaraya.js';
import itzcoatl from './bios/itzcoatl.js';
import charles5 from './bios/charles5.js';
import baibars from './bios/baibars.js';
import gustav from './bios/gustav.js';
import sobieski from './bios/sobieski.js';
import bayinnaung from './bios/bayinnaung.js';
import tranhungdao from './bios/tranhungdao.js';
import vercingetorix from './bios/vercingetorix.js';

export const bios = {
    "khalid": "메카 기병장에서 초기 이슬람 정복군 지휘관이 된 장수.",
  "khalidGuard": "할리드 이븐 알왈리드 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "khalidBow": "할리드 이븐 알왈리드 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "khalidScout": "할리드 이븐 알왈리드 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "khalidAid": "할리드 이븐 알왈리드 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "haraldIII": "망명과 동로마 복무를 거쳐 노르웨이 왕이 된 북해의 전사.",
  "haraldIIIGuard": "하랄 3세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "haraldIIIBow": "하랄 3세 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "haraldIIIScout": "하랄 3세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "haraldIIIAid": "하랄 3세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "hodong": "낙랑 공주와의 비극이 전해지는 고구려 대무신왕의 아들.",
  "hodongGuard": "호동 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "hodongBow": "호동 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "hodongScout": "호동 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "hodongAid": "호동 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "charlesXII": "북방전쟁의 대부분을 원정지에서 보낸 스웨덴 국왕.",
  "charlesXIIGuard": "카를 12세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "charlesXIIBow": "카를 12세 휘하의 사격대장. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "charlesXIIScout": "카를 12세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "charlesXIIAid": "카를 12세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "peterI": "항구를 얻기 위해 배를 만들고 군대를 다시 훈련한 차르.",
  "peterIGuard": "표트르 대제 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "peterIBow": "표트르 대제 휘하의 사격대장. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "peterIScout": "표트르 대제 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "peterIAid": "표트르 대제 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "leloi": "람선의 산중에서 거병해 후 레 왕조를 연 대월의 지도자.",
  "leloiGuard": "레러이 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "leloiBow": "레러이 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "leloiScout": "레러이 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "leloiAid": "레러이 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "garibaldi": "남미의 독립 전쟁과 이탈리아 통일 전쟁을 누빈 뱃사람.",
  "garibaldiGuard": "주세페 가리발디 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "garibaldiBow": "주세페 가리발디 휘하의 사격대장. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "garibaldiScout": "주세페 가리발디 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "garibaldiAid": "주세페 가리발디 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "banchao": "붓을 놓고 서역으로 떠나 삼십 년 가까이 국경 밖에서 지낸 후한의 사신.",
  "banchaoGuard": "반초 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "banchaoBow": "반초 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "banchaoScout": "반초 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "banchaoAid": "반초 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "akbar": "북인도의 요새와 구자라트의 항구를 연결한 무굴 황제.",
  "akbarGuard": "아크바르 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "akbarBow": "아크바르 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "akbarScout": "아크바르 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "akbarAid": "아크바르 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "jeongji": "전라도의 산길에서 남해 바다까지 왜구를 추격한 고려 장수.",
  "jeongjiGuard": "정지 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "jeongjiBow": "정지 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "jeongjiScout": "정지 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "jeongjiAid": "정지 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "spartacus": "카푸아를 탈출해 로마군과 싸운 트라키아 출신 검투사.",
  "spartacusGuard": "스파르타쿠스 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "spartacusBow": "스파르타쿠스 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "spartacusScout": "스파르타쿠스 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "spartacusAid": "스파르타쿠스 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "hamilcar": "시칠리아에서 이베리아까지 싸운 한니발의 아버지.",
  "hamilcarGuard": "하밀카르 바르카 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "hamilcarBow": "하밀카르 바르카 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "hamilcarScout": "하밀카르 바르카 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "hamilcarAid": "하밀카르 바르카 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "ramesses": "카데시의 싸움을 신전 벽에 새기고 히타이트와 평화를 맺은 파라오.",
  "ramessesGuard": "람세스 2세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "ramessesBow": "람세스 2세 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "ramessesScout": "람세스 2세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "ramessesAid": "람세스 2세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "themistocles": "아테네의 은광 수입으로 함대를 키운 정치가이자 지휘관.",
  "themistoclesGuard": "테미스토클레스 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "themistoclesBow": "테미스토클레스 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "themistoclesScout": "테미스토클레스 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "themistoclesAid": "테미스토클레스 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "masamuneDGuard": "다테 마사무네 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "masamuneDBow": "다테 마사무네 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "masamuneDScout": "다테 마사무네 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "masamuneDAid": "다테 마사무네 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "yoshitsune": "겐페이 전쟁에서 산길과 뱃길을 번갈아 누빈 겐지의 지휘관.",
  "yoshitsuneGuard": "미나모토노 요시쓰네 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "yoshitsuneBow": "미나모토노 요시쓰네 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "yoshitsuneScout": "미나모토노 요시쓰네 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "yoshitsuneAid": "미나모토노 요시쓰네 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "alpArslan": "호라산에서 일어나 만지케르트에서 동로마 황제를 생포한 셀주크 술탄.",
  "alpArslanGuard": "알프 아르슬란 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "alpArslanBow": "알프 아르슬란 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "alpArslanScout": "알프 아르슬란 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "alpArslanAid": "알프 아르슬란 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "gwonyul": "용인 패전 뒤 이치와 독산성을 지키고 행주산성에서 연합 방어를 지휘했다.",
  "gwonyulGuard": "권율 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "gwonyulBow": "권율 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "gwonyulScout": "권율 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "gwonyulAid": "권율 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "kimsimin": "진주 백성과 관군을 모아 임진왜란 첫 진주성 전투를 지휘한 무신.",
  "kimsiminGuard": "김시민 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "kimsiminBow": "김시민 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "kimsiminScout": "김시민 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "kimsiminAid": "김시민 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "tecumseh": "쇼니 출신으로 여러 원주민 공동체의 토지와 자치를 지키려 연합을 추진했다.",
  "tecumsehGuard": "테쿰세 휘하의 호위대장. 몸으로 길목을 지키는 가상의 지휘관이다.",
  "tecumsehBow": "테쿰세 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "tecumsehScout": "테쿰세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "tecumsehAid": "테쿰세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "leonidas": "페르시아군에 맞서 테르모필레의 좁은 길을 지킨 스파르타 왕.",
  "leonidasGuard": "레오니다스 1세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "leonidasBow": "레오니다스 1세 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "leonidasScout": "레오니다스 1세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "leonidasAid": "레오니다스 1세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "bruce": "메스번의 패주를 딛고 스코틀랜드의 독립을 인정받은 브루스 가문의 왕.",
  "bruceGuard": "로버트 1세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "bruceBow": "로버트 1세 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "bruceScout": "로버트 1세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "bruceAid": "로버트 1세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "alfred": "습지에서 병력을 다시 모아 웨식스를 지켜 낸 색슨 왕.",
  "alfredGuard": "알프레드 대왕 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "alfredBow": "알프레드 대왕 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "alfredScout": "알프레드 대왕 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "alfredAid": "알프레드 대왕 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "kenshin": "에치고에서 간토와 호쿠리쿠로 출병한 전국시대의 무장.",
  "kenshinGuard": "우에스기 겐신 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "kenshinBow": "우에스기 겐신 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "kenshinScout": "우에스기 겐신 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "kenshinAid": "우에스기 겐신 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "staufen": "이탈리아 도시들과 맞서다 협상에 나선 붉은 수염의 황제.",
  "staufenGuard": "프리드리히 1세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "staufenBow": "프리드리히 1세 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "staufenScout": "프리드리히 1세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "staufenAid": "프리드리히 1세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "marius": "누미디아와 북방에서 싸우고 일곱 번 집정관이 된 로마 장군.",
  "mariusGuard": "가이우스 마리우스 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "mariusBow": "가이우스 마리우스 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "mariusScout": "가이우스 마리우스 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "mariusAid": "가이우스 마리우스 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "zizka": "수레를 잇고 보병을 지휘한 보헤미아 후스파 장군.",
  "zizkaGuard": "얀 지슈카 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "zizkaBow": "얀 지슈카 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "zizkaScout": "얀 지슈카 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "zizkaAid": "얀 지슈카 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "edwardI": "승리를 좇다가 아버지를 잃을 뻔한 왕자는 훗날 섬 북쪽으로 끝없이 진군한다.",
  "edwardIGuard": "에드워드 1세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "edwardIBow": "에드워드 1세 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "edwardIScout": "에드워드 1세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "edwardIAid": "에드워드 1세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "nader": "무너진 왕조를 일으켜 세운 군인이 그 왕조의 마지막 왕관을 가져간다.",
  "naderGuard": "나디르 샤 휘하의 총병대장. 머스킷으로 길목을 지키는 가상의 지휘관이다.",
  "naderBow": "나디르 샤 휘하의 포병대장. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "naderScout": "나디르 샤 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "naderAid": "나디르 샤 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "frederick": "첫 전투에서 달아난 왕이 일곱 해의 전쟁 끝에 남은 병사들의 이름을 센다.",
  "frederickGuard": "프리드리히 대왕 휘하의 전열대장. 일제 사격으로 길목을 지키는 가상의 지휘관이다.",
  "frederickBow": "프리드리히 대왕 휘하의 포병대장. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "frederickScout": "프리드리히 대왕 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "frederickAid": "프리드리히 대왕 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "mehmedII": "육지로 배를 옮긴 술탄. 성을 얻고도 넘지 못한 강과 산이 있었다.",
  "mehmedIIGuard": "메흐메트 2세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "mehmedIIBow": "메흐메트 2세 휘하의 예니체리 총병. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "mehmedIIScout": "메흐메트 2세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "mehmedIIAid": "메흐메트 2세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  pyrrhusElephant:'이탈리아 원정에서 코끼리를 지휘하는 가상의 장수.',
    "pyrrhus": "이기고 돌아올 때마다 함께 돌아올 병사가 줄어드는 에페이로스 왕의 원정.",
  "pyrrhusGuard": "피로스 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "pyrrhusBow": "피로스 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "pyrrhusScout": "피로스 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "pyrrhusAid": "피로스 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "vladIII": "세 번 권좌에 오르고 두 번 쫓겨난 왈라키아 군주가 마지막 겨울을 맞는다.",
  "vladIIIGuard": "블라드 3세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "vladIIIBow": "블라드 3세 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "vladIIIScout": "블라드 3세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "vladIIIAid": "블라드 3세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "naresuan": "볼모로 머물던 왕도에 군대를 이끌고 돌아온 아유타야의 왕.",
  "naresuanGuard": "나레수안 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "naresuanBow": "나레수안 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "naresuanScout": "나레수안 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "naresuanAid": "나레수안 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "yungwan": "패전에서 돌아온 문신이 기병을 길러 아홉 성을 쌓고, 다시 그 성을 내어 준다.",
  "yungwanGuard": "윤관 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "yungwanBow": "윤관 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "yungwanScout": "윤관 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "yungwanAid": "윤관 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
    "zhouyuGuard": "주유 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "zhouyuBow": "주유 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "zhouyuScout": "주유 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "zhouyuAid": "주유 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "yeon": "평양성 안에서 권력을 쥔 사람이 성 밖 사수에서 맞은 겨울.",
  "yeonGuard": "연개소문 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "yeonBow": "연개소문 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "yeonScout": "연개소문 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "yeonAid": "연개소문 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "guiscard": "남쪽 끝의 작은 영지를 발판으로 바다 건너 황제에게 도전한다.",
  "guiscardGuard": "로베르트 기스카르 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "guiscardBow": "로베르트 기스카르 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "guiscardScout": "로베르트 기스카르 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "guiscardAid": "로베르트 기스카르 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "sunce": "빌린 병사로 출발해 강동을 얻고 스무 살도 안 된 동생에게 맡긴다.",
  "sunceGuard": "손책 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "sunceBow": "손책 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "sunceScout": "손책 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "sunceAid": "손책 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "basilII": "패주를 겪은 황제가 다시 그 산길을 돌아온다.",
  "basilIIGuard": "바실리오스 2세 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "basilIIBow": "바실리오스 2세 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "basilIIScout": "바실리오스 2세 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "basilIIAid": "바실리오스 2세 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "shivaji": "산성 사이를 달리던 기병이 자기 이름으로 관을 쓴다.",
  "shivajiGuard": "시바지 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "shivajiBow": "시바지 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "shivajiScout": "시바지 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "shivajiAid": "시바지 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "williamI": "어린 공작을 쫓던 말발굽이 해협 건너 왕국까지 이어진다.",
  "williamIGuard": "정복왕 윌리엄 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "williamIBow": "정복왕 윌리엄 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "williamIScout": "정복왕 윌리엄 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "williamIAid": "정복왕 윌리엄 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "subutaiGuard": "수부타이 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "subutaiBow": "수부타이 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "subutaiScout": "수부타이 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "subutaiAid": "수부타이 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "jangbogo": "사람이 팔려 가던 물길을 지키기 위해 완도에 진을 세운다.",
  "jangbogoGuard": "장보고 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "jangbogoBow": "장보고 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "jangbogoScout": "장보고 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "jangbogoAid": "장보고 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.",
  "shaka": "구전 속 언덕과 강을 따라 줄루 왕국이 커지는 과정을 걷는다.",
  "shakaGuard": "샤카 휘하의 방패대장. 긴 창으로 길목을 지키는 가상의 지휘관이다.",
  "shakaBow": "샤카 휘하의 활잡이. 멀리서 동료를 엄호하는 가상의 지휘관이다.",
  "shakaScout": "샤카 휘하의 길잡이. 앞길을 살피고 빈틈을 파고드는 가상의 지휘관이다.",
  "shakaAid": "샤카 휘하의 치료관. 부상병을 돌보는 가상의 지휘관이다.", ...liubang, ...xiangyu, ...hannibal, ...yisunsin, ...genghis, ...alexander, ...caesar, ...yiseonggye, ...caocao, ...napoleon, ...lishimin, ...saladin, ...jeanne, ...wanggeon, ...nobunaga, ...washington, ...liubei, ...wellington, ...richard, ...scipio, ...gyeonhwon, ...vercingetorix, ...guanyu, ...zhugeliang, ...hanxin, ...gwanggaeto, ...gimyusin, ...gyebaek, ...eulji, ...ganggamchan, ...bolivar, ...suleiman, ...belisarius, ...timur, ...tranhungdao, ...babur, ...hideyoshi, ...nelson, ...thutmose, ...lakshmibai, ...guanyiwu, ...cyrus, ...chandragupta, ...charlemagne, ...zhuyuanzhang, ...sundiata, ...pachacuti, ...ashurbanipal, ...jayavarman, ...shapur, ...yuefei, ...suvorov, ...baiqi, ...nurhaci, ...huoqubing, ...qijiguang, ...liuyu, ...guoziyi, ...liyuanhao, ...aguda, ...yangsu, ...xiuge, ...surena, ...abumuslim, ...krishnadevaraya, ...itzcoatl, ...charles5, ...baibars, ...gustav, ...sobieski, ...bayinnaung };
