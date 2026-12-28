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

// 같은 전투의 이명은 함께 찾되 시기나 국면이 다른 포위는 별개 항목으로 둔다.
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

export const sites = { ...eleventhSites, ...tenthSites, ...eighthSites, ...ancientSites, ...europeSites, ...koreaSites, ...contextSites, ...ismailSites, ...shershahSites, ...tuobataoSites, ...licunxuSites, ...rajendraSites, ...theodoricSites };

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
