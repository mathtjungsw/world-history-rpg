import { ancientSites } from './sites-ancient.js';
import { europeSites } from './sites-europe.js';
import { koreaSites } from './sites-korea.js';
import { contextSites } from './sites-context.js';
import { ismailSites } from './group-ismail.js';
import { shershahSites } from './group-shershah.js';
import { tuobataoSites } from './group-tuobatao.js';
import { licunxuSites } from './group-licunxu.js';
import { rajendraSites } from './group-rajendra.js';
import { theodoricSites } from './group-theodoric.js';
import { clovisSites } from './group-clovis.js';
import { yusufSites } from './group-yusuf.js';
import { abdrahmanSites } from './group-abdrahman.js';
import { suppiluliumaSites } from './group-suppiluliuma.js';
import { samudraguptaSites } from './group-samudragupta.js';
import { ezanaSites } from './group-ezana.js';
import { henriIVSites } from './group-henriIV.js';
import { seleukosSites } from './group-seleukos.js';

// 같은 전투의 이명은 함께 찾되 시기나 국면이 다른 포위는 별개 항목으로 둔다.
const twelfthSites={
  'spartacus/ep119x0':{name:'카푸아 탈출',aliases:['검투사 봉기','제3차 노예 전쟁','Capua']},
  'spartacus/ep119x1':{name:'베수비오산 전투',aliases:['베수비우스','베수비오','Vesuvius']},
  'spartacus/ep119x4':{name:'무티나 전투',aliases:['무티나','모데나','Mutina']},
  'spartacus/ep119x6':{name:'크라수스의 참호 돌파',aliases:['크라수스','참호','봉쇄선']},
  'spartacus/ep119x7':{name:'스파르타쿠스의 최후',aliases:['크라수스','마지막 결전','제3차 노예 전쟁']},
  'zhangliao/ep120Pei':{name:'소패 공격',aliases:['고순','유비','여포','小沛']},
  'zhangliao/ep120x1':{name:'동해 창희 포위',aliases:['동해군','삼공산','창희','하후연']},
  'zhangliao/ep120YeFirst':{name:'업성 공격 (203년)',aliases:['업성','업현','원상','鄴']},
  'zhangliao/ep120Ye':{name:'업성 포위 (204년)',aliases:['업성','업현','심배','장하','鄴']},
  'zhangliao/ep120x4':{name:'조국과 상산의 귀순',aliases:['흑산','손경','상산']},
  'zhangliao/ep120Nanpi':{name:'남피 전투',aliases:['남피','원담','南皮']},
  'zhangliao/ep120x5':{name:'백랑산 전투',aliases:['백랑산','오환','답돈','白狼山']},
  'zhangliao/ep120Supply':{name:'잠산 대치',aliases:['천주산','진란','우금']},
  'zhangliao/ep120x6':{name:'천주산 공격',aliases:['잠산','진란','매성']},
  'zhangliao/ep120Ruxu':{name:'유수구의 선봉',aliases:['유수구','장패','濡須口']},
  'zhangliao/ep120x10':{name:'동구 전투',aliases:['해릉','여범','조휴','洞口']},
  'jeongji/ep121x0':{name:'순천·낙안 전투',aliases:['순천','낙안','왜구']},
  'jeongji/ep121x1':{name:'순천·낙안 전투',aliases:['순천','낙안','승전보']},
  'jeongji/ep121x2':{name:'옥과 미라사 전투',aliases:['미라사','동복','지용기']},
  'jeongji/ep121x3':{name:'옥과 미라사 전투',aliases:['영광','광주','동복']},
  'jeongji/ep121x5':{name:'전라도순문사의 임무',aliases:['순문사','화순']},
  'jeongji/ep121Jinpo':{name:'진포 해전 (1382년)',aliases:['진포','정지의 진포 해전']},
  'jeongji/ep121Gunsan':{name:'군산도 추격',aliases:['군산도','진포 해전']},
  'jeongji/ep121x6':{name:'관음포 해전',aliases:['관음포 대첩','남해','박두양']},
  'jeongji/ep121Namwon':{name:'남원 전투',aliases:['남원','팔라현','왜구']},
  'akbar/ep122x0':{name:'제2차 파니파트 전투',aliases:['파니파트','파니팟','Panipat','헤무']},
  'akbar/ep122Mine':{name:'치토르의 폭파갱',aliases:['치토르 포위','치토르가르','Chittor']},
  'akbar/ep122x4':{name:'치토르 포위',aliases:['치토르가르','자이말','Chittor']},
  'akbar/ep122x5':{name:'란탐보르 포위',aliases:['란탐보르','Ranthambore']},
  'akbar/ep122x8':{name:'아마다바드 전투',aliases:['아메다바드','사바르마티','구자라트','Ahmedabad']},
  'akbar/ep122Drums':{name:'아마다바드 전투',aliases:['아메다바드','구자라트','Ahmedabad']},
  'akbar/ep122x10':{name:'아시르가르 포위',aliases:['아시르가르','칸데시','Asirgarh']},
  'banchao/ep123x1':{name:'선선의 흉노 사절 습격',aliases:['선선','흉노','鄯善']},
  'banchao/ep123x2':{name:'소륵 반탁성 방어',aliases:['소륵','반탁성','疏勒']},
  'banchao/ep123First':{name:'사차 원정 (84년)',aliases:['사차','莎車']},
  'banchao/ep123x5':{name:'사차의 거짓 철군',aliases:['사차','구자','莎車']},
  'banchao/ep123x6':{name:'총령 너머의 월지군',aliases:['총령','월지','대월지']},
  'banchao/ep123Yanqi':{name:'언기 원정',aliases:['언기','갈대다리','焉耆']},
  'banchao/ep123x7':{name:'언기 원정 이후의 서역',aliases:['언기','서역도호']}
};

