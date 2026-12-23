import { at } from '../battles/army.js';
import { excideuil } from '../battles/richard/crown.js';
import { arras, beauvaisCaught } from '../battles/richard/france.js';
import { beyondDarum, brugesCharge, carronConvoy, jerusalemGates, leicesterRamla, mirabel, pisaGenoa } from '../battles/richard/holy.js';
import { kyrenia, limassolFort } from '../battles/richard/isle.js';
import { campDitch } from '../battles/richard/march.js';
import { barbezieux } from '../battles/richard/youth.js';

// 리처드 편에서 빼어 따로 모아 둔 차례. 리처드가 직접 싸우거나 지휘하지 않은 전투와, 그 전투에 딸린 이야기다.
// next는 원래 자리의 바로 다음에 있는 차례다. 레벨은 빼기 전 순서에서 맞춘 값이라, 다른 열전에 쓸 때는 다시 맞춘다.
export const steps = [
  { id: 'barbezieux', name: '바르브지외의 주교', next: 'bouteville', battle: at(barbezieux, 9, 8, 'bertinP blondelN poitouBowman mauleonR chauvigny') },
  { id: 'excideuil', name: '메르카디에의 등장', next: 'brothersRaid', battle: at(excideuil, 113, 117.75) },
  { id: 'limassolFort', name: '활 세 자루', next: 'limassolLanding', battle: at(limassolFort, 156, 155.5, 'blondelN turnhamR leicesterR hubertW preaux') },
  { id: 'kyrenia', name: '케리니아의 공주', next: 'guyKyrenia', battle: at(kyrenia, 162, 164, 'chauvigny hubertW harcourtR besace mauleonR preaux turnhamS duBoisW blondelN garnierN') },
  { id: 'campDitch', name: '조프루아의 도끼', next: 'silkQuilt', battle: at(campDitch, 174, 169, 'preaux turnhamS hubertW leicesterR duBoisW chauvigny besace carronB stpolH') },
  { id: 'leicesterRamla', name: '레스터 백작의 말', next: 'casalPlains', battle: at(leicesterRamla, 208, 208.75, 'chauvigny garnierN stpolH desBarres hubertW carronB henry besace turnhamS') },
  { id: 'pisaGenoa', name: '피사와 제노바', next: 'conradKing', battle: at(pisaGenoa, 216, 214.75, 'hubertW garnierN leicesterR blondelN harcourtR turnhamS duBoisW besace') },
  { id: 'mirabel', name: '미라벨 앞의 전리품', next: 'conradKing', battle: at(mirabel, 218, 220.25) },
  { id: 'beyondDarum', name: '다룸 너머 네 마장', next: 'conradKing', battle: at(beyondDarum, 221, 221, 'turnhamR garnierN stpolH tosnyR carronB harcourtR duBoisW besace') },
  { id: 'jerusalemGates', name: '예루살렘 성문 앞을 지나', next: 'furbia', battle: at(jerusalemGates, 223, 225.25, 'tosnyR carronB blondelN besace turnhamR harcourtR duBoisW') },
  { id: 'brugesCharge', name: '로베르 드 브뤼주의 돌출', next: 'roundCistern', battle: at(brugesCharge, 235, 231.25, 'garnierN hughBurgundy carronB leicesterR henry hubertW desBarres besace duBoisW') },
  { id: 'carronConvoy', name: '세 번 떨어진 보두앵', next: 'roundCistern', battle: at(carronConvoy, 236, 238.25) },
  { id: 'beauvaisCaught', name: '갑옷 입은 주교', next: 'dangu', battle: at(beauvaisCaught, 294, 298.75) },
  { id: 'arras', name: '플랑드르의 물길', next: 'saucyCastle', battle: at(arras, 301, 305.5, 'chauvigny leicesterR mauleonR miloPin welshCaptain chesterR blondelN ottoB') },
];
