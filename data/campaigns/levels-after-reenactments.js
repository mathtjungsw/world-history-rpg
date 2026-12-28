// 제갈량·칭기즈 칸의 별도 재현을 플레이하지 않고 처음부터 진행하는 경우에 맞춘 고정 적 레벨.
// 각 전투의 적 배치 순서다. 이전 버전의 진행 중인 전투는 원래 적 레벨로 이어간다.
export const campaignLevels = {
  genghis: {
    merkit: [6, 3, 2, 2, 4, 3],
    dalan: [9, 7, 6, 5, 7, 7, 6, 5, 7, 7],
    ulja: [16, 14, 12, 12, 14, 14, 12, 12],
    jurkin: [16, 13, 13, 13, 14, 13],
    koiten: [16, 14, 12, 11, 14, 13, 12, 11, 14, 13],
    onan: [20, 18, 18, 18, 18, 18, 18, 18],
    nemurges: [23, 21, 21, 20, 21, 20, 20, 19, 21, 20, 20],
    buyiruk: [27, 26, 24, 24, 25, 25, 24],
    kharakhaljid: [24, 24, 23, 21, 23, 22, 21, 21, 23, 22],
    jejeer: [33, 31, 30, 29, 31, 31, 30, 29, 31, 31],
    naqu: [34, 34, 30, 30, 33, 32, 30, 30, 33, 32, 30, 30],
    karadal: [39, 37, 37, 36, 37, 37, 37, 36],
    irtysh: [36, 37, 34, 34, 35, 35, 34, 34, 35, 35, 34],
    keyimen: [43, 40, 40, 39, 41, 40, 40, 39, 41],
    yehuling: [45, 43, 41, 41, 43, 43, 41, 41, 43, 43, 41, 41],
    huihepu: [68, 62, 53, 59, 58, 63, 53, 57],
    huailai: [68, 59, 63, 59, 63, 63, 61, 61, 64, 60, 58],
    juyong: [70, 63, 71, 64, 72, 73, 72, 63, 66, 72, 63],
    bukhara: [74, 68, 69, 71, 66, 66, 66, 72],
    samarkand: [73, 64, 63, 64, 64, 64, 68, 68, 69, 64, 63],
    termez: [91, 82, 86, 87, 82, 86, 86, 85],
    taliqan: [97, 95, 94, 94, 95, 95, 94, 94, 95, 95],
    bamiyan: [114, 103, 105, 107, 109, 110, 110, 108],
    indus: [109, 107, 106, 105, 106, 106, 106, 105, 106, 106, 106, 105],
    alashai: [115, 112, 112, 112, 113, 112, 112, 112, 113, 112, 112],
    lingzhou: [116, 113, 112, 112, 114, 113, 112, 112, 114, 113, 112],
  },
  zhugeliang: {
    upriver: [16, 10, 10, 10, 12, 10, 10, 10],
    chengduGate: [27, 24, 22, 22, 23, 22, 22, 22, 23, 22],
    yuexiForts: [28, 23, 23, 23, 24, 23, 23, 23, 24],
    threeRebels: [31, 29, 29, 26, 27, 26, 26, 26, 27],
    firstCatch: [33, 32, 29, 29, 29, 29, 27, 27, 29],
    lushuiNight: [37, 36, 33, 33, 33, 33, 33, 33, 35],
    wineCamp: [38, 35, 33, 32, 34, 33, 33, 32, 34],
    cartPit: [39, 37, 33, 33, 35, 34, 33, 33, 35],
    earthBags: [45, 41, 40, 39, 41, 41, 41, 39, 41],
    flyingKnives: [57, 52, 51, 50, 52, 52, 51, 50, 54],
    beastKing: [59, 54, 52, 52, 54, 56, 52, 52, 57],
    rattanArmor: [72, 67, 66, 66, 67, 66, 65, 68],
    jiangweiTrap: [70, 67, 65, 64, 65, 65, 65, 64, 65],
    ironCarts: [73, 72, 69, 69, 69, 69, 68, 68, 69],
    xixianRoad: [79, 77, 73, 73, 75, 74, 73, 73],
    chencangSiege: [77, 73, 73, 70, 72, 72, 72, 70, 72],
    wangshuangChase: [70, 63, 63, 62, 64, 63, 63, 62],
    jianweiGuard: [86, 84, 80, 80, 81, 81, 80, 80, 81],
    eightGates: [81, 81, 81, 75, 77, 77, 77, 75, 79],
    shangguiBarley: [86, 85, 82, 81, 82, 82, 82, 83],
    luchengHills: [86, 86, 84, 83, 80, 80, 79, 78, 80, 80],
    mumenArrows: [89, 83, 83, 82, 83, 83, 83, 82],
    northPlain: [89, 84, 84, 83, 84, 84, 84, 86],
    bambooBridge: [91, 86, 84, 84, 86, 86, 84, 84, 86],
    stormValley: [95, 94, 93, 89, 90, 90, 89, 89, 90],
  },
};

export function applyCampaignLevels(book) {
  const levels = campaignLevels[book.id];
  if (!levels) return;
  for (const { id, battle } of book.steps) {
    if (!battle || !Object.hasOwn(levels,id)) continue;
    let i = 0;
    battle.formerUnits = battle.units;
    battle.units = battle.units.map(u => u.side === battle.sides[0] ? u : { ...u, level:levels[id][i++] });
  }
}

// 처음부터 순서대로 얻은 경험치를 전제로 한 수치다. 진행하던 열전에는 원래 난이도를 유지한다.
export function campaignProgress(book, saved) {
  if (!campaignLevels[book.id] || saved.levelPlan) return saved;
  const started = saved.battle || Object.keys(saved.records ?? {}).length || Object.keys(saved.roster ?? {}).length;
  return { ...saved, levelPlan: started ? 'original' : 'separated' };
}

// 전투 골라 하기는 그 앞 장에서 성장한 부대가 없으므로 두 열전의 종전 배치를 사용한다.
export function originalLevels(book, battle) {
  if (!campaignLevels[book.id] || !battle.formerUnits) return battle;
  const { formerUnits, ...data } = battle;
  return { ...data, units: formerUnits };
}
