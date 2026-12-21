// 색 묶음은 [외곽선, 가장 어두움, 어두움, 중간, 밝음, 가장 밝음] 순서다.
const ramp = (text) => text.split(' ').map((hex) => [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16)));

export const INK = {
  han: ramp('3d0b10 6a1218 96201f c0342b de5a40 f58d66'),
  chu: ramp('06282c 0b4246 13605f 1d8580 3fb0a3 82dac8'),
  skin: ramp('5a2e22 8e4f38 b87350 d99a6c efbd8c fbdcb0'),
  pale: ramp('6b3f35 a3695a cc9279 e8b99c f8d7bd ffeedd'),
  tan: ramp('4a2219 74402b 9c5f3d bf8353 dba673 f0c998'),
  hair: ramp('0d0b12 1a1720 29242f 3c3542 554c59 786c78'),
  iron: ramp('1b1f2a 343b4a 4f596b 727e90 9ca8b5 d3dbe0'),
  steel: ramp('2a303c 5d6878 8794a3 b3bec8 d9e1e6 ffffff'),
  bronze: ramp('3a2310 63401a 8f6126 bb8836 dfb556 f9e08f'),
  leather: ramp('24130d 43251a 633a26 875338 a9724d c99a6e'),
  cream: ramp('4a3a2c 8a7355 b09a74 d2be96 ebdcb8 fdf5dc'),
  horse: ramp('2a130c 4d2616 6f3a20 935331 b57446 d69c68'),
  black: ramp('08080c 16161f 23242f 343643 4b4e5d 6d7181'),
  leaf: ramp('0f2416 1b3d22 2b5a2c 42793a 649c48 93c063'),
  grass: ramp('38512a 5f8139 6e9241 7ea34a 8fb357 a4c46b'),
  rock: ramp('2b2724 4a433f 675d55 877a6c ab9c88 d0c3ab'),
  stone: ramp('33291f 5d4c39 7d684d 9d8663 bda682 dccaa4'),
  water: ramp('14304f 24588c 2f6ea6 3f87bf 62a6d4 a1d3ec'),
  roof: ramp('15181f 2a303c 3e4757 566173 748093 99a5b5'),
  sand: ramp('4d3f28 80693f a3884f c0a566 d8c184 eddba6'),
  bamboo: ramp('3b3216 665a24 8d7f37 b3a44e d1c46f ebe19c'),
};
