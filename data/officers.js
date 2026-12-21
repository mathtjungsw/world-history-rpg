// 능력치와 병력 수는 모두 게임용 각색이며 역사 기록의 수치가 아니다.
// soldier는 이름 없는 부대다. 초상화는 src/art/portraits.js에서 같은 이름으로 찾는다.
// tactics는 전투마다 쓸 수 있는 횟수다.
export const officers = {
  liubang: { name: '유방', type: 'infantry', troops: 1000, attack: 70, defense: 75, intellect: 75, tactics: { heal: 2 } },
  fankuai: { name: '번쾌', type: 'infantry', troops: 1100, attack: 90, defense: 80, intellect: 45, tactics: {} },
  xiahouying: { name: '하후영', type: 'cavalry', troops: 900, attack: 78, defense: 72, intellect: 60, tactics: {} },
  zhangliang: { name: '장량', type: 'archer', troops: 700, attack: 50, defense: 55, intellect: 98, tactics: { fire: 2, confuse: 1 } },
  zhoubo: { name: '주발', type: 'archer', troops: 850, attack: 80, defense: 65, intellect: 55, tactics: {} },
  hanxin: { name: '한신', type: 'infantry', troops: 1100, attack: 88, defense: 85, intellect: 95, tactics: { fire: 1, confuse: 1 } },
  guanying: { name: '관영', type: 'cavalry', troops: 900, attack: 86, defense: 70, intellect: 60, tactics: {} },
  xiangyu: { name: '항우', type: 'cavalry', troops: 1300, attack: 100, defense: 85, intellect: 50, tactics: {} },
  // 『사기』에 이름이 전하지 않는 요관의 수비 장수
  qinCaptain: { name: '진나라 장수', type: 'infantry', troops: 1000, attack: 72, defense: 72, intellect: 40, tactics: {} },
  soldierInfantry: { name: '보병대', soldier: true, type: 'infantry', troops: 800, attack: 65, defense: 65, intellect: 45, tactics: {} },
  soldierCavalry: { name: '기병대', soldier: true, type: 'cavalry', troops: 750, attack: 70, defense: 60, intellect: 45, tactics: {} },
  soldierArcher: { name: '궁병대', soldier: true, type: 'archer', troops: 700, attack: 65, defense: 55, intellect: 45, tactics: {} },
};