const eleventhSites={
  'gimchunchu/ep115Irye':{name:'이례성 공격',aliases:['이례성','백제 부흥 운동']},
  'gimchunchu/ep115South':{name:'사비 남령 전투',aliases:['사비 남쪽 고개','백제 부흥 운동']},
  'gimchunchu/ep115Wang':{name:'왕흥사잠성 공격',aliases:['계탄','왕흥사잠성','백제 부흥 운동']},
  'luxun/ep116x7':{name:'석정 전투',aliases:['석정','조휴','石亭']},
  'luxun/ep116Jiashi':{name:'협석 추격',aliases:['협석','석정 전투','夾石']},
  'simayi/ep117Qikou':{name:'기구 추격',aliases:['기구','장합']},
  'simayi/ep117x4':{name:'노성 전투',aliases:['노성','상규','제갈량의 북벌']},
  'simayi/ep117x7':{name:'양평성 포위',aliases:['양평','공손연','요동 원정']},
  'hamilcar/ep118x2':{name:'바그라다스강 전투',aliases:['바그라다스','메제르다','Bagradas']},
  'hamilcar/ep118x6':{name:'렙티스 파르바 전투',aliases:['렙티스','Leptis Parva','용병 전쟁']}
};
const tenthSites={
  'cuauhtemoc/ep179Oaxaca':{name:'오아하카 원정',aliases:['오아하카','Oaxaca']},
  'cuauhtemoc/ep179Owl':{name:'아막삭의 출격',aliases:['아막삭','올빼미','Amáxac','테노치티틀란']},
  'lautaro/ep180x1':{name:'마리웨뉴 전투',aliases:['마리웨뉴','마리게뉴','Marigüeñu']},
  'lautaro/ep180Cano':{name:'페테로아의 첫 원정',aliases:['페테로아','카노','Peteroa']},
  'lautaro/ep180x3':{name:'페테로아의 두 번째 원정',aliases:['페테로아','비야그라','Peteroa']},
  'lautaro/ep180Again':{name:'페테로아의 재공격',aliases:['페테로아','비야그라','Peteroa']},
  'quangTrung/ep181x1':{name:'락검과 쏘아이뭇 수전',aliases:['락검','Rạch Gầm','Xoài Mút']},
  'quangTrung/ep181x5':{name:'응옥호이 전투',aliases:['응옥호이','Ngọc Hồi']},
  'alaung/ep182x0':{name:'무쏘보 방어',aliases:['무쏘보','쉐보','Shwebo']},
  'alaung/ep182x8':{name:'아유타야 포위',aliases:['아유타야','Ayutthaya']}
};
const eighthSites={
  'jalal/ep168Parvan':{name:'파르완 전투 첫날',aliases:['파르완의 첫날','Parwan','파르반']},
  'jalal/ep168x1':{name:'파르완 전투 둘째 날',aliases:['파르완','Parwan','파르반']},
  'jalal/ep168x2':{name:'인더스강 전투',aliases:['인더스','신드강','Indus']},
  'ghazniM/ep169Lohkot':{name:'로코트 포위 (1015년)',aliases:['로코트','Lohkot']},
  'ghazniM/ep169LohkotAgain':{name:'로코트 포위 (1021년)',aliases:['로코트','Lohkot']},
  'ghazniM/ep169x6':{name:'솜나트 공격',aliases:['소므나트','Somnath']},
  'bajirao/ep170x0':{name:'팔케드 전투',aliases:['팔케드','Palkhed']},
  'bajirao/ep170Rohilla':{name:'보팔 포위 (1736년)',aliases:['첫 번째 보팔','Bhopal']},
  'bajirao/ep170Lake':{name:'보팔 외곽 전투 (1737년)',aliases:['호수를 등진 포대','Bhopal']},
  'bajirao/ep170x4':{name:'보팔 포위 (1737년)',aliases:['보팔의 두 번째 겨울','Bhopal']},
  'tipu/ep171x0':{name:'폴릴루르 전투 (1780년)',aliases:['폴릴루르','Pollilur']},
  'tipu/ep171x6':{name:'세링가파탐 북쪽 전투 (1792년)',aliases:['수도 북쪽의 밤','스리랑가파트나','Seringapatam']},
  'tipu/ep171x8':{name:'세링가파탐 공방전 (1799년)',aliases:['세링가파탐의 여섯 분','스리랑가파트나','Seringapatam']},
  'uzunAq/ep172Center':{name:'오틀루크벨리 중앙 방어',aliases:['고지에서 내려다본 중앙','오틀룩벨리','Otlukbeli']},
  'uzunAq/ep172x2':{name:'오틀루크벨리 전투',aliases:['오틀룩벨리의 언덕','오틀룩벨리','Otlukbeli']}
};

export const sites = { ...twelfthSites, ...eleventhSites, ...tenthSites, ...eighthSites, ...ancientSites, ...europeSites, ...koreaSites, ...contextSites, ...ismailSites, ...shershahSites, ...tuobataoSites, ...licunxuSites, ...rajendraSites, ...theodoricSites, ...clovisSites, ...yusufSites, ...abdrahmanSites, ...suppiluliumaSites, ...samudraguptaSites, ...ezanaSites, ...henriIVSites, ...seleukosSites };

// 도입이 해당 임무와 같은 사건 자료를 쓰는 경우에만 위치를 공유한다.
export function siteFor(book,step) {
  if (!book?.steps.includes(step) || book.isFree || step.battle?.training) return null;
  const key = book.id+'/'+step.id;
  if (sites[key]) return sites[key];
  if (step.history && step.id.endsWith('Story')) {
    const id = step.id.slice(0,-5);
    if (book.steps.some(s=>s.id === id && s.history === step.history)) return sites[book.id+'/'+id] ?? null;
  }
  return null;
}
