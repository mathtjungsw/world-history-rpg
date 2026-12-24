import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';
import { EXTRA, man } from './portraits-napoleon.js';
import './portraits-washington.js';

// 넬슨 편의 인물. 넬슨의 빈 오른쪽 소매와 빛을 잃은 오른쪽 눈, 가슴의 별 넷, 하디의 큰 몸집처럼 널리 알려진 특징 말고는 거의 모두 게임용 각색이다.
// 얼굴과 옷의 바탕은 나폴레옹 편과 조지 워싱턴 편의 것을 함께 쓴다.

// 그림은 만들 때 왼쪽과 오른쪽이 뒤집히므로, 그의 오른쪽은 여기에서 x가 큰 쪽이다.
Object.assign(EXTRA, {
  // 비어서 가슴에 꽂은 오른쪽 소매
  emptySleeve(p) { p.paint(curve([[76, 80], [90, 88], [86, 98], [58, 95], [58, 88], [74, 88]]), INK.night, { tone: 2.2 }).paint(ellipse(58, 91.5, 3, 3.8), INK.bronze, { tone: 1 }); },
  // 왼쪽 가슴의 훈장 넷
  fourStars(p) {
    for (const [x, y] of [[28, 84], [21, 91], [29, 94], [22, 101]]) {
      for (let a = 0; a < 4; a += 1) p.paint(limb(x - 4 * Math.cos(a * 0.785), y - 4 * Math.sin(a * 0.785), 1, x + 4 * Math.cos(a * 0.785), y + 4 * Math.sin(a * 0.785), 1), INK.snow, { tone: 1 });
      p.paint(ellipse(x, y, 1.8, 1.8), INK.bronze, { tone: 1.2 });
    }
  },
  // 흐려진 오른쪽 눈
  blindEye(p) { p.paint(ellipse(58, 47.6, 2.6, 2), INK.silver, { tone: 1, edge: false }); },
});

