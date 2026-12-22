// 능력치와 병력 수는 모두 게임용 각색이며 역사 기록의 수치가 아니다.
// soldier는 이름 없는 부대다. 초상화는 src/art/portraits.js에서 같은 이름으로 찾는다.
// tactics는 전투마다 쓸 수 있는 횟수다.
// 능력치는 level(없으면 1)일 때의 값이고, 레벨이 1 오를 때마다 growth만큼 는다.
export const officers = {
  liubang: { name: '유방', type: 'infantry', troops: 1000, attack: 70, defense: 75, intellect: 75, tactics: { heal: 2 }, growth: { troops: 60, attack: 2, defense: 3, intellect: 2 } },
  fankuai: { name: '번쾌', type: 'infantry', troops: 1100, attack: 90, defense: 80, intellect: 45, tactics: {}, growth: { troops: 60, attack: 4, defense: 2, intellect: 1 } },
  xiahouying: { name: '하후영', type: 'cavalry', troops: 900, attack: 78, defense: 72, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangliang: { name: '장량', type: 'archer', troops: 700, attack: 50, defense: 55, intellect: 98, tactics: { fire: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  zhoubo: { name: '주발', type: 'archer', troops: 850, attack: 80, defense: 65, intellect: 55, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hanxin: { name: '한신', type: 'infantry', troops: 1100, attack: 88, defense: 85, intellect: 95, tactics: { fire: 1, confuse: 1 }, level: 5, growth: { troops: 60, attack: 3, defense: 3, intellect: 3 } },
  guanying: { name: '관영', type: 'cavalry', troops: 900, attack: 86, defense: 70, intellect: 60, tactics: {}, level: 3, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  caocan: { name: '조참', type: 'infantry', troops: 1050, attack: 82, defense: 80, intellect: 65, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chenping: { name: '진평', type: 'archer', troops: 750, attack: 58, defense: 60, intellect: 95, tactics: { confuse: 2, fire: 1 }, level: 4, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  luwan: { name: '노관', type: 'infantry', troops: 950, attack: 70, defense: 74, intellect: 66, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lishang: { name: '역상', type: 'cavalry', troops: 950, attack: 84, defense: 74, intellect: 55, tactics: {}, level: 3, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiangyu: { name: '항우', type: 'cavalry', troops: 1300, attack: 100, defense: 85, intellect: 50, tactics: {}, level: 6, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  // 『사기』에 이름이 전하지 않는 요관의 수비 장수
  qinCaptain: { name: '진나라 장수', type: 'infantry', troops: 1000, attack: 72, defense: 72, intellect: 40, tactics: {}, level: 3, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sishuiPing: { name: '평', type: 'infantry', troops: 850, attack: 66, defense: 66, intellect: 50, tactics: {}, level: 1, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhanghan: { name: '장한', type: 'infantry', troops: 1150, attack: 84, defense: 82, intellect: 70, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  modu: { name: '묵돌', type: 'cavalry', troops: 1250, attack: 92, defense: 80, intellect: 75, tactics: {}, level: 7, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yingbu: { name: '경포', type: 'infantry', troops: 1250, attack: 94, defense: 84, intellect: 55, tactics: {}, level: 8, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  soldierInfantry: { name: '보병대', soldier: true, type: 'infantry', troops: 800, attack: 65, defense: 65, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierCavalry: { name: '기병대', soldier: true, type: 'cavalry', troops: 750, attack: 70, defense: 60, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierArcher: { name: '궁병대', soldier: true, type: 'archer', troops: 700, attack: 65, defense: 55, intellect: 45, tactics: {}, growth: { troops: 35, attack: 3, defense: 3, intellect: 1 } },
};