export const NELSON = {
  nelson: man({ skin: INK.pale, frame: [18, 73, 8], brow: -0.4, open: 4, thick: 2, nose: 13, mouth: 'smile', extra: 'emptySleeve fourStars scar blindEye', hair: 'white', hat: 'bicorne:snow', wear: 'coat:night:snow' }),

  // 영국: 카리브해와 아가멤논
  despardE: man({ frame: [24, 74, 11], brow: 1.6, open: 3, thick: 3, nose: 12, mouth: 'shout', hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:britain:yellow' }),
  polsonJ: man({ skin: INK.tan, frame: [22, 72, 11], brow: 0.4, open: 5, thick: 3, nose: 11, mouth: 'smile', hair: 'hair', whisker: 'w', hat: 'cap:snow', wear: 'coat:britain:pompey' }),
  dancerT: man({ skin: INK.pale, frame: [24, 76, 14], brow: -0.4, open: 3, thick: 1, nose: 10, mouth: 'smile', extra: 'glasses', hair: 'copper', hat: 'bare:short', wear: 'suit:qi:snow' }),
  lawrieJ: man({ skin: INK.pale, frame: [22, 73, 12], brow: -0.4, open: 5, thick: 4, nose: 13, hair: 'straw', hat: 'bare:short', wear: 'coat:britain:leaf' }),
  mounseyJ: man({ skin: INK.pale, frame: [24, 72, 9], brow: 0.8, open: 5, thick: 1, nose: 12, mouth: 'smile', extra: 'scar', hair: 'hazel', whisker: 'w', hat: 'shako:rome', wear: 'coat:britain:cream' }),
  hintonM: man({ skin: INK.pale, frame: [21, 74, 15], brow: 0.4, open: 3, thick: 2, nose: 14, mouth: 'smile', hair: 'sandy', hat: 'bicorne:none', wear: 'coat:pompey:snow' }),
  dixonC: man({ skin: INK.tan, frame: [18, 75, 8], brow: 0, open: 5, thick: 4, nose: 10, mouth: 'smile', extra: 'scar', hair: 'hair', whisker: 'w', hat: 'bicorne:none', wear: 'coat:britain:snow' }),
  kingJ: man({ skin: INK.pale, frame: [21, 73, 13], brow: 0.8, open: 5, thick: 1, nose: 15, mouth: 'frown', hair: 'silver', whisker: 'w', hat: 'bare:short', wear: 'suit:black:snow' }),
  cunninghamC: man({ skin: INK.pale, frame: [23, 77, 14], brow: -0.4, open: 4, thick: 1, nose: 11, mouth: 'smile', hair: 'white', hat: 'bare:curl', wear: 'coat:pompey:snow' }),
  andrewsG: man({ skin: INK.tan, frame: [19, 76, 11], brow: 0.8, open: 3, thick: 4, nose: 11, mouth: 'shout', hair: 'hair', whisker: 'w', hat: 'bicorne:black', wear: 'coat:pompey:snow' }),
  hosteW: man({ skin: INK.pale, frame: [19, 69, 8], brow: -0.6, open: 6, thick: 1, nose: 9, mouth: 'smile', hair: 'straw', hat: 'bare:curl', wear: 'suit:pompey:snow' }),
  nisbetJ: man({ skin: INK.pale, frame: [20, 70, 10], brow: 0.8, open: 6, thick: 2, nose: 10, mouth: 'frown', hair: 'hazel', hat: 'bicorne:none', wear: 'coat:pompey:snow' }),
  jeffersonM: man({ frame: [21, 76, 11], brow: 0.8, open: 3, thick: 3, nose: 15, mouth: 'frown', extra: 'glasses', hair: 'copper', hat: 'bare:short', wear: 'suit:qi:snow' }),
  villettesW: man({ skin: INK.pale, frame: [21, 74, 13], brow: 0.4, open: 5, thick: 3, nose: 10, mouth: 'smile', hair: 'straw', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:britain:yellow' }),
  duncanJ: man({ frame: [19, 74, 10], brow: 1.2, open: 3, thick: 1, nose: 12, mouth: 'shout', hair: 'hazel', hat: 'cap:snow', wear: 'coat:britain:pompey' }),
  stuartC: man({ skin: INK.pale, frame: [23, 74, 14], brow: 0.8, open: 4, thick: 4, nose: 11, hair: 'hair', whisker: 'w', hat: 'bare:short', wear: 'coat:britain:leaf' }),
  hallowellB: man({ skin: INK.pale, frame: [18, 75, 12], brow: 1.2, open: 4, thick: 4, nose: 14, mouth: 'frown', extra: 'scar', hair: 'straw', whisker: 'w', hat: 'bare:short', wear: 'coat:pompey:snow' }),
  serocoldW: man({ skin: INK.pale, frame: [22, 76, 13], brow: 0.4, open: 5, thick: 4, nose: 13, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:pompey:snow' }),
  paoliP: man({ skin: INK.tan, frame: [22, 76, 12], brow: 0.4, open: 3, thick: 3, nose: 14, extra: 'old', hair: 'white', hat: 'bare:mane', wear: 'coat:leaf:bronze' }),
  fremantleT: man({ skin: INK.pale, frame: [18, 77, 8], brow: 0.8, open: 4, thick: 4, nose: 11, mouth: 'frown', extra: 'scar', hair: 'straw', whisker: 'w', hat: 'bare:mane', wear: 'coat:pompey:snow' }),
  cockburnG: man({ skin: INK.tan, frame: [24, 73, 12], brow: 0, open: 3, thick: 2, nose: 13, mouth: 'frown', hair: 'silver', whisker: 'w', hat: 'bicorne:none', wear: 'coat:pompey:snow' }),
  hardyT: man({ frame: [24, 76, 17], brow: 0.4, open: 3, thick: 4, nose: 12, hair: 'hazel', whisker: 'w', hat: 'bicorne:none', wear: 'coat:pompey:snow' }),
  culverhouseJ: man({ skin: INK.pale, frame: [18, 74, 12], brow: 0.4, open: 4, thick: 1, nose: 13, hair: 'hair', hat: 'bare:curl', wear: 'coat:pompey:snow' }),
  prestonDA: man({ skin: INK.tan, frame: [20, 72, 11], brow: 0, open: 3, thick: 1, nose: 12, mouth: 'frown', hair: 'sandy', whisker: 'w', hat: 'bicorne:black', wear: 'coat:pompey:snow' }),

  // 영국: 넬슨의 형제들
  collingwoodC: man({ skin: INK.pale, frame: [20, 76, 10], brow: 0, open: 3, thick: 3, nose: 14, mouth: 'smile', extra: 'old star', hair: 'white', hat: 'bare:curl', wear: 'coat:pompey:snow' }),
  troubridgeT: man({ skin: INK.pale, frame: [18, 73, 11], brow: 2, open: 4, thick: 1, nose: 11, hair: 'silver', hat: 'bare:short', wear: 'coat:pompey:snow' }),
  saumarezJ: man({ skin: INK.pale, frame: [18, 75, 15], brow: 0, open: 5, thick: 2, nose: 11, mouth: 'shout', hair: 'hazel', hat: 'bicorne:snow', wear: 'coat:pompey:snow' }),
  berryE: man({ skin: INK.tan, frame: [20, 74, 9], brow: 1.2, open: 4, thick: 4, nose: 12, hair: 'hazel', whisker: 'w', hat: 'bare:mane', wear: 'coat:pompey:snow' }),
  millerR: man({ skin: INK.pale, frame: [21, 72, 15], brow: 0.8, open: 3, thick: 3, nose: 13, mouth: 'frown', hair: 'copper', hat: 'bicorne:none', wear: 'coat:pompey:snow' }),
  fearneyW: man({ skin: INK.tan, frame: [24, 75, 16], brow: 0.6, open: 4, thick: 4, nose: 11, mouth: 'smile', hair: 'sandy', hat: 'kerchief:rome', wear: 'vest:pompey' }),
  piersonC: man({ skin: INK.pale, frame: [20, 77, 10], brow: 0.4, open: 5, thick: 4, nose: 13, mouth: 'frown', extra: 'scar', hair: 'sandy', whisker: 'w', hat: 'shako:rome', wear: 'coat:britain:cream' }),
  sykesJ: man({ skin: INK.tan, frame: [22, 74, 13], brow: 1, open: 5, thick: 3, nose: 12, extra: 'scar', hair: 'hair', hat: 'kerchief:snow', wear: 'vest:pompey' }),
  bowenR: man({ frame: [20, 73, 10], brow: 0.8, open: 4, thick: 4, nose: 11, mouth: 'smile', extra: 'scar', hair: 'straw', hat: 'bare:curl', wear: 'coat:pompey:snow' }),
  thompsonTB: man({ skin: INK.pale, frame: [22, 74, 11], brow: 1.2, open: 5, thick: 3, nose: 10, hair: 'hazel', whisker: 'w', hat: 'bicorne:black', wear: 'coat:pompey:snow' }),
  hoodSam: man({ frame: [20, 76, 16], brow: 0, open: 4, thick: 4, nose: 14, mouth: 'frown', hair: 'hazel', whisker: 'w', hat: 'bare:short', wear: 'coat:pompey:snow' }),
  foleyT: man({ frame: [23, 75, 14], brow: 2, open: 5, thick: 3, nose: 11, mouth: 'frown', hair: 'white', hat: 'bicorne:snow', wear: 'coat:pompey:snow' }),
  louisT: man({ frame: [18, 77, 13], brow: 0, open: 4, thick: 4, nose: 15, mouth: 'frown', extra: 'old', hair: 'white', hat: 'bare:mane', wear: 'coat:pompey:snow' }),
  ballA: man({ skin: INK.pale, frame: [23, 77, 9], brow: 1.6, open: 5, thick: 2, nose: 12, mouth: 'smile', extra: 'old scar', hair: 'silver', hat: 'bicorne:none', wear: 'coat:pompey:snow' }),
  peardS: man({ skin: INK.pale, frame: [24, 75, 14], brow: 0, open: 3, thick: 3, nose: 11, mouth: 'shout', extra: 'scar', hair: 'copper', whisker: 'w', hat: 'bare:curl', wear: 'coat:pompey:snow' }),
  parkerET: man({ skin: INK.tan, frame: [21, 76, 12], brow: 0.4, open: 4, thick: 4, nose: 14, mouth: 'frown', hair: 'sandy', whisker: 'w', hat: 'bicorne:black', wear: 'coat:pompey:snow' }),
  riouE: man({ skin: INK.pale, frame: [18, 75, 10], brow: 2, open: 3, thick: 3, nose: 14, mouth: 'frown', hair: 'copper', whisker: 'w', hat: 'bare:short', wear: 'coat:pompey:snow' }),
  gravesR: man({ skin: INK.pale, frame: [24, 75, 8], brow: 0.4, open: 3, thick: 4, nose: 11, mouth: 'shout', extra: 'old', hair: 'white', hat: 'bicorne:snow', wear: 'coat:pompey:snow' }),
  blighW: man({ skin: INK.pale, frame: [19, 72, 9], brow: 2, open: 3, thick: 2, nose: 12, mouth: 'shout', hair: 'copper', hat: 'bare:mane', wear: 'coat:pompey:snow' }),
  stewartCol: man({ skin: INK.pale, frame: [22, 76, 15], brow: 0.4, open: 3, thick: 2, nose: 11, mouth: 'smile', hair: 'hazel', hat: 'bicorne:none', wear: 'coat:britain:snow' }),
  murrayNav: man({ skin: INK.tan, frame: [23, 74, 8], brow: -0.4, open: 3, thick: 4, nose: 15, mouth: 'frown', extra: 'scar', hair: 'copper', whisker: 'w', hat: 'bicorne:none', wear: 'coat:pompey:snow' }),
  goreJ: man({ skin: INK.pale, frame: [24, 76, 8], brow: 0.8, open: 4, thick: 2, nose: 14, mouth: 'smile', extra: 'scar', hair: 'silver', hat: 'bare:curl', wear: 'coat:pompey:snow' }),
  fyersW: man({ frame: [18, 72, 13], brow: 1.2, open: 5, thick: 2, nose: 14, mouth: 'smile', extra: 'scar', hair: 'hazel', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:britain:yellow' }),
  somervilleP: man({ skin: INK.pale, frame: [22, 76, 10], brow: 1.2, open: 4, thick: 4, nose: 11, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'bicorne:black', wear: 'coat:pompey:snow' }),
  cotgraveI: man({ skin: INK.pale, frame: [24, 77, 10], brow: 1.2, open: 4, thick: 1, nose: 10, mouth: 'frown', hair: 'sandy', hat: 'bare:short', wear: 'coat:pompey:snow' }),
  harveyE: man({ skin: INK.pale, frame: [18, 76, 15], brow: 1.2, open: 5, thick: 1, nose: 13, mouth: 'frown', hair: 'straw', whisker: 'w', hat: 'bicorne:snow', wear: 'coat:pompey:snow' }),
  blackwoodH: man({ skin: INK.pale, frame: [21, 73, 16], brow: 1.2, open: 3, thick: 3, nose: 14, mouth: 'frown', hair: 'hair', whisker: 'w', hat: 'bare:mane', wear: 'coat:pompey:snow' }),
  adairC: man({ skin: INK.pale, frame: [22, 76, 8], brow: 2, open: 3, thick: 2, nose: 10, hair: 'hair', hat: 'cap:snow', wear: 'coat:britain:pompey' }),
  pascoJ: man({ skin: INK.pale, frame: [19, 74, 16], brow: -0.4, open: 5, thick: 4, nose: 13, mouth: 'smile', hair: 'straw', hat: 'bicorne:none', wear: 'coat:pompey:snow' }),
  beattyW: man({ frame: [18, 76, 13], brow: -0.4, open: 5, thick: 4, nose: 14, mouth: 'frown', extra: 'glasses', hair: 'silver', whisker: 'w', hat: 'bare:short', wear: 'suit:qi:snow' }),
  scottA: man({ skin: INK.pale, frame: [22, 73, 11], brow: 0.8, open: 4, thick: 2, nose: 13, mouth: 'frown', extra: 'scar', hair: 'hair', hat: 'bare:short', wear: 'suit:black:snow' }),
  pellewI: man({ frame: [18, 73, 8], brow: 1.2, open: 3, thick: 3, nose: 15, hair: 'sandy', hat: 'bare:curl', wear: 'coat:pompey:snow' }),
  yuleJ: man({ frame: [21, 74, 12], brow: 0.4, open: 4, thick: 2, nose: 13, hair: 'hazel', whisker: 'w', hat: 'bicorne:black', wear: 'coat:pompey:snow' }),
  pollardJ: man({ skin: INK.pale, frame: [19, 70, 10], brow: 1, open: 6, thick: 2, nose: 9, hair: 'copper', hat: 'bare:short', wear: 'suit:pompey:snow' }),

  // 에스파냐
  bartoloCaptain: man({ frame: [18, 72, 15], brow: 2, open: 3, thick: 4, nose: 12, mouth: 'frown', extra: 'scar', hair: 'hazel', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:pompey:rome' }),
  ayssaJ: man({ skin: INK.pale, frame: [19, 73, 12], brow: 0.8, open: 4, thick: 3, nose: 10, mouth: 'shout', hair: 'straw', whisker: 'w', hat: 'bare:curl', wear: 'coat:pompey:rome' }),
  stuartJac: man({ skin: INK.pale, frame: [19, 75, 9], brow: 0.4, open: 4, thick: 2, nose: 15, hair: 'copper', hat: 'bicorne:rome', wear: 'coat:pompey:rome' }),
  cordovaJ: man({ skin: INK.tan, frame: [24, 75, 15], brow: 1.6, open: 3, thick: 1, nose: 15, mouth: 'smile', extra: 'old scar', hair: 'silver', whisker: 'w', hat: 'bicorne:none', wear: 'coat:pompey:rome' }),
  geraldinoT: man({ frame: [21, 75, 10], brow: 2, open: 4, thick: 3, nose: 15, mouth: 'shout', hair: 'hazel', hat: 'bicorne:rome', wear: 'coat:pompey:rome' }),
  winthuysenF: man({ skin: INK.tan, frame: [18, 74, 8], brow: 1.2, open: 4, thick: 4, nose: 15, mouth: 'shout', hair: 'sandy', hat: 'bare:curl', wear: 'coat:pompey:rome' }),
  tyrasonM: man({ skin: INK.pale, frame: [20, 75, 12], brow: 0, open: 3, thick: 4, nose: 14, mouth: 'shout', extra: 'scar', hair: 'sandy', whisker: 'w', hat: 'bicorne:none', wear: 'coat:pompey:rome' }),
  moleCaptain: man({ skin: INK.pale, frame: [24, 72, 13], brow: 1.6, open: 4, thick: 1, nose: 11, mouth: 'smile', hair: 'silver', hat: 'bicorne:rome', wear: 'coat:pompey:rome' }),
  gutierrezA: man({ skin: INK.tan, frame: [22, 76, 12], brow: -0.4, open: 3, thick: 3, nose: 13, mouth: 'smile', extra: 'old sash', hair: 'white', hat: 'bicorne:rome', wear: 'coat:pompey:rome' }),
  cisnerosB: man({ skin: INK.pale, frame: [24, 73, 15], brow: 1.2, open: 3, thick: 3, nose: 11, hair: 'straw', whisker: 'w', hat: 'bare:curl', wear: 'coat:pompey:rome' }),

  // 프랑스
  turksCaptain: man({ skin: INK.pale, frame: [24, 74, 8], brow: -0.4, open: 3, thick: 2, nose: 15, mouth: 'smile', hair: 'silver', hat: 'bicorne:rome', wear: 'coat:france:snow' }),
  perreeJB: man({ frame: [18, 77, 11], brow: 1.6, open: 5, thick: 2, nose: 15, extra: 'scar', hair: 'white', whisker: 'w', hat: 'bicorne:none', wear: 'coat:france:bronze' }),
  gentiliA: man({ skin: INK.pale, frame: [21, 74, 8], brow: 0.8, open: 3, thick: 3, nose: 11, mouth: 'frown', extra: 'old scar', hair: 'white', hat: 'bare:mane', wear: 'coat:france:snow' }),
  casabiancaR: man({ skin: INK.pale, frame: [21, 72, 13], brow: 1.6, open: 5, thick: 4, nose: 14, hair: 'hazel', hat: 'bare:short', wear: 'coat:france:rome' }),
  coudeL: man({ frame: [23, 72, 16], brow: 1.6, open: 5, thick: 2, nose: 14, mouth: 'smile', hair: 'silver', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:france:snow' }),
  benoistC: man({ skin: INK.pale, frame: [21, 77, 12], brow: -0.4, open: 3, thick: 4, nose: 13, hair: 'silver', hat: 'bicorne:none', wear: 'coat:france:bronze' }),
  alassioCaptain: man({ skin: INK.pale, frame: [18, 77, 16], brow: -0.4, open: 5, thick: 3, nose: 11, mouth: 'shout', extra: 'scar', hair: 'silver', hat: 'bare:mane', wear: 'coat:france:rome' }),
  genieCaptain: man({ frame: [24, 74, 15], brow: 0.4, open: 3, thick: 1, nose: 14, mouth: 'frown', hair: 'straw', hat: 'bare:short', wear: 'coat:france:rome' }),
  brueysF: man({ skin: INK.pale, frame: [23, 76, 13], brow: 0.8, open: 4, thick: 3, nose: 14, extra: 'old scar', hair: 'white', hat: 'bicorne:rome', wear: 'coat:france:rome' }),
  casabiancaL: man({ skin: INK.tan, frame: [21, 75, 12], brow: 0, open: 4, thick: 3, nose: 13, hair: 'hair', whisker: 'w', hat: 'bicorne:none', wear: 'coat:france:bronze' }),
  blanquetA: man({ frame: [19, 73, 15], brow: -0.4, open: 5, thick: 3, nose: 10, mouth: 'smile', extra: 'old scar', hair: 'silver', hat: 'bicorne:rome', wear: 'coat:france:snow' }),
  petitThouars: man({ frame: [22, 73, 13], brow: 2, open: 5, thick: 4, nose: 13, mouth: 'shout', hair: 'copper', hat: 'bare:mane', wear: 'coat:france:rome' }),
  latoucheT: man({ skin: INK.tan, frame: [24, 76, 16], brow: 0, open: 5, thick: 1, nose: 13, mouth: 'frown', extra: 'old scar', hair: 'white', hat: 'bicorne:none', wear: 'coat:france:snow' }),
  villeneuveP: man({ skin: INK.pale, frame: [18, 77, 8], brow: -1.2, open: 4, thick: 2, nose: 15, mouth: 'frown', extra: 'old', hair: 'hazel', hat: 'bicorne:rome', wear: 'coat:france:bronze' }),
  lucasJJ: man({ frame: [20, 71, 11], brow: 1.8, open: 5, thick: 3, nose: 11, hair: 'hair', whisker: 'w', hat: 'bicorne:rome', wear: 'coat:france:bronze' }),
  dupotetJ: man({ skin: INK.tan, frame: [24, 77, 14], brow: 0, open: 3, thick: 2, nose: 14, mouth: 'shout', hair: 'hazel', hat: 'bare:mane', wear: 'coat:france:bronze' }),
  yonF: man({ skin: INK.pale, frame: [24, 72, 15], brow: 2, open: 4, thick: 2, nose: 10, mouth: 'smile', hair: 'hazel', whisker: 'w', hat: 'bare:short', wear: 'coat:france:snow' }),

  // 덴마크
  fischerO: man({ frame: [23, 75, 14], brow: 1, open: 4, thick: 4, nose: 12, mouth: 'frown', extra: 'bandhand', hair: 'silver', hat: 'bicorne:none', wear: 'coat:pompey:rome' }),
  thuraA: man({ skin: INK.pale, frame: [18, 72, 8], brow: 0.8, open: 4, thick: 1, nose: 12, mouth: 'shout', hair: 'hazel', hat: 'bicorne:none', wear: 'coat:pompey:rome' }),
  braunF: man({ frame: [20, 77, 16], brow: 0.4, open: 4, thick: 4, nose: 10, mouth: 'frown', hair: 'silver', whisker: 'w', hat: 'bare:short', wear: 'coat:pompey:rome' }),
  willemoesP: man({ skin: INK.pale, frame: [19, 70, 8], brow: 1.2, open: 6, thick: 1, nose: 10, mouth: 'smile', hair: 'straw', hat: 'bare:mane', wear: 'coat:pompey:rome' }),
  strickerH: man({ skin: INK.tan, frame: [24, 74, 14], brow: 0.8, open: 5, thick: 3, nose: 12, mouth: 'frown', hair: 'sandy', hat: 'bicorne:snow', wear: 'coat:pompey:rome' }),

  soldierGunboat: man({ skin: INK.tan, frame: [23, 73, 14], brow: 0.8, open: 4, thick: 3, nose: 11, hair: 'hair', whisker: 'w', hat: 'kerchief:rome', wear: 'vest:cream' }),

  // 이야기의 사람들
  nelsonBoy: man({ skin: INK.pale, frame: [19, 67, 8], brow: -0.8, open: 7, thick: 1, nose: 7, mouth: 'smile', hair: 'sandy', hat: 'bare:curl', wear: 'suit:pompey:snow' }),
  edmundN: man({ skin: INK.pale, frame: [18, 77, 9], brow: -0.6, open: 3, thick: 2, nose: 14, extra: 'old glasses', hair: 'white', hat: 'bare:mane', wear: 'suit:black:snow' }),
  grandmaN: man({ skin: INK.pale, frame: [20, 73, 9], brow: -0.6, open: 3, thick: 1, nose: 12, mouth: 'smile', extra: 'old', lash: true, hair: 'silver', hat: 'mob:snow', wear: 'shawl:leaf' }),
  sucklingM: man({ frame: [23, 75, 14], brow: 0.4, open: 4, thick: 3, nose: 13, mouth: 'smile', extra: 'old', hair: 'silver', hat: 'tricorn:snow', wear: 'coat:pompey:snow' }),
  lutwidgeS: man({ skin: INK.tan, frame: [21, 76, 11], brow: 1.4, open: 3, thick: 3, nose: 14, mouth: 'frown', hair: 'white', hat: 'tricorn:black', wear: 'coat:pompey:snow' }),
  fannyN: man({ skin: INK.pale, frame: [18, 72, 7], brow: -0.8, open: 5, thick: 1, nose: 12, lash: true, hair: 'hazel', hat: 'lady:l', wear: 'gown:leaf' }),
  jervisJ: man({ frame: [24, 77, 16], brow: 1.6, open: 3, thick: 4, nose: 15, mouth: 'smile', extra: 'old star', hair: 'white', hat: 'bicorne:none', wear: 'coat:pompey:snow' }),
  emmaH: man({ skin: INK.pale, frame: [20, 71, 9], brow: 0, open: 6, thick: 1, nose: 10, mouth: 'smile', lash: true, hair: 'copper', hat: 'lady:d', wear: 'gown:snow' }),
  hamiltonW: man({ skin: INK.pale, frame: [18, 77, 8], brow: 0, open: 3, thick: 2, nose: 17, mouth: 'smile', extra: 'old', hair: 'white', hat: 'bare:curl', wear: 'suit:horse:snow' }),
  caraccioloF: man({ skin: INK.tan, frame: [20, 77, 10], brow: -0.4, open: 3, thick: 3, nose: 15, mouth: 'frown', extra: 'old', hair: 'white', whisker: 'w', hat: 'bare:mane', wear: 'coat:leather:snow' }),
  hydeP: man({ frame: [25, 75, 17], brow: -0.8, open: 3, thick: 3, nose: 12, mouth: 'frown', extra: 'old', hair: 'white', hat: 'bicorne:black', wear: 'coat:pompey:snow' }),
  frederikD: man({ skin: INK.pale, frame: [18, 75, 8], brow: 0, open: 5, thick: 1, nose: 15, extra: 'sash', hair: 'white', hat: 'bare:short', wear: 'coat:rome:snow' }),
  horatiaN: man({ skin: INK.pale, frame: [19, 66, 8], brow: -0.8, open: 7, thick: 1, nose: 7, mouth: 'smile', lash: true, hair: 'hazel', hat: 'mob:snow', wear: 'gown:snow' }),
  sailorN: man({ skin: INK.tan, frame: [23, 75, 14], brow: -0.4, open: 3, thick: 4, nose: 13, mouth: 'smile', extra: 'old scar', hair: 'silver', whisker: 'F', hat: 'kerchief:pompey', wear: 'vest:cream' }),
};
