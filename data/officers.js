import { relief } from './campaigns/relief.js';

// 능력치와 병력 수는 모두 게임용 각색이며 역사 기록의 수치가 아니다.
// soldier는 이름 없는 부대다. 초상화는 src/art/portraits.js에서 같은 이름으로 찾는다.
// tactics는 전투마다 쓸 수 있는 횟수다.
// 능력치는 level(없으면 1)일 때의 값이고, 레벨이 1 오를 때마다 growth만큼 는다.
export const officers = {
    "alaung": {
    "name": "알라웅파야",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "alaungGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "alaungBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "alaungScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "alaungAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "quangTrung": {
    "name": "응우옌후에",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "quangTrungGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "quangTrungBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "quangTrungScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "quangTrungAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "lautaro": {
    "name": "라우타로",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "lautaroGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "lautaroBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "lautaroScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "lautaroAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "cuauhtemoc": {
    "name": "쿠아우테목",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "cuauhtemocGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "cuauhtemocBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "cuauhtemocScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "cuauhtemocAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "cortesC5Guard": {
    "name": "장창대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "cortesC5Bow": {
    "name": "석궁대장",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "cortesC5Scout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "cortesC5Aid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "nzinga": {
    "name": "은징가 여왕",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "nzingaGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "nzingaBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "nzingaScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "nzingaAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "menelikII": {
    "name": "메넬리크 2세",
    "type": "musket",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "menelikIIGuard": {
    "name": "장창대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "menelikIIBow": {
    "name": "사격대장",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "menelikIIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "menelikIIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "samori": {
    "name": "사모리 투레",
    "type": "musket",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "samoriGuard": {
    "name": "장창대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "samoriBow": {
    "name": "사격대장",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "samoriScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "samoriAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "ahmoseI": {
    "name": "아흐모세 1세",
    "type": "archer",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "ahmoseIGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "ahmoseIBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "ahmoseIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "ahmoseIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "piye": {
    "name": "피예",
    "type": "archer",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "piyeGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "piyeBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "piyeScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "piyeAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "uzunAq": {
    "name": "우준 하산",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "uzunAqGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "uzunAqBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "uzunAqScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "uzunAqAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "tipuGuard": {
    "name": "장창대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "tipuBow": {
    "name": "사격대장",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "tipuScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "tipuAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "bajirao": {
    "name": "바지 라오 1세",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "bajiraoGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "bajiraoBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "bajiraoScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "bajiraoAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "ghazniM": {
    "name": "가즈니의 마흐무드",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "ghazniMGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "ghazniMBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "ghazniMScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "ghazniMAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "jalalGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "jalalBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "jalalScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "jalalAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "batu": {
    "name": "바투 칸",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "batuGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "batuBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "batuScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "batuAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "jebeGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "jebeBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "jebeScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "jebeAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "neyGuard": {
    "name": "총검대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "neyBow": {
    "name": "총병대장",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "neyScout": {
    "name": "경기병대장",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "neyAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "savoyE": {
    "name": "외젠 공",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "savoyEGuard": {
    "name": "총검대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "savoyEBow": {
    "name": "사격대장",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "savoyEScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "savoyEAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "hunyadi": {
    "name": "야노시 후냐디",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "hunyadiGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "hunyadiBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "hunyadiScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "hunyadiAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "guesclin": {
    "name": "베르트랑 뒤 게클랭",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "guesclinGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "guesclinBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "guesclinScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "guesclinAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "blackPrince": {
    "name": "흑태자 에드워드",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "blackPrinceGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "blackPrinceBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "blackPrinceScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "blackPrinceAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "skanderbeg": {
    "name": "스칸데르베그",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "skanderbegGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "skanderbegBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "skanderbegScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "skanderbegAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "trajan": {
    "name": "트라야누스",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "trajanGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "trajanBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "trajanScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "trajanAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "germanicus": {
    "name": "게르마니쿠스",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "germanicusGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "germanicusBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "germanicusScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "germanicusAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "sulla": {
    "name": "술라",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "sullaGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "sullaBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sullaScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sullaAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "antoniusGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "antoniusBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "antoniusScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "antoniusAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "yuanKhan": {
    "name": "쿠빌라이 칸",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "yuanKhanGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "yuanKhanBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "yuanKhanScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "yuanKhanAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "moriM": {
    "name": "모리 모토나리",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "moriMGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "moriMBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "moriMScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "moriMAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "hondaGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "hondaBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "hondaScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "hondaAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "shimazuGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "shimazuBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "shimazuScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "shimazuAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "sanadaNGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "sanadaNBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sanadaNScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sanadaNAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "xudaGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "xudaBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "xudaScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "xudaAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "xuerenguiGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "xuerenguiBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "xuerenguiScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "xuerenguiAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "limu": {
    "name": "이목",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "limuGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "limuBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "limuScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "limuAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "wangjian": {
    "name": "왕전",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "wangjianGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "wangjianBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "wangjianScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "wangjianAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "xuhuangGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "xuhuangBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "xuhuangScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "xuhuangAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "xiahouyuanGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "xiahouyuanBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "xiahouyuanScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "xiahouyuanAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "dengai": {
    "name": "등애",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "dengaiGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "dengaiBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "dengaiScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "dengaiAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "lvmengGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "lvmengBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "lvmengScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "lvmengAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "zhangheGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "zhangheBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "zhangheScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "zhangheAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "sunjian": {
    "name": "손견",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "sunjianGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "sunjianBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sunjianScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sunjianAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "eungha": {
    "name": "김응하",
    "type": "archer",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "eunghaGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "eunghaBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "eunghaScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "eunghaAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "giryong": {
    "name": "정기룡",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "giryongGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "giryongBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "giryongScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "giryongAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "gwakjaeuGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "gwakjaeuBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "gwakjaeuScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "gwakjaeuAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "sinrip": {
    "name": "신립",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "sinripGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "sinripBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sinripScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sinripAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "daejo": {
    "name": "대조영",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "daejoGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "daejoBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "daejoScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "daejoAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "heukchiGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "heukchiBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "heukchiScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "heukchiAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "ansiLordGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "ansiLordBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "ansiLordScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "ansiLordAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "kimjong": {
    "name": "김종서",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "kimjongGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "kimjongBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "kimjongScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "kimjongAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "khalid": {
    "name": "할리드 이븐 알왈리드",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "khalidGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "khalidBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "khalidScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "khalidAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "haraldIII": {
    "name": "하랄 3세",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "haraldIIIGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "haraldIIIBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "haraldIIIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "haraldIIIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "hodong": {
    "name": "호동",
    "type": "archer",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "hodongGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "hodongBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "hodongScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "hodongAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "charlesXII": {
    "name": "카를 12세",
    "type": "musket",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "charlesXIIGuard": {
    "name": "장창대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "charlesXIIBow": {
    "name": "사격대장",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "charlesXIIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "charlesXIIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "peterI": {
    "name": "표트르 대제",
    "type": "musket",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "peterIGuard": {
    "name": "장창대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "peterIBow": {
    "name": "사격대장",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "peterIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "peterIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "leloi": {
    "name": "레러이",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "leloiGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "leloiBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "leloiScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "leloiAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "garibaldi": {
    "name": "주세페 가리발디",
    "type": "musket",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "garibaldiGuard": {
    "name": "총검대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "garibaldiBow": {
    "name": "사격대장",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "garibaldiScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "garibaldiAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "banchao": {
    "name": "반초",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "banchaoGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "banchaoBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "banchaoScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "banchaoAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "akbar": {
    "name": "아크바르",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "akbarGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "akbarBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "akbarScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "akbarAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "jeongji": {
    "name": "정지",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "jeongjiGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "jeongjiBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "jeongjiScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "jeongjiAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "spartacus": {
    "name": "스파르타쿠스",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "spartacusGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "spartacusBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "spartacusScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "spartacusAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "hamilcar": {
    "name": "하밀카르 바르카",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "hamilcarGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "hamilcarBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "hamilcarScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "hamilcarAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "ramesses": {
    "name": "람세스 2세",
    "type": "chariot",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "ramessesGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "ramessesBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "ramessesScout": {
    "name": "길잡이",
    "type": "chariot",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "ramessesAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "themistocles": {
    "name": "테미스토클레스",
    "type": "spear",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "themistoclesGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "themistoclesBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "themistoclesScout": {
    "name": "길잡이",
    "type": "infantry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "themistoclesAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "masamuneD": {
    "name": "다테 마사무네",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "masamuneDGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "masamuneDBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "masamuneDScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "masamuneDAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "yoshitsune": {
    "name": "미나모토노 요시쓰네",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "yoshitsuneGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "yoshitsuneBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "yoshitsuneScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "yoshitsuneAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "alpArslan": {
    "name": "알프 아르슬란",
    "type": "horsearcher",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "alpArslanGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "alpArslanBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "alpArslanScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "alpArslanAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "gwonyul": {
    "name": "권율",
    "type": "strategist",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "gwonyulGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "gwonyulBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "gwonyulScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "gwonyulAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "kimsimin": {
    "name": "김시민",
    "type": "archer",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "kimsiminGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "kimsiminBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "kimsiminScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "kimsiminAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "tecumseh": {
    "name": "테쿰세",
    "type": "musket",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "tecumsehGuard": {
    "name": "호위대장",
    "type": "infantry",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "tecumsehBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "tecumsehScout": {
    "name": "길잡이",
    "type": "musket",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "tecumsehAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "leonidas": {
    "name": "레오니다스 1세",
    "type": "spear",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "leonidasGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "leonidasBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "leonidasScout": {
    "name": "길잡이",
    "type": "infantry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "leonidasAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "bruce": {
    "name": "로버트 1세",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "bruceGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "bruceBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "bruceScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "bruceAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "alfred": {
    "name": "알프레드 대왕",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "alfredGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "alfredBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "alfredScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "alfredAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "kenshin": {
    "name": "우에스기 겐신",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "kenshinGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "kenshinBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "kenshinScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "kenshinAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "staufen": {
    "name": "프리드리히 1세",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "staufenGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "staufenBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "staufenScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "staufenAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "marius": {
    "name": "가이우스 마리우스",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "mariusGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "mariusBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "mariusScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "mariusAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "zizka": {
    "name": "얀 지슈카",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "zizkaGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "zizkaBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "zizkaScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "zizkaAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "edwardI": {
    "name": "에드워드 1세",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "edwardIGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "edwardIBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "edwardIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "edwardIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "nader": {
    "name": "나디르 샤",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "naderGuard": {
    "name": "총병대장",
    "type": "musket",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "naderBow": {
    "name": "포병대장",
    "type": "cannon",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "naderScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "naderAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "frederick": {
    "name": "프리드리히 대왕",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "frederickGuard": {
    "name": "전열대장",
    "type": "musket",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "frederickBow": {
    "name": "포병대장",
    "type": "cannon",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "frederickScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "frederickAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "mehmedII": {
    "name": "메흐메트 2세",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "mehmedIIGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "mehmedIIBow": {
    "name": "예니체리 총병",
    "type": "musket",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "mehmedIIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "mehmedIIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  pyrrhusElephant:{name:'코끼리 대장',type:'elephant',troops:1050,attack:87,defense:80,intellect:65,tactics:{},growth:{troops:50,attack:3,defense:3,intellect:1}},
    "pyrrhus": {
    "name": "피로스",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "pyrrhusGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "pyrrhusBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "pyrrhusScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "pyrrhusAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "vladIII": {
    "name": "블라드 3세",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "vladIIIGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "vladIIIBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "vladIIIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "vladIIIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "naresuan": {
    "name": "나레수안",
    "type": "elephant",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "naresuanGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "naresuanBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "naresuanScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "naresuanAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "yungwan": {
    "name": "윤관",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "yungwanGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "yungwanBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "yungwanScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "yungwanAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
    "zhouyuGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "zhouyuBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "zhouyuScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "zhouyuAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "yeon": {
    "name": "연개소문",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "yeonGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "yeonBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "yeonScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "yeonAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "guiscard": {
    "name": "로베르트 기스카르",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "guiscardGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "guiscardBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "guiscardScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "guiscardAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "sunce": {
    "name": "손책",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "sunceGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "sunceBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sunceScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "sunceAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "basilII": {
    "name": "바실리오스 2세",
    "type": "infantry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "basilIIGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "basilIIBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "basilIIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "basilIIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "shivaji": {
    "name": "시바지",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "shivajiGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "shivajiBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "shivajiScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "shivajiAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "williamI": {
    "name": "정복왕 윌리엄",
    "type": "cavalry",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "williamIGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "williamIBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "williamIScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "williamIAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "subutaiGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "subutaiBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "subutaiScout": {
    "name": "길잡이",
    "type": "cavalry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "subutaiAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "jangbogo": {
    "name": "장보고",
    "type": "archer",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "jangbogoGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "jangbogoBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "jangbogoScout": {
    "name": "길잡이",
    "type": "infantry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "jangbogoAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  "shaka": {
    "name": "샤카",
    "type": "spear",
    "troops": 1090,
    "attack": 91,
    "defense": 83,
    "intellect": 87,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 3
    }
  },
  "shakaGuard": {
    "name": "방패대장",
    "type": "spear",
    "troops": 990,
    "attack": 81,
    "defense": 84,
    "intellect": 64,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 3,
      "intellect": 1
    }
  },
  "shakaBow": {
    "name": "활잡이",
    "type": "archer",
    "troops": 870,
    "attack": 79,
    "defense": 68,
    "intellect": 78,
    "tactics": {
      "confuse": 1
    },
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "shakaScout": {
    "name": "길잡이",
    "type": "infantry",
    "troops": 965,
    "attack": 83,
    "defense": 72,
    "intellect": 61,
    "tactics": {},
    "growth": {
      "troops": 50,
      "attack": 3,
      "defense": 2,
      "intellect": 1
    }
  },
  "shakaAid": {
    "name": "치료관",
    "type": "healer",
    "troops": 820,
    "attack": 51,
    "defense": 65,
    "intellect": 94,
    "tactics": {
      "heal": 4
    },
    "growth": {
      "troops": 50,
      "attack": 2,
      "defense": 2,
      "intellect": 3
    }
  },
  liubang: { name: '유방', type: 'infantry', troops: 1000, attack: 70, defense: 75, intellect: 75, tactics: { heal: 2 }, growth: { troops: 60, attack: 2, defense: 3, intellect: 2 } },
  fankuai: { name: '번쾌', type: 'infantry', troops: 1100, attack: 90, defense: 80, intellect: 45, tactics: {}, growth: { troops: 60, attack: 4, defense: 2, intellect: 1 } },
  xiahouying: { name: '하후영', type: 'cavalry', troops: 900, attack: 78, defense: 72, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangliang: { name: '장량', type: 'strategist', troops: 700, attack: 50, defense: 55, intellect: 98, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  zhoubo: { name: '주발', type: 'archer', troops: 850, attack: 80, defense: 65, intellect: 55, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hanxin: { name: '한신', type: 'infantry', troops: 1100, attack: 88, defense: 85, intellect: 95, tactics: { fire: 1, confuse: 1 }, level: 5, growth: { troops: 60, attack: 3, defense: 3, intellect: 3 } },
  guanying: { name: '관영', type: 'cavalry', troops: 900, attack: 86, defense: 70, intellect: 60, tactics: {}, level: 3, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  caocan: { name: '조참', type: 'infantry', troops: 1050, attack: 82, defense: 80, intellect: 65, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chenping: { name: '진평', type: 'strategist', troops: 750, attack: 58, defense: 60, intellect: 95, tactics: { confuse: 3, fire: 2 }, level: 4, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  luwan: { name: '노관', type: 'healer', troops: 950, attack: 60, defense: 74, intellect: 66, tactics: { heal: 4 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lishang: { name: '역상', type: 'cavalry', troops: 950, attack: 84, defense: 74, intellect: 55, tactics: {}, level: 3, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiangyu: { name: '항우', type: 'cavalry', troops: 1300, attack: 100, defense: 85, intellect: 50, tactics: {}, level: 6, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  // 항우 편. 포장군은 『사기』에 이름이 전하지 않는다.
  xiangliang: { name: '항량', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  longju: { name: '용저', type: 'cavalry', troops: 950, attack: 85, defense: 72, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhonglimo: { name: '종리매', type: 'archer', troops: 850, attack: 82, defense: 66, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jibu: { name: '계포', type: 'infantry', troops: 1000, attack: 80, defense: 80, intellect: 65, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huanchu: { name: '환초', type: 'infantry', troops: 1050, attack: 84, defense: 74, intellect: 45, tactics: {}, growth: { troops: 55, attack: 4, defense: 2, intellect: 1 } },
  xiangzhuang: { name: '항장', type: 'cavalry', troops: 850, attack: 83, defense: 66, intellect: 55, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiangbo: { name: '항백', type: 'healer', troops: 900, attack: 60, defense: 74, intellect: 70, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  fanzeng: { name: '범증', type: 'strategist', troops: 700, attack: 48, defense: 55, intellect: 97, tactics: { confuse: 3, fire: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  pujiangjun: { name: '포장군', type: 'archer', troops: 900, attack: 80, defense: 68, intellect: 55, tactics: {}, level: 2, growth: { troops: 45, attack: 3, defense: 3, intellect: 1 } },
  dinggong: { name: '정공', type: 'cavalry', troops: 900, attack: 78, defense: 70, intellect: 52, tactics: {}, level: 3, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liyou: { name: '이유', type: 'infantry', troops: 1050, attack: 76, defense: 74, intellect: 60, tactics: {}, level: 2, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wangli: { name: '왕리', type: 'cavalry', troops: 1150, attack: 86, defense: 80, intellect: 60, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tianrong: { name: '전영', type: 'infantry', troops: 1150, attack: 84, defense: 80, intellect: 62, tactics: {}, level: 5, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhouke: { name: '주가', type: 'infantry', troops: 1100, attack: 82, defense: 86, intellect: 72, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 『사기』에 이름이 전하지 않는 요관의 수비 장수
  qinCaptain: { name: '진나라 장수', type: 'infantry', troops: 1000, attack: 72, defense: 72, intellect: 40, tactics: {}, level: 3, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sishuiPing: { name: '평', type: 'infantry', troops: 850, attack: 66, defense: 66, intellect: 50, tactics: {}, level: 1, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhanghan: { name: '장한', type: 'infantry', troops: 1150, attack: 84, defense: 82, intellect: 70, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  modu: { name: '묵돌', type: 'cavalry', troops: 1250, attack: 92, defense: 80, intellect: 75, tactics: {}, level: 7, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yingbu: { name: '경포', type: 'infantry', troops: 1250, attack: 94, defense: 84, intellect: 55, tactics: {}, level: 8, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  // 유방 편과 항우 편에 늘린 전투의 장수
  simayiQin: { name: '사마 이', type: 'infantry', troops: 1050, attack: 78, defense: 74, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yongchi: { name: '옹치', type: 'infantry', troops: 1050, attack: 80, defense: 76, intellect: 55, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pengyue: { name: '팽월', type: 'cavalry', troops: 1000, attack: 86, defense: 74, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yangxiong: { name: '양웅', type: 'infantry', troops: 1100, attack: 80, defense: 76, intellect: 55, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  luyi: { name: '남양 태수 의', type: 'infantry', troops: 1100, attack: 76, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhangping: { name: '장평', type: 'infantry', troops: 1050, attack: 80, defense: 76, intellect: 55, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caojiu: { name: '조구', type: 'infantry', troops: 1150, attack: 86, defense: 74, intellect: 40, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  simaxin: { name: '사마흔', type: 'cavalry', troops: 1000, attack: 78, defense: 74, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zangtu: { name: '장도', type: 'cavalry', troops: 1150, attack: 88, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liji: { name: '이기', type: 'infantry', troops: 1050, attack: 82, defense: 76, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hanwangxin: { name: '한왕 신', type: 'infantry', troops: 1200, attack: 90, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangxi: { name: '왕희', type: 'cavalry', troops: 1000, attack: 86, defense: 74, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhaoli: { name: '조리', type: 'infantry', troops: 1150, attack: 82, defense: 84, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chenxi: { name: '진희', type: 'cavalry', troops: 1050, attack: 84, defense: 74, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hanCaptain: { name: '관문의 장수', type: 'infantry', troops: 1050, attack: 78, defense: 80, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  loufan: { name: '누번의 활잡이', type: 'horsearcher', troops: 1050, attack: 92, defense: 70, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lumatong: { name: '여마동', type: 'cavalry', troops: 1050, attack: 84, defense: 76, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangyi: { name: '왕예', type: 'cavalry', troops: 1000, attack: 86, defense: 72, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 한니발 편. 이름은 폴리비오스 『역사』와 리비우스 『로마사』를 따른다.
  hannibal: { name: '한니발', type: 'cavalry', troops: 1000, attack: 82, defense: 76, intellect: 92, tactics: { confuse: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 3 } },
  mago: { name: '마고', type: 'infantry', troops: 1000, attack: 80, defense: 76, intellect: 65, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  maharbal: { name: '마하르발', type: 'cavalry', troops: 900, attack: 84, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hanno: { name: '한노', type: 'infantry', troops: 1050, attack: 78, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 한니발의 동생과 이름이 같은 다른 사람이다.
  hasdrubal: { name: '하스드루발', type: 'strategist', troops: 720, attack: 50, defense: 56, intellect: 94, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  himilco: { name: '히밀코', type: 'archer', troops: 850, attack: 80, defense: 66, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  carthalo: { name: '카르탈로', type: 'cavalry', troops: 900, attack: 82, defense: 70, intellect: 62, tactics: {}, level: 2, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  magilus: { name: '마길루스', type: 'infantry', troops: 1050, attack: 84, defense: 72, intellect: 50, tactics: {}, level: 2, growth: { troops: 55, attack: 4, defense: 2, intellect: 1 } },
  ducarius: { name: '두카리우스', type: 'cavalry', troops: 900, attack: 86, defense: 68, intellect: 48, tactics: {}, level: 3, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 실리우스 이탈리쿠스의 서사시 『푸니카』에 나오는 의사
  synhalus: { name: '시날루스', type: 'healer', troops: 880, attack: 56, defense: 72, intellect: 78, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 플리니우스 『박물지』 8권에 이름이 전하는 코끼리. 한니발의 코끼리였다는 것은 각색이다.
  surus: { name: '수루스', type: 'elephant', troops: 1200, attack: 86, defense: 80, intellect: 40, tactics: {}, growth: { troops: 65, attack: 3, defense: 3, intellect: 1 } },
  tychaeus: { name: '튀카이오스', type: 'cavalry', troops: 950, attack: 86, defense: 74, intellect: 58, tactics: {}, level: 6, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  carpetaniChief: { name: '카르페타니 족장', type: 'infantry', troops: 1050, attack: 76, defense: 74, intellect: 48, tactics: {}, level: 2, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  volcaeChief: { name: '볼카이 족장', type: 'infantry', troops: 1050, attack: 76, defense: 74, intellect: 48, tactics: {}, level: 2, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  allobrogesChief: { name: '알로브로게스 족장', type: 'infantry', troops: 1050, attack: 80, defense: 74, intellect: 48, tactics: {}, level: 3, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sempronius: { name: '셈프로니우스', type: 'infantry', troops: 1150, attack: 82, defense: 80, intellect: 52, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  flaminius: { name: '플라미니우스', type: 'cavalry', troops: 1150, attack: 86, defense: 78, intellect: 50, tactics: {}, level: 5, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fabius: { name: '파비우스', type: 'infantry', troops: 1200, attack: 82, defense: 90, intellect: 90, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 2 } },
  paullus: { name: '파울루스', type: 'infantry', troops: 1200, attack: 88, defense: 86, intellect: 74, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  varro: { name: '바로', type: 'cavalry', troops: 1100, attack: 84, defense: 76, intellect: 52, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  scipio: { name: '스키피오', type: 'infantry', troops: 1250, attack: 92, defense: 88, intellect: 94, tactics: { confuse: 1 }, level: 8, growth: { troops: 60, attack: 3, defense: 3, intellect: 3 } },
  laelius: { name: '라일리우스', type: 'cavalry', troops: 1050, attack: 88, defense: 80, intellect: 66, tactics: {}, level: 7, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  masinissa: { name: '마시니사', type: 'cavalry', troops: 1100, attack: 92, defense: 78, intellect: 64, tactics: {}, level: 8, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 한니발 편에 늘린 전투의 장수
  scipioElder: { name: '아버지 스키피오', type: 'cavalry', troops: 1050, attack: 84, defense: 78, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tribeChief: { name: '부족장', type: 'infantry', troops: 1050, attack: 80, defense: 74, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  saguntine: { name: '사군툼 지휘관', type: 'infantry', troops: 1100, attack: 80, defense: 84, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  romanCaptain: { name: '로마 지휘관', type: 'infantry', troops: 1050, attack: 78, defense: 76, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  minucius: { name: '미누키우스', type: 'cavalry', troops: 1100, attack: 88, defense: 72, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  marcellus: { name: '마르켈루스', type: 'infantry', troops: 1250, attack: 94, defense: 86, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  anicius: { name: '아니키우스', type: 'infantry', troops: 1050, attack: 76, defense: 88, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liviusGaius: { name: '수비대장 리비우스', type: 'infantry', troops: 1100, attack: 78, defense: 80, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fulvius: { name: '풀비우스 플라쿠스', type: 'infantry', troops: 1200, attack: 86, defense: 86, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  appius: { name: '아피우스', type: 'cavalry', troops: 1100, attack: 84, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  centenius: { name: '켄테니우스', type: 'infantry', troops: 1250, attack: 92, defense: 74, intellect: 36, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fulviusGnaeus: { name: '법무관 풀비우스', type: 'infantry', troops: 1100, attack: 78, defense: 72, intellect: 40, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  centumalus: { name: '켄투말루스', type: 'infantry', troops: 1150, attack: 84, defense: 78, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  crispinus: { name: '크리스피누스', type: 'cavalry', troops: 1050, attack: 82, defense: 76, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cincius: { name: '킨키우스', type: 'infantry', troops: 1100, attack: 80, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nero: { name: '네로', type: 'cavalry', troops: 1200, attack: 92, defense: 80, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tuditanus: { name: '셈프로니우스 투디타누스', type: 'infantry', troops: 1150, attack: 86, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  eudamos: { name: '에우다모스', type: 'archer', troops: 1050, attack: 86, defense: 78, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  eumenesKing: { name: '에우메네스 왕', type: 'cavalry', troops: 1150, attack: 84, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 이순신 편. 이름은 『이충무공전서』의 장계, 난중일기, 행록을 따른다. sea는 바다 전투에서 타는 배이고, 없으면 병과에 따라 정한다.
  yisunsin: { name: '이순신', type: 'archer', troops: 950, attack: 82, defense: 76, intellect: 96, tactics: { fire: 1, confuse: 1 }, growth: { troops: 50, attack: 3, defense: 3, intellect: 3 } },
  yigyeongrok: { name: '이경록', type: 'infantry', troops: 1000, attack: 78, defense: 76, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yiunryong: { name: '이운룡', type: 'cavalry', troops: 900, attack: 82, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yimongseo: { name: '이몽서', type: 'archer', troops: 850, attack: 82, defense: 66, intellect: 52, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  imgyeongbeon: { name: '임경번', type: 'infantry', troops: 1050, attack: 80, defense: 74, intellect: 48, tactics: {}, growth: { troops: 55, attack: 4, defense: 2, intellect: 1 } },
  // 물길을 잘 알아 길을 이끌었다는 기록에 따라 책략가로 했다.
  eoyeongdam: { name: '어영담', type: 'strategist', troops: 750, attack: 52, defense: 58, intellect: 92, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  jeongun: { name: '정운', type: 'infantry', troops: 1050, attack: 86, defense: 74, intellect: 56, tactics: {}, growth: { troops: 55, attack: 4, defense: 2, intellect: 1 } },
  gwonjun: { name: '권준', type: 'archer', troops: 900, attack: 84, defense: 68, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  nadaeyong: { name: '나대용', type: 'infantry', troops: 1000, attack: 78, defense: 78, intellect: 74, tactics: { fire: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 부산포 장계에 거북선 돌격장으로 나온다.
  yieonryang: { name: '이언량', type: 'infantry', sea: 'turtle', troops: 1050, attack: 86, defense: 80, intellect: 52, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  yieokgi: { name: '이억기', type: 'cavalry', troops: 950, attack: 82, defense: 76, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wongyun: { name: '원균', type: 'infantry', troops: 1050, attack: 80, defense: 70, intellect: 42, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  songhuirip: { name: '송희립', type: 'infantry', troops: 1000, attack: 82, defense: 76, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 이순신의 수군을 도운 흥양의 승려. 치료사로 한 것은 각색이다.
  uineung: { name: '의능', type: 'healer', troops: 900, attack: 58, defense: 74, intellect: 76, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  anwi: { name: '안위', type: 'infantry', troops: 1050, attack: 86, defense: 74, intellect: 54, tactics: {}, growth: { troops: 55, attack: 4, defense: 2, intellect: 1 } },
  gimeungham: { name: '김응함', type: 'archer', troops: 900, attack: 82, defense: 70, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  songyeojong: { name: '송여종', type: 'infantry', troops: 1000, attack: 84, defense: 74, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuhyeong: { name: '류형', type: 'cavalry', troops: 950, attack: 86, defense: 74, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 늘린 전투에 나오는 장수들. 정걸은 일흔이 넘은 조방장이었다.
  gimwan: { name: '김완', type: 'archer', troops: 900, attack: 84, defense: 68, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sinho: { name: '신호', type: 'cavalry', troops: 950, attack: 82, defense: 72, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yimonggu: { name: '이몽구', type: 'infantry', troops: 1050, attack: 82, defense: 74, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jeonggeol: { name: '정걸', type: 'strategist', troops: 750, attack: 54, defense: 60, intellect: 90, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  gwakjaeu: { name: '곽재우', type: 'cavalry', troops: 950, attack: 86, defense: 74, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gimdeongnyeong: { name: '김덕령', type: 'infantry', troops: 1100, attack: 90, defense: 74, intellect: 54, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  hwangsedeuk: { name: '황세득', type: 'infantry', troops: 1050, attack: 82, defense: 76, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jinrin: { name: '진린', type: 'infantry', troops: 1100, attack: 84, defense: 80, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  deungjaryong: { name: '등자룡', type: 'infantry', troops: 1000, attack: 88, defense: 72, intellect: 56, tactics: {}, growth: { troops: 55, attack: 4, defense: 2, intellect: 1 } },
  niungeuggae: { name: '마니응개', type: 'cavalry', troops: 1050, attack: 80, defense: 72, intellect: 48, tactics: {}, level: 2, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ulginae: { name: '울지내', type: 'cavalry', troops: 1000, attack: 78, defense: 70, intellect: 44, tactics: {}, level: 2, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sijeonChief: { name: '시전부락 추장', type: 'infantry', troops: 1050, attack: 80, defense: 74, intellect: 46, tactics: {}, level: 2, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 우리 기록에 이름이 전하지 않는 왜장
  waCaptain: { name: '왜장', type: 'infantry', sea: 'atake', troops: 1100, attack: 82, defense: 78, intellect: 50, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  todo: { name: '도도 다카토라', type: 'infantry', sea: 'atake', troops: 1100, attack: 82, defense: 76, intellect: 62, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wakizaka: { name: '와키자카 야스하루', type: 'infantry', sea: 'atake', troops: 1200, attack: 88, defense: 80, intellect: 60, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kuki: { name: '구키 요시타카', type: 'infantry', sea: 'atake', troops: 1250, attack: 86, defense: 84, intellect: 66, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  katoyoshiaki: { name: '가토 요시아키', type: 'infantry', sea: 'seki', troops: 1100, attack: 88, defense: 78, intellect: 58, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kurushima: { name: '구루시마 미치후사', type: 'infantry', sea: 'seki', troops: 1150, attack: 90, defense: 78, intellect: 56, tactics: {}, level: 7, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shimazu: { name: '시마즈 요시히로', type: 'infantry', sea: 'atake', troops: 1300, attack: 92, defense: 86, intellect: 72, tactics: {}, level: 8, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 장계에 모습만 적힌 왜장들. 당포의 금관, 당항포의 검은 휘장, 웅포의 금투구
  dangpoCaptain: { name: '금관의 왜장', type: 'infantry', sea: 'atake', troops: 1150, attack: 84, defense: 78, intellect: 56, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  danghangCaptain: { name: '검은 휘장의 왜장', type: 'infantry', sea: 'atake', troops: 1200, attack: 84, defense: 80, intellect: 58, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ungpoCaptain: { name: '금투구의 왜장', type: 'infantry', sea: 'seki', troops: 1150, attack: 88, defense: 78, intellect: 52, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  konishi: { name: '고니시 유키나가', type: 'infantry', troops: 1250, attack: 86, defense: 84, intellect: 84, tactics: {}, level: 4, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 칭기즈 칸 편. 이름은 『원조비사』를 따르고, 병과와 능력치는 각색이다.
  genghis: { name: '칭기즈 칸', type: 'horsearcher', troops: 950, attack: 80, defense: 74, intellect: 88, tactics: { confuse: 1 }, growth: { troops: 50, attack: 3, defense: 3, intellect: 3 } },
  boorchu: { name: '보오르추', type: 'cavalry', troops: 900, attack: 83, defense: 72, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  khasar: { name: '카사르', type: 'horsearcher', troops: 850, attack: 84, defense: 66, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  belgutei: { name: '벨구테이', type: 'infantry', troops: 1050, attack: 80, defense: 76, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 칭기즈 칸의 상처에서 피를 빨아내고 밤새 돌보았다는 기록에 따라 치료사로 했다.
  jelme: { name: '젤메', type: 'healer', troops: 900, attack: 60, defense: 74, intellect: 72, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  jamukha: { name: '자무카', type: 'cavalry', troops: 1000, attack: 84, defense: 76, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 2 } },
  // 나이만과 싸우기 전에 모닥불 계책을 냈다는 기록에 따라 책략가로 했다.
  dodai: { name: '도다이', type: 'strategist', troops: 720, attack: 50, defense: 56, intellect: 92, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 칭기즈 칸의 손자 쿠빌라이와 이름이 같은 다른 사람이라 표기를 달리했다.
  khubilai: { name: '후빌라이', type: 'infantry', troops: 1050, attack: 85, defense: 74, intellect: 50, tactics: {}, growth: { troops: 55, attack: 4, defense: 2, intellect: 1 } },
  subutai: { name: '수부타이', type: 'cavalry', troops: 900, attack: 84, defense: 70, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jurchedei: { name: '주르체데이', type: 'infantry', troops: 1050, attack: 86, defense: 78, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huildar: { name: '후일다르', type: 'cavalry', troops: 900, attack: 86, defense: 68, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mukhali: { name: '무칼리', type: 'cavalry', troops: 950, attack: 83, defense: 76, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 2 } },
  jebe: { name: '제베', type: 'horsearcher', troops: 860, attack: 86, defense: 66, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  borokhul: { name: '보로쿨', type: 'archer', troops: 880, attack: 80, defense: 70, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 3, intellect: 1 } },
  chilaun: { name: '칠라운', type: 'infantry', troops: 1000, attack: 82, defense: 76, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tolui: { name: '툴루이', type: 'cavalry', troops: 920, attack: 85, defense: 72, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jafar: { name: '자파르', type: 'horsearcher', troops: 840, attack: 80, defense: 68, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 2 } },
  chucai: { name: '야율초재', type: 'strategist', troops: 700, attack: 46, defense: 56, intellect: 97, tactics: { confuse: 3, heal: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 칭기즈 칸의 아들들과, 타타르의 진영에서 주워 어머니가 기른 아우
  jochi: { name: '주치', type: 'cavalry', troops: 920, attack: 85, defense: 72, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chagatai: { name: '차가타이', type: 'infantry', troops: 1050, attack: 84, defense: 76, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ogedei: { name: '우구데이', type: 'archer', troops: 900, attack: 81, defense: 71, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 3, intellect: 2 } },
  shigi: { name: '시기 쿠투쿠', type: 'spear', troops: 1000, attack: 80, defense: 76, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 2 } },
  tokhtoa: { name: '톡토아', type: 'cavalry', troops: 1050, attack: 78, defense: 72, intellect: 54, tactics: {}, level: 2, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  auchu: { name: '아우추', type: 'cavalry', troops: 1050, attack: 82, defense: 74, intellect: 50, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  senggum: { name: '셍굼', type: 'cavalry', troops: 1150, attack: 84, defense: 76, intellect: 48, tactics: {}, level: 5, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  khadagji: { name: '카다그지', type: 'cavalry', troops: 1050, attack: 86, defense: 74, intellect: 48, tactics: {}, level: 5, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  toghril: { name: '옹 칸', type: 'infantry', troops: 1200, attack: 80, defense: 84, intellect: 66, tactics: {}, level: 5, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hadagh: { name: '카다크', type: 'infantry', troops: 1200, attack: 88, defense: 84, intellect: 56, tactics: {}, level: 5, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tayang: { name: '타양 칸', type: 'infantry', troops: 1250, attack: 80, defense: 82, intellect: 46, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  khorisubechi: { name: '코리 수베치', type: 'cavalry', troops: 1100, attack: 88, defense: 76, intellect: 54, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 『원조비사』에는 관문에서 나온 금나라 장수의 이름이 없다.
  jinGeneral: { name: '금나라 장수', type: 'infantry', troops: 1200, attack: 84, defense: 84, intellect: 60, tactics: {}, level: 6, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jalal: { name: '잘랄 웃딘', type: 'cavalry', troops: 1250, attack: 94, defense: 82, intellect: 72, tactics: {}, level: 8, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  melik: { name: '멜릭 칸', type: 'horsearcher', troops: 1050, attack: 84, defense: 74, intellect: 56, tactics: {}, level: 7, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 늘린 전투의 적장. fortLord는 기록에 이름이 없는 성주다.
  megujin: { name: '메구진 세울투', type: 'infantry', troops: 1100, attack: 80, defense: 76, intellect: 54, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sachabeki: { name: '세체 베키', type: 'infantry', troops: 1100, attack: 84, defense: 74, intellect: 52, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  khodun: { name: '코돈 오르창', type: 'cavalry', troops: 1050, attack: 82, defense: 74, intellect: 54, tactics: {}, level: 3, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tatarChief: { name: '차간 타타르 족장', type: 'cavalry', troops: 1050, attack: 82, defense: 74, intellect: 50, tactics: {}, level: 3, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  buyirukKhan: { name: '부이루크 칸', type: 'cavalry', troops: 1150, attack: 80, defense: 76, intellect: 60, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kokseu: { name: '코크세우 사브라크', type: 'spear', troops: 1150, attack: 86, defense: 80, intellect: 68, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kuchlug: { name: '쿠출루크', type: 'cavalry', troops: 1100, attack: 86, defense: 74, intellect: 62, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  weiming: { name: '외명령공', type: 'cavalry', troops: 1150, attack: 84, defense: 80, intellect: 64, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ashagambu: { name: '아샤 감부', type: 'infantry', troops: 1200, attack: 84, defense: 82, intellect: 56, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jiujin: { name: '흘석렬 구근', type: 'infantry', troops: 1250, attack: 84, defense: 84, intellect: 58, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  husha: { name: '완안호사', type: 'cavalry', troops: 1100, attack: 78, defense: 76, intellect: 48, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gaoqi: { name: '술호고기', type: 'spear', troops: 1150, attack: 86, defense: 80, intellect: 62, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  inalchuq: { name: '이날추크', type: 'infantry', troops: 1200, attack: 86, defense: 84, intellect: 58, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kokKhan: { name: '쿡 칸', type: 'horsearcher', troops: 1100, attack: 86, defense: 76, intellect: 62, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  alpKhan: { name: '알프 칸', type: 'cavalry', troops: 1200, attack: 88, defense: 80, intellect: 60, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fortLord: { name: '성주', type: 'archer', troops: 1150, attack: 84, defense: 84, intellect: 62, tactics: {}, level: 3, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 알렉산드로스 편. 능력치는 모두 게임용 각색이다.
  alexander: { name: '알렉산드로스', type: 'cavalry', troops: 1000, attack: 86, defense: 76, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 3, intellect: 2 } },
  hephaistion: { name: '헤파이스티온', type: 'cavalry', troops: 900, attack: 81, defense: 72, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ptolemaios: { name: '프톨레마이오스', type: 'infantry', troops: 1050, attack: 82, defense: 77, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kleitos: { name: '검은 클레이토스', type: 'cavalry', troops: 900, attack: 85, defense: 69, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  philotas: { name: '필로타스', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  parmenion: { name: '파르메니온', type: 'cavalry', troops: 950, attack: 79, defense: 77, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 파르메니온의 아들. 방패를 든 근위대(히파스피스타이)를 이끌었다. 함대를 이끈 니카노르와는 다른 사람이다.
  nikanor: { name: '니카노르', type: 'infantry', troops: 1050, attack: 81, defense: 79, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  krateros: { name: '크라테로스', type: 'spear', troops: 1050, attack: 83, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  perdikkas: { name: '페르디카스', type: 'spear', troops: 1050, attack: 84, defense: 77, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  koinos: { name: '코이노스', type: 'spear', troops: 1050, attack: 82, defense: 79, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  meleagros: { name: '멜레아그로스', type: 'spear', troops: 1050, attack: 80, defense: 79, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 아그리아네스 부족의 왕. 투창을 잘 쓰는 부족이라 멀리 치는 궁병으로 했다.
  langaros: { name: '랑가로스', type: 'archer', troops: 850, attack: 80, defense: 67, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kleandros: { name: '클레안드로스', type: 'archer', troops: 850, attack: 81, defense: 66, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  balakros: { name: '발라크로스', type: 'archer', troops: 850, attack: 82, defense: 66, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tauron: { name: '타우론', type: 'archer', troops: 850, attack: 82, defense: 67, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 왕의 서기관. 싸움보다 글과 꾀로 이름이 나서 책략가로 했다.
  eumenes: { name: '에우메네스', type: 'strategist', troops: 720, attack: 52, defense: 58, intellect: 92, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 왕을 따라다닌 예언자
  aristandros: { name: '아리스탄드로스', type: 'strategist', troops: 720, attack: 48, defense: 56, intellect: 94, tactics: { fire: 1, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  philippos: { name: '의사 필리포스', type: 'healer', troops: 900, attack: 58, defense: 74, intellect: 82, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  leonnatos: { name: '레온나토스', type: 'infantry', troops: 1050, attack: 84, defense: 76, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lysimachos: { name: '리시마코스', type: 'infantry', troops: 1050, attack: 83, defense: 77, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  seleukos: { name: '셀레우코스', type: 'infantry', troops: 1100, attack: 84, defense: 79, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  peukestas: { name: '페우케스타스', type: 'infantry', troops: 1050, attack: 80, defense: 83, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  erigyios: { name: '에리기이오스', type: 'cavalry', troops: 900, attack: 84, defense: 71, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  philip: { name: '필리포스 2세', type: 'spear', troops: 1150, attack: 86, defense: 82, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  antipatros: { name: '안티파트로스', type: 'infantry', troops: 1050, attack: 79, defense: 79, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  admetos: { name: '아드메토스', type: 'infantry', troops: 1050, attack: 85, defense: 78, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  admiralNikanor: { name: '함대장 니카노르', type: 'infantry', troops: 1000, attack: 81, defense: 76, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pnytagoras: { name: '프니타고라스', type: 'infantry', sea: 'quinquereme', troops: 1050, attack: 80, defense: 79, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 히다스페스강에서는 적으로, 그 뒤로는 우리 편으로 나온다.
  porus: { name: '포로스', type: 'elephant', troops: 1350, attack: 85, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 알렉산드로스 편의 적. ‘족장’과 ‘성주’처럼 이름이 없는 사람은 책에 이름이 전하지 않는다.
  maidoiChief: { name: '마이도이 족장', type: 'infantry', troops: 950, attack: 74, defense: 72, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  theagenes: { name: '테아게네스', type: 'spear', troops: 1200, attack: 88, defense: 86, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thracianChief: { name: '트라케 족장', type: 'infantry', troops: 1200, attack: 86, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  syrmos: { name: '시르모스', type: 'infantry', troops: 1200, attack: 84, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  getaiChief: { name: '게타이 족장', type: 'cavalry', troops: 1200, attack: 86, defense: 76, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kleitosIllyrian: { name: '이리리아 왕 클레이토스', type: 'infantry', troops: 1200, attack: 84, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  glaukias: { name: '글라우키아스', type: 'cavalry', troops: 1200, attack: 86, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  phoinix: { name: '포이닉스', type: 'spear', troops: 1200, attack: 86, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  spithridates: { name: '스피트리다테스', type: 'cavalry', troops: 1200, attack: 88, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mithridates: { name: '미트리다테스', type: 'cavalry', troops: 1200, attack: 87, defense: 77, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  memnon: { name: '멤논', type: 'spear', troops: 1250, attack: 88, defense: 86, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  persianAdmiral: { name: '페르시아 함장', type: 'infantry', sea: 'quinquereme', troops: 1200, attack: 86, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ephialtes: { name: '에피알테스', type: 'infantry', troops: 1200, attack: 88, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pisidianChief: { name: '피시디아 족장', type: 'infantry', troops: 1200, attack: 86, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  darius: { name: '다리우스 3세', type: 'cavalry', troops: 1350, attack: 88, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  arabChief: { name: '아라비아인 족장', type: 'infantry', troops: 1200, attack: 84, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tyreCaptain: { name: '티로스 함장', type: 'infantry', sea: 'quinquereme', troops: 1200, attack: 86, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  azemilkos: { name: '아제밀코스', type: 'infantry', troops: 1200, attack: 86, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  batis: { name: '바티스', type: 'infantry', troops: 1200, attack: 87, defense: 86, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mazaios: { name: '마자이오스', type: 'cavalry', troops: 1200, attack: 87, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bessos: { name: '베소스', type: 'cavalry', troops: 1200, attack: 88, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  uxianChief: { name: '욱시오이 족장', type: 'archer', troops: 1200, attack: 84, defense: 76, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ariobarzanes: { name: '아리오바르자네스', type: 'infantry', troops: 1200, attack: 89, defense: 85, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  barsaentes: { name: '바르사엔테스', type: 'cavalry', troops: 1200, attack: 86, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  satibarzanes: { name: '사티바르자네스', type: 'cavalry', troops: 1200, attack: 88, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sogdianChief: { name: '키로폴리스 성주', type: 'infantry', troops: 1200, attack: 86, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  satrakes: { name: '사트라케스', type: 'horsearcher', troops: 1200, attack: 86, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aspasianChief: { name: '아스파시오이 족장', type: 'infantry', troops: 1200, attack: 87, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  massagaLord: { name: '마사가 성주', type: 'infantry', troops: 1200, attack: 87, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aornosLord: { name: '아오르노스 수장', type: 'archer', troops: 1200, attack: 86, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  porusSon: { name: '포로스의 아들', type: 'cavalry', troops: 1200, attack: 87, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kathaianChief: { name: '카타이오이 족장', type: 'infantry', troops: 1200, attack: 87, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  malliChief: { name: '말로이 족장', type: 'infantry', troops: 1200, attack: 87, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kossaianChief: { name: '코사이오이 족장', type: 'infantry', troops: 1200, attack: 87, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 카이사르 편
  caesar: { name: '카이사르', type: 'infantry', troops: 1080, attack: 84, defense: 80, intellect: 88, tactics: { confuse: 1, heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 3 } },
  thermus: { name: '테르무스', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lucullus: { name: '루쿨루스', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  vatia: { name: '세르빌리우스 바티아', type: 'infantry', troops: 1050, attack: 82, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  oppius: { name: '오피우스', type: 'strategist', troops: 720, attack: 50, defense: 57, intellect: 92, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  antistius: { name: '안티스티우스', type: 'healer', troops: 900, attack: 58, defense: 74, intellect: 82, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  epikrates: { name: '에피크라테스', type: 'archer', troops: 850, attack: 81, defense: 66, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  balbus: { name: '발부스', type: 'strategist', troops: 720, attack: 50, defense: 57, intellect: 93, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  masintha: { name: '마신타', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mamurra: { name: '마무라', type: 'archer', troops: 850, attack: 81, defense: 66, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  labienus: { name: '라비에누스', type: 'cavalry', troops: 900, attack: 85, defense: 72, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  crassusYoung: { name: '젊은 크라수스', type: 'cavalry', troops: 900, attack: 84, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  galbaServius: { name: '세르비우스 갈바', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baculus: { name: '바쿨루스', type: 'infantry', troops: 1050, attack: 85, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  diviciacus: { name: '디비키아쿠스', type: 'healer', troops: 900, attack: 58, defense: 74, intellect: 82, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  cotta: { name: '코타', type: 'archer', troops: 850, attack: 81, defense: 66, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sabinus: { name: '사비누스', type: 'infantry', troops: 1050, attack: 82, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  procillus: { name: '프로킬루스', type: 'strategist', troops: 720, attack: 50, defense: 57, intellect: 90, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  decimus: { name: '데키무스 브루투스', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  trebonius: { name: '트레보니우스', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  volusenus: { name: '볼루세누스', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  commius: { name: '코미우스', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mandubracius: { name: '만두브라키우스', type: 'archer', troops: 850, attack: 81, defense: 66, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  ciceroQuintus: { name: '퀸투스 키케로', type: 'infantry', troops: 1050, attack: 82, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fabiusGaius: { name: '가이우스 파비우스', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  basilus: { name: '바실루스', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  antonius: { name: '안토니우스', type: 'cavalry', troops: 900, attack: 86, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sextius: { name: '섹스티우스', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caninius: { name: '카니니우스', type: 'archer', troops: 850, attack: 81, defense: 66, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hirtius: { name: '히르티우스', type: 'strategist', troops: 720, attack: 50, defense: 57, intellect: 92, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  curio: { name: '쿠리오', type: 'infantry', troops: 1050, attack: 84, defense: 74, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pollio: { name: '폴리오', type: 'strategist', troops: 720, attack: 50, defense: 57, intellect: 92, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  plancus: { name: '플란쿠스', type: 'archer', troops: 850, attack: 81, defense: 66, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  scaeva: { name: '스카이바', type: 'infantry', troops: 1050, attack: 82, defense: 84, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  crastinus: { name: '크라스티누스', type: 'infantry', troops: 1050, attack: 86, defense: 76, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sullaPublius: { name: '푸블리우스 술라', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  calvinus: { name: '도미티우스 칼비누스', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  neroTiberius: { name: '티베리우스 네로', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  euphranor: { name: '에우프라노르', type: 'archer', troops: 850, attack: 83, defense: 66, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  carfulenus: { name: '카르풀레누스', type: 'infantry', troops: 1050, attack: 84, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rufio: { name: '루피오', type: 'archer', troops: 850, attack: 81, defense: 66, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  apollodorus: { name: '아폴로도로스', type: 'strategist', troops: 720, attack: 50, defense: 57, intellect: 90, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  mithridatesPergamon: { name: '페르가몬의 미트리다테스', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  antipatrosIdumaea: { name: '이두매아의 안티파트로스', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  deiotarus: { name: '데이오타루스', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  saserna: { name: '사세르나', type: 'archer', troops: 850, attack: 81, defense: 66, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sallustius: { name: '살루스티우스', type: 'strategist', troops: 720, attack: 50, defense: 57, intellect: 92, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  scipioSallustio: { name: '스키피오 살루스티오', type: 'infantry', troops: 1050, attack: 80, defense: 76, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  maximus: { name: '파비우스 막시무스', type: 'infantry', troops: 1050, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pedius: { name: '페디우스', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bogud: { name: '보구드', type: 'cavalry', troops: 900, attack: 85, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mytilenean: { name: '미틸레네 장군', type: 'infantry', troops: 950, attack: 74, defense: 72, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pirateCaptain: { name: '해적 두목', type: 'infantry', sea: 'trireme', troops: 1000, attack: 78, defense: 74, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lusitanianChief: { name: '루시타니아 족장', type: 'infantry', troops: 1100, attack: 82, defense: 75, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tigurinus: { name: '티구리니 족장', type: 'infantry', troops: 1150, attack: 83, defense: 76, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  divico: { name: '디비코', type: 'infantry', troops: 1200, attack: 85, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ariovistus: { name: '아리오비스투스', type: 'cavalry', troops: 1250, attack: 88, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kingGalba: { name: '갈바 왕', type: 'infantry', troops: 1200, attack: 85, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  boduognatus: { name: '보두오그나투스', type: 'infantry', troops: 1250, attack: 89, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aduatucanChief: { name: '아두아투키 족장', type: 'infantry', troops: 1200, attack: 86, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  venetianCaptain: { name: '베네티 함장', type: 'infantry', sea: 'quinquereme', troops: 1200, attack: 85, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  usipeteChief: { name: '우시페테스 족장', type: 'cavalry', troops: 1200, attack: 86, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  britonChief: { name: '브리타니아 족장', type: 'cavalry', troops: 1200, attack: 85, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cassivellaunus: { name: '카시벨라우누스', type: 'cavalry', troops: 1200, attack: 87, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ambiorix: { name: '암비오릭스', type: 'cavalry', troops: 1200, attack: 88, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  biturigesLord: { name: '아바리쿰 수장', type: 'infantry', troops: 1200, attack: 86, defense: 85, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vercingetorix: { name: '베르킨게토릭스', type: 'cavalry', troops: 1250, attack: 89, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  teutomatus: { name: '테우토마투스', type: 'cavalry', troops: 1100, attack: 84, defense: 76, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cotus: { name: '코투스', type: 'cavalry', troops: 1200, attack: 86, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  eporedorix: { name: '에포레도릭스', type: 'infantry', troops: 1200, attack: 85, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cavarillus: { name: '카바릴루스', type: 'infantry', troops: 1100, attack: 84, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vercassivellaunus: { name: '베르카시벨라우누스', type: 'infantry', troops: 1250, attack: 89, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sedulius: { name: '세둘리우스', type: 'infantry', troops: 1150, attack: 85, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  correus: { name: '코레우스', type: 'cavalry', troops: 1200, attack: 89, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  uxellodunumLord: { name: '욱셀로두눔 수장', type: 'infantry', troops: 1200, attack: 86, defense: 85, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pompey: { name: '폼페이우스', type: 'infantry', sea: 'quinquereme', troops: 1250, attack: 87, defense: 86, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  afranius: { name: '아프라니우스', type: 'infantry', troops: 1200, attack: 85, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  petreius: { name: '페트레이우스', type: 'infantry', troops: 1200, attack: 87, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  androsthenes: { name: '안드로스테네스', type: 'infantry', troops: 1200, attack: 84, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ahenobarbus: { name: '도미티우스 아헤노바르부스', type: 'infantry', troops: 1200, attack: 85, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  scipioMetellus: { name: '메텔루스 스키피오', type: 'infantry', troops: 1200, attack: 85, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  achillas: { name: '아킬라스', type: 'cavalry', troops: 1200, attack: 87, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ganymedes: { name: '가니메데스', type: 'infantry', sea: 'quinquereme', troops: 1200, attack: 84, defense: 80, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ptolemyYoung: { name: '프톨레마이오스 13세', type: 'infantry', troops: 1150, attack: 80, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pharnaces: { name: '파르나케스', type: 'cavalry', troops: 1200, attack: 87, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  juba: { name: '유바', type: 'cavalry', troops: 1200, attack: 87, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  munatius: { name: '무나티우스', type: 'infantry', troops: 1200, attack: 86, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gnaeusYoung: { name: '젊은 폼페이우스', type: 'infantry', troops: 1250, attack: 88, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  varus: { name: '아티우스 바루스', type: 'infantry', troops: 1200, attack: 85, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 이성계 편. 이름은 『태조실록』 총서와 『고려사』를 따르고, 병과와 능력치는 각색이다. 이성계는 말을 달리며 활을 쏘았다는 기록에 따라 궁기병으로 했다.
  yiseonggye: { name: '이성계', type: 'horsearcher', troops: 950, attack: 82, defense: 73, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 47, attack: 3, defense: 3, intellect: 2 } },
  yijachun: { name: '이자춘', type: 'cavalry', troops: 950, attack: 80, defense: 76, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yiwongye: { name: '이원계', type: 'infantry', troops: 1050, attack: 81, defense: 77, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 쌍성에 살다가 유인우의 군대를 도왔다. (『고려사』 조돈전)
  jodon: { name: '조돈', type: 'spear', troops: 1000, attack: 78, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  joinbyeok: { name: '조인벽', type: 'cavalry', troops: 900, attack: 82, defense: 71, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yuinu: { name: '유인우', type: 'infantry', troops: 1000, attack: 74, defense: 74, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 문신으로 동북면 도순문사가 되어 이성계를 알아보았다.
  yidalchung: { name: '이달충', type: 'strategist', troops: 720, attack: 48, defense: 56, intellect: 91, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 나하추와의 싸움에서 이성계가 구한 환관. 치료사로 한 것은 각색이다.
  yiparasil: { name: '이파라실', type: 'healer', troops: 880, attack: 56, defense: 72, intellect: 68, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  jeonghwi: { name: '정휘', type: 'infantry', troops: 1050, attack: 78, defense: 78, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  anu: { name: '안우', type: 'cavalry', troops: 980, attack: 85, defense: 74, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yibangsil: { name: '이방실', type: 'infantry', troops: 1080, attack: 87, defense: 75, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gimdeukbae: { name: '김득배', type: 'strategist', troops: 740, attack: 50, defense: 57, intellect: 92, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  choiyeong: { name: '최영', type: 'infantry', troops: 1150, attack: 90, defense: 84, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hanbangsin: { name: '한방신', type: 'infantry', troops: 1050, attack: 78, defense: 77, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gimgwi: { name: '김귀', type: 'archer', troops: 880, attack: 80, defense: 69, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jeongmongju: { name: '정몽주', type: 'strategist', troops: 720, attack: 47, defense: 57, intellect: 97, tactics: { confuse: 3, heal: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  yiwongyeong: { name: '이원경', type: 'archer', troops: 900, attack: 83, defense: 69, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jiyongsu: { name: '지용수', type: 'archer', troops: 920, attack: 84, defense: 71, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yangbaegyeon: { name: '양백연', type: 'cavalry', troops: 930, attack: 85, defense: 71, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hongingye: { name: '홍인계', type: 'cavalry', troops: 900, attack: 83, defense: 70, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yihwa: { name: '이화', type: 'cavalry', troops: 900, attack: 82, defense: 72, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cheomyeong: { name: '처명', type: 'infantry', troops: 1100, attack: 88, defense: 77, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 원나라 장원 급제자 배주. 이성계가 옷과 말을 주어 데려왔고, 임금이 한복이라는 이름을 내렸다.
  hanbok: { name: '한복', type: 'strategist', troops: 700, attack: 45, defense: 56, intellect: 93, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  yijiran: { name: '이두란', type: 'horsearcher', troops: 890, attack: 86, defense: 68, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yibanggwa: { name: '이방과', type: 'cavalry', troops: 900, attack: 82, defense: 72, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  byeonanyeol: { name: '변안열', type: 'cavalry', troops: 940, attack: 85, defense: 73, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 해주 싸움에서 고기를 베어 술을 올린 승려. 치료사로 한 것은 각색이다.
  sinjo: { name: '신조', type: 'healer', troops: 900, attack: 58, defense: 74, intellect: 78, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  ryumansu: { name: '류만수', type: 'cavalry', troops: 900, attack: 79, defense: 69, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baegeukryeom: { name: '배극렴', type: 'infantry', troops: 1060, attack: 81, defense: 78, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yidaejung: { name: '이대중', type: 'spear', troops: 1010, attack: 83, defense: 75, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gimsahun: { name: '김사훈', type: 'infantry', troops: 1050, attack: 84, defense: 73, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hwanghuiseok: { name: '황희석', type: 'archer', troops: 890, attack: 81, defense: 70, intellect: 52, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  joyeonggyu: { name: '조영규', type: 'infantry', troops: 1080, attack: 88, defense: 73, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  goyeo: { name: '고여', type: 'archer', troops: 880, attack: 82, defense: 69, intellect: 52, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  anjonggeom: { name: '안종검', type: 'spear', troops: 1000, attack: 82, defense: 76, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  simdeokbu: { name: '심덕부', type: 'infantry', troops: 1080, attack: 84, defense: 79, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jominsu: { name: '조민수', type: 'infantry', troops: 1080, attack: 80, defense: 79, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nameun: { name: '남은', type: 'strategist', troops: 730, attack: 52, defense: 58, intellect: 90, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 맞서 싸운 사람들
  jososaeng: { name: '조소생', type: 'infantry', troops: 1050, attack: 76, defense: 74, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  takdogyeong: { name: '탁도경', type: 'archer', troops: 950, attack: 76, defense: 70, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  bakui: { name: '박의', type: 'cavalry', troops: 1050, attack: 80, defense: 74, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 홍건적의 장수들. 왕원수는 성만 전한다.
  wangwonsu: { name: '왕원수', type: 'infantry', troops: 1100, attack: 82, defense: 76, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  saryu: { name: '사유', type: 'infantry', troops: 1150, attack: 85, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gwanseonsaeng: { name: '관선생', type: 'cavalry', troops: 1100, attack: 84, defense: 77, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  padurban: { name: '파두반', type: 'spear', troops: 1100, attack: 82, defense: 79, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nayeon: { name: '나연첩목아', type: 'cavalry', troops: 1050, attack: 83, defense: 74, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baeganbohwa: { name: '백안보하', type: 'horsearcher', troops: 980, attack: 82, defense: 71, intellect: 52, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  nagachu: { name: '나하추', type: 'cavalry', troops: 1200, attack: 88, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 이름이 전하지 않고 모습만 적힌 적장들
  redplume: { name: '붉은 꼬리털의 장수', type: 'cavalry', troops: 1200, attack: 93, defense: 77, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  silverOne: { name: '은빛 갑옷의 장수', type: 'cavalry', troops: 1100, attack: 87, defense: 80, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maskOne: { name: '턱까지 가린 장수', type: 'spear', troops: 1150, attack: 86, defense: 88, intellect: 48, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  choiyu: { name: '최유', type: 'cavalry', troops: 1150, attack: 82, defense: 76, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  samseon: { name: '삼선', type: 'cavalry', troops: 1150, attack: 88, defense: 76, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  samgae: { name: '삼개', type: 'horsearcher', troops: 1050, attack: 86, defense: 72, intellect: 48, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jomu: { name: '조무', type: 'cavalry', troops: 1150, attack: 90, defense: 76, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  goanwi: { name: '고안위', type: 'infantry', troops: 1150, attack: 82, defense: 82, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gimbaegan: { name: '김백안', type: 'infantry', troops: 1150, attack: 83, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  giseinti: { name: '기새인첩목아', type: 'cavalry', troops: 1100, attack: 83, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jirisanCaptain: { name: '지리산의 왜장', type: 'infantry', troops: 1150, attack: 86, defense: 77, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  haejuChief: { name: '해주의 왜장', type: 'infantry', troops: 1150, attack: 86, defense: 79, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  haepungChief: { name: '해풍의 왜장', type: 'cavalry', troops: 1150, attack: 87, defense: 77, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ungbongSpearman: { name: '창 든 왜장', type: 'spear', troops: 1200, attack: 88, defense: 80, intellect: 48, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ajibaldo: { name: '아기발도', type: 'cavalry', troops: 1200, attack: 95, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hobaldo: { name: '호발도', type: 'cavalry', troops: 1200, attack: 91, defense: 88, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  togdongChief: { name: '토아동의 왜장', type: 'infantry', troops: 1200, attack: 87, defense: 80, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jeongseungga: { name: '정승가', type: 'cavalry', troops: 1100, attack: 84, defense: 77, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ansu: { name: '안소', type: 'infantry', troops: 1100, attack: 82, defense: 76, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 조조 편
  caocao: { name: '조조', type: 'cavalry', troops: 950, attack: 80, defense: 74, intellect: 93, tactics: { confuse: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 3 } },
  xiahoudun: { name: '하후돈', type: 'cavalry', troops: 950, attack: 84, defense: 74, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiahouyuan: { name: '하후연', type: 'cavalry', troops: 900, attack: 87, defense: 70, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  caoren: { name: '조인', type: 'infantry', troops: 1050, attack: 82, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caohong: { name: '조홍', type: 'infantry', troops: 1000, attack: 80, defense: 79, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caochun: { name: '조순', type: 'cavalry', troops: 900, attack: 82, defense: 73, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yuejin: { name: '악진', type: 'infantry', troops: 950, attack: 85, defense: 75, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lidian: { name: '이전', type: 'archer', troops: 850, attack: 78, defense: 70, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yujin: { name: '우금', type: 'infantry', troops: 1050, attack: 80, defense: 84, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dianwei: { name: '전위', type: 'infantry', troops: 1050, attack: 92, defense: 80, intellect: 36, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  xuchu: { name: '허저', type: 'infantry', troops: 1100, attack: 92, defense: 80, intellect: 40, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  zhangliao: { name: '장료', type: 'cavalry', troops: 950, attack: 90, defense: 74, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xuhuang: { name: '서황', type: 'infantry', troops: 1050, attack: 86, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhanghe: { name: '장합', type: 'cavalry', troops: 950, attack: 86, defense: 76, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baoxin: { name: '포신', type: 'infantry', troops: 1000, attack: 77, defense: 74, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  weizi: { name: '위자', type: 'infantry', troops: 1000, attack: 76, defense: 76, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huangfusong: { name: '황보숭', type: 'spear', troops: 1000, attack: 80, defense: 80, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhujun: { name: '주준', type: 'archer', troops: 850, attack: 78, defense: 70, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  renjun: { name: '임준', type: 'healer', troops: 900, attack: 58, defense: 72, intellect: 74, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  huatuo: { name: '화타', type: 'healer', troops: 850, attack: 50, defense: 68, intellect: 88, tactics: { heal: 5 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 3 } },
  wupu: { name: '오보', type: 'healer', troops: 880, attack: 55, defense: 70, intellect: 78, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  xunyou: { name: '순유', type: 'strategist', troops: 700, attack: 50, defense: 56, intellect: 95, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  guojia: { name: '곽가', type: 'strategist', troops: 650, attack: 48, defense: 50, intellect: 98, tactics: { fire: 3, confuse: 3 }, growth: { troops: 34, attack: 2, defense: 2, intellect: 4 } },
  chengyu: { name: '정욱', type: 'strategist', troops: 750, attack: 56, defense: 60, intellect: 90, tactics: { fire: 3, confuse: 2 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 4 } },
  jiaxu: { name: '가후', type: 'strategist', troops: 700, attack: 48, defense: 56, intellect: 97, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  caoang: { name: '조앙', type: 'cavalry', troops: 850, attack: 76, defense: 70, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shihuan: { name: '사환', type: 'cavalry', troops: 880, attack: 80, defense: 70, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  manchong: { name: '만총', type: 'archer', troops: 850, attack: 76, defense: 74, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 2 } },
  litong: { name: '이통', type: 'spear', troops: 1000, attack: 82, defense: 78, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangxiu: { name: '장수', type: 'cavalry', troops: 950, attack: 85, defense: 74, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tianchou: { name: '전주', type: 'archer', troops: 850, attack: 76, defense: 70, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 2 } },
  wenpin: { name: '문빙', type: 'archer', troops: 900, attack: 80, defense: 78, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 3, intellect: 1 } },
  caoxiu: { name: '조휴', type: 'cavalry', troops: 900, attack: 82, defense: 72, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pangde: { name: '방덕', type: 'horsearcher', troops: 950, attack: 90, defense: 74, intellect: 56, tactics: {}, growth: { troops: 47, attack: 4, defense: 2, intellect: 1 } },
  bocai: { name: '파재', type: 'infantry', troops: 1150, attack: 78, defense: 76, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  qingzhouChief: { name: '청주 황건 두령', type: 'infantry', troops: 1200, attack: 82, defense: 78, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  qingzhouPriest: { name: '태평도 술사', type: 'strategist', troops: 900, attack: 52, defense: 60, intellect: 84, tactics: { fire: 3, confuse: 2 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 4 } },
  liupi: { name: '유벽', type: 'infantry', troops: 1100, attack: 79, defense: 76, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huangshao: { name: '황소', type: 'spear', troops: 1100, attack: 80, defense: 78, intellect: 48, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  heyi: { name: '하의', type: 'cavalry', troops: 1050, attack: 80, defense: 74, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xurong: { name: '서영', type: 'cavalry', troops: 1200, attack: 86, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yangfeng: { name: '양봉', type: 'cavalry', troops: 1150, attack: 82, defense: 76, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hanxian: { name: '한섬', type: 'cavalry', troops: 1100, attack: 80, defense: 74, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mutineer: { name: '반란병 우두머리', type: 'infantry', troops: 1000, attack: 78, defense: 70, intellect: 45, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bairao: { name: '백요', type: 'cavalry', troops: 1050, attack: 79, defense: 73, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yudu: { name: '우독', type: 'spear', troops: 1100, attack: 80, defense: 78, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  suigu: { name: '휴고', type: 'cavalry', troops: 1100, attack: 82, defense: 76, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yufuluo: { name: '어부라', type: 'horsearcher', troops: 1050, attack: 83, defense: 74, intellect: 56, tactics: {}, growth: { troops: 47, attack: 3, defense: 2, intellect: 1 } },
  liuxiang: { name: '유상', type: 'infantry', troops: 1100, attack: 79, defense: 76, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuanshu: { name: '원술', type: 'cavalry', troops: 1150, attack: 74, defense: 76, intellect: 66, tactics: { confuse: 1 }, growth: { troops: 50, attack: 3, defense: 3, intellect: 2 } },
  taoqian: { name: '도겸', type: 'strategist', troops: 950, attack: 56, defense: 70, intellect: 80, tactics: { fire: 2, confuse: 2 }, growth: { troops: 38, attack: 2, defense: 3, intellect: 3 } },
  caobao: { name: '조표', type: 'infantry', troops: 1100, attack: 78, defense: 76, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  qiaorui: { name: '교유', type: 'cavalry', troops: 1150, attack: 82, defense: 76, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lifengShu: { name: '이풍', type: 'infantry', troops: 1100, attack: 79, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lianggang: { name: '양강', type: 'spear', troops: 1100, attack: 79, defense: 78, intellect: 48, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yuejiu: { name: '악취', type: 'archer', troops: 1000, attack: 80, defense: 70, intellect: 50, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hucheer: { name: '호거아', type: 'infantry', troops: 1100, attack: 88, defense: 76, intellect: 42, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dengji: { name: '등제', type: 'infantry', troops: 1150, attack: 80, defense: 80, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lvbu: { name: '여포', type: 'cavalry', troops: 1300, attack: 98, defense: 80, intellect: 46, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  gaoshun: { name: '고순', type: 'infantry', troops: 1150, attack: 88, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chengong: { name: '진궁', type: 'strategist', troops: 900, attack: 54, defense: 64, intellect: 93, tactics: { fire: 3, confuse: 2 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 4 } },
  chenglian: { name: '성렴', type: 'cavalry', troops: 1100, attack: 85, defense: 74, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xuelan: { name: '설란', type: 'infantry', troops: 1100, attack: 80, defense: 78, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lifengLu: { name: '이봉', type: 'spear', troops: 1100, attack: 80, defense: 78, intellect: 48, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangchao: { name: '장초', type: 'infantry', troops: 1100, attack: 76, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  houxie: { name: '후해', type: 'infantry', troops: 1100, attack: 77, defense: 78, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuanshao: { name: '원소', type: 'cavalry', troops: 1200, attack: 78, defense: 78, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 2 } },
  yanliang: { name: '안량', type: 'cavalry', troops: 1200, attack: 94, defense: 78, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wenchou: { name: '문추', type: 'cavalry', troops: 1200, attack: 94, defense: 77, intellect: 42, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chunyuqiong: { name: '순우경', type: 'infantry', troops: 1200, attack: 82, defense: 80, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  suiyuanjin: { name: '수원진', type: 'spear', troops: 1100, attack: 81, defense: 78, intellect: 46, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hanjuzi: { name: '한거자', type: 'cavalry', troops: 1050, attack: 82, defense: 72, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaolan: { name: '고람', type: 'infantry', troops: 1150, attack: 85, defense: 80, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuantan: { name: '원담', type: 'cavalry', troops: 1150, attack: 82, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yuanshang: { name: '원상', type: 'cavalry', troops: 1150, attack: 83, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  guotu: { name: '곽도', type: 'strategist', troops: 900, attack: 52, defense: 60, intellect: 84, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  shenpei: { name: '심배', type: 'archer', troops: 1050, attack: 82, defense: 80, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 3, intellect: 1 } },
  mayan: { name: '마연', type: 'infantry', troops: 1100, attack: 81, defense: 78, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yinkai: { name: '윤해', type: 'cavalry', troops: 1100, attack: 81, defense: 75, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huguanCaptain: { name: '호관의 수비장', type: 'infantry', troops: 1200, attack: 82, defense: 82, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhaodu: { name: '조독', type: 'cavalry', troops: 1100, attack: 81, defense: 75, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huonu: { name: '곽노', type: 'infantry', troops: 1100, attack: 81, defense: 77, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jiangyiqu: { name: '장의거', type: 'spear', troops: 1100, attack: 80, defense: 78, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liubei: { name: '유비', type: 'infantry', troops: 1050, attack: 78, defense: 78, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 2 } },
  guanyu: { name: '관우', type: 'cavalry', troops: 1100, attack: 96, defense: 80, intellect: 72, tactics: {}, growth: { troops: 52, attack: 4, defense: 3, intellect: 1 } },
  zhangfei: { name: '장비', type: 'cavalry', troops: 1100, attack: 96, defense: 76, intellect: 44, tactics: {}, growth: { troops: 52, attack: 4, defense: 2, intellect: 1 } },
  zhaoyun: { name: '조운', type: 'cavalry', troops: 1050, attack: 93, defense: 80, intellect: 72, tactics: {}, growth: { troops: 52, attack: 4, defense: 3, intellect: 1 } },
  xiahoubo: { name: '하후박', type: 'infantry', troops: 1050, attack: 79, defense: 76, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huangzhong: { name: '황충', type: 'archer', troops: 1050, attack: 93, defense: 74, intellect: 58, tactics: {}, growth: { troops: 47, attack: 4, defense: 2, intellect: 1 } },
  fazheng: { name: '법정', type: 'strategist', troops: 850, attack: 50, defense: 58, intellect: 95, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  zhouyu: { name: '주유', type: 'archer', troops: 1050, attack: 84, defense: 76, intellect: 96, tactics: { fire: 2 }, growth: { troops: 45, attack: 3, defense: 3, intellect: 3 } },
  huanggai: { name: '황개', type: 'infantry', troops: 1100, attack: 85, defense: 80, intellect: 66, tactics: { fire: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ganning: { name: '감녕', type: 'cavalry', troops: 1100, attack: 92, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sunquan: { name: '손권', type: 'horsearcher', troops: 1100, attack: 80, defense: 78, intellect: 82, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 2 } },
  gongsunyang: { name: '공손양', type: 'infantry', troops: 1150, attack: 80, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhoutai: { name: '주태', type: 'infantry', troops: 1150, attack: 90, defense: 84, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tadun: { name: '답돈', type: 'horsearcher', troops: 1200, attack: 88, defense: 76, intellect: 54, tactics: {}, growth: { troops: 47, attack: 4, defense: 2, intellect: 1 } },
  louban: { name: '누반', type: 'cavalry', troops: 1100, attack: 82, defense: 72, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  machao: { name: '마초', type: 'cavalry', troops: 1200, attack: 96, defense: 78, intellect: 48, tactics: {}, growth: { troops: 52, attack: 4, defense: 2, intellect: 1 } },
  hansui: { name: '한수', type: 'horsearcher', troops: 1100, attack: 80, defense: 76, intellect: 76, tactics: {}, growth: { troops: 47, attack: 3, defense: 2, intellect: 2 } },
  chengyi: { name: '성의', type: 'cavalry', troops: 1100, attack: 82, defense: 74, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  likan: { name: '이감', type: 'infantry', troops: 1100, attack: 82, defense: 76, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yangqiu: { name: '양추', type: 'spear', troops: 1100, attack: 80, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  doumao: { name: '두무', type: 'infantry', troops: 1200, attack: 84, defense: 80, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhangwei: { name: '장위', type: 'infantry', troops: 1200, attack: 82, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yangang: { name: '양앙', type: 'spear', troops: 1150, attack: 82, defense: 80, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yangren: { name: '양임', type: 'archer', troops: 1050, attack: 83, defense: 74, intellect: 52, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 나폴레옹 편
  napoleon: { name: '나폴레옹', type: 'cannon', troops: 880, attack: 84, defense: 74, intellect: 95, tactics: { confuse: 2 }, growth: { troops: 50, attack: 3, defense: 3, intellect: 3 } },
  junot: { name: '쥐노', type: 'musket', troops: 855, attack: 80, defense: 72, intellect: 56, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  marmont: { name: '마르몽', type: 'cannon', troops: 725, attack: 82, defense: 66, intellect: 72, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  muiron: { name: '뮈롱', type: 'cannon', troops: 750, attack: 80, defense: 68, intellect: 64, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  dugommier: { name: '뒤고미에', type: 'infantry', troops: 1000, attack: 78, defense: 78, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  victor: { name: '빅토르', type: 'infantry', troops: 1000, attack: 82, defense: 76, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  massena: { name: '마세나', type: 'infantry', troops: 1025, attack: 88, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  suchet: { name: '쉬셰', type: 'musket', troops: 880, attack: 82, defense: 76, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  cervoni: { name: '세르보니', type: 'infantry', troops: 1000, attack: 79, defense: 76, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  desgenettes: { name: '데주네트', type: 'healer', troops: 830, attack: 52, defense: 70, intellect: 80, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  murat: { name: '뮈라', type: 'cavalry', troops: 875, attack: 92, defense: 72, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  augereau: { name: '오주로', type: 'infantry', troops: 1000, attack: 84, defense: 76, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  serurier: { name: '세뤼리에', type: 'infantry', troops: 1025, attack: 78, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  laharpe: { name: '라아르프', type: 'infantry', troops: 1000, attack: 82, defense: 76, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  joubert: { name: '주베르', type: 'musket', troops: 855, attack: 84, defense: 74, intellect: 70, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  lannes: { name: '란', type: 'infantry', troops: 1025, attack: 91, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  berthier: { name: '베르티에', type: 'strategist', troops: 620, attack: 50, defense: 60, intellect: 92, tactics: { fire: 2, confuse: 3 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 3 } },
  rampon: { name: '랑퐁', type: 'infantry', troops: 1050, attack: 78, defense: 86, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kilmaine: { name: '킬멘', type: 'cavalry', troops: 875, attack: 80, defense: 72, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bessieres: { name: '베시에르', type: 'cavalry', troops: 900, attack: 84, defense: 78, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  duroc: { name: '뒤로크', type: 'musket', troops: 880, attack: 78, defense: 76, intellect: 72, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  sulkowski: { name: '술코프스키', type: 'cavalry', troops: 850, attack: 82, defense: 70, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kleber: { name: '클레베르', type: 'infantry', troops: 1025, attack: 88, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  desaix: { name: '드제', type: 'musket', troops: 880, attack: 87, defense: 78, intellect: 80, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  bon: { name: '봉', type: 'infantry', troops: 1000, attack: 80, defense: 77, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  reynier: { name: '레니에', type: 'infantry', troops: 1000, attack: 79, defense: 78, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caffarelli: { name: '카파렐리', type: 'strategist', troops: 620, attack: 54, defense: 62, intellect: 90, tactics: { fire: 3, confuse: 2 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 3 } },
  larrey: { name: '라레', type: 'healer', troops: 855, attack: 54, defense: 72, intellect: 84, tactics: { heal: 5 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  lasalle: { name: '라살', type: 'cavalry', troops: 850, attack: 90, defense: 70, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  davout: { name: '다부', type: 'infantry', troops: 1075, attack: 88, defense: 88, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  eugene: { name: '외젠', type: 'cavalry', troops: 875, attack: 80, defense: 74, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rapp: { name: '라프', type: 'cavalry', troops: 875, attack: 84, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kellermann: { name: '켈레르만', type: 'cavalry', troops: 850, attack: 88, defense: 70, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  soult: { name: '술트', type: 'infantry', troops: 1025, attack: 85, defense: 82, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ney: { name: '미셸 네', type: 'infantry', troops: 1025, attack: 93, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bernadotte: { name: '베르나도트', type: 'infantry', troops: 1000, attack: 82, defense: 78, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mortier: { name: '모르티에', type: 'musket', troops: 880, attack: 82, defense: 78, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  oudinot: { name: '우디노', type: 'infantry', troops: 1000, attack: 86, defense: 78, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  percy: { name: '페르시', type: 'healer', troops: 855, attack: 52, defense: 72, intellect: 82, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  vandamme: { name: '방담', type: 'infantry', troops: 1000, attack: 84, defense: 77, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sainthilaire: { name: '생틸레르', type: 'musket', troops: 880, attack: 86, defense: 77, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  lefebvre: { name: '르페브르', type: 'infantry', troops: 1000, attack: 83, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  senarmont: { name: '세나르몽', type: 'cannon', troops: 725, attack: 88, defense: 66, intellect: 70, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  friant: { name: '프리앙', type: 'musket', troops: 905, attack: 84, defense: 80, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  grouchy: { name: '그루시', type: 'cavalry', troops: 875, attack: 82, defense: 74, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kozietulski: { name: '코지에툴스키', type: 'cavalry', troops: 850, attack: 86, defense: 68, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mouton: { name: '무통', type: 'infantry', troops: 1000, attack: 86, defense: 79, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  macdonald: { name: '막도날', type: 'infantry', troops: 1025, attack: 83, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nansouty: { name: '낭수티', type: 'cavalry', troops: 900, attack: 85, defense: 77, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bertrand: { name: '베르트랑', type: 'strategist', troops: 645, attack: 56, defense: 64, intellect: 88, tactics: { fire: 2, confuse: 2 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 3 } },
  drouot: { name: '드루오', type: 'cannon', troops: 775, attack: 87, defense: 72, intellect: 78, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  poniatowski: { name: '포니아토프스키', type: 'cavalry', troops: 875, attack: 85, defense: 75, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lariboisiere: { name: '라리부아지에르', type: 'cannon', troops: 750, attack: 82, defense: 70, intellect: 74, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  eble: { name: '에블레', type: 'strategist', troops: 670, attack: 58, defense: 68, intellect: 86, tactics: { fire: 3, confuse: 1 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 3 } },
  morand: { name: '모랑', type: 'infantry', troops: 1025, attack: 84, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lauriston: { name: '로리스통', type: 'cannon', troops: 750, attack: 80, defense: 70, intellect: 74, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  gerard: { name: '제라르', type: 'infantry', troops: 1000, attack: 85, defense: 79, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gourgaud: { name: '구르고', type: 'cannon', troops: 725, attack: 80, defense: 66, intellect: 72, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  cambronne: { name: '캉브론', type: 'infantry', troops: 1050, attack: 87, defense: 85, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  reille: { name: '레유', type: 'infantry', troops: 1000, attack: 81, defense: 77, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  erlon: { name: '데를롱', type: 'infantry', troops: 1000, attack: 80, defense: 78, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ohara: { name: '오하라', type: 'infantry', troops: 1130, attack: 80, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dundas: { name: '던다스', type: 'musket', troops: 1010, attack: 80, defense: 78, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  sidneysmith: { name: '시드니 스미스', type: 'cannon', troops: 905, attack: 82, defense: 72, intellect: 82, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  gravina: { name: '그라비나', type: 'infantry', troops: 1130, attack: 78, defense: 78, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  danican: { name: '다니캉', type: 'infantry', troops: 1105, attack: 76, defense: 72, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lafond: { name: '라퐁', type: 'musket', troops: 985, attack: 80, defense: 74, intellect: 52, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  argenteau: { name: '아르장토', type: 'infantry', troops: 1130, attack: 78, defense: 78, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  provera: { name: '프로베라', type: 'infantry', troops: 1155, attack: 78, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  delcarretto: { name: '델카레토', type: 'musket', troops: 1035, attack: 80, defense: 82, intellect: 54, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  wukassowich: { name: '부카소비치', type: 'musket', troops: 1010, attack: 82, defense: 78, intellect: 68, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  colli: { name: '콜리', type: 'infantry', troops: 1155, attack: 80, defense: 80, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  beaulieu: { name: '볼리외', type: 'infantry', troops: 1155, attack: 80, defense: 80, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liptay: { name: '립타이', type: 'infantry', troops: 1130, attack: 80, defense: 77, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sebottendorf: { name: '제보텐도르프', type: 'infantry', troops: 1155, attack: 79, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pavianLeader: { name: '파비아 봉기 우두머리', type: 'infantry', troops: 1080, attack: 78, defense: 70, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wurmser: { name: '부름저', type: 'cavalry', troops: 1030, attack: 82, defense: 78, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  quasdanovich: { name: '콰스다노비치', type: 'infantry', troops: 1130, attack: 81, defense: 77, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  davidovich: { name: '다비도비치', type: 'infantry', troops: 1130, attack: 80, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  meszaros: { name: '메사로시', type: 'cavalry', troops: 1005, attack: 82, defense: 74, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  alvinczi: { name: '알빈치', type: 'infantry', troops: 1155, attack: 82, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hohenzollern: { name: '호엔촐레른', type: 'cavalry', troops: 1030, attack: 82, defense: 76, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lusignan: { name: '뤼지냥', type: 'musket', troops: 1010, attack: 80, defense: 76, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  bayalitsch: { name: '바얄리치', type: 'infantry', troops: 1130, attack: 80, defense: 77, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  charles: { name: '카를 대공', type: 'cavalry', troops: 1080, attack: 86, defense: 84, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  koraim: { name: '코라임', type: 'musket', troops: 985, attack: 76, defense: 74, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  muradbey: { name: '무라드 베이', type: 'cavalry', troops: 1005, attack: 92, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ibrahimbey: { name: '이브라힘 베이', type: 'cavalry', troops: 1005, attack: 86, defense: 74, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cairoLeader: { name: '카이로 봉기 우두머리', type: 'infantry', troops: 1105, attack: 78, defense: 72, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  arishCommander: { name: '엘아리시 수비대장', type: 'infantry', troops: 1155, attack: 78, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jaffaCommander: { name: '야파 수비대장', type: 'musket', troops: 1010, attack: 80, defense: 78, intellect: 54, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  jezzar: { name: '제자르 파샤', type: 'infantry', troops: 1155, attack: 82, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  phelippeaux: { name: '필리포', type: 'cannon', troops: 930, attack: 84, defense: 76, intellect: 88, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  abdullahPasha: { name: '압둘라 파샤', type: 'cavalry', troops: 1005, attack: 82, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mustafaPasha: { name: '무스타파 파샤', type: 'infantry', troops: 1130, attack: 82, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bernkopf: { name: '베른코프', type: 'cannon', troops: 955, attack: 80, defense: 82, intellect: 64, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  ott: { name: '오트', type: 'infantry', troops: 1130, attack: 82, defense: 77, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  melas: { name: '멜라스', type: 'cavalry', troops: 1055, attack: 80, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zach: { name: '자흐', type: 'strategist', troops: 800, attack: 56, defense: 68, intellect: 84, tactics: { fire: 2, confuse: 2 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 3 } },
  elsnitz: { name: '엘스니츠', type: 'cavalry', troops: 1005, attack: 82, defense: 75, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  haddick: { name: '하디크', type: 'infantry', troops: 1130, attack: 82, defense: 78, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mack: { name: '마크', type: 'strategist', troops: 775, attack: 52, defense: 66, intellect: 72, tactics: { fire: 2, confuse: 1 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 3 } },
  riesch: { name: '리슈', type: 'infantry', troops: 1130, attack: 80, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kutuzov: { name: '쿠투조프', type: 'infantry', troops: 1180, attack: 80, defense: 84, intellect: 88, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bagration: { name: '바그라티온', type: 'musket', troops: 1035, attack: 91, defense: 82, intellect: 72, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  dokhturov: { name: '도흐투로프', type: 'infantry', troops: 1155, attack: 84, defense: 83, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  constantine: { name: '콘스탄틴 대공', type: 'cavalry', troops: 1005, attack: 83, defense: 74, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liechtenstein: { name: '리히텐슈타인', type: 'cavalry', troops: 1030, attack: 86, defense: 77, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kollowrat: { name: '콜로브라트', type: 'infantry', troops: 1155, attack: 80, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  miloradovich: { name: '밀로라도비치', type: 'infantry', troops: 1155, attack: 87, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  weyrother: { name: '바이로터', type: 'strategist', troops: 750, attack: 48, defense: 60, intellect: 80, tactics: { fire: 2, confuse: 2 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 3 } },
  langeron: { name: '랑제롱', type: 'infantry', troops: 1130, attack: 81, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hohenlohe: { name: '호엔로에', type: 'infantry', troops: 1130, attack: 81, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tauentzien: { name: '타우엔친', type: 'musket', troops: 1010, attack: 80, defense: 78, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  ruchel: { name: '뤼헬', type: 'infantry', troops: 1130, attack: 83, defense: 77, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  grawert: { name: '그라베르트', type: 'infantry', troops: 1130, attack: 80, defense: 79, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ostermann: { name: '오스테르만', type: 'infantry', troops: 1155, attack: 83, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bennigsen: { name: '베니히센', type: 'cavalry', troops: 1055, attack: 82, defense: 81, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  barclay: { name: '바르클라이', type: 'infantry', troops: 1180, attack: 83, defense: 85, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tuchkov: { name: '투치코프', type: 'infantry', troops: 1155, attack: 81, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lestocq: { name: '레스토크', type: 'cavalry', troops: 1030, attack: 83, defense: 79, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sacken: { name: '자켄', type: 'infantry', troops: 1130, attack: 83, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gorchakov: { name: '고르차코프', type: 'infantry', troops: 1130, attack: 82, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  platov: { name: '플라토프', type: 'cavalry', troops: 1005, attack: 88, defense: 74, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  uvarov: { name: '우바로프', type: 'cavalry', troops: 1030, attack: 83, defense: 76, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sanjuan: { name: '산후안', type: 'cannon', troops: 905, attack: 80, defense: 74, intellect: 60, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  morla: { name: '모를라', type: 'infantry', troops: 1130, attack: 77, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hiller: { name: '힐러', type: 'infantry', troops: 1155, attack: 83, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rosenberg: { name: '로젠베르크', type: 'infantry', troops: 1155, attack: 82, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thierry: { name: '티에리', type: 'musket', troops: 985, attack: 80, defense: 74, intellect: 52, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  bellegarde: { name: '벨가르드', type: 'infantry', troops: 1155, attack: 82, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  klenau: { name: '클레나우', type: 'cavalry', troops: 1030, attack: 82, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nordmann: { name: '노르트만', type: 'musket', troops: 1010, attack: 84, defense: 78, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  reuss: { name: '로이스', type: 'musket', troops: 1010, attack: 82, defense: 79, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  raevsky: { name: '라옙스키', type: 'infantry', troops: 1155, attack: 87, defense: 83, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  neverovsky: { name: '네베롭스키', type: 'infantry', troops: 1155, attack: 84, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kutaisov: { name: '쿠타이소프', type: 'cannon', troops: 880, attack: 86, defense: 70, intellect: 64, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  golitsyn: { name: '골리친', type: 'cavalry', troops: 1030, attack: 84, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chichagov: { name: '치차고프', type: 'infantry', troops: 1130, attack: 78, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wittgenstein: { name: '비트겐슈타인', type: 'infantry', troops: 1130, attack: 83, defense: 79, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chaplits: { name: '차플리츠', type: 'musket', troops: 1010, attack: 83, defense: 78, intellect: 58, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  blucher: { name: '블뤼허', type: 'cavalry', troops: 1030, attack: 90, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gneisenau: { name: '그나이제나우', type: 'strategist', troops: 800, attack: 54, defense: 70, intellect: 92, tactics: { fire: 3, confuse: 2 }, growth: { troops: 36, attack: 2, defense: 2, intellect: 3 } },
  yorck: { name: '요르크', type: 'musket', troops: 1035, attack: 87, defense: 81, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  kleist: { name: '클라이스트', type: 'infantry', troops: 1155, attack: 84, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wurttembergEugen: { name: '뷔르템베르크의 오이겐', type: 'infantry', troops: 1155, attack: 85, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  schwarzenberg: { name: '슈바르첸베르크', type: 'cavalry', troops: 1055, attack: 81, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  merveldt: { name: '메르펠트', type: 'infantry', troops: 1130, attack: 80, defense: 77, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gyulay: { name: '규라이', type: 'infantry', troops: 1155, attack: 82, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bianchi: { name: '비안키', type: 'infantry', troops: 1130, attack: 83, defense: 79, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wrede: { name: '브레데', type: 'infantry', troops: 1130, attack: 84, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pahlen: { name: '팔렌', type: 'cavalry', troops: 1030, attack: 84, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  olsufiev: { name: '올수피예프', type: 'infantry', troops: 1130, attack: 80, defense: 78, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wurttemberg: { name: '뷔르템베르크 왕세자', type: 'infantry', troops: 1130, attack: 84, defense: 79, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vorontsov: { name: '보론초프', type: 'musket', troops: 1060, attack: 87, defense: 84, intellect: 72, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  winzingerode: { name: '빈칭게로데', type: 'cavalry', troops: 1030, attack: 82, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  stpriest: { name: '생프리에스트', type: 'infantry', troops: 1130, attack: 83, defense: 77, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chernyshev: { name: '체르니쇼프', type: 'cavalry', troops: 1005, attack: 85, defense: 74, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bulow: { name: '뷜로', type: 'infantry', troops: 1155, attack: 86, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zieten: { name: '치텐', type: 'infantry', troops: 1155, attack: 84, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pirch: { name: '피르히', type: 'infantry', troops: 1130, attack: 83, defense: 79, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thielmann: { name: '틸만', type: 'cavalry', troops: 1030, attack: 83, defense: 79, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wellington: { name: '웰링턴', type: 'infantry', troops: 1230, attack: 88, defense: 92, intellect: 92, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  picton: { name: '픽턴', type: 'infantry', troops: 1155, attack: 88, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  uxbridge: { name: '억스브리지', type: 'cavalry', troops: 1005, attack: 89, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ponsonby: { name: '폰슨비', type: 'cavalry', troops: 1005, attack: 86, defense: 72, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hill: { name: '힐', type: 'infantry', troops: 1155, attack: 84, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  macdonell: { name: '맥도넬', type: 'infantry', troops: 1180, attack: 88, defense: 86, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baring: { name: '베어링', type: 'musket', troops: 1060, attack: 86, defense: 84, intellect: 58, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  maitland: { name: '메이틀랜드', type: 'musket', troops: 1060, attack: 88, defense: 84, intellect: 58, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  colborne: { name: '콜본', type: 'musket', troops: 1035, attack: 89, defense: 83, intellect: 70, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  soldierInfantry: { name: '보병대', soldier: true, type: 'infantry', troops: 800, attack: 65, defense: 65, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierCavalry: { name: '기병대', soldier: true, type: 'cavalry', troops: 750, attack: 70, defense: 60, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierHorsearcher: { name: '궁기병대', soldier: true, type: 'horsearcher', troops: 700, attack: 66, defense: 57, intellect: 45, tactics: {}, growth: { troops: 38, attack: 3, defense: 3, intellect: 1 } },
  soldierElephant: { name: '코끼리 부대', soldier: true, type: 'elephant', troops: 950, attack: 74, defense: 68, intellect: 40, tactics: {}, growth: { troops: 45, attack: 3, defense: 3, intellect: 1 } },
  soldierArcher: { name: '궁병대', soldier: true, type: 'archer', troops: 700, attack: 65, defense: 55, intellect: 45, tactics: {}, growth: { troops: 35, attack: 3, defense: 3, intellect: 1 } },
  soldierMusket: { name: '총병대', soldier: true, type: 'musket', troops: 700, attack: 66, defense: 57, intellect: 45, tactics: {}, growth: { troops: 36, attack: 3, defense: 3, intellect: 1 } },
  soldierCannon: { name: '포병대', soldier: true, type: 'cannon', troops: 620, attack: 68, defense: 52, intellect: 45, tactics: {}, growth: { troops: 33, attack: 3, defense: 2, intellect: 1 } },
  soldierSpear: { name: '창병대', soldier: true, type: 'spear', troops: 820, attack: 66, defense: 68, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierTrireme: { name: '삼단노선', soldier: true, type: 'infantry', sea: 'trireme', troops: 780, attack: 67, defense: 62, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierQuinquereme: { name: '오단노선', soldier: true, type: 'infantry', sea: 'quinquereme', troops: 900, attack: 68, defense: 68, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierSeki: { name: '세키부네', soldier: true, type: 'infantry', sea: 'seki', troops: 780, attack: 66, defense: 62, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierAtake: { name: '아타케부네', soldier: true, type: 'infantry', sea: 'atake', troops: 900, attack: 68, defense: 68, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierNuseon: { name: '누선', soldier: true, type: 'infantry', sea: 'nuseon', troops: 900, attack: 68, defense: 68, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierKwaeseon: { name: '쾌선', soldier: true, type: 'infantry', sea: 'kwaeseon', troops: 780, attack: 66, defense: 62, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  // 이세민 편. 이름과 행적은 『구당서』, 『신당서』, 『자치통감』, 『삼국사기』를 따르고, 병과와 능력치는 각색이다. 이세민은 큰 깃 화살을 쏘며 앞장섰다는 기록에 따라 궁기병으로 했다.
  lishimin: { name: '이세민', type: 'horsearcher', troops: 900, attack: 84, defense: 73, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 47, attack: 3, defense: 3, intellect: 3 } },
  yundingxing: { name: '운정흥', type: 'infantry', troops: 1030, attack: 76, defense: 76, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liyuan: { name: '이연', type: 'horsearcher', troops: 880, attack: 80, defense: 76, intellect: 78, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  lijiancheng: { name: '이건성', type: 'cavalry', troops: 900, attack: 78, defense: 74, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liyuanji: { name: '이원길', type: 'cavalry', troops: 890, attack: 86, defense: 72, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chaishao: { name: '시소', type: 'cavalry', troops: 900, attack: 82, defense: 74, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 고조의 딸. 스스로 군사를 모아 낭자군이라 불렸다. 이름은 전하지 않는다.
  pingyang: { name: '평양공주', type: 'archer', troops: 850, attack: 80, defense: 74, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  liuwenjing: { name: '유문정', type: 'strategist', troops: 640, attack: 50, defense: 56, intellect: 93, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 서하를 칠 때 참모로 따라간 사람. 치료사로 한 것은 각색이다.
  wendayou: { name: '온대유', type: 'healer', troops: 860, attack: 54, defense: 70, intellect: 78, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  zhangsunshunde: { name: '장손순덕', type: 'infantry', troops: 1050, attack: 78, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liuhongji: { name: '유홍기', type: 'cavalry', troops: 900, attack: 82, defense: 74, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yinkaishan: { name: '은개산', type: 'infantry', troops: 1030, attack: 77, defense: 76, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  duanzhixuan: { name: '단지현', type: 'cavalry', troops: 910, attack: 87, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangsunwuji: { name: '장손무기', type: 'strategist', troops: 660, attack: 52, defense: 60, intellect: 92, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 사람과 물자를 챙겨 세민의 뒤를 받친 사람. 치료사로 한 것은 각색이다.
  fangxuanling: { name: '방현령', type: 'healer', troops: 860, attack: 52, defense: 70, intellect: 92, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  duruhui: { name: '두여회', type: 'strategist', troops: 640, attack: 48, defense: 56, intellect: 96, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  qututong: { name: '굴돌통', type: 'infantry', troops: 1070, attack: 80, defense: 85, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  qinshubao: { name: '진숙보', type: 'cavalry', troops: 910, attack: 94, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chengzhijie: { name: '정지절', type: 'cavalry', troops: 910, attack: 91, defense: 75, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yuchijingde: { name: '위지경덕', type: 'cavalry', troops: 920, attack: 96, defense: 78, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lishiji: { name: '이세적', type: 'infantry', troops: 1050, attack: 86, defense: 82, intellect: 88, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lijingTang: { name: '이정', type: 'strategist', troops: 700, attack: 70, defense: 72, intellect: 97, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  zhaizhangsun: { name: '적장손', type: 'cavalry', troops: 910, attack: 84, defense: 76, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qiuxinggong: { name: '구행공', type: 'horsearcher', troops: 860, attack: 85, defense: 72, intellect: 54, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  zhanggongjin: { name: '장공근', type: 'infantry', troops: 1050, attack: 86, defense: 82, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  houjunji: { name: '후군집', type: 'infantry', troops: 1040, attack: 84, defense: 78, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  luoshixin: { name: '나사신', type: 'spear', troops: 1010, attack: 90, defense: 78, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wangjunguo: { name: '왕군곽', type: 'infantry', troops: 1040, attack: 85, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shidanai: { name: '사대내', type: 'horsearcher', troops: 870, attack: 84, defense: 73, intellect: 56, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  lidaoxuan: { name: '이도현', type: 'horsearcher', troops: 860, attack: 87, defense: 70, intellect: 54, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  lidaozong: { name: '이도종', type: 'cavalry', troops: 920, attack: 86, defense: 78, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yuwenshiji: { name: '우문사급', type: 'strategist', troops: 660, attack: 56, defense: 62, intellect: 86, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  xueshou: { name: '설수', type: 'strategist', troops: 630, attack: 46, defense: 54, intellect: 94, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  pangyu: { name: '방옥', type: 'infantry', troops: 1050, attack: 79, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dougui: { name: '두궤', type: 'infantry', troops: 1040, attack: 78, defense: 78, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lijunxian: { name: '이군선', type: 'cavalry', troops: 900, attack: 85, defense: 73, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qinwutong: { name: '진무통', type: 'infantry', troops: 1040, attack: 80, defense: 78, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  qibiheli: { name: '계필하력', type: 'cavalry', troops: 910, attack: 92, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ashinashier: { name: '아사나사이', type: 'horsearcher', troops: 870, attack: 86, defense: 74, intellect: 70, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  xuerengui: { name: '설인귀', type: 'spear', troops: 1020, attack: 95, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  jiangxingben: { name: '강행본', type: 'archer', troops: 840, attack: 76, defense: 70, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 창에 찔린 계필하력을 홀로 달려가 구한 사람. 치료사로 한 것은 각색이다.
  xuewanbei: { name: '설만비', type: 'healer', troops: 870, attack: 70, defense: 74, intellect: 60, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  mawenju: { name: '마문거', type: 'cavalry', troops: 900, attack: 86, defense: 73, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 상대
  shibi: { name: '시필 카간', type: 'horsearcher', troops: 890, attack: 86, defense: 78, intellect: 68, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  zhendier: { name: '견적아', type: 'cavalry', troops: 910, attack: 84, defense: 76, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaoderu: { name: '고덕유', type: 'archer', troops: 850, attack: 72, defense: 74, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  songlaosheng: { name: '송로생', type: 'infantry', troops: 1040, attack: 86, defense: 78, intellect: 42, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liuyaozi: { name: '유요자', type: 'cavalry', troops: 890, attack: 82, defense: 72, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yinshishi: { name: '음세사', type: 'infantry', troops: 1050, attack: 82, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  guyi: { name: '골의', type: 'archer', troops: 850, attack: 74, defense: 74, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  duanda: { name: '단달', type: 'infantry', troops: 1020, attack: 76, defense: 74, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xueju: { name: '설거', type: 'horsearcher', troops: 890, attack: 88, defense: 78, intellect: 70, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  xuerengao: { name: '설인고', type: 'cavalry', troops: 910, attack: 91, defense: 76, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zongluohou: { name: '종나후', type: 'cavalry', troops: 920, attack: 90, defense: 78, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hungan: { name: '혼간', type: 'cavalry', troops: 900, attack: 86, defense: 74, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xunxiang: { name: '심상', type: 'cavalry', troops: 900, attack: 82, defense: 74, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  songjingang: { name: '송금강', type: 'cavalry', troops: 920, attack: 89, defense: 79, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangshichong: { name: '왕세충', type: 'infantry', troops: 1050, attack: 84, defense: 82, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yanqi: { name: '연기', type: 'cavalry', troops: 900, attack: 84, defense: 74, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shanxiongxin: { name: '단웅신', type: 'cavalry', troops: 910, attack: 95, defense: 76, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chenzhilue: { name: '진지략', type: 'spear', troops: 1010, attack: 83, defense: 78, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  geyanzhang: { name: '갈언장', type: 'cavalry', troops: 900, attack: 84, defense: 74, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yanggongqing: { name: '양공경', type: 'cavalry', troops: 910, attack: 85, defense: 77, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  guoshiheng: { name: '곽사형', type: 'archer', troops: 850, attack: 80, defense: 74, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  wangxuanying: { name: '왕현응', type: 'cavalry', troops: 890, attack: 76, defense: 72, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangwan: { name: '왕완', type: 'cavalry', troops: 890, attack: 78, defense: 72, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  doujiande: { name: '두건덕', type: 'infantry', troops: 1050, attack: 87, defense: 82, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yinqiu: { name: '은추', type: 'cavalry', troops: 900, attack: 85, defense: 74, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shizan: { name: '석찬', type: 'cavalry', troops: 910, attack: 84, defense: 75, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liuheita: { name: '유흑달', type: 'cavalry', troops: 930, attack: 94, defense: 80, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaoyaxian: { name: '고아현', type: 'cavalry', troops: 910, attack: 84, defense: 76, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangxiaohu: { name: '왕소호', type: 'cavalry', troops: 900, attack: 86, defense: 74, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fanyuan: { name: '범원', type: 'infantry', troops: 1040, attack: 80, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xuyuanlang: { name: '서원랑', type: 'infantry', troops: 1040, attack: 84, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jieli: { name: '힐리 카간', type: 'horsearcher', troops: 890, attack: 88, defense: 78, intellect: 72, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  tuli: { name: '돌리 카간', type: 'horsearcher', troops: 880, attack: 84, defense: 76, intellect: 64, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  ashinasimo: { name: '아사나사마', type: 'horsearcher', troops: 880, attack: 83, defense: 77, intellect: 66, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  xuewanche: { name: '설만철', type: 'cavalry', troops: 910, attack: 91, defense: 77, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fengli: { name: '풍립', type: 'cavalry', troops: 920, attack: 86, defense: 78, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xieshufang: { name: '사숙방', type: 'cavalry', troops: 910, attack: 83, defense: 76, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 요동성과 안시성의 성주는 이름이 전하지 않는다.
  yodongLord: { name: '요동성 성주', type: 'infantry', troops: 1070, attack: 86, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sondaeeum: { name: '손대음', type: 'infantry', troops: 1050, attack: 78, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  godolbal: { name: '고돌발', type: 'cavalry', troops: 910, attack: 90, defense: 77, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  goyeonsu: { name: '고연수', type: 'cavalry', troops: 930, attack: 88, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gohyejin: { name: '고혜진', type: 'infantry', troops: 1050, attack: 85, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  malgalChief: { name: '말갈 추장', type: 'horsearcher', troops: 870, attack: 86, defense: 74, intellect: 50, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  ansiLord: { name: '양만춘', type: 'archer', troops: 910, attack: 92, defense: 88, intellect: 90, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  ansiCaptain: { name: '안시성 장수', type: 'infantry', troops: 1050, attack: 88, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 살라딘 편. 이름과 행적은 이븐 샤다드의 『술탄의 진기한 일들』과 이븐 알아시르의 『완전한 역사』를 따르고, 병과와 능력치는 각색이다.
  saladin: { name: '살라딘', type: 'cavalry', troops: 910, attack: 84, defense: 76, intellect: 90, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 3 } },
  shirkuh: { name: '시르쿠', type: 'cavalry', troops: 930, attack: 90, defense: 79, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  turanshah: { name: '투란샤', type: 'cavalry', troops: 910, attack: 89, defense: 75, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  harimi: { name: '알하리미', type: 'infantry', troops: 1040, attack: 80, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  barghash: { name: '바르가시', type: 'spear', troops: 1010, attack: 86, defense: 77, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 갑옷을 입고 싸움에도 나선 법학자. 치료사로 한 것은 각색이다.
  isaHakkari: { name: '이사 알하카리', type: 'healer', troops: 870, attack: 64, defense: 74, intellect: 82, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  qaraqush: { name: '카라쿠시', type: 'infantry', troops: 1060, attack: 78, defense: 86, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jurdik: { name: '자르디크', type: 'cavalry', troops: 900, attack: 85, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  taqi: { name: '타키 앗딘', type: 'cavalry', troops: 920, attack: 94, defense: 77, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  farrukhshah: { name: '파루크샤', type: 'horsearcher', troops: 870, attack: 90, defense: 73, intellect: 72, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  aladil: { name: '알아딜', type: 'infantry', troops: 1050, attack: 84, defense: 82, intellect: 88, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fadil: { name: '카디 알파딜', type: 'strategist', troops: 630, attack: 46, defense: 56, intellect: 96, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  isfahani: { name: '알이스파하니', type: 'strategist', troops: 640, attack: 48, defense: 55, intellect: 93, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  kukburi: { name: '쿠크부리', type: 'cavalry', troops: 920, attack: 92, defense: 77, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mashtub: { name: '알마슈투브', type: 'infantry', troops: 1070, attack: 86, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  qaymaz: { name: '카이마즈', type: 'cavalry', troops: 900, attack: 84, defense: 77, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dildirim: { name: '딜디림', type: 'horsearcher', troops: 860, attack: 83, defense: 73, intellect: 56, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  yazkush: { name: '야즈쿠시', type: 'spear', troops: 1010, attack: 84, defense: 78, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  jawali: { name: '자왈리', type: 'infantry', troops: 1040, attack: 85, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ibnMuqaddam: { name: '이븐 알무카담', type: 'spear', troops: 1010, attack: 81, defense: 79, intellect: 64, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  buri: { name: '부리', type: 'horsearcher', troops: 850, attack: 82, defense: 71, intellect: 60, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  afdal: { name: '알아프달', type: 'cavalry', troops: 890, attack: 81, defense: 74, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zahir: { name: '앗자히르', type: 'archer', troops: 840, attack: 83, defense: 72, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 군대의 판사이자 『술탄의 진기한 일들』을 쓴 사람. 치료사로 한 것은 각색이다.
  ibnShaddad: { name: '이븐 샤다드', type: 'healer', troops: 860, attack: 52, defense: 70, intellect: 92, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 공성탑 셋을 태운 다마스쿠스 사람. 이름은 전하지 않는다.
  coppersmith: { name: '구리 장인', type: 'strategist', troops: 640, attack: 50, defense: 54, intellect: 94, tactics: { fire: 4, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 상대
  amalric: { name: '아모리', type: 'cavalry', troops: 910, attack: 86, defense: 77, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shawar: { name: '샤와르', type: 'cavalry', troops: 890, attack: 76, defense: 73, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hughCaesarea: { name: '카이사레아의 위그', type: 'cavalry', troops: 910, attack: 87, defense: 77, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sudanChief: { name: '수단 부대 대장', type: 'spear', troops: 1020, attack: 88, defense: 80, intellect: 54, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  romanAdmiral: { name: '로마 함대 사령관', type: 'infantry', troops: 1050, attack: 84, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  darumCaptain: { name: '다룸 수비대장', type: 'infantry', troops: 1050, attack: 80, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gazaKnight: { name: '가자의 성전기사', type: 'cavalry', troops: 910, attack: 87, defense: 78, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ailaLord: { name: '아일라 성주', type: 'archer', troops: 850, attack: 78, defense: 76, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  shawbakLord: { name: '샤우바크 성주', type: 'infantry', troops: 1050, attack: 82, defense: 83, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sicilyCommander: { name: '시칠리아 사령관', type: 'infantry', troops: 1050, attack: 84, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sicilyKnight: { name: '시칠리아 기사대장', type: 'cavalry', troops: 920, attack: 90, defense: 78, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  homsCaptain: { name: '홈스 성채 수비대장', type: 'archer', troops: 860, attack: 80, defense: 78, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  fidaiChief: { name: '자객 대장', type: 'infantry', troops: 980, attack: 93, defense: 70, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zulfandar: { name: '잘판다르', type: 'cavalry', troops: 900, attack: 82, defense: 74, intellect: 42, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  izzMasud: { name: '이즈 앗딘', type: 'cavalry', troops: 920, attack: 90, defense: 78, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sayfGhazi: { name: '사이프 앗딘', type: 'cavalry', troops: 910, attack: 82, defense: 76, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  inal: { name: '만비즈의 이날', type: 'infantry', troops: 1050, attack: 85, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  azazCaptain: { name: '아자즈 수비대장', type: 'archer', troops: 860, attack: 82, defense: 79, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sinan: { name: '시난', type: 'strategist', troops: 680, attack: 60, defense: 66, intellect: 97, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  masyafCaptain: { name: '마시야프 수비대장', type: 'infantry', troops: 1050, attack: 84, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baldwin4: { name: '보두앵 4세', type: 'cavalry', troops: 880, attack: 86, defense: 74, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  reynald: { name: '르노', type: 'cavalry', troops: 920, attack: 93, defense: 77, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  odoTemplar: { name: '성전기사단장 오도', type: 'cavalry', troops: 930, attack: 91, defense: 79, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baldwinIbelin: { name: '이벨린의 보두앵', type: 'cavalry', troops: 910, attack: 87, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hughTiberias: { name: '티베리아스의 위그', type: 'cavalry', troops: 900, attack: 83, defense: 75, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  raymond: { name: '레몽', type: 'cavalry', troops: 910, attack: 85, defense: 77, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fordMaster: { name: '여울 성의 기사단장', type: 'infantry', troops: 1070, attack: 88, defense: 86, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  guy: { name: '기 드 뤼지냥', type: 'cavalry', troops: 910, attack: 82, defense: 77, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  balian: { name: '발리앙', type: 'cavalry', troops: 920, attack: 88, defense: 79, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gerardTemplar: { name: '성전기사단장 제라르', type: 'cavalry', troops: 930, attack: 91, defense: 79, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  humphrey: { name: '토론의 험프리', type: 'cavalry', troops: 890, attack: 80, defense: 74, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  beirutCaptain: { name: '베이루트 수비대장', type: 'archer', troops: 860, attack: 82, defense: 80, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  mujahid: { name: '무자히드 앗딘', type: 'infantry', troops: 1060, attack: 82, defense: 85, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sharafSinjar: { name: '샤라프 앗딘', type: 'cavalry', troops: 900, attack: 82, defense: 75, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ibnNisan: { name: '이븐 니산', type: 'infantry', troops: 1060, attack: 78, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  imadZengi: { name: '이마드 앗딘 장기', type: 'cavalry', troops: 900, attack: 82, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yarnaqash: { name: '야르나카시', type: 'infantry', troops: 1060, attack: 84, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tiberiasCaptain: { name: '티베리아스 수비대장', type: 'archer', troops: 860, attack: 82, defense: 79, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  acreCaptain: { name: '아크레 수비대장', type: 'infantry', troops: 1050, attack: 82, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tibninLord: { name: '티브닌 성주', type: 'infantry', troops: 1060, attack: 84, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ascalonCaptain: { name: '아스칼론 수비대장', type: 'archer', troops: 870, attack: 85, defense: 81, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jerusalemKnight: { name: '예루살렘 기사대장', type: 'infantry', troops: 1060, attack: 87, defense: 83, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  conrad: { name: '콘라트', type: 'cavalry', troops: 930, attack: 91, defense: 81, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  latakiaLord: { name: '라타키아 성주', type: 'infantry', troops: 1060, attack: 84, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sahyunLord: { name: '사흐윤 성주', type: 'archer', troops: 880, attack: 85, defense: 82, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  burzeyLord: { name: '부르자이 성주', type: 'infantry', troops: 1070, attack: 87, defense: 86, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baghrasTemplar: { name: '바그라스의 성전기사', type: 'infantry', troops: 1060, attack: 88, defense: 84, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  safadTemplar: { name: '사파드의 성전기사', type: 'infantry', troops: 1070, attack: 88, defense: 86, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kawkabKnight: { name: '카우카브의 구호기사', type: 'infantry', troops: 1070, attack: 89, defense: 87, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  geoffrey: { name: '조프루아', type: 'cavalry', troops: 920, attack: 91, defense: 78, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  towerMaster: { name: '공성탑 대장', type: 'infantry', troops: 1070, attack: 86, defense: 86, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  henry: { name: '샹파뉴의 앙리', type: 'cavalry', troops: 910, attack: 87, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  frankKnight: { name: '프랑크 기사대장', type: 'cavalry', troops: 910, attack: 89, defense: 77, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  philippe: { name: '필리프 2세', type: 'cavalry', troops: 910, attack: 84, defense: 78, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  richard: { name: '리처드', type: 'cavalry', troops: 960, attack: 99, defense: 83, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jacques: { name: '자크 다벤', type: 'cavalry', troops: 920, attack: 92, defense: 78, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hughBurgundy: { name: '부르고뉴의 위그', type: 'cavalry', troops: 920, attack: 87, defense: 79, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jaffaCaptain: { name: '야파 수비대장', type: 'infantry', troops: 1060, attack: 85, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 잔 다르크 편. 이름과 행적은 재판 기록과 복권 재판의 증언, 아나톨 프랑스의 『잔 다르크의 생애』를 따르고, 병과와 능력치는 각색이다.
  jeanne: { name: '잔 다르크', type: 'cavalry', troops: 900, attack: 82, defense: 78, intellect: 84, tactics: { heal: 1, confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 3 } },
  metz: { name: '장 드 메스', type: 'cavalry', troops: 890, attack: 82, defense: 75, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  poulengy: { name: '풀랑지', type: 'cavalry', troops: 890, attack: 80, defense: 76, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  colet: { name: '콜레 드 비엔', type: 'cavalry', troops: 870, attack: 78, defense: 73, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  richardArcher: { name: '활잡이 리샤르', type: 'archer', troops: 850, attack: 82, defense: 66, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  dunois: { name: '뒤누아', type: 'infantry', troops: 1060, attack: 86, defense: 83, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  laHire: { name: '라 이르', type: 'cavalry', troops: 930, attack: 93, defense: 76, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aulon: { name: '장 돌롱', type: 'infantry', troops: 1050, attack: 84, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pasquerel: { name: '파스크렐 수사', type: 'healer', troops: 860, attack: 58, defense: 72, intellect: 80, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  boussac: { name: '부사크 원수', type: 'cavalry', troops: 910, attack: 86, defense: 77, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaucourt: { name: '고쿠르', type: 'spear', troops: 1010, attack: 80, defense: 82, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  villars: { name: '빌라르', type: 'infantry', troops: 1040, attack: 80, defense: 81, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  termes: { name: '테름 영주 티보', type: 'cavalry', troops: 900, attack: 86, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  florent: { name: '플로랑 딜리에', type: 'cavalry', troops: 900, attack: 85, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xaintrailles: { name: '생트라유', type: 'cavalry', troops: 920, attack: 91, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  partada: { name: '알폰소 데 파르타다', type: 'infantry', troops: 1060, attack: 88, defense: 78, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  basque: { name: '바스크', type: 'infantry', troops: 1050, attack: 85, defense: 79, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  maitreJean: { name: '포수 장', type: 'cannon', troops: 760, attack: 88, defense: 60, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 3 } },
  cousinot: { name: '기욤 쿠지노', type: 'strategist', troops: 630, attack: 47, defense: 55, intellect: 93, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  pierreArc: { name: '피에르 다르크', type: 'spear', troops: 1000, attack: 82, defense: 77, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  alencon: { name: '알랑송 공작', type: 'cavalry', troops: 910, attack: 87, defense: 75, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  vendome: { name: '방돔 백작', type: 'infantry', troops: 1040, attack: 80, defense: 81, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  richemont: { name: '리슈몽 원수', type: 'spear', troops: 1040, attack: 88, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  guyLaval: { name: '기 드 라발', type: 'cavalry', troops: 890, attack: 84, defense: 73, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lore: { name: '앙브루아즈 드 로레', type: 'infantry', troops: 1060, attack: 85, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  regnault: { name: '르뇨 대주교', type: 'strategist', troops: 640, attack: 46, defense: 56, intellect: 94, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  albret: { name: '알브레 영주', type: 'cavalry', troops: 910, attack: 85, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  foucault: { name: '장 푸코', type: 'spear', troops: 1010, attack: 83, defense: 79, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kennedy: { name: '휴 케네디', type: 'archer', troops: 860, attack: 89, defense: 67, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  baretta: { name: '바르톨로메오 바레타', type: 'archer', troops: 860, attack: 87, defense: 68, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  chabannes: { name: '자크 드 샤반', type: 'cavalry', troops: 910, attack: 88, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  flavy: { name: '기욤 드 플라비', type: 'spear', troops: 1030, attack: 85, defense: 83, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 기록에 이름이 전하지 않는 이는 맡은 일로 적는다: 순찰대장, 생루·생피에르 수비대장, 믈룅 앞의 장수, 키 큰 병사
  roadPatrol: { name: '순찰대장', type: 'cavalry', troops: 880, attack: 78, defense: 72, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  guerard: { name: '생루 수비대장', type: 'infantry', troops: 1050, attack: 82, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moleyns: { name: '몰린스 경', type: 'infantry', troops: 1060, attack: 85, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  poynings: { name: '포이닝스 경', type: 'spear', troops: 1020, attack: 84, defense: 80, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tallEnglish: { name: '키 큰 잉글랜드 병사', type: 'infantry', troops: 1080, attack: 91, defense: 80, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  glasdale: { name: '글래스데일', type: 'infantry', troops: 1090, attack: 91, defense: 83, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  suffolk: { name: '서퍽 백작', type: 'infantry', troops: 1070, attack: 85, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  johnPole: { name: '존 폴', type: 'spear', troops: 1020, attack: 83, defense: 79, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  alexPole: { name: '알렉산더 폴', type: 'cavalry', troops: 910, attack: 85, defense: 75, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  scales: { name: '스케일스 경', type: 'infantry', troops: 1060, attack: 86, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  warwickChild: { name: '워릭의 아들', type: 'cavalry', troops: 900, attack: 84, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gethyn: { name: '리처드 게신', type: 'infantry', troops: 1060, attack: 83, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gough: { name: '매슈 고프', type: 'infantry', troops: 1050, attack: 87, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  talbot: { name: '탤벗', type: 'cavalry', troops: 940, attack: 94, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fastolf: { name: '패스톨프', type: 'archer', troops: 900, attack: 88, defense: 76, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hungerford: { name: '헝거퍼드 경', type: 'infantry', troops: 1050, attack: 83, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bedford: { name: '베드퍼드 공작', type: 'cavalry', troops: 940, attack: 86, defense: 82, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  saintPol: { name: '생폴의 서자', type: 'cavalry', troops: 920, attack: 87, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rochefort: { name: '로슈포르', type: 'infantry', troops: 1050, attack: 83, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moslant: { name: '필리베르 드 모슬랑', type: 'spear', troops: 1020, attack: 82, defense: 80, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  isleAdam: { name: '릴아당 원수', type: 'infantry', troops: 1070, attack: 87, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  morhier: { name: '시몽 모리에', type: 'cavalry', troops: 910, attack: 84, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  stPierreCaptain: { name: '생피에르 수비대장', type: 'infantry', troops: 1060, attack: 84, defense: 83, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gressart: { name: '페리네 그레사르', type: 'infantry', troops: 1080, attack: 88, defense: 85, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  melunCaptain: { name: '믈룅 앞의 부르고뉴 장수', type: 'cavalry', troops: 920, attack: 86, defense: 77, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  franquet: { name: '프랑케 다라스', type: 'archer', troops: 890, attack: 91, defense: 74, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  montgomery: { name: '몽고메리 경', type: 'archer', troops: 890, attack: 87, defense: 76, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  brimeu: { name: '장 드 브리뫼', type: 'cavalry', troops: 920, attack: 87, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  noyelles: { name: '보도 드 누아옐', type: 'infantry', troops: 1070, attack: 85, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  luxembourg: { name: '장 드 뤽상부르', type: 'cavalry', troops: 940, attack: 92, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  crequy: { name: '크레키 영주', type: 'cavalry', troops: 910, attack: 87, defense: 76, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lyonnel: { name: '활잡이 리오넬', type: 'archer', troops: 870, attack: 88, defense: 70, intellect: 50, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  wandomme: { name: '방돔의 서자', type: 'cavalry', troops: 920, attack: 88, defense: 77, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 왕건 편. 이름과 행적은 『고려사』와 『삼국사기』를 따르고, 병과와 능력치는 각색이다.
  wanggeon: { name: '왕건', type: 'cavalry', troops: 960, attack: 84, defense: 78, intellect: 86, tactics: { confuse: 1, heal: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  geomsik: { name: '검식', type: 'infantry', troops: 1070, attack: 83, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jonghui: { name: '종희', type: 'archer', troops: 880, attack: 86, defense: 73, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gimeon: { name: '김언', type: 'infantry', troops: 1080, attack: 85, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gangseonhil: { name: '강선힐', type: 'spear', troops: 1020, attack: 83, defense: 79, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  heuksang: { name: '흑상', type: 'infantry', troops: 1090, attack: 86, defense: 79, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gimjaewon: { name: '김재원', type: 'archer', troops: 880, attack: 88, defense: 71, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  taepyeong: { name: '태평', type: 'strategist', troops: 640, attack: 48, defense: 56, intellect: 93, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  hongyu: { name: '홍유', type: 'cavalry', troops: 920, attack: 87, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baehyeongyeong: { name: '배현경', type: 'infantry', troops: 1090, attack: 87, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sinsunggyeom: { name: '신숭겸', type: 'horsearcher', troops: 890, attack: 88, defense: 73, intellect: 60, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  bokjigyeom: { name: '복지겸', type: 'spear', troops: 1030, attack: 82, defense: 81, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yugeumpil: { name: '유금필', type: 'cavalry', troops: 950, attack: 92, defense: 78, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baksulhui: { name: '박술희', type: 'infantry', troops: 1110, attack: 88, defense: 80, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangsingnyeom: { name: '왕식렴', type: 'spear', troops: 1020, attack: 81, defense: 83, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gimnak: { name: '김락', type: 'cavalry', troops: 910, attack: 89, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gimcheol: { name: '김철', type: 'infantry', troops: 1070, attack: 85, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baksugyeong: { name: '박수경', type: 'infantry', troops: 1080, attack: 86, defense: 82, intellect: 80, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baksumun: { name: '박수문', type: 'archer', troops: 890, attack: 87, defense: 73, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gyeongwon: { name: '견권', type: 'horsearcher', troops: 870, attack: 85, defense: 73, intellect: 58, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  choieung: { name: '최응', type: 'strategist', troops: 610, attack: 45, defense: 55, intellect: 97, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  choijimong: { name: '최지몽', type: 'strategist', troops: 630, attack: 46, defense: 55, intellect: 96, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  ieom: { name: '이엄 스님', type: 'healer', troops: 860, attack: 53, defense: 72, intellect: 92, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  heowol: { name: '허월 스님', type: 'healer', troops: 870, attack: 56, defense: 72, intellect: 84, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  gonghwon: { name: '공훤', type: 'infantry', troops: 1090, attack: 85, defense: 84, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangchung: { name: '왕충', type: 'archer', troops: 890, attack: 89, defense: 74, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  aeseon: { name: '애선', type: 'cavalry', troops: 910, attack: 88, defense: 73, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jaechung: { name: '재충', type: 'spear', troops: 1030, attack: 83, defense: 81, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yeongchang: { name: '영창', type: 'infantry', sea: 'nuseon', troops: 1070, attack: 84, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  neungsik: { name: '능식', type: 'archer', troops: 880, attack: 89, defense: 72, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hongsul: { name: '홍술', type: 'spear', troops: 1040, attack: 84, defense: 83, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wangsunsik: { name: '왕순식', type: 'cavalry', troops: 940, attack: 89, defense: 77, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  geungjun: { name: '긍준', type: 'infantry', troops: 1090, attack: 85, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gimseonpyeong: { name: '김선평', type: 'spear', troops: 1020, attack: 82, defense: 82, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gwonhaeng: { name: '권행', type: 'archer', troops: 880, attack: 89, defense: 73, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  janggil: { name: '장길', type: 'infantry', troops: 1080, attack: 86, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wonbong: { name: '원봉', type: 'cavalry', troops: 910, attack: 86, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  seonpil: { name: '선필', type: 'strategist', troops: 630, attack: 48, defense: 57, intellect: 92, tactics: { confuse: 3, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  gongjik: { name: '공직', type: 'infantry', troops: 1080, attack: 86, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  manse: { name: '만세', type: 'infantry', sea: 'nuseon', troops: 1080, attack: 84, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangmu: { name: '태자 무', type: 'cavalry', troops: 910, attack: 88, defense: 76, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  iyeong: { name: '이영', type: 'spear', troops: 1020, attack: 84, defense: 79, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  saeksang: { name: '색상', type: 'spear', troops: 1030, attack: 83, defense: 81, intellect: 54, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yunseon: { name: '윤선', type: 'horsearcher', troops: 870, attack: 84, defense: 74, intellect: 64, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  neungdal: { name: '능달', type: 'infantry', troops: 1070, attack: 84, defense: 83, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yeomsang: { name: '염상', type: 'cavalry', troops: 910, attack: 87, defense: 76, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gyeonhwon: { name: '견훤', type: 'cavalry', troops: 970, attack: 95, defense: 80, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 맞선 사람들. 기록에 이름이 없는 대장은 직책으로 부른다.
  yangjuChief: { name: '양주 성주', type: 'infantry', troops: 1070, attack: 84, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cheongjuChief: { name: '청주 성주', type: 'spear', troops: 1030, attack: 83, defense: 81, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  geumseongChief: { name: '금성 수비장', type: 'archer', troops: 890, attack: 87, defense: 73, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yangsanRaider: { name: '양주를 친 도적', type: 'infantry', troops: 1090, attack: 86, defense: 80, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baekjeVanguard: { name: '후백제 선봉장', type: 'cavalry', troops: 920, attack: 87, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  envoyCaptain: { name: '오월 뱃길의 선장', type: 'infantry', sea: 'nuseon', troops: 1070, attack: 83, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jindoChief: { name: '진도 성주', type: 'archer', troops: 890, attack: 88, defense: 73, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  neungchang: { name: '능창', type: 'infantry', sea: 'kwaeseon', troops: 1100, attack: 89, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hwanseongil: { name: '환선길', type: 'cavalry', troops: 930, attack: 91, defense: 75, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hwanhyangsik: { name: '환향식', type: 'infantry', troops: 1070, attack: 85, defense: 81, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dalgoChief: { name: '달고 추장', type: 'horsearcher', troops: 880, attack: 86, defense: 72, intellect: 58, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  sumigang: { name: '수미강', type: 'cavalry', troops: 920, attack: 88, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gilhwan: { name: '길환', type: 'infantry', troops: 1080, attack: 86, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hyeongjeok: { name: '형적', type: 'spear', troops: 1020, attack: 83, defense: 82, intellect: 54, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yongjuChief: { name: '용주 성주', type: 'spear', troops: 1020, attack: 82, defense: 82, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  geunpumChief: { name: '근품성 성주', type: 'archer', troops: 890, attack: 87, defense: 74, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yunbin: { name: '윤빈', type: 'infantry', sea: 'nuseon', troops: 1080, attack: 85, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ungjuChief: { name: '웅주 수비장', type: 'infantry', troops: 1090, attack: 84, defense: 85, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chuheojo: { name: '추허조', type: 'infantry', troops: 1090, attack: 87, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  suo: { name: '수오', type: 'archer', troops: 880, attack: 88, defense: 72, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  samnyeonChief: { name: '삼년산성 수비장', type: 'spear', troops: 1040, attack: 82, defense: 84, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gimhwon: { name: '김훤', type: 'cavalry', troops: 920, attack: 88, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aesik: { name: '애식', type: 'infantry', troops: 1070, attack: 85, defense: 81, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hanjang: { name: '한장', type: 'spear', troops: 1030, attack: 84, defense: 80, intellect: 54, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gwanheun: { name: '관흔', type: 'cavalry', troops: 910, attack: 89, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gimak: { name: '김악', type: 'strategist', troops: 630, attack: 47, defense: 56, intellect: 90, tactics: { fire: 3, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  ilmosanChief: { name: '일모산성 성주', type: 'infantry', troops: 1080, attack: 85, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sanggwi: { name: '상귀', type: 'infantry', sea: 'kwaeseon', troops: 1080, attack: 86, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sangae: { name: '상애', type: 'infantry', sea: 'kwaeseon', troops: 1070, attack: 87, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  singeom: { name: '신검', type: 'cavalry', troops: 930, attack: 89, defense: 77, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yanggeom: { name: '양검', type: 'cavalry', troops: 910, attack: 90, defense: 74, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yonggeom: { name: '용검', type: 'infantry', troops: 1080, attack: 86, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  geumdal: { name: '금달', type: 'cavalry', troops: 910, attack: 88, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hwangung: { name: '환궁', type: 'horsearcher', troops: 860, attack: 84, defense: 73, intellect: 58, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  sangdal: { name: '상달', type: 'cavalry', troops: 920, attack: 91, defense: 74, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  choipil: { name: '최필', type: 'infantry', troops: 1090, attack: 87, defense: 81, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jonghun: { name: '종훈', type: 'strategist', troops: 630, attack: 46, defense: 55, intellect: 95, tactics: { confuse: 3, fire: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  hungyeom: { name: '훈겸', type: 'healer', troops: 860, attack: 53, defense: 71, intellect: 88, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  hyobong: { name: '효봉', type: 'infantry', troops: 1080, attack: 85, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  deoksul: { name: '덕술', type: 'spear', troops: 1020, attack: 83, defense: 81, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  aesul: { name: '애술', type: 'archer', troops: 880, attack: 88, defense: 73, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  myeonggil: { name: '명길', type: 'cavalry', troops: 910, attack: 88, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  heungang: { name: '흔강', type: 'infantry', troops: 1090, attack: 86, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gyeondal: { name: '견달', type: 'archer', troops: 890, attack: 88, defense: 72, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  budal: { name: '부달', type: 'spear', troops: 1030, attack: 84, defense: 81, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sodal: { name: '소달', type: 'horsearcher', troops: 870, attack: 85, defense: 72, intellect: 58, tactics: {}, growth: { troops: 47, attack: 3, defense: 3, intellect: 1 } },
  ubong: { name: '우봉', type: 'cavalry', troops: 910, attack: 89, defense: 76, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  neunghwan: { name: '능환', type: 'strategist', troops: 640, attack: 47, defense: 56, intellect: 95, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 오다 노부나가 편. 이름과 행적은 『신장공기』를 따르고, 흔히 알려진 이름이 있으면 그 이름으로 적는다. 병과와 능력치는 각색이다. 노부나가는 철포를 익히고 많이 쓴 사람이라 철포를 들었다.
  // 기노시타 도키치로와 하시바 히데요시는 뒷날의 이름인 도요토미 히데요시로 처음부터 적는다. 구키 요시타카는 이순신 편의 사람과 같다.
  nobunaga: { name: '오다 노부나가', type: 'musket', sea: 'atake', troops: 890, attack: 90, defense: 78, intellect: 88, tactics: { confuse: 1, fire: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  nobumitsu: { name: '오다 노부미쓰', type: 'spear', troops: 1040, attack: 85, defense: 82, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  murai: { name: '무라이 사다카쓰', type: 'healer', sea: 'seki', troops: 860, attack: 54, defense: 72, intellect: 82, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  yanada: { name: '야나다 마사쓰나', type: 'strategist', troops: 640, attack: 48, defense: 56, intellect: 88, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  sakumaN: { name: '사쿠마 노부모리', type: 'infantry', troops: 1060, attack: 83, defense: 85, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sakumaM: { name: '사쿠마 모리시게', type: 'spear', troops: 1050, attack: 86, defense: 83, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  genba: { name: '오다 겐바', type: 'infantry', troops: 1100, attack: 84, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moriY: { name: '모리 요시나리', type: 'spear', troops: 1040, attack: 89, defense: 83, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  maeda: { name: '마에다 도시이에', type: 'spear', troops: 1050, attack: 90, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sassa: { name: '삿사 나리마사', type: 'musket', troops: 900, attack: 89, defense: 76, intellect: 70, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  ikeda: { name: '이케다 쓰네오키', type: 'cavalry', troops: 900, attack: 88, defense: 77, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  otaG: { name: '오타 규이치', type: 'archer', sea: 'seki', troops: 865, attack: 90, defense: 72, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kawajiri: { name: '가와지리 히데타카', type: 'infantry', troops: 1060, attack: 87, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  iwamuro: { name: '이와무로 나가토', type: 'cavalry', troops: 920, attack: 87, defense: 75, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  niwa: { name: '니와 나가히데', type: 'infantry', sea: 'atake', troops: 1070, attack: 85, defense: 86, intellect: 76, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shibata: { name: '시바타 가쓰이에', type: 'spear', troops: 1030, attack: 93, defense: 82, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hashiba: { name: '도요토미 히데요시', type: 'infantry', troops: 1060, attack: 84, defense: 80, intellect: 92, tactics: { confuse: 2, heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  inaba: { name: '이나바 잇테쓰', type: 'spear', troops: 1030, attack: 88, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hattori: { name: '핫토리 고헤이타', type: 'spear', troops: 1040, attack: 88, defense: 78, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mouri: { name: '모리 신스케', type: 'infantry', troops: 1070, attack: 88, defense: 79, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  satoKii: { name: '사토 기이노카미', type: 'archer', troops: 905, attack: 87, defense: 75, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  takigawa: { name: '다키가와 가즈마스', type: 'musket', sea: 'atake', troops: 870, attack: 89, defense: 77, intellect: 76, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  hanbei: { name: '다케나카 한베에', type: 'strategist', sea: 'seki', troops: 620, attack: 47, defense: 54, intellect: 97, tactics: { confuse: 3, fire: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  kanbei: { name: '구로다 간베에', type: 'strategist', troops: 650, attack: 52, defense: 58, intellect: 95, tactics: { fire: 3, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  akechi: { name: '아케치 미쓰히데', type: 'musket', sea: 'atake', troops: 890, attack: 88, defense: 78, intellect: 88, tactics: { confuse: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  hosokawa: { name: '호소카와 후지타카', type: 'archer', sea: 'seki', troops: 875, attack: 87, defense: 77, intellect: 86, tactics: { confuse: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  ujiie: { name: '우지이에 보쿠젠', type: 'infantry', troops: 1100, attack: 87, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hachiya: { name: '하치야 요리타카', type: 'infantry', sea: 'seki', troops: 1080, attack: 85, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sakaiU: { name: '사카이 마사히사', type: 'spear', troops: 1020, attack: 89, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gamo: { name: '가모 우지사토', type: 'cavalry', troops: 900, attack: 89, defense: 77, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kanemori: { name: '가나모리 나가치카', type: 'musket', troops: 900, attack: 87, defense: 76, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  hori: { name: '호리 히데마사', type: 'archer', sea: 'seki', troops: 905, attack: 89, defense: 75, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  harada: { name: '하라다 나오마사', type: 'musket', troops: 900, attack: 88, defense: 75, intellect: 68, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  hirateN: { name: '히라테 나가마사', type: 'infantry', troops: 1060, attack: 85, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nobuharu: { name: '오다 노부하루', type: 'spear', troops: 1040, attack: 86, defense: 81, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nobutada: { name: '오다 노부타다', type: 'cavalry', troops: 910, attack: 89, defense: 79, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nobukatsu: { name: '오다 노부카쓰', type: 'infantry', troops: 1090, attack: 82, defense: 80, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nobutaka: { name: '오다 노부타카', type: 'spear', sea: 'seki', troops: 1040, attack: 87, defense: 79, intellect: 64, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tadaoki: { name: '호소카와 다다오키', type: 'spear', troops: 1040, attack: 89, defense: 78, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tadatsugu: { name: '사카이 다다쓰구', type: 'spear', troops: 1040, attack: 88, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  honda: { name: '혼다 다다카쓰', type: 'cavalry', troops: 920, attack: 94, defense: 80, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ishikawaK: { name: '이시카와 가즈마사', type: 'infantry', troops: 1100, attack: 84, defense: 84, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sakakibara: { name: '사카키바라 야스마사', type: 'spear', troops: 1050, attack: 88, defense: 82, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  okudaira: { name: '오쿠다이라 사다마사', type: 'infantry', troops: 1090, attack: 84, defense: 87, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hidenaga: { name: '하시바 히데나가', type: 'infantry', troops: 1080, attack: 83, defense: 85, intellect: 80, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hachisuka: { name: '하치스카 고로쿠', type: 'infantry', troops: 1060, attack: 86, defense: 82, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kyusaku: { name: '다케나카 규사쿠', type: 'spear', troops: 1020, attack: 88, defense: 79, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  manabe: { name: '마나베 시치사부로', type: 'infantry', sea: 'atake', troops: 1080, attack: 87, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  numano: { name: '누마노 덴나이', type: 'infantry', sea: 'seki', troops: 1100, attack: 85, defense: 81, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kiso: { name: '기소 요시마사', type: 'cavalry', troops: 930, attack: 87, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  moriN: { name: '모리 나가요시', type: 'spear', troops: 1030, attack: 92, defense: 78, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  dan: { name: '단 헤이하치', type: 'infantry', troops: 1080, attack: 87, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shikanosuke: { name: '야마나카 시카노스케', type: 'spear', troops: 1050, attack: 91, defense: 78, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tani: { name: '다니 오젠', type: 'infantry', troops: 1090, attack: 87, defense: 80, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nakagawa: { name: '나카가와 기요히데', type: 'spear', troops: 1030, attack: 88, defense: 80, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  takayama: { name: '다카야마 우콘', type: 'infantry', troops: 1070, attack: 85, defense: 82, intellect: 76, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sakumaMori: { name: '사쿠마 모리마사', type: 'cavalry', troops: 940, attack: 91, defense: 77, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fuwa: { name: '후와 가와치', type: 'infantry', troops: 1060, attack: 84, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tsutsui: { name: '쓰쓰이 준케이', type: 'infantry', troops: 1070, attack: 83, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  saitoShingo: { name: '사이토 신고', type: 'cavalry', troops: 900, attack: 88, defense: 77, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hayashiS: { name: '하야시 신지로', type: 'spear', troops: 1020, attack: 87, defense: 81, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ranmaru: { name: '모리 란마루', type: 'spear', troops: 1040, attack: 86, defense: 77, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yasuke: { name: '야스케', type: 'infantry', troops: 1090, attack: 92, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  takahashi: { name: '다카하시 도라마쓰', type: 'spear', troops: 1030, attack: 87, defense: 79, intellect: 54, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yuasa: { name: '유아사 진스케', type: 'infantry', troops: 1080, attack: 87, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yashiro: { name: '야시로 쇼스케', type: 'cavalry', troops: 920, attack: 86, defense: 76, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ogura: { name: '오구라 쇼주', type: 'archer', troops: 885, attack: 87, defense: 73, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  moriB: { name: '모리 보마루', type: 'archer', troops: 865, attack: 85, defense: 73, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  ban: { name: '반 다로자에몬', type: 'infantry', troops: 1060, attack: 86, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hariami: { name: '하리아미', type: 'healer', troops: 850, attack: 53, defense: 70, intellect: 76, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  inoko: { name: '이노코 효스케', type: 'archer', troops: 905, attack: 89, defense: 75, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  ozawa: { name: '오자와 로쿠로사부로', type: 'spear', troops: 1020, attack: 88, defense: 79, intellect: 54, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nonomura: { name: '노노무라 산주로', type: 'musket', troops: 900, attack: 87, defense: 75, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  fukuzumi: { name: '후쿠즈미 헤이자에몬', type: 'infantry', troops: 1070, attack: 85, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shimoishi: { name: '시모이시 히코에몬', type: 'healer', troops: 870, attack: 55, defense: 72, intellect: 70, tactics: { heal: 3 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 맞선 사람들
  yamaguchi: { name: '야마구치 구로지로', type: 'infantry', troops: 1080, attack: 84, defense: 79, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sakaiJinsuke: { name: '사카이 진스케', type: 'infantry', troops: 1060, attack: 86, defense: 79, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  murakiChief: { name: '무라키 성 수비장', type: 'infantry', troops: 1090, attack: 83, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kawajiriS: { name: '가와지리 사마노조', type: 'infantry', troops: 1090, attack: 84, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  odaSanmi: { name: '오다 산미', type: 'spear', troops: 1030, attack: 84, defense: 80, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hayashiMi: { name: '하야시 미마사카', type: 'infantry', troops: 1060, attack: 86, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  iwakuraLord: { name: '오다 노부카타', type: 'infantry', troops: 1080, attack: 84, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hayashiYa: { name: '하야시 야시치로', type: 'archer', troops: 905, attack: 91, defense: 72, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hidetada: { name: '도쿠가와 히데타다', type: 'spear', troops: 1040, attack: 85, defense: 84, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 2 } },
  masazumi: { name: '혼다 마사즈미', type: 'strategist', troops: 690, attack: 64, defense: 68, intellect: 90, tactics: { confuse: 2, heal: 2 }, growth: { troops: 40, attack: 2, defense: 2, intellect: 3 } },
  sanadaN: { name: '사나다 노부시게', type: 'cavalry', troops: 990, attack: 97, defense: 83, intellect: 87, tactics: { confuse: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 2 } },
  ieyasu: { name: '도쿠가와 이에야스', type: 'infantry', troops: 1070, attack: 87, defense: 85, intellect: 86, tactics: { confuse: 1, heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yoshimoto: { name: '이마가와 요시모토', type: 'infantry', troops: 1090, attack: 86, defense: 85, intellect: 78, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  umeChief: { name: '우메가쓰보 수비장', type: 'archer', troops: 875, attack: 87, defense: 75, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  nagaiKai: { name: '나가이 가이', type: 'infantry', troops: 1100, attack: 85, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hibino: { name: '히비노 시모쓰케', type: 'spear', troops: 1040, attack: 86, defense: 80, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  makimura: { name: '마키무라 우시노스케', type: 'infantry', troops: 1060, attack: 86, defense: 80, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  inabaMata: { name: '이나바 마타에몬', type: 'spear', troops: 1050, attack: 85, defense: 81, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tajimi: { name: '다지미 슈리', type: 'infantry', troops: 1090, attack: 85, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kishi: { name: '기시 가게유', type: 'infantry', troops: 1070, attack: 87, defense: 85, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nagaiHayato: { name: '나가이 하야토', type: 'cavalry', troops: 910, attack: 86, defense: 76, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tatsuoki: { name: '사이토 다쓰오키', type: 'infantry', troops: 1100, attack: 84, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mitsukuriChief: { name: '요시다 이즈모', type: 'archer', troops: 905, attack: 90, defense: 77, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  ikedaKatsu: { name: '이케다 가쓰마사', type: 'infantry', troops: 1060, attack: 85, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yakushiji: { name: '야쿠시지 구로자에몬', type: 'infantry', troops: 1080, attack: 86, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  azakaChief: { name: '아자카 수비장', type: 'archer', troops: 905, attack: 86, defense: 77, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tomonori: { name: '기타바타케 도모노리', type: 'infantry', troops: 1080, attack: 87, defense: 83, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tezutsuChief: { name: '데즈쓰야마 수비장', type: 'spear', troops: 1040, attack: 86, defense: 84, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kagetsune: { name: '아사쿠라 가게쓰네', type: 'infantry', troops: 1080, attack: 85, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rokkaku: { name: '롯카쿠 요시카타', type: 'cavalry', troops: 900, attack: 86, defense: 78, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kagetake: { name: '아사쿠라 가게타케', type: 'infantry', troops: 1100, attack: 86, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  azai: { name: '아자이 나가마사', type: 'cavalry', troops: 910, attack: 91, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  endo: { name: '엔도 기에몬', type: 'spear', troops: 1030, attack: 88, defense: 78, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  magara: { name: '마가라 주로자에몬', type: 'infantry', troops: 1080, attack: 94, defense: 78, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  miyoshiH: { name: '미요시 야스나가', type: 'infantry', troops: 1080, attack: 85, defense: 82, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nagasue: { name: '나가스에 신시치로', type: 'spear', troops: 1010, attack: 87, defense: 80, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  maenami: { name: '마에나미 도에몬', type: 'infantry', troops: 1090, attack: 86, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  iwanari: { name: '이와나리 지카라', type: 'infantry', troops: 1080, attack: 87, defense: 82, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  asaiShichi: { name: '아자이 시치로', type: 'infantry', troops: 1100, attack: 86, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  asakuraVan: { name: '아사쿠라 선봉장', type: 'spear', troops: 1030, attack: 86, defense: 81, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  shimuraChief: { name: '시무라 성 수비장', type: 'musket', troops: 860, attack: 86, defense: 76, intellect: 56, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  shingen: { name: '다케다 신겐', type: 'cavalry', troops: 930, attack: 93, defense: 85, intellect: 95, tactics: { confuse: 2, fire: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yamagata: { name: '야마가타 마사카게', type: 'cavalry', troops: 920, attack: 94, defense: 79, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baba: { name: '바바 노부하루', type: 'cavalry', troops: 900, attack: 90, defense: 83, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  obata: { name: '오바타 노부사다', type: 'cavalry', troops: 940, attack: 90, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kojoin: { name: '야마오카 고조인', type: 'infantry', sea: 'atake', troops: 1060, attack: 83, defense: 81, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yoshiaki: { name: '아시카가 요시아키', type: 'infantry', troops: 1060, attack: 80, defense: 80, intellect: 74, tactics: { confuse: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yakuzuChief: { name: '오즈쿠 수비장', type: 'spear', troops: 1010, attack: 86, defense: 82, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yoshikage: { name: '아사쿠라 요시카게', type: 'infantry', troops: 1100, attack: 82, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  innami: { name: '인나미 야로쿠자에몬', type: 'spear', troops: 1020, attack: 89, defense: 80, intellect: 64, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hisamasa: { name: '아자이 히사마사', type: 'archer', troops: 905, attack: 84, defense: 77, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yoshitsugu: { name: '미요시 요시쓰구', type: 'infantry', troops: 1100, attack: 89, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nagashimaChief: { name: '시모쓰마 라이탄', type: 'infantry', sea: 'atake', troops: 1070, attack: 86, defense: 83, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kozai: { name: '고자이 에치고', type: 'infantry', troops: 1080, attack: 87, defense: 81, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tobinosuChief: { name: '다케다 노부자네', type: 'spear', troops: 1030, attack: 87, defense: 82, intellect: 64, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  katsuyori: { name: '다케다 가쓰요리', type: 'cavalry', troops: 930, attack: 93, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chikugo: { name: '시모쓰마 지쿠고', type: 'infantry', troops: 1070, attack: 85, defense: 83, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wakabayashi: { name: '와카바야시 나가토', type: 'spear', troops: 1030, attack: 87, defense: 81, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  akiyama: { name: '아키야마 노부토모', type: 'cavalry', troops: 930, attack: 89, defense: 79, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  raian: { name: '시모쓰마 라이렌', type: 'musket', troops: 890, attack: 87, defense: 78, intellect: 82, tactics: { confuse: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  kodama: { name: '고다마 나리히데', type: 'infantry', sea: 'atake', troops: 1070, attack: 88, defense: 83, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  magoichi: { name: '스즈키 마고이치', type: 'musket', troops: 890, attack: 95, defense: 76, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  ebina: { name: '모리 에비나', type: 'infantry', troops: 1070, attack: 86, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  matsunaga: { name: '마쓰나가 히사히데', type: 'musket', troops: 870, attack: 86, defense: 80, intellect: 92, tactics: { fire: 3, confuse: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  kozukiLord: { name: '아카마쓰 마사노리', type: 'infantry', troops: 1060, attack: 84, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ukita: { name: '우키타 나오이에', type: 'archer', troops: 885, attack: 85, defense: 77, intellect: 90, tactics: { confuse: 2 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kankiLord: { name: '간키 민부', type: 'infantry', troops: 1080, attack: 87, defense: 83, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  saikaCaptain: { name: '사이카 선장', type: 'musket', sea: 'atake', troops: 860, attack: 88, defense: 76, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  araki: { name: '아라키 무라시게', type: 'spear', troops: 1010, attack: 89, defense: 82, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  akai: { name: '아카이 다다이에', type: 'infantry', troops: 1070, attack: 87, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  besshoJ: { name: '벳쇼 하루사다', type: 'infantry', troops: 1090, attack: 87, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nomuraTango: { name: '노무라 단고', type: 'infantry', troops: 1090, attack: 85, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nonoichiChief: { name: '노노이치 수비장', type: 'musket', troops: 900, attack: 86, defense: 76, intellect: 58, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  asahinaY: { name: '아사히나 야스토모', type: 'spear', troops: 1050, attack: 90, defense: 83, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  okabe: { name: '오카베 모토노부', type: 'spear', troops: 1050, attack: 90, defense: 83, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  igaChief: { name: '이가 고을 대장', type: 'archer', troops: 905, attack: 88, defense: 77, intellect: 76, tactics: { confuse: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  imafuku: { name: '이마후쿠 지쿠젠', type: 'spear', troops: 1050, attack: 87, defense: 80, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nishina: { name: '니시나 모리노부', type: 'infantry', troops: 1070, attack: 91, defense: 83, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  oyamada: { name: '오야마다 빗추', type: 'spear', troops: 1030, attack: 88, defense: 81, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  imokawa: { name: '이모카와 지카마사', type: 'infantry', troops: 1060, attack: 86, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  saitoK: { name: '사이토 도시미쓰', type: 'cavalry', troops: 940, attack: 90, defense: 78, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  akechiS: { name: '아케치 히데미쓰', type: 'cavalry', troops: 910, attack: 89, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  akechiMi: { name: '아케치 미쓰타다', type: 'infantry', troops: 1060, attack: 86, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 조지 워싱턴 편. 이름과 행적은 어빙과 마셜의 『워싱턴의 생애』, 피스크의 『미국 독립 혁명』을 따르고, 병과와 능력치는 각색이다. 워싱턴은 제퍼슨이 “당대에 말을 가장 잘 타는 사람”이라고 적은 사람이라 기병이다.
  // 이름이 같은 사람이 많아 id 뒤에 이름의 첫 글자를 붙였다. 장다니엘 뒤마는 프랑스령 캐나다의 장교, 앨런 매클레인은 아군 정찰대장과 퀘벡을 지킨 영국 대령이 서로 다른 사람이다.
  soldierFrigate: { name: '프리깃', soldier: true, type: 'infantry', sea: 'frigate', troops: 780, attack: 66, defense: 62, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  soldierLiner: { name: '전열함', soldier: true, type: 'infantry', sea: 'liner', troops: 900, attack: 68, defense: 68, intellect: 45, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  washington: { name: '조지 워싱턴', type: 'cavalry', sea: 'frigate', troops: 900, attack: 88, defense: 81, intellect: 90, tactics: { confuse: 1, heal: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  stephen: { name: '애덤 스티븐', type: 'musket', troops: 900, attack: 85, defense: 76, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  halfking: { name: '타나차리슨', type: 'infantry', troops: 1070, attack: 86, defense: 80, intellect: 82, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gistC: { name: '크리스토퍼 기스트', type: 'musket', troops: 870, attack: 87, defense: 74, intellect: 78, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  vanbraam: { name: '야코프 판브람', type: 'strategist', troops: 620, attack: 48, defense: 56, intellect: 80, tactics: { confuse: 2, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  mackay: { name: '제임스 매카이', type: 'musket', troops: 860, attack: 85, defense: 77, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  craik: { name: '제임스 크레이크', type: 'healer', troops: 860, attack: 52, defense: 68, intellect: 84, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  peyroney: { name: '윌리엄 페로니', type: 'infantry', troops: 1070, attack: 85, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stewartR: { name: '로버트 스튜어트', type: 'cavalry', troops: 900, attack: 87, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lewisA: { name: '앤드루 루이스', type: 'infantry', troops: 1090, attack: 86, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bullitt: { name: '토머스 불릿', type: 'infantry', troops: 1090, attack: 87, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mercer: { name: '휴 머서', type: 'infantry', troops: 1090, attack: 87, defense: 83, intellect: 74, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  braddock: { name: '에드워드 브래독', type: 'infantry', troops: 1070, attack: 84, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  burton: { name: '랠프 버튼', type: 'musket', troops: 870, attack: 84, defense: 77, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  gageT: { name: '토머스 게이지', type: 'infantry', troops: 1090, attack: 83, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  parkerJ: { name: '존 파커', type: 'musket', troops: 900, attack: 85, defense: 74, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  buttrick: { name: '존 버트릭', type: 'musket', troops: 880, attack: 86, defense: 75, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  heath: { name: '윌리엄 히스', type: 'infantry', troops: 1080, attack: 82, defense: 82, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  warrenJ: { name: '조지프 워런', type: 'healer', troops: 880, attack: 60, defense: 74, intellect: 84, tactics: { heal: 3 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  prescott: { name: '윌리엄 프레스콧', type: 'infantry', troops: 1100, attack: 88, defense: 85, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  putnam: { name: '이스라엘 퍼트넘', type: 'infantry', troops: 1070, attack: 89, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stark: { name: '존 스타크', type: 'musket', troops: 900, attack: 92, defense: 80, intellect: 76, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  knowlton: { name: '토머스 놀턴', type: 'musket', troops: 880, attack: 90, defense: 78, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  salemPoor: { name: '세일럼 푸어', type: 'musket', troops: 870, attack: 90, defense: 76, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  gridley: { name: '리처드 그리들리', type: 'cannon', troops: 840, attack: 80, defense: 72, intellect: 76, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  allen: { name: '이선 앨런', type: 'infantry', troops: 1100, attack: 89, defense: 78, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  warnerS: { name: '세스 워너', type: 'musket', troops: 890, attack: 88, defense: 79, intellect: 70, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  arnold: { name: '베네딕트 아널드', type: 'infantry', sea: 'frigate', troops: 1060, attack: 93, defense: 80, intellect: 82, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  montgomeryR: { name: '리처드 몽고메리', type: 'infantry', troops: 1080, attack: 87, defense: 82, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lamb: { name: '존 램', type: 'cannon', troops: 840, attack: 82, defense: 68, intellect: 68, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  morgan: { name: '대니얼 모건', type: 'musket', troops: 900, attack: 93, defense: 78, intellect: 82, tactics: { confuse: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  greene: { name: '너새니얼 그린', type: 'infantry', troops: 1060, attack: 86, defense: 85, intellect: 92, tactics: { confuse: 2, heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sullivan: { name: '존 설리번', type: 'infantry', troops: 1090, attack: 85, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  knox: { name: '헨리 녹스', type: 'cannon', troops: 850, attack: 86, defense: 70, intellect: 82, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  woodford: { name: '윌리엄 우드퍼드', type: 'musket', troops: 890, attack: 86, defense: 78, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  caswell: { name: '리처드 캐스웰', type: 'musket', troops: 880, attack: 85, defense: 78, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  lillington: { name: '알렉산더 릴링턴', type: 'infantry', troops: 1100, attack: 84, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moultrie: { name: '윌리엄 몰트리', type: 'cannon', troops: 830, attack: 84, defense: 82, intellect: 74, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  thomson: { name: '윌리엄 톰슨', type: 'musket', troops: 870, attack: 88, defense: 76, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  marion: { name: '프랜시스 매리언', type: 'cavalry', troops: 910, attack: 88, defense: 76, intellect: 88, tactics: { confuse: 2 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  leeC: { name: '찰스 리', type: 'infantry', troops: 1080, attack: 80, defense: 78, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stirling: { name: '스털링 경', type: 'infantry', troops: 1070, attack: 88, defense: 84, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  smallwood: { name: '윌리엄 스몰우드', type: 'infantry', troops: 1090, attack: 86, defense: 83, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  haslet: { name: '존 해즐릿', type: 'infantry', troops: 1070, attack: 88, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gistM: { name: '모디카이 기스트', type: 'infantry', troops: 1070, attack: 88, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hand: { name: '에드워드 핸드', type: 'musket', troops: 870, attack: 88, defense: 77, intellect: 74, tactics: { heal: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  glover: { name: '존 글로버', type: 'infantry', sea: 'frigate', troops: 1060, attack: 86, defense: 83, intellect: 78, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mifflin: { name: '토머스 미플린', type: 'infantry', troops: 1070, attack: 81, defense: 78, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hamiltonA: { name: '알렉산더 해밀턴', type: 'cannon', troops: 820, attack: 87, defense: 70, intellect: 88, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  reed: { name: '조지프 리드', type: 'cavalry', troops: 910, attack: 83, defense: 75, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  leitch: { name: '앤드루 리치', type: 'musket', troops: 890, attack: 87, defense: 76, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  weedon: { name: '조지 위든', type: 'infantry', troops: 1080, attack: 84, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mcdougall: { name: '알렉산더 맥두걸', type: 'infantry', troops: 1080, attack: 85, defense: 81, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  magaw: { name: '로버트 머고', type: 'infantry', troops: 1060, attack: 83, defense: 83, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rawlings: { name: '모지스 롤링스', type: 'musket', troops: 870, attack: 89, defense: 78, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  cadwaladerL: { name: '램버트 캐드월러더', type: 'infantry', troops: 1090, attack: 84, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  washingtonW: { name: '윌리엄 워싱턴', type: 'cavalry', troops: 920, attack: 91, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  monroe: { name: '제임스 먼로', type: 'infantry', troops: 1070, attack: 86, defense: 76, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  forrest: { name: '토머스 포레스트', type: 'cannon', troops: 850, attack: 84, defense: 68, intellect: 64, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  wooster: { name: '데이비드 우스터', type: 'infantry', troops: 1080, attack: 84, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  herkimer: { name: '니컬러스 허키머', type: 'infantry', troops: 1060, attack: 86, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  willett: { name: '마리너스 윌렛', type: 'musket', troops: 890, attack: 90, defense: 78, intellect: 76, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  gansevoort: { name: '피터 간스보트', type: 'infantry', troops: 1070, attack: 84, defense: 86, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  francisE: { name: '에버니저 프랜시스', type: 'infantry', troops: 1070, attack: 88, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gates: { name: '허레이쇼 게이츠', type: 'strategist', troops: 640, attack: 48, defense: 58, intellect: 78, tactics: { confuse: 2, heal: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  dearborn: { name: '헨리 디어본', type: 'musket', troops: 860, attack: 88, defense: 78, intellect: 68, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  poor: { name: '이넉 푸어', type: 'infantry', troops: 1090, attack: 87, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  learned: { name: '이베네저 러니드', type: 'infantry', troops: 1070, attack: 86, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kosciuszko: { name: '타데우시 코시치우슈코', type: 'strategist', troops: 660, attack: 52, defense: 64, intellect: 92, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  clintonG: { name: '조지 클린턴', type: 'infantry', troops: 1060, attack: 83, defense: 82, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  clintonJ: { name: '제임스 클린턴', type: 'cannon', troops: 850, attack: 82, defense: 72, intellect: 68, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  maxwell: { name: '윌리엄 맥스웰', type: 'musket', troops: 880, attack: 87, defense: 78, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  wayne: { name: '앤서니 웨인', type: 'infantry', troops: 1090, attack: 93, defense: 81, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lafayette: { name: '라파예트', type: 'cavalry', troops: 940, attack: 87, defense: 78, intellect: 80, tactics: { heal: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  muhlenberg: { name: '피터 뮬런버그', type: 'infantry', troops: 1060, attack: 87, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pulaski: { name: '카지미에시 풀라스키', type: 'cavalry', troops: 910, attack: 92, defense: 76, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  greeneC: { name: '크리스토퍼 그린', type: 'infantry', troops: 1080, attack: 88, defense: 85, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  duplessis: { name: '토마 뒤플레시', type: 'cannon', troops: 850, attack: 88, defense: 70, intellect: 76, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  smithSam: { name: '새뮤얼 스미스', type: 'infantry', troops: 1090, attack: 85, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hazelwood: { name: '존 헤이즐우드', type: 'infantry', sea: 'frigate', troops: 1090, attack: 85, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mclane: { name: '앨런 매클레인', type: 'cavalry', troops: 940, attack: 88, defense: 75, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  steuben: { name: '프리드리히 폰 슈토이벤', type: 'infantry', troops: 1090, attack: 84, defense: 85, intellect: 84, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thacher: { name: '제임스 대처', type: 'healer', troops: 840, attack: 50, defense: 67, intellect: 82, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  proctor: { name: '토머스 프록터', type: 'cannon', troops: 840, attack: 85, defense: 68, intellect: 62, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  clarkG: { name: '조지 로저스 클라크', type: 'musket', troops: 870, attack: 89, defense: 79, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  leeH: { name: '헨리 리', type: 'cavalry', troops: 920, attack: 91, defense: 76, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fleury: { name: '프랑수아 드 플뢰리', type: 'infantry', troops: 1090, attack: 90, defense: 81, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jonesJP: { name: '존 폴 존스', type: 'infantry', sea: 'frigate', troops: 1080, attack: 91, defense: 82, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  daleR: { name: '리처드 데일', type: 'infantry', sea: 'frigate', troops: 1090, attack: 87, defense: 79, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lincolnB: { name: '벤저민 링컨', type: 'infantry', troops: 1080, attack: 82, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  destaing: { name: '데스탱 백작', type: 'infantry', sea: 'liner', troops: 1080, attack: 84, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  laurens: { name: '존 로런스', type: 'infantry', troops: 1080, attack: 90, defense: 76, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kalb: { name: '요한 데 칼프', type: 'infantry', troops: 1060, attack: 91, defense: 86, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stevensE: { name: '에드워드 스티븐스', type: 'infantry', troops: 1060, attack: 85, defense: 79, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sumter: { name: '토머스 섬터', type: 'cavalry', troops: 920, attack: 90, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  daytonE: { name: '일라이어스 데이턴', type: 'infantry', troops: 1100, attack: 85, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  angell: { name: '이즈리얼 에인절', type: 'infantry', troops: 1080, attack: 86, defense: 84, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  campbellW: { name: '윌리엄 캠벨', type: 'musket', troops: 900, attack: 91, defense: 78, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  shelby: { name: '아이작 셸비', type: 'musket', troops: 880, attack: 90, defense: 78, intellect: 72, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  sevier: { name: '존 서비어', type: 'musket', troops: 900, attack: 90, defense: 77, intellect: 70, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  pickens: { name: '앤드루 피켄스', type: 'musket', troops: 900, attack: 88, defense: 78, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  howardJ: { name: '존 이거 하워드', type: 'infantry', troops: 1100, attack: 90, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  williamsO: { name: '오소 윌리엄스', type: 'infantry', troops: 1060, attack: 86, defense: 82, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kirkwood: { name: '로버트 커크우드', type: 'infantry', troops: 1100, attack: 91, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stclair: { name: '아서 세인트클레어', type: 'infantry', troops: 1100, attack: 84, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hugerI: { name: '아이작 휴저', type: 'infantry', troops: 1080, attack: 84, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  davidsonW: { name: '윌리엄 데이비드슨', type: 'musket', troops: 890, attack: 87, defense: 77, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  sumner: { name: '제스로 섬너', type: 'infantry', troops: 1070, attack: 84, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jamesArm: { name: '제임스 아미스테드', type: 'strategist', troops: 630, attack: 50, defense: 58, intellect: 92, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  ledyard: { name: '윌리엄 레드야드', type: 'cannon', troops: 830, attack: 80, defense: 74, intellect: 62, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  rochambeau: { name: '로샹보 백작', type: 'infantry', troops: 1080, attack: 85, defense: 86, intellect: 84, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  viomenil: { name: '비오메닐 남작', type: 'infantry', troops: 1080, attack: 88, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  deuxponts: { name: '되퐁 백작', type: 'infantry', troops: 1080, attack: 89, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lauzun: { name: '로죙 공작', type: 'cavalry', troops: 910, attack: 91, defense: 77, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gimat: { name: '장조제프 드 지마', type: 'infantry', troops: 1060, attack: 87, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  degrasse: { name: '드 그라스 백작', type: 'infantry', sea: 'liner', troops: 1070, attack: 87, defense: 84, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bougainville: { name: '부갱빌 백작', type: 'infantry', sea: 'liner', troops: 1070, attack: 86, defense: 81, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  barrasL: { name: '드 바라스 백작', type: 'infantry', sea: 'liner', troops: 1070, attack: 83, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 맞선 사람들
  jumonville: { name: '쿨롱 드 주몽빌', type: 'infantry', troops: 1090, attack: 82, defense: 78, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  villiers: { name: '쿨롱 드 빌리에', type: 'musket', troops: 900, attack: 86, defense: 79, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  dumasJ: { name: '장다니엘 뒤마', type: 'musket', troops: 880, attack: 86, defense: 78, intellect: 76, tactics: { confuse: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  ligneris: { name: '프랑수아마리 드 리녜리', type: 'infantry', troops: 1070, attack: 85, defense: 80, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aubry: { name: '샤를 오브리', type: 'infantry', troops: 1080, attack: 86, defense: 79, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pitcairn: { name: '존 피트케언', type: 'infantry', troops: 1090, attack: 85, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  smithF: { name: '프랜시스 스미스', type: 'infantry', troops: 1100, attack: 82, defense: 80, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  percyH: { name: '휴 퍼시', type: 'infantry', troops: 1100, attack: 86, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  delaplace: { name: '윌리엄 들라플라스', type: 'infantry', troops: 1090, attack: 80, defense: 80, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  howeW: { name: '윌리엄 하우', type: 'infantry', troops: 1080, attack: 87, defense: 84, intellect: 76, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pigot: { name: '로버트 피곳', type: 'infantry', troops: 1080, attack: 86, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  clintonH: { name: '헨리 클린턴', type: 'infantry', troops: 1070, attack: 86, defense: 83, intellect: 78, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fordyce: { name: '찰스 포다이스', type: 'infantry', troops: 1090, attack: 88, defense: 78, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mcleodD: { name: '도널드 매클라우드', type: 'infantry', troops: 1070, attack: 88, defense: 76, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  macdonaldD: { name: '도널드 맥도널드', type: 'infantry', troops: 1100, attack: 84, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  carleton: { name: '가이 칼턴', type: 'infantry', sea: 'frigate', troops: 1070, attack: 84, defense: 85, intellect: 82, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  maclean: { name: '앨런 매클레인 대령', type: 'infantry', troops: 1070, attack: 87, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  parkerP: { name: '피터 파커', type: 'infantry', sea: 'liner', troops: 1060, attack: 85, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pringle: { name: '토머스 프링글', type: 'infantry', sea: 'frigate', troops: 1090, attack: 85, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  grantJ: { name: '제임스 그랜트', type: 'infantry', troops: 1100, attack: 84, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cornwallis: { name: '찰스 콘월리스', type: 'infantry', troops: 1070, attack: 90, defense: 84, intellect: 78, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  heister: { name: '레오폴트 필리프 폰 하이스터', type: 'infantry', troops: 1070, attack: 85, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  donop: { name: '카를 폰 도노프', type: 'infantry', troops: 1100, attack: 88, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  leslieA: { name: '알렉산더 레슬리', type: 'infantry', troops: 1090, attack: 85, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rall: { name: '요한 랄', type: 'infantry', troops: 1080, attack: 91, defense: 80, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  knyphausen: { name: '빌헬름 폰 크니프하우젠', type: 'infantry', troops: 1100, attack: 87, defense: 85, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mathewE: { name: '에드워드 매슈', type: 'infantry', troops: 1060, attack: 85, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mawhood: { name: '찰스 모후드', type: 'infantry', troops: 1070, attack: 87, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tryon: { name: '윌리엄 트라이언', type: 'infantry', troops: 1080, attack: 82, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fraserS: { name: '사이먼 프레이저', type: 'musket', troops: 870, attack: 90, defense: 80, intellect: 76, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  riedesel: { name: '프리드리히 아돌프 리데젤', type: 'infantry', troops: 1060, attack: 88, defense: 84, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  brant: { name: '조지프 브랜트', type: 'musket', troops: 860, attack: 90, defense: 79, intellect: 86, tactics: { confuse: 2 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  johnsonJ: { name: '존 존슨', type: 'infantry', troops: 1070, attack: 84, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stleger: { name: '배리 세인트레저', type: 'infantry', troops: 1090, attack: 83, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baum: { name: '프리드리히 바움', type: 'infantry', troops: 1070, attack: 85, defense: 83, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  breymann: { name: '하인리히 브라이만', type: 'infantry', troops: 1060, attack: 87, defense: 84, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  burgoyne: { name: '존 버고인', type: 'infantry', troops: 1060, attack: 86, defense: 81, intellect: 72, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hamiltonJ: { name: '제임스 해밀턴 준장', type: 'infantry', troops: 1100, attack: 84, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vaughan: { name: '존 본', type: 'infantry', troops: 1070, attack: 87, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  campbellA: { name: '아치볼드 캠벨', type: 'infantry', troops: 1080, attack: 86, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  greyC: { name: '찰스 그레이', type: 'infantry', troops: 1070, attack: 91, defense: 79, intellect: 72, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  musgrave: { name: '토머스 머스그레이브', type: 'musket', troops: 900, attack: 86, defense: 86, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  reynoldsF: { name: '프랜시스 레이놀즈', type: 'infantry', sea: 'liner', troops: 1060, attack: 84, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  monckton: { name: '헨리 몽크턴', type: 'infantry', troops: 1090, attack: 90, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hamiltonH: { name: '헨리 해밀턴', type: 'infantry', troops: 1080, attack: 80, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  boydJ: { name: '존 보이드', type: 'musket', troops: 900, attack: 84, defense: 78, intellect: 58, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  johnsonH: { name: '헨리 존슨', type: 'infantry', troops: 1100, attack: 85, defense: 83, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sutherland: { name: '윌리엄 서덜랜드', type: 'infantry', troops: 1080, attack: 83, defense: 81, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  butlerJ: { name: '존 버틀러', type: 'musket', troops: 890, attack: 87, defense: 79, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  sayenqueraghta: { name: '사옌케라그타', type: 'infantry', troops: 1070, attack: 89, defense: 82, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pearsonR: { name: '리처드 피어슨', type: 'infantry', sea: 'frigate', troops: 1080, attack: 86, defense: 83, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  prevost: { name: '오귀스탱 프레보', type: 'infantry', troops: 1080, attack: 84, defense: 85, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  maitlandJ: { name: '존 메이틀랜드', type: 'infantry', troops: 1070, attack: 89, defense: 84, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rawdon: { name: '로던 경', type: 'infantry', troops: 1070, attack: 90, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tarleton: { name: '배너스터 탈턴', type: 'cavalry', troops: 930, attack: 93, defense: 74, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  carden: { name: '존 카든', type: 'infantry', troops: 1070, attack: 84, defense: 79, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ferguson: { name: '패트릭 퍼거슨', type: 'musket', troops: 890, attack: 92, defense: 77, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  webster: { name: '제임스 웹스터', type: 'infantry', troops: 1100, attack: 90, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cruger: { name: '존 크루거', type: 'infantry', troops: 1090, attack: 85, defense: 86, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stewartA: { name: '알렉산더 스튜어트', type: 'infantry', troops: 1090, attack: 86, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  majoribanks: { name: '존 마저리뱅크스', type: 'infantry', troops: 1100, attack: 90, defense: 85, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  eyreE: { name: '에드먼드 에어', type: 'infantry', troops: 1070, attack: 85, defense: 80, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gravesT: { name: '토머스 그레이브스', type: 'infantry', sea: 'liner', troops: 1080, attack: 84, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  drakeF: { name: '프랜시스 드레이크 제독', type: 'infantry', sea: 'liner', troops: 1100, attack: 87, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hoodS: { name: '새뮤얼 후드', type: 'infantry', sea: 'liner', troops: 1100, attack: 88, defense: 81, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  simcoe: { name: '존 그레이브스 심코', type: 'musket', troops: 860, attack: 89, defense: 78, intellect: 76, tactics: { confuse: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  abercrombyR: { name: '로버트 애버크롬비', type: 'infantry', troops: 1100, attack: 87, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dundasT: { name: '토머스 던다스', type: 'infantry', troops: 1090, attack: 84, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  campbellM: { name: '캠벨 소령', type: 'infantry', troops: 1100, attack: 86, defense: 83, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  blueJacket: { name: '블루 재킷', type: 'infantry', troops: 1090, attack: 90, defense: 81, intellect: 80, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  turkeyFoot: { name: '터키 풋', type: 'musket', troops: 900, attack: 90, defense: 78, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  // 유비 편. 능력치는 모두 게임용 각색이다.
  chengyuanzhi: { name: '정원지', type: 'infantry', troops: 1050, attack: 80, defense: 74, intellect: 40, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dengmao: { name: '등무', type: 'cavalry', troops: 950, attack: 81, defense: 70, intellect: 38, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangchunWu: { name: '장순', type: 'horsearcher', troops: 880, attack: 80, defense: 72, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  xiapiBandit: { name: '하비 도적 두목', type: 'infantry', troops: 1050, attack: 79, defense: 74, intellect: 42, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gaotangBandit: { name: '고당 도적 두목', type: 'spear', troops: 1000, attack: 80, defense: 74, intellect: 44, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  guanhai: { name: '관해', type: 'infantry', troops: 1110, attack: 84, defense: 76, intellect: 40, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tiankai: { name: '전해', type: 'cavalry', troops: 950, attack: 80, defense: 74, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gongsunzan: { name: '공손찬', type: 'horsearcher', troops: 940, attack: 87, defense: 74, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  taishici: { name: '태사자', type: 'horsearcher', troops: 940, attack: 90, defense: 75, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  zouding: { name: '추정', type: 'spear', troops: 1000, attack: 76, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangshiping: { name: '장세평', type: 'healer', troops: 880, attack: 56, defense: 68, intellect: 72, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  liuziping: { name: '유자평', type: 'infantry', troops: 1050, attack: 76, defense: 74, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  guanqiuyi: { name: '관구의', type: 'infantry', troops: 1050, attack: 77, defense: 76, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jianyong: { name: '간옹', type: 'strategist', troops: 720, attack: 50, defense: 58, intellect: 84, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  mizhu: { name: '미축', type: 'healer', troops: 880, attack: 56, defense: 70, intellect: 78, tactics: { heal: 5 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  mifang: { name: '미방', type: 'cavalry', troops: 950, attack: 78, defense: 71, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sunqian: { name: '손건', type: 'strategist', troops: 720, attack: 50, defense: 58, intellect: 86, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  chendeng: { name: '진등', type: 'strategist', troops: 760, attack: 60, defense: 64, intellect: 90, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  chendao: { name: '진도', type: 'spear', troops: 1040, attack: 84, defense: 82, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  jiling: { name: '기령', type: 'cavalry', troops: 990, attack: 85, defense: 76, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chezhou: { name: '차주', type: 'infantry', troops: 1050, attack: 78, defense: 77, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liudaiCao: { name: '유대', type: 'cavalry', troops: 950, attack: 79, defense: 73, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangzhong: { name: '왕충', type: 'infantry', troops: 1050, attack: 78, defense: 74, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gongdu: { name: '공도', type: 'infantry', troops: 1050, attack: 79, defense: 73, intellect: 42, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caiyang: { name: '채양', type: 'cavalry', troops: 970, attack: 83, defense: 73, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  guanping: { name: '관평', type: 'infantry', troops: 1070, attack: 84, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhoucang: { name: '주창', type: 'infantry', troops: 1090, attack: 85, defense: 78, intellect: 38, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liaohua: { name: '요화', type: 'spear', troops: 1000, attack: 80, defense: 78, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  xiahoulan: { name: '하후란', type: 'spear', troops: 1000, attack: 78, defense: 77, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liufeng: { name: '유봉', type: 'cavalry', troops: 970, attack: 86, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  weiyan: { name: '위연', type: 'infantry', troops: 1110, attack: 89, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yiji: { name: '이적', type: 'healer', troops: 880, attack: 55, defense: 68, intellect: 82, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  zhugeliang: { name: '제갈량', type: 'strategist', troops: 780, attack: 54, defense: 62, intellect: 99, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  pangtong: { name: '방통', type: 'strategist', troops: 760, attack: 54, defense: 58, intellect: 97, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  maliang: { name: '마량', type: 'healer', troops: 880, attack: 56, defense: 68, intellect: 86, tactics: { heal: 5 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  chunyudao: { name: '순우도', type: 'cavalry', troops: 950, attack: 80, defense: 72, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  caimao: { name: '채모', type: 'infantry', sea: 'nuseon', troops: 1050, attack: 79, defense: 77, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liuqi: { name: '유기', type: 'healer', troops: 880, attack: 58, defense: 68, intellect: 72, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  lusu: { name: '노숙', type: 'strategist', troops: 780, attack: 58, defense: 66, intellect: 92, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  lingtong: { name: '능통', type: 'infantry', troops: 1070, attack: 85, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  niujin: { name: '우금(牛金)', type: 'infantry', troops: 1070, attack: 84, defense: 77, intellect: 40, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jinxuan: { name: '금선', type: 'infantry', troops: 1050, attack: 76, defense: 74, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hanxuan: { name: '한현', type: 'cavalry', troops: 950, attack: 75, defense: 72, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yangling: { name: '양령', type: 'spear', troops: 1000, attack: 79, defense: 73, intellect: 40, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhaofan: { name: '조범', type: 'strategist', troops: 720, attack: 52, defense: 58, intellect: 74, tactics: { fire: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  chenying: { name: '진응', type: 'cavalry', troops: 950, attack: 80, defense: 71, intellect: 38, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baolong: { name: '포륭', type: 'archer', troops: 850, attack: 82, defense: 70, intellect: 38, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  liudu: { name: '유도', type: 'infantry', troops: 1050, attack: 73, defense: 74, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xingdaorong: { name: '형도영', type: 'infantry', troops: 1090, attack: 86, defense: 74, intellect: 34, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhuoying: { name: '탁응', type: 'spear', troops: 1000, attack: 79, defense: 77, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mengda: { name: '맹달', type: 'cavalry', troops: 950, attack: 82, defense: 74, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhoushan: { name: '주선', type: 'infantry', sea: 'nuseon', troops: 1050, attack: 79, defense: 74, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yanghuai: { name: '양회', type: 'spear', troops: 1000, attack: 80, defense: 77, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gaopei: { name: '고패', type: 'infantry', troops: 1050, attack: 81, defense: 75, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhangren: { name: '장임', type: 'archer', troops: 910, attack: 87, defense: 78, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  lingbao: { name: '냉포', type: 'cavalry', troops: 950, attack: 82, defense: 73, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liugui: { name: '유괴', type: 'spear', troops: 1000, attack: 80, defense: 77, intellect: 54, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  dengxian: { name: '등현', type: 'infantry', troops: 1050, attack: 79, defense: 75, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liyan: { name: '이엄', type: 'infantry', troops: 1090, attack: 85, defense: 80, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  feiguan: { name: '비관', type: 'cavalry', troops: 950, attack: 78, defense: 72, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wuyi: { name: '오의', type: 'spear', troops: 1020, attack: 82, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  huojun: { name: '곽준', type: 'archer', troops: 910, attack: 82, defense: 82, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  fujin: { name: '부금', type: 'infantry', troops: 1050, attack: 78, defense: 75, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xiangcun: { name: '향존', type: 'cavalry', troops: 950, attack: 80, defense: 72, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liuxun: { name: '유순', type: 'infantry', troops: 1050, attack: 79, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yanyan: { name: '엄안', type: 'archer', troops: 890, attack: 84, defense: 79, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  leitong: { name: '뇌동', type: 'infantry', troops: 1050, attack: 83, defense: 75, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wulan: { name: '오란', type: 'cavalry', troops: 950, attack: 83, defense: 73, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jiangyangCaptain: { name: '강양을 지키는 장수', type: 'infantry', sea: 'nuseon', troops: 1050, attack: 79, defense: 76, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhangyi: { name: '장예', type: 'strategist', troops: 760, attack: 60, defense: 66, intellect: 80, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  liuzhang: { name: '유장', type: 'healer', troops: 880, attack: 54, defense: 68, intellect: 60, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  madai: { name: '마대', type: 'cavalry', troops: 970, attack: 84, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huangquan: { name: '황권', type: 'strategist', troops: 780, attack: 62, defense: 68, intellect: 90, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  duhu: { name: '두호', type: 'spear', troops: 1000, attack: 80, defense: 75, intellect: 44, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  pohu: { name: '박호', type: 'archer', troops: 850, attack: 81, defense: 71, intellect: 42, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  leiding: { name: '뇌정', type: 'spear', troops: 1000, attack: 80, defense: 75, intellect: 44, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  chenshi: { name: '진식', type: 'infantry', troops: 1050, attack: 80, defense: 77, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gaoxiang: { name: '고상', type: 'spear', troops: 1000, attack: 80, defense: 79, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangzhu: { name: '장저', type: 'cavalry', troops: 950, attack: 81, defense: 73, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  guohuai: { name: '곽회', type: 'horsearcher', troops: 880, attack: 81, defense: 74, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  zhaoyong: { name: '조옹', type: 'strategist', troops: 720, attack: 52, defense: 58, intellect: 76, tactics: { fire: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  zhangyiBogong: { name: '장익', type: 'spear', troops: 1000, attack: 81, defense: 79, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  caozhang: { name: '조창', type: 'cavalry', troops: 1010, attack: 91, defense: 76, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kuaiqi: { name: '괴기', type: 'infantry', troops: 1050, attack: 77, defense: 77, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lifu: { name: '이보', type: 'strategist', troops: 720, attack: 50, defense: 58, intellect: 76, tactics: { fire: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  shentan: { name: '신탐', type: 'infantry', troops: 1050, attack: 79, defense: 77, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shenyi: { name: '신의', type: 'spear', troops: 1000, attack: 79, defense: 76, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  maqin: { name: '마진', type: 'infantry', troops: 1050, attack: 80, defense: 74, intellect: 40, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gaosheng: { name: '고승', type: 'cavalry', troops: 950, attack: 80, defense: 72, intellect: 40, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaoding: { name: '고정', type: 'spear', troops: 1040, attack: 84, defense: 76, intellect: 46, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yanghong: { name: '양홍', type: 'strategist', troops: 720, attack: 52, defense: 60, intellect: 86, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  yinshu: { name: '은서', type: 'infantry', troops: 1050, attack: 81, defense: 77, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhugai: { name: '주개', type: 'cavalry', troops: 950, attack: 82, defense: 73, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhaolei: { name: '조루', type: 'healer', troops: 880, attack: 60, defense: 72, intellect: 70, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  panzhang: { name: '반장', type: 'infantry', troops: 1070, attack: 85, defense: 77, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhuran: { name: '주연', type: 'horsearcher', troops: 900, attack: 83, defense: 78, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  lvmeng: { name: '여몽', type: 'cavalry', troops: 990, attack: 86, defense: 78, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mazhongWu: { name: '마충(오)', type: 'cavalry', troops: 950, attack: 82, defense: 72, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiahoushang: { name: '하후상', type: 'cavalry', troops: 950, attack: 82, defense: 75, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wuban: { name: '오반', type: 'cavalry', troops: 970, attack: 83, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fengxi: { name: '풍습', type: 'infantry', troops: 1070, attack: 83, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhangnan: { name: '장남', type: 'spear', troops: 1020, attack: 83, defense: 77, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  shamoke: { name: '사마가', type: 'archer', troops: 890, attack: 87, defense: 74, intellect: 40, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  xiangchong: { name: '향총', type: 'spear', troops: 1000, attack: 80, defense: 81, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhaorong: { name: '조융', type: 'infantry', troops: 1050, attack: 79, defense: 76, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liyi: { name: '이이', type: 'cavalry', troops: 950, attack: 82, defense: 73, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liue: { name: '유아', type: 'infantry', troops: 1050, attack: 80, defense: 76, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sunhuan: { name: '손환', type: 'horsearcher', troops: 900, attack: 84, defense: 78, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  luxun: { name: '육손', type: 'strategist', troops: 800, attack: 66, defense: 72, intellect: 97, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  handang: { name: '한당', type: 'horsearcher', troops: 900, attack: 84, defense: 77, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  xusheng: { name: '서성', type: 'infantry', troops: 1090, attack: 85, defense: 80, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dingfeng: { name: '정봉', type: 'spear', troops: 1020, attack: 84, defense: 78, intellect: 54, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  furong: { name: '부융', type: 'infantry', troops: 1110, attack: 87, defense: 82, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chengji: { name: '정기', type: 'strategist', troops: 780, attack: 62, defense: 66, intellect: 78, tactics: { fire: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  mazhong: { name: '마충', type: 'spear', troops: 1000, attack: 80, defense: 79, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  chenhu: { name: '진홀', type: 'cavalry', troops: 950, attack: 80, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhengchuo: { name: '정작', type: 'infantry', troops: 1050, attack: 80, defense: 77, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huangyuan: { name: '황원', type: 'infantry', troops: 1090, attack: 83, defense: 76, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kongrong: { name: '공융', type: 'healer', troops: 880, attack: 54, defense: 66, intellect: 88, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  // 웰링턴 편. 이름과 행적은 휠러의 『웰링턴 이야기』, 오만과 네이피어의 『반도 전쟁사』, 사이본의 『워털루 전역』을 따르고, 병과와 능력치는 각색이다.
  // 이름이 같은 사람이 많아 id 뒤에 글자를 붙였다. 기록에 이름이 남지 않은 수비대장은 맡은 자리로 부른다.
  sherbrooke: { name: '존 셔브룩', type: 'infantry', troops: 1070, attack: 87, defense: 85, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  abercrombyRa: { name: '랠프 애버크롬비', type: 'infantry', troops: 1070, attack: 82, defense: 84, intellect: 78, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  floyd: { name: '존 플로이드', type: 'cavalry', troops: 920, attack: 87, defense: 74, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  harrisG: { name: '조지 해리스', type: 'strategist', troops: 620, attack: 56, defense: 74, intellect: 86, tactics: { heal: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  baird: { name: '데이비드 베어드', type: 'infantry', troops: 1100, attack: 90, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bistnapah: { name: '비스나파 판트', type: 'cavalry', troops: 940, attack: 86, defense: 74, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  purneah: { name: '푸르나이야', type: 'strategist', troops: 620, attack: 46, defense: 66, intellect: 90, tactics: { heal: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  stevensonJ: { name: '제임스 스티븐슨', type: 'infantry', troops: 1070, attack: 84, defense: 85, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  maxwellP: { name: '패트릭 맥스웰', type: 'cavalry', troops: 920, attack: 90, defense: 72, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gokhale: { name: '바푸 고칼레', type: 'cavalry', troops: 910, attack: 87, defense: 73, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  campbellC: { name: '콜린 캠벨', type: 'infantry', troops: 1100, attack: 89, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  campbell94: { name: '캠벨 대위', type: 'infantry', troops: 1070, attack: 88, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wallaceW: { name: '윌리엄 월리스', type: 'infantry', troops: 1070, attack: 85, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  linsingen: { name: '카를 린징겐', type: 'cavalry', troops: 920, attack: 86, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  crawfordC: { name: '캐틀린 크로퍼드', type: 'infantry', troops: 1090, attack: 85, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fergusonR: { name: '로널드 퍼거슨', type: 'infantry', troops: 1060, attack: 88, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stewartW: { name: '윌리엄 스튜어트', type: 'infantry', troops: 1060, attack: 89, defense: 74, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  spencerB: { name: '브렌트 스펜서', type: 'infantry', troops: 1090, attack: 82, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fane: { name: '헨리 페인', type: 'musket', troops: 860, attack: 86, defense: 77, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  trant: { name: '니컬러스 트랜트', type: 'musket', troops: 890, attack: 84, defense: 76, intellect: 72, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  anstruther: { name: '로버트 앤스트루더', type: 'infantry', troops: 1100, attack: 84, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lakeG: { name: '조지 레이크', type: 'infantry', troops: 1100, attack: 89, defense: 74, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  taylorC: { name: '찰스 테일러', type: 'cavalry', troops: 940, attack: 90, defense: 70, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mooreJ: { name: '존 무어', type: 'infantry', troops: 1060, attack: 88, defense: 87, intellect: 88, tactics: { heal: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hopeJ: { name: '존 호프', type: 'infantry', troops: 1080, attack: 86, defense: 86, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pagetE: { name: '에드워드 패짓', type: 'infantry', troops: 1090, attack: 87, defense: 85, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  napierC: { name: '찰스 네이피어', type: 'infantry', troops: 1070, attack: 88, defense: 80, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  napierG: { name: '조지 네이피어', type: 'infantry', troops: 1060, attack: 87, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  napierW: { name: '윌리엄 네이피어', type: 'infantry', troops: 1070, attack: 87, defense: 81, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  plunket: { name: '톰 플렁킷', type: 'musket', troops: 870, attack: 92, defense: 66, intellect: 52, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  slade: { name: '존 슬레이드', type: 'cavalry', troops: 910, attack: 80, defense: 72, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  grantC: { name: '콜쿤 그랜트', type: 'cavalry', troops: 920, attack: 88, defense: 75, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  vivian: { name: '허시 비비안', type: 'cavalry', troops: 930, attack: 89, defense: 75, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  somersetE: { name: '에드워드 서머싯', type: 'cavalry', troops: 910, attack: 87, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  macara: { name: '로버트 매카라', type: 'infantry', troops: 1090, attack: 86, defense: 83, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  murrayG: { name: '조지 머리', type: 'strategist', troops: 650, attack: 50, defense: 68, intellect: 92, tactics: { confuse: 2, heal: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  fitzroy: { name: '피츠로이 서머싯', type: 'cavalry', troops: 910, attack: 82, defense: 76, intellect: 84, tactics: { heal: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  watersJ: { name: '존 워터스', type: 'cavalry', troops: 910, attack: 84, defense: 72, intellect: 88, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  amarantePrior: { name: '아마란테 수도원장', type: 'healer', troops: 840, attack: 52, defense: 68, intellect: 74, tactics: { heal: 3 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  silveira: { name: '프란시스쿠 실베이라', type: 'infantry', troops: 1090, attack: 84, defense: 78, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  langwerth: { name: '에른스트 랑베르트', type: 'infantry', troops: 1080, attack: 86, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  donkin: { name: '러펀 던킨', type: 'infantry', troops: 1090, attack: 83, defense: 78, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mackenzieJ: { name: '존 매켄지', type: 'infantry', troops: 1060, attack: 85, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  campbellA2: { name: '알렉산더 캠벨', type: 'infantry', troops: 1080, attack: 85, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cuesta: { name: '그레고리오 데 라 쿠에스타', type: 'cavalry', troops: 900, attack: 78, defense: 72, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  alava: { name: '미겔 데 알라바', type: 'strategist', troops: 640, attack: 54, defense: 68, intellect: 88, tactics: { heal: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  ponsonbyF: { name: '프레더릭 폰손비', type: 'cavalry', troops: 930, attack: 89, defense: 74, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  anson: { name: '조지 앤슨', type: 'cavalry', troops: 930, attack: 86, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cotton: { name: '스테이플턴 코튼', type: 'cavalry', troops: 930, attack: 89, defense: 77, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fletcherR: { name: '리처드 플레처', type: 'cannon', troops: 840, attack: 78, defense: 78, intellect: 90, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  dickson: { name: '알렉산더 딕슨', type: 'cannon', troops: 840, attack: 86, defense: 72, intellect: 88, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  guthrie: { name: '조지 거스리', type: 'healer', troops: 840, attack: 50, defense: 68, intellect: 88, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  mcgrigor: { name: '제임스 맥그리거', type: 'healer', troops: 870, attack: 52, defense: 70, intellect: 90, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  craufurd: { name: '로버트 크로퍼드', type: 'musket', troops: 860, attack: 91, defense: 82, intellect: 80, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  beckwith: { name: '시드니 벡위스', type: 'musket', troops: 900, attack: 90, defense: 82, intellect: 76, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  kincaid: { name: '존 킨케이드', type: 'musket', troops: 890, attack: 87, defense: 74, intellect: 76, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  harrySmith: { name: '해리 스미스', type: 'musket', troops: 880, attack: 88, defense: 74, intellect: 78, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  barnard: { name: '앤드루 바너드', type: 'musket', troops: 860, attack: 88, defense: 80, intellect: 70, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  rossH: { name: '휴 로스', type: 'cannon', troops: 840, attack: 88, defense: 68, intellect: 74, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  ramsayN: { name: '노먼 램지', type: 'cannon', troops: 830, attack: 89, defense: 66, intellect: 60, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  elderG: { name: '조지 엘더', type: 'musket', troops: 860, attack: 86, defense: 76, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  pack: { name: '데니스 팩', type: 'infantry', troops: 1060, attack: 87, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cole: { name: '로리 콜', type: 'infantry', troops: 1100, attack: 88, defense: 86, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  leith: { name: '제임스 리스', type: 'infantry', troops: 1100, attack: 88, defense: 83, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  grattan: { name: '윌리엄 그래턴', type: 'infantry', troops: 1090, attack: 85, defense: 77, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mackinnon: { name: '헨리 매키넌', type: 'infantry', troops: 1090, attack: 87, defense: 81, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wallaceA: { name: '알렉산더 월리스', type: 'infantry', troops: 1100, attack: 91, defense: 80, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cadogan: { name: '헨리 캐도건', type: 'infantry', troops: 1080, attack: 90, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cameronP: { name: '필립스 캐머런', type: 'infantry', troops: 1070, attack: 88, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  williamsW: { name: '윌리엄 윌리엄스', type: 'musket', troops: 890, attack: 86, defense: 77, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  houstonW: { name: '윌리엄 휴스턴', type: 'infantry', troops: 1070, attack: 82, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  arentsschildt: { name: '프리드리히 아렌스실트', type: 'cavalry', troops: 900, attack: 87, defense: 77, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  graham: { name: '토머스 그레이엄', type: 'infantry', troops: 1100, attack: 88, defense: 84, intellect: 78, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  brownJ: { name: '존 브라운', type: 'infantry', troops: 1070, attack: 89, defense: 76, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  goughH: { name: '휴 고프', type: 'infantry', troops: 1060, attack: 89, defense: 79, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  duncanA: { name: '알렉산더 던컨', type: 'cannon', troops: 850, attack: 86, defense: 70, intellect: 72, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  beresford: { name: '윌리엄 베리스퍼드', type: 'infantry', troops: 1070, attack: 89, defense: 84, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  longR: { name: '로버트 롱', type: 'cavalry', troops: 940, attack: 81, defense: 74, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  madden: { name: '조지 매든', type: 'cavalry', troops: 920, attack: 82, defense: 73, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lumley: { name: '윌리엄 럼리', type: 'cavalry', troops: 940, attack: 86, defense: 80, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hardinge: { name: '헨리 하딩', type: 'strategist', troops: 660, attack: 58, defense: 70, intellect: 87, tactics: { confuse: 2, heal: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  hoghton: { name: '대니얼 호턴', type: 'infantry', troops: 1100, attack: 88, defense: 83, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  inglis: { name: '윌리엄 잉글리스', type: 'infantry', troops: 1070, attack: 87, defense: 88, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  blakeJ: { name: '호아킨 블라케', type: 'strategist', troops: 620, attack: 54, defense: 66, intellect: 80, tactics: { confuse: 2, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  castanos: { name: '프란시스코 하비에르 카스타뇨스', type: 'strategist', troops: 620, attack: 54, defense: 70, intellect: 84, tactics: { heal: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  zayas: { name: '호세 데 사야스', type: 'infantry', troops: 1080, attack: 87, defense: 88, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  altenC: { name: '카를 폰 알텐', type: 'infantry', troops: 1100, attack: 85, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  altenV: { name: '빅토어 폰 알텐', type: 'cavalry', troops: 930, attack: 84, defense: 78, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  colville: { name: '찰스 콜빌', type: 'infantry', troops: 1090, attack: 86, defense: 85, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ridge: { name: '헨리 리지', type: 'infantry', troops: 1090, attack: 92, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pakenham: { name: '에드워드 패크넘', type: 'infantry', troops: 1080, attack: 91, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ashworth: { name: '찰스 애슈워스', type: 'infantry', troops: 1060, attack: 84, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cameronJ: { name: '존 캐머런', type: 'infantry', troops: 1060, attack: 91, defense: 82, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  morillo: { name: '파블로 모리요', type: 'infantry', troops: 1070, attack: 87, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gurwood: { name: '존 거우드', type: 'infantry', troops: 1060, attack: 89, defense: 76, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kempt: { name: '제임스 켐프트', type: 'infantry', troops: 1060, attack: 88, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  walkerG: { name: '조지 워커', type: 'infantry', troops: 1080, attack: 89, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hayA: { name: '앤드루 헤이', type: 'infantry', troops: 1080, attack: 85, defense: 81, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  burgoyneJF: { name: '존 폭스 버고인', type: 'cannon', troops: 860, attack: 78, defense: 74, intellect: 88, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  jonesJ: { name: '존 토머스 존스', type: 'strategist', troops: 640, attack: 52, defense: 68, intellect: 88, tactics: { fire: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  clinton: { name: '헨리 클린턴 2세', type: 'infantry', troops: 1100, attack: 85, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bock: { name: '에버하르트 폰 보크', type: 'cavalry', troops: 900, attack: 91, defense: 76, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lemarchant: { name: '존 가스파르 르마르샹', type: 'cavalry', troops: 900, attack: 92, defense: 74, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  urban: { name: '벤저민 더반', type: 'cavalry', troops: 910, attack: 83, defense: 75, intellect: 82, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  spryW: { name: '윌리엄 스프라이', type: 'infantry', troops: 1100, attack: 83, defense: 79, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cocks: { name: '에드워드 찰스 콕스', type: 'cavalry', troops: 910, attack: 89, defense: 74, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  oswald: { name: '존 오스왈드', type: 'infantry', troops: 1060, attack: 85, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  halkettC: { name: '콜린 할켓', type: 'infantry', troops: 1070, attack: 87, defense: 86, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vandeleur: { name: '존 밴덜러', type: 'cavalry', troops: 910, attack: 85, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  robinsonF: { name: '프레더릭 로빈슨', type: 'infantry', troops: 1100, attack: 89, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  longa: { name: '프란시스코 데 롱가', type: 'musket', troops: 900, attack: 87, defense: 77, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  dalhousie: { name: '댈하우지 백작', type: 'infantry', troops: 1090, attack: 80, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  byng: { name: '존 빙', type: 'infantry', troops: 1080, attack: 87, defense: 84, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rossR: { name: '로버트 로스', type: 'infantry', troops: 1080, attack: 90, defense: 81, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  barnes: { name: '에드워드 반스', type: 'infantry', troops: 1060, attack: 92, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lecor: { name: '카를루스 르코르', type: 'infantry', troops: 1090, attack: 84, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  snodgrass: { name: '케네스 스노드그래스', type: 'infantry', troops: 1060, attack: 90, defense: 80, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  freireM: { name: '마누엘 프레이레', type: 'infantry', troops: 1100, attack: 83, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mendizabal: { name: '가브리엘 데 멘디사발', type: 'infantry', troops: 1080, attack: 80, defense: 76, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cadoux: { name: '대니얼 캐두', type: 'musket', troops: 900, attack: 90, defense: 83, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  skerrett: { name: '존 스케렛', type: 'infantry', troops: 1100, attack: 82, defense: 76, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stopford: { name: '에드워드 스톱퍼드', type: 'infantry', troops: 1070, attack: 84, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hinuber: { name: '하인리히 폰 히뉘버', type: 'infantry', troops: 1100, attack: 84, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pringleW: { name: '윌리엄 헨리 프링글', type: 'infantry', troops: 1060, attack: 86, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dacosta: { name: '안토니우 다 코스타', type: 'infantry', troops: 1060, attack: 80, defense: 76, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hughesJ: { name: '제임스 휴스', type: 'cavalry', troops: 930, attack: 88, defense: 73, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lambertJ: { name: '존 램버트', type: 'infantry', troops: 1080, attack: 85, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  orange: { name: '오라녜 공 빌럼', type: 'cavalry', troops: 910, attack: 85, defense: 72, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  brunswick: { name: '브라운슈바이크 공', type: 'cavalry', troops: 940, attack: 90, defense: 76, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  perponcher: { name: '앙리 페르퐁셰', type: 'infantry', troops: 1090, attack: 80, defense: 85, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  delancey: { name: '윌리엄 드 랜시', type: 'strategist', troops: 640, attack: 52, defense: 68, intellect: 88, tactics: { confuse: 2, heal: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  humeJ: { name: '존 로버트 흄', type: 'healer', troops: 840, attack: 50, defense: 68, intellect: 84, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  mercerC: { name: '캐벌리에 머서', type: 'cannon', troops: 820, attack: 90, defense: 70, intellect: 76, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  saltoun: { name: '알렉산더 솔턴', type: 'infantry', troops: 1100, attack: 89, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  grahamJ: { name: '제임스 그레이엄', type: 'infantry', troops: 1090, attack: 88, defense: 82, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  halkettH: { name: '휴 할켓', type: 'infantry', troops: 1070, attack: 88, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  graeme: { name: '조지 그레이엄', type: 'musket', troops: 860, attack: 87, defense: 75, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  ompteda: { name: '크리스티안 폰 옴프테다', type: 'infantry', troops: 1070, attack: 86, defense: 80, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ewart: { name: '찰스 유어트', type: 'cavalry', troops: 920, attack: 92, defense: 74, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  adam: { name: '프레더릭 애덤', type: 'infantry', troops: 1090, attack: 86, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chasse: { name: '다비트 샤세', type: 'infantry', troops: 1070, attack: 87, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 맞선 사람들
  delmas: { name: '앙투안 델마', type: 'infantry', troops: 1060, attack: 86, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tipu: { name: '티푸 술탄', type: 'infantry', troops: 1060, attack: 90, defense: 82, intellect: 80, tactics: { fire: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  syedGhaffar: { name: '사이드 가파르', type: 'infantry', troops: 1100, attack: 86, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sultanpetCaptain: { name: '숲을 지키는 장수', type: 'musket', troops: 870, attack: 84, defense: 78, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  dhoondiahCaptain: { name: '둔디아의 부장', type: 'cavalry', troops: 910, attack: 83, defense: 72, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dhoondiah: { name: '둔디아 와그', type: 'cavalry', troops: 920, attack: 90, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ahmednuggurKeeper: { name: '아마드나가르 성주', type: 'infantry', troops: 1100, attack: 80, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pohlmann: { name: '안토니 폴만', type: 'infantry', troops: 1070, attack: 83, defense: 82, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sindhia: { name: '다울라트 라오 신디아', type: 'cavalry', troops: 910, attack: 82, defense: 74, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  raghoji: { name: '라구지 본슬레', type: 'cavalry', troops: 900, attack: 78, defense: 72, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  manuBapu: { name: '마누 바푸', type: 'infantry', troops: 1060, attack: 85, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  beniSingh: { name: '베니 싱', type: 'infantry', troops: 1100, attack: 88, defense: 86, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  deccanRaider: { name: '떠도는 무리의 우두머리', type: 'cavalry', troops: 900, attack: 85, defense: 72, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  castenskiold: { name: '요아킴 카스텐스키올', type: 'infantry', troops: 1100, attack: 78, defense: 76, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  oxholm: { name: '페테르 옥스홀름', type: 'infantry', troops: 1090, attack: 80, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  delaborde: { name: '앙리 드라보르드', type: 'infantry', troops: 1060, attack: 85, defense: 87, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  brennier: { name: '앙투안 브르니에', type: 'infantry', troops: 1090, attack: 85, defense: 79, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thomieres: { name: '장 토미에르', type: 'infantry', troops: 1070, attack: 87, defense: 74, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  solignac: { name: '장바티스트 솔리냐크', type: 'infantry', troops: 1090, attack: 85, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  debelle: { name: '세자르 드벨', type: 'cavalry', troops: 920, attack: 85, defense: 70, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lefebvreD: { name: '샤를 르페브르데누에트', type: 'cavalry', troops: 910, attack: 89, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  colbertA: { name: '오귀스트 콜베르', type: 'cavalry', troops: 920, attack: 91, defense: 73, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mermet: { name: '쥘리앵 메르메', type: 'infantry', troops: 1060, attack: 85, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  merle: { name: '피에르 메를', type: 'infantry', troops: 1090, attack: 86, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  franceschi: { name: '장바티스트 프랑체스키', type: 'cavalry', troops: 910, attack: 88, defense: 74, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  foy: { name: '막시밀리앵 푸아', type: 'infantry', troops: 1100, attack: 87, defense: 85, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dulong: { name: '루이 뒬롱', type: 'infantry', troops: 1100, attack: 91, defense: 79, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lapisse: { name: '피에르 라피스', type: 'infantry', troops: 1090, attack: 86, defense: 79, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sebastiani: { name: '오라스 세바스티아니', type: 'infantry', troops: 1100, attack: 83, defense: 78, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ruffin: { name: '프랑수아 뤼팽', type: 'infantry', troops: 1060, attack: 87, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jourdan: { name: '장바티스트 주르당', type: 'strategist', troops: 620, attack: 54, defense: 70, intellect: 86, tactics: { confuse: 2, heal: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  ferey: { name: '클로드 페레', type: 'infantry', troops: 1100, attack: 88, defense: 85, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  simonE: { name: '에두아르 시몽', type: 'infantry', troops: 1100, attack: 86, defense: 76, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  loison: { name: '루이 루아종', type: 'infantry', troops: 1060, attack: 84, defense: 78, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  montbrun: { name: '루이피에르 몽브룅', type: 'cavalry', troops: 900, attack: 93, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  marchand: { name: '장 마르샹', type: 'infantry', troops: 1060, attack: 85, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  leval: { name: '장 르발', type: 'infantry', troops: 1080, attack: 85, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  latourM: { name: '빅토르 드 라투르모부르', type: 'cavalry', troops: 900, attack: 88, defense: 79, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  girard: { name: '장바티스트 지라르', type: 'infantry', troops: 1090, attack: 86, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gazan: { name: '오노레 가장', type: 'infantry', troops: 1100, attack: 84, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  werle: { name: '프랑수아 베를레', type: 'infantry', troops: 1090, attack: 87, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bron: { name: '앙드레 브롱', type: 'cavalry', troops: 930, attack: 83, defense: 71, intellect: 44, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  thiebault: { name: '폴 티에보', type: 'infantry', troops: 1080, attack: 84, defense: 80, intellect: 82, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  souhamJ: { name: '조제프 수앙', type: 'infantry', troops: 1080, attack: 85, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  redoubtRenaud: { name: '르노 보루 대장', type: 'musket', troops: 900, attack: 82, defense: 80, intellect: 54, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  barrieGov: { name: '장 바리에', type: 'infantry', troops: 1100, attack: 80, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gaspardThierry: { name: '가스파르티에리', type: 'infantry', troops: 1070, attack: 84, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  veiland: { name: '바일란트', type: 'infantry', troops: 1100, attack: 82, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  philippon: { name: '아르망 필리퐁', type: 'infantry', troops: 1100, attack: 84, defense: 91, intellect: 88, tactics: { confuse: 2, fire: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lallemandF: { name: '샤를 랄망', type: 'cavalry', troops: 930, attack: 88, defense: 75, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  perreimond: { name: '앙드레 페레몽', type: 'cavalry', troops: 920, attack: 83, defense: 74, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aubertA: { name: '오베르', type: 'infantry', troops: 1090, attack: 87, defense: 81, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  duchemin: { name: '뒤슈맹', type: 'musket', troops: 860, attack: 80, defense: 84, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  maucune: { name: '앙투안 모퀸', type: 'infantry', troops: 1060, attack: 89, defense: 73, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  clausel: { name: '베르트랑 클로젤', type: 'infantry', troops: 1060, attack: 89, defense: 84, intellect: 82, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  carrieB: { name: '바르텔레미 카리에', type: 'cavalry', troops: 910, attack: 86, defense: 71, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  taupin: { name: '엘루아 토팽', type: 'infantry', troops: 1080, attack: 85, defense: 79, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bonnet: { name: '장 보네', type: 'infantry', troops: 1070, attack: 87, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  treillard: { name: '앤 트레야르', type: 'cavalry', troops: 930, attack: 86, defense: 73, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lafonB: { name: '라퐁블라니아크', type: 'infantry', troops: 1100, attack: 78, defense: 76, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hornworkMajor: { name: '산미겔 보루 대장', type: 'infantry', troops: 1060, attack: 82, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dubreton: { name: '장 뒤브르통', type: 'infantry', troops: 1080, attack: 87, defense: 92, intellect: 86, tactics: { confuse: 1, fire: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  curto: { name: '장바티스트 퀴르토', type: 'cavalry', troops: 920, attack: 85, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  boyerD: { name: '피에르 부아예', type: 'cavalry', troops: 930, attack: 88, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maransin: { name: '장피에르 마랑생', type: 'infantry', troops: 1080, attack: 86, defense: 79, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  digeon: { name: '알렉상드르 디종', type: 'cavalry', troops: 900, attack: 86, defense: 75, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sarrut: { name: '자크 사뤼', type: 'infantry', troops: 1090, attack: 86, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  villatte: { name: '외젠 비야트', type: 'infantry', troops: 1100, attack: 84, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  josephB: { name: '조제프 보나파르트', type: 'strategist', troops: 620, attack: 48, defense: 62, intellect: 74, tactics: { confuse: 1, heal: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  lamartiniere: { name: '토마 라마르티니에르', type: 'infantry', troops: 1080, attack: 85, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  reyE: { name: '에마뉘엘 레', type: 'infantry', troops: 1060, attack: 86, defense: 91, intellect: 80, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  darmagnac: { name: '장 다르마냐크', type: 'infantry', troops: 1070, attack: 86, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  abbe: { name: '루이 압베', type: 'infantry', troops: 1100, attack: 89, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  conroux: { name: '니콜라 콘루', type: 'infantry', troops: 1080, attack: 86, defense: 78, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vandermaesen: { name: '뤼뱅 반데르마상', type: 'infantry', troops: 1090, attack: 88, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  barbotM: { name: '마리에티엔 바르보', type: 'infantry', troops: 1070, attack: 82, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  harispe: { name: '장 아리스프', type: 'infantry', troops: 1090, attack: 90, defense: 83, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  parisM: { name: '마리 파리스', type: 'infantry', troops: 1060, attack: 82, defense: 78, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  macomble: { name: '마콩블', type: 'infantry', troops: 1080, attack: 79, defense: 75, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thouvenot: { name: '피에르 투브노', type: 'infantry', troops: 1100, attack: 82, defense: 86, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vialG: { name: '자크 비알', type: 'cavalry', troops: 940, attack: 84, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  darricau: { name: '오귀스탱 다리코', type: 'infantry', troops: 1090, attack: 84, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bachelu: { name: '질베르 바슐뤼', type: 'infantry', troops: 1100, attack: 85, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pire: { name: '이폴리트 피레', type: 'cavalry', troops: 920, attack: 88, defense: 74, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jeromeB: { name: '제롬 보나파르트', type: 'infantry', troops: 1090, attack: 80, defense: 72, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  marbot: { name: '장 드 마르보', type: 'cavalry', troops: 900, attack: 89, defense: 74, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  legros: { name: '르그로 소위', type: 'infantry', troops: 1080, attack: 93, defense: 72, intellect: 40, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  donzelot: { name: '프랑수아 동즐로', type: 'infantry', troops: 1100, attack: 85, defense: 82, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  marcognet: { name: '피에르 마르코녜', type: 'infantry', troops: 1060, attack: 86, defense: 79, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  durutte: { name: '피에르 뒤뤼트', type: 'infantry', troops: 1070, attack: 84, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  milhaud: { name: '에두아르 미요', type: 'cavalry', troops: 900, attack: 91, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  michel: { name: '클로드 미셸', type: 'infantry', troops: 1070, attack: 90, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  roosGov: { name: '캉브레 성주', type: 'infantry', troops: 1070, attack: 80, defense: 84, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  peronneGov: { name: '페론 성주', type: 'infantry', troops: 1100, attack: 82, defense: 86, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 리처드 편. 이름과 행적은 노게이트의 『사자심왕 리처드』, 『리처드 왕의 순례기』, 호브든의 연대기를 따르고, 병과와 능력치는 각색이다.
  // 이름이 같은 사람이 많아 id 뒤에 글자를 붙였다. 기록에 이름이 남지 않은 수비대장은 맡은 자리로 부른다.
  chabot: { name: '테오발드 샤보', type: 'infantry', troops: 1060, attack: 84, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  johnPoitiers: { name: '푸아티에의 장 주교', type: 'healer', troops: 870, attack: 52, defense: 70, intellect: 86, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  bertinP: { name: '피에르 베르탱', type: 'cavalry', troops: 940, attack: 84, defense: 76, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mauleonR: { name: '라울 드 모레옹', type: 'cavalry', troops: 900, attack: 87, defense: 76, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chauvigny: { name: '앙드레 드 쇼비니', type: 'cavalry', troops: 940, attack: 93, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  blondelN: { name: '블롱델 드 넬', type: 'strategist', troops: 660, attack: 48, defense: 64, intellect: 88, tactics: { confuse: 2, heal: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  poitouBowman: { name: '푸아투 활잡이 대장', type: 'archer', troops: 905, attack: 86, defense: 74, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  youngHenry: { name: '젊은 왕 헨리', type: 'cavalry', troops: 900, attack: 85, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mercadier: { name: '메르카디에', type: 'infantry', troops: 1060, attack: 92, defense: 82, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mandevilleW: { name: '윌리엄 드 맨더빌', type: 'cavalry', troops: 940, attack: 88, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  alfonsoAragon: { name: '아라곤의 알폰소 2세', type: 'cavalry', troops: 940, attack: 85, defense: 77, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  john: { name: '존', type: 'cavalry', troops: 910, attack: 80, defense: 72, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  preaux: { name: '기욤 드 프레오', type: 'cavalry', troops: 910, attack: 86, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  turnhamS: { name: '스티븐 드 터넘', type: 'archer', troops: 865, attack: 86, defense: 78, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  turnhamR: { name: '로베르 드 터넘', type: 'infantry', troops: 1100, attack: 85, defense: 81, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hubertW: { name: '휴버트 월터', type: 'strategist', troops: 640, attack: 52, defense: 70, intellect: 91, tactics: { heal: 2, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  leicesterR: { name: '레스터 백작 로버트', type: 'cavalry', troops: 920, attack: 91, defense: 78, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  harcourtR: { name: '로제 드 아르쿠르', type: 'cavalry', troops: 940, attack: 85, defense: 76, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  duBoisW: { name: '기욤 뒤부아', type: 'archer', troops: 875, attack: 87, defense: 75, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hughMare: { name: '위그 드 라 마르', type: 'cavalry', troops: 920, attack: 80, defense: 74, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hughBrun: { name: '위그 르 브룅', type: 'cavalry', troops: 900, attack: 87, defense: 77, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  barresP: { name: '피에르 데 바르', type: 'archer', troops: 905, attack: 85, defense: 74, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sableR: { name: '로베르 드 사블레', type: 'cavalry', troops: 910, attack: 87, defense: 80, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  garnierN: { name: '구호기사단장 가르니에', type: 'cavalry', troops: 920, attack: 88, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  besace: { name: '의원 라울 베자스', type: 'healer', troops: 850, attack: 48, defense: 68, intellect: 88, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  desBarres: { name: '기욤 데 바르', type: 'cavalry', troops: 930, attack: 92, defense: 81, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  carronB: { name: '보두앵 르 카롱', type: 'cavalry', troops: 910, attack: 90, defense: 78, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  stpolH: { name: '생폴 백작 위그', type: 'cavalry', troops: 940, attack: 86, defense: 77, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  borrelW: { name: '구호기사단 원수 보렐', type: 'cavalry', troops: 930, attack: 90, defense: 80, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  evrardS: { name: '에버라드', type: 'spear', troops: 1030, attack: 88, defense: 80, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  pisanCaptain: { name: '피사 선장', type: 'archer', troops: 895, attack: 86, defense: 77, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tosnyR: { name: '로제 드 토스니', type: 'cavalry', troops: 900, attack: 89, defense: 77, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  brugesR: { name: '로베르 드 브뤼주', type: 'cavalry', troops: 900, attack: 91, defense: 78, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  glanvilleR: { name: '글랜빌의 로저', type: 'cavalry', troops: 900, attack: 86, defense: 77, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  marshalW: { name: '윌리엄 마셜', type: 'cavalry', troops: 910, attack: 94, defense: 83, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  desRoches: { name: '기욤 데 로슈', type: 'cavalry', troops: 930, attack: 87, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  longchampW: { name: '기욤 드 롱샹', type: 'strategist', troops: 620, attack: 50, defense: 66, intellect: 86, tactics: { confuse: 2, heal: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  miloPin: { name: '밀로 수도원장', type: 'healer', troops: 870, attack: 50, defense: 68, intellect: 80, tactics: { heal: 3 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  welshCaptain: { name: '웨일스 대장', type: 'archer', troops: 875, attack: 89, defense: 73, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  chesterR: { name: '체스터 백작 라눌프', type: 'cavalry', troops: 920, attack: 85, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  davidH: { name: '헌팅던 백작 데이비드', type: 'cavalry', troops: 920, attack: 84, defense: 78, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sanchoN: { name: '나바라의 산초', type: 'cavalry', troops: 940, attack: 91, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ottoB: { name: '브라운슈바이크의 오토', type: 'cavalry', troops: 900, attack: 88, defense: 77, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baldwinF: { name: '플랑드르의 보두앵', type: 'cavalry', troops: 920, attack: 86, defense: 79, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 맞선 사람들
  henry2: { name: '헨리 2세', type: 'cavalry', troops: 900, attack: 87, defense: 82, intellect: 90, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  arnaldBonville: { name: '아르노 드 본빌', type: 'infantry', troops: 1090, attack: 83, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vulgrin: { name: '불그랭 타이유페르', type: 'cavalry', troops: 900, attack: 85, defense: 77, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  brabantCaptain: { name: '브라방 대장', type: 'spear', troops: 1050, attack: 85, defense: 80, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  aixeCaptain: { name: '엑스 수비대장', type: 'infantry', troops: 1080, attack: 82, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aimarLimoges: { name: '리모주의 에마르', type: 'cavalry', troops: 920, attack: 85, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chateauneufCaptain: { name: '샤토뇌프 성주', type: 'infantry', troops: 1060, attack: 83, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moulineufCaptain: { name: '물리뇌프 성주', type: 'archer', troops: 905, attack: 83, defense: 80, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  taillefer: { name: '기욤 타이유페르', type: 'infantry', troops: 1080, attack: 86, defense: 85, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ventadour: { name: '방타두르 자작', type: 'cavalry', troops: 940, attack: 83, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chabanais: { name: '샤바네 영주', type: 'cavalry', troops: 920, attack: 82, defense: 76, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  daxViscount: { name: '닥스 자작', type: 'infantry', troops: 1070, attack: 84, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bayonneBertrand: { name: '바욘의 베르트랑', type: 'infantry', troops: 1070, attack: 84, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cizeRobber: { name: '시즈의 성주', type: 'archer', troops: 875, attack: 84, defense: 78, intellect: 50, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  centolBigorre: { name: '비고르의 상툴', type: 'cavalry', troops: 940, attack: 85, defense: 78, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ponsCaptain: { name: '퐁스 수비대장', type: 'infantry', troops: 1080, attack: 84, defense: 88, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  richemontCaptain: { name: '리슈몽 성주', type: 'infantry', troops: 1090, attack: 84, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  genzacCaptain: { name: '장사크 성주', type: 'archer', troops: 875, attack: 84, defense: 82, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  taillebourgCaptain: { name: '타유부르 성주', type: 'infantry', troops: 1080, attack: 88, defense: 86, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rancogne: { name: '랑코뉴의 조프루아', type: 'cavalry', troops: 900, attack: 88, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  vezian: { name: '베지앙 드 로마뉴', type: 'cavalry', troops: 930, attack: 85, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  eliasPerigord: { name: '페리고르의 엘리', type: 'infantry', troops: 1100, attack: 85, defense: 84, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  buffiereLord: { name: '피에르뷔피에르 성주', type: 'infantry', troops: 1070, attack: 83, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  guilhemAngouleme: { name: '앙굴렘의 기욤', type: 'cavalry', troops: 920, attack: 86, defense: 77, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  raymondBrun: { name: '레몽 르 브룅', type: 'spear', troops: 1050, attack: 87, defense: 78, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  geoffreyBrittany: { name: '브르타뉴의 조프루아', type: 'cavalry', troops: 900, attack: 87, defense: 76, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  curbaran: { name: '쿠르바랑', type: 'infantry', troops: 1070, attack: 88, defense: 77, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bertranBorn: { name: '베르트랑 드 보른', type: 'strategist', troops: 630, attack: 60, defense: 66, intellect: 90, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  excideuilCaptain: { name: '엑시되유 성주', type: 'infantry', troops: 1060, attack: 83, defense: 85, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  raymondToulouse: { name: '툴루즈의 레몽 5세', type: 'cavalry', troops: 910, attack: 84, defense: 78, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  seilhun: { name: '피에르 세이룬', type: 'infantry', troops: 1060, attack: 82, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rochesCaptain: { name: '레로슈 성주', type: 'infantry', troops: 1090, attack: 83, defense: 86, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  drogoMello: { name: '드로고 드 멜로', type: 'cavalry', troops: 940, attack: 87, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ferteConstable: { name: '라페르테 성주', type: 'infantry', troops: 1080, attack: 84, defense: 84, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  toursCaptain: { name: '투르 수비대장', type: 'infantry', troops: 1080, attack: 84, defense: 85, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  minsterKeeper: { name: '수도원의 수비대장', type: 'infantry', troops: 1100, attack: 83, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lombardChief: { name: '메시나 롬바르드 우두머리', type: 'spear', troops: 1020, attack: 85, defense: 78, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  jordanPin: { name: '조르당 뒤 팽', type: 'infantry', troops: 1090, attack: 84, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  margarito: { name: '마르가리토 제독', type: 'infantry', troops: 1070, attack: 88, defense: 82, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  limassolCaptain: { name: '리마솔 수비대장', type: 'infantry', troops: 1080, attack: 82, defense: 80, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  isaac: { name: '이사키오스 콤네노스', type: 'cavalry', troops: 930, attack: 86, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kyreniaKeeper: { name: '키레니아 성주', type: 'infantry', troops: 1100, attack: 83, defense: 85, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  didemusKeeper: { name: '디데무스 성주', type: 'archer', troops: 875, attack: 84, defense: 85, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  buffaventoKeeper: { name: '부파벤토 성주', type: 'archer', troops: 875, attack: 84, defense: 84, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  bigShipEmir: { name: '큰 배의 에미르', type: 'infantry', troops: 1080, attack: 87, defense: 84, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ayazTawil: { name: '아야즈 알타윌', type: 'cavalry', troops: 900, attack: 94, defense: 78, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  darumEmir: { name: '다룸의 에미르', type: 'infantry', troops: 1100, attack: 86, defense: 84, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mirabelEmir: { name: '미라벨의 에미르', type: 'infantry', troops: 1100, attack: 84, defense: 83, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bedouinSheikh: { name: '베두인 족장', type: 'cavalry', troops: 910, attack: 86, defense: 74, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gateEmir: { name: '예루살렘 성문의 에미르', type: 'cavalry', troops: 940, attack: 85, defense: 80, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  furbiaEmir: { name: '새벽을 노린 에미르', type: 'cavalry', troops: 900, attack: 86, defense: 77, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qaysac: { name: '카이사크', type: 'cavalry', troops: 920, attack: 87, defense: 81, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ambushEmir: { name: '산길의 에미르', type: 'cavalry', troops: 920, attack: 88, defense: 78, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aslam: { name: '아슬람', type: 'cavalry', troops: 910, attack: 88, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  falakDin: { name: '팔라크 앗딘', type: 'cavalry', troops: 940, attack: 86, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jaffaEmir: { name: '야파에 들어간 에미르', type: 'infantry', troops: 1070, attack: 88, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  murdoc: { name: '랄프 머독', type: 'infantry', troops: 1060, attack: 84, defense: 84, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wendeval: { name: '윌리엄 드 웬데벌', type: 'infantry', troops: 1100, attack: 85, defense: 86, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  beaumontLord: { name: '보몽르로제 성주', type: 'infantry', troops: 1060, attack: 84, defense: 83, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lochesCaptain: { name: '로슈 수비대장', type: 'infantry', troops: 1080, attack: 85, defense: 87, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aimarAngouleme: { name: '앙굴렘의 에마르', type: 'cavalry', troops: 920, attack: 87, defense: 80, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  beauvais: { name: '보베 주교 필리프', type: 'cavalry', troops: 930, attack: 91, defense: 82, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  andreVitre: { name: '앙드레 드 비트레', type: 'cavalry', troops: 940, attack: 87, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cadoc: { name: '카도크', type: 'archer', troops: 875, attack: 91, defense: 84, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  valeryCaptain: { name: '생발레리 수비대장', type: 'infantry', troops: 1090, attack: 84, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  danguLord: { name: '당귀 성주', type: 'infantry', troops: 1090, attack: 84, defense: 84, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  courcellesLord: { name: '쿠르셀 성주', type: 'infantry', troops: 1100, attack: 85, defense: 86, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  montmorency: { name: '마티외 드 몽모랑시', type: 'cavalry', troops: 910, attack: 89, defense: 79, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pierreBrun: { name: '피에르 브룅', type: 'infantry', troops: 1100, attack: 85, defense: 86, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  basileP: { name: '피에르 바질', type: 'archer', troops: 905, attack: 95, defense: 86, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 스키피오 편
  gnaeusScipio: { name: '그나이우스 스키피오', type: 'infantry', troops: 1120, attack: 88, defense: 84, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  marciusL: { name: '루키우스 마르키우스', type: 'infantry', troops: 1060, attack: 88, defense: 78, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  silanusM: { name: '마르쿠스 실라누스', type: 'spear', troops: 1070, attack: 84, defense: 84, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  scipioLucius: { name: '루키우스 스키피오', type: 'cavalry', troops: 960, attack: 82, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fonteius: { name: '티투스 폰테이우스', type: 'spear', troops: 1050, attack: 78, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  flaminiusG: { name: '재무관 플라미니우스', type: 'strategist', troops: 730, attack: 52, defense: 58, intellect: 90, tactics: { fire: 3, confuse: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  archagathos: { name: '아르카가토스', type: 'healer', troops: 880, attack: 54, defense: 72, intellect: 82, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  trebellius: { name: '트레벨리우스', type: 'infantry', troops: 1060, attack: 88, defense: 78, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  digitius: { name: '디기티우스', type: 'archer', troops: 870, attack: 84, defense: 70, intellect: 50, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  edeco: { name: '에데콘', type: 'cavalry', troops: 910, attack: 82, defense: 72, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  allucius: { name: '알루키우스', type: 'cavalry', troops: 890, attack: 86, defense: 66, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  indibilis: { name: '인디빌리스', type: 'cavalry', troops: 1000, attack: 88, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mandonius: { name: '만도니우스', type: 'infantry', troops: 1070, attack: 84, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  culchas: { name: '쿨카스', type: 'cavalry', troops: 940, attack: 80, defense: 74, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abilyx: { name: '아빌릭스', type: 'strategist', troops: 720, attack: 50, defense: 54, intellect: 88, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  massiliaCaptain: { name: '마실리아 선장', type: 'archer', troops: 870, attack: 80, defense: 70, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  bibulus: { name: '푸블리키우스 비불루스', type: 'infantry', troops: 1040, attack: 80, defense: 78, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fabiusYoung: { name: '아들 파비우스', type: 'spear', troops: 1050, attack: 78, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  philus: { name: '푸리우스 필루스', type: 'cavalry', troops: 900, attack: 80, defense: 70, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  catoQ: { name: '재무관 카토', type: 'strategist', troops: 730, attack: 54, defense: 62, intellect: 92, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  baebius: { name: '루키우스 바이비우스', type: 'spear', troops: 1060, attack: 80, defense: 84, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  octaviusG: { name: '그나이우스 옥타비우스', type: 'archer', troops: 900, attack: 82, defense: 74, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  thermusQ: { name: '퀸투스 테르무스', type: 'infantry', troops: 1070, attack: 86, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dacamas: { name: '다카마스', type: 'horsearcher', troops: 860, attack: 82, defense: 68, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  massiva: { name: '마시바', type: 'horsearcher', troops: 840, attack: 82, defense: 66, intellect: 52, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  galaVeteran: { name: '갈라의 노병', type: 'infantry', troops: 1060, attack: 80, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  balbusHerder: { name: '발부스의 목자', type: 'healer', troops: 840, attack: 58, defense: 68, intellect: 80, tactics: { heal: 4 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  lacumaces: { name: '라쿠마제스', type: 'cavalry', troops: 920, attack: 78, defense: 72, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sergiusM: { name: '마르쿠스 세르기우스', type: 'infantry', troops: 1060, attack: 82, defense: 80, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  matienus: { name: '푸블리우스 마티에누스', type: 'spear', troops: 1050, attack: 80, defense: 82, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lentulusL: { name: '루키우스 렌툴루스', type: 'infantry', troops: 1100, attack: 84, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  acidinus: { name: '만리우스 아키디누스', type: 'cavalry', troops: 980, attack: 82, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  serviusC: { name: '세르비우스 코르넬리우스', type: 'cavalry', troops: 900, attack: 86, defense: 70, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  varusP: { name: '퀸크틸리우스 바루스', type: 'cavalry', troops: 1000, attack: 84, defense: 78, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cethegus: { name: '코르넬리우스 케테구스', type: 'infantry', troops: 1100, attack: 84, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  varusM: { name: '아들 바루스', type: 'cavalry', troops: 890, attack: 86, defense: 68, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  domitiusG: { name: '그나이우스 도미티우스', type: 'cavalry', troops: 1020, attack: 88, defense: 80, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  attalusP: { name: '아탈로스', type: 'cavalry', troops: 930, attack: 84, defense: 74, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  diophanes: { name: '디오파네스', type: 'infantry', troops: 1060, attack: 88, defense: 78, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aemiliusM: { name: '마르쿠스 아이밀리우스', type: 'spear', troops: 1080, attack: 84, defense: 86, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  regillus: { name: '아이밀리우스 레길루스', type: 'archer', troops: 960, attack: 84, defense: 78, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  cretanArcher: { name: '크레타 궁수', type: 'archer', troops: 860, attack: 86, defense: 66, intellect: 50, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hannoCissa: { name: '키사의 한노', type: 'infantry', troops: 1080, attack: 80, defense: 78, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  amusicus: { name: '아무시쿠스', type: 'infantry', troops: 1070, attack: 80, defense: 76, intellect: 48, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  himilcoFleet: { name: '함대장 히밀코', type: 'archer', troops: 900, attack: 80, defense: 72, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  coastCaptain: { name: '해안 수비대장', type: 'infantry', troops: 1070, attack: 78, defense: 80, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hasdrubalBarca: { name: '동생 하스드루발', type: 'cavalry', troops: 1120, attack: 90, defense: 82, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hasdrubalGisgo: { name: '하스드루발 기스코', type: 'infantry', troops: 1140, attack: 84, defense: 82, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hamilcarBomilcar: { name: '보밀카르의 아들 하밀카르', type: 'infantry', troops: 1080, attack: 82, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moenicaptus: { name: '모이니캅투스', type: 'infantry', troops: 1090, attack: 88, defense: 74, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  civismarus: { name: '키비스마루스', type: 'cavalry', troops: 920, attack: 88, defense: 72, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  saguntumGuard: { name: '사군툼의 카르타고 수비대장', type: 'infantry', troops: 1080, attack: 80, defense: 84, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  magoNova: { name: '수비대장 마고', type: 'infantry', troops: 1090, attack: 82, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hannoGeneral: { name: '새 장군 한노', type: 'spear', troops: 1090, attack: 80, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  celtiberChief: { name: '켈티베리아 족장', type: 'infantry', troops: 1080, attack: 86, defense: 76, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  orongisCaptain: { name: '오롱기스 수비대장', type: 'archer', troops: 890, attack: 84, defense: 80, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  iliturgiElder: { name: '일리투르기 우두머리', type: 'infantry', troops: 1080, attack: 86, defense: 84, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  himilcoCastulo: { name: '카스툴로의 히밀코', type: 'infantry', troops: 1080, attack: 82, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  astapaChief: { name: '아스타파 우두머리', type: 'infantry', troops: 1090, attack: 90, defense: 80, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hannoPrefect: { name: '가데스의 한노', type: 'cavalry', troops: 920, attack: 82, defense: 74, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  adherbal: { name: '아데르발', type: 'archer', troops: 900, attack: 82, defense: 76, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hippoCaptain: { name: '히포 수비대장', type: 'cavalry', troops: 920, attack: 80, defense: 74, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hamilcarLocri: { name: '로크리의 하밀카르', type: 'infantry', troops: 1090, attack: 84, defense: 84, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mezetulus: { name: '메제툴루스', type: 'cavalry', troops: 950, attack: 84, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bocchar: { name: '보카르', type: 'cavalry', troops: 940, attack: 90, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  syphax: { name: '시팍스', type: 'cavalry', troops: 1150, attack: 86, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  vermina: { name: '베르미나', type: 'cavalry', troops: 960, attack: 84, defense: 74, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hannoYoung: { name: '젊은 한노', type: 'cavalry', troops: 920, attack: 84, defense: 72, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hannoSalaeca: { name: '하밀카르의 아들 한노', type: 'cavalry', troops: 950, attack: 84, defense: 76, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lochaCaptain: { name: '로카 수비대장', type: 'archer', troops: 890, attack: 82, defense: 80, intellect: 50, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  magoHorse: { name: '기병대장 마고', type: 'cavalry', troops: 940, attack: 86, defense: 74, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  uticaCaptain: { name: '우티카 수비대장', type: 'infantry', troops: 1100, attack: 82, defense: 88, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hasdrubalFleet: { name: '함대장 하스드루발', type: 'archer', troops: 910, attack: 84, defense: 76, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  convoyCaptain: { name: '보급대장', type: 'infantry', troops: 1080, attack: 82, defense: 80, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  seleucus: { name: '셀레우코스', type: 'cavalry', troops: 980, attack: 84, defense: 76, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  polyxenidas: { name: '폴릭세니다스', type: 'archer', troops: 930, attack: 86, defense: 78, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  galatianChief: { name: '갈라티아 기병대장', type: 'cavalry', troops: 940, attack: 90, defense: 72, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zeuxis: { name: '제욱시스', type: 'infantry', troops: 1100, attack: 84, defense: 84, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  antiochus: { name: '안티오코스', type: 'cavalry', troops: 1150, attack: 88, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 견훤 편
  neungae: { name: '능애', type: 'cavalry', troops: 930, attack: 86, defense: 75, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yonggae: { name: '용개', type: 'infantry', troops: 1070, attack: 84, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bogae: { name: '보개', type: 'spear', troops: 1050, attack: 82, defense: 83, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sogae: { name: '소개', type: 'archer', troops: 870, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gimchong: { name: '김총', type: 'archer', troops: 900, attack: 87, defense: 74, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jihwon: { name: '지훤', type: 'spear', troops: 1070, attack: 82, defense: 86, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yeonggyu: { name: '박영규', type: 'cavalry', troops: 930, attack: 82, defense: 76, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  geumgang: { name: '금강', type: 'cavalry', troops: 940, attack: 89, defense: 75, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  neungye: { name: '능예', type: 'horsearcher', troops: 850, attack: 80, defense: 69, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gongdal: { name: '공달', type: 'archer', troops: 880, attack: 80, defense: 74, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  minhap: { name: '민합', type: 'healer', troops: 870, attack: 54, defense: 72, intellect: 84, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  choigyeon: { name: '최견', type: 'infantry', troops: 1060, attack: 82, defense: 80, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gudo: { name: '구도', type: 'spear', troops: 1070, attack: 84, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  heungjong: { name: '흥종', type: 'spear', troops: 1080, attack: 86, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  seohaePirate: { name: '서남해 해적 두목', type: 'infantry', troops: 1040, attack: 84, defense: 76, intellect: 46, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  townCaptain: { name: '고을 수비대장', type: 'infantry', troops: 1050, attack: 80, defense: 78, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mujinGovernor: { name: '무진주 도독', type: 'infantry', troops: 1080, attack: 80, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  seungpyeongLord: { name: '승평 성주', type: 'spear', troops: 1060, attack: 80, defense: 82, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  coastChief: { name: '바닷가 호족', type: 'archer', troops: 880, attack: 84, defense: 72, intellect: 54, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  daeyaLord: { name: '대야성주', type: 'spear', troops: 1130, attack: 86, defense: 90, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  daeyaCaptain: { name: '대야성 돌격장', type: 'cavalry', troops: 950, attack: 87, defense: 76, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ilseonLord: { name: '일선군 성주', type: 'infantry', troops: 1080, attack: 82, defense: 82, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  riverLord: { name: '강가 성주', type: 'archer', troops: 900, attack: 84, defense: 74, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gusaLord: { name: '구사 성주', type: 'spear', troops: 1080, attack: 82, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jinryeLord: { name: '진례 성주', type: 'infantry', troops: 1090, attack: 83, defense: 82, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  geochangLord: { name: '거창 성주', type: 'spear', troops: 1080, attack: 82, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  passLord: { name: '산성 성주', type: 'archer', troops: 910, attack: 86, defense: 78, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jegung: { name: '제궁', type: 'cavalry', troops: 940, attack: 85, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  goryeoWarden: { name: '고려 수비대장', type: 'spear', troops: 1080, attack: 83, defense: 86, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  neungmun: { name: '능문', type: 'infantry', troops: 1080, attack: 82, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ichongeon: { name: '이총언', type: 'spear', troops: 1090, attack: 80, defense: 90, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gimsang: { name: '김상', type: 'infantry', troops: 1080, attack: 84, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jikryang: { name: '직량', type: 'archer', troops: 880, attack: 82, defense: 72, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yumun: { name: '유문', type: 'infantry', troops: 1070, attack: 80, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jingyeong: { name: '진경', type: 'cavalry', troops: 940, attack: 86, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yangji: { name: '양지', type: 'spear', troops: 1080, attack: 82, defense: 84, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  myeongsik: { name: '명식', type: 'archer', troops: 890, attack: 84, defense: 74, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gyeonseo: { name: '견서', type: 'archer', troops: 910, attack: 84, defense: 76, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gwonjik: { name: '권직', type: 'spear', troops: 1080, attack: 82, defense: 85, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  inil: { name: '인일', type: 'cavalry', troops: 930, attack: 84, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  portCaptain: { name: '정주 포구 대장', type: 'archer', troops: 900, attack: 83, defense: 75, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  horseKeeper: { name: '저산도 목마장', type: 'cavalry', troops: 940, attack: 87, defense: 74, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  neungjang: { name: '능장', type: 'cavalry', troops: 960, attack: 86, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yeongjuG: { name: '영주', type: 'spear', troops: 1080, attack: 82, defense: 84, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yeolgung: { name: '열궁', type: 'archer', troops: 910, attack: 88, defense: 74, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  chonghui: { name: '총희', type: 'infantry', troops: 1090, attack: 85, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  padal: { name: '파달', type: 'infantry', troops: 1080, attack: 84, defense: 80, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chaseCaptain: { name: '추격대장', type: 'archer', troops: 900, attack: 85, defense: 75, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  geumsik: { name: '금식', type: 'cavalry', troops: 930, attack: 85, defense: 74, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  eunsul: { name: '은술', type: 'spear', troops: 1070, attack: 84, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 베르킨게토릭스 편. 이름은 『갈리아 원정기』를 따르고, 병과와 능력치는 각색이다. 이름이 전하지 않는 사람은 직함으로 부른다.
  critognatus: { name: '크리토그나투스', type: 'infantry', troops: 1080, attack: 84, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lucterius: { name: '루크테리우스', type: 'cavalry', troops: 950, attack: 86, defense: 72, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  drappes: { name: '드라페스', type: 'spear', troops: 1040, attack: 82, defense: 77, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cotuatus: { name: '코투아투스', type: 'strategist', troops: 760, attack: 52, defense: 58, intellect: 88, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 3 } },
  litaviccus: { name: '리타비쿠스', type: 'cavalry', troops: 940, attack: 84, defense: 71, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  viridomarus: { name: '비리도마루스', type: 'cavalry', troops: 950, attack: 85, defense: 72, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  eporedorixYoung: { name: '젊은 에포레도릭스', type: 'cavalry', troops: 940, attack: 84, defense: 73, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  arvernianDruid: { name: '아르베르니의 드루이드', type: 'healer', troops: 880, attack: 54, defense: 72, intellect: 84, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  gaulArcher: { name: '갈리아 궁수장', type: 'archer', troops: 860, attack: 82, defense: 67, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  avaricumSurvivor: { name: '아바리쿰의 생존자', type: 'infantry', troops: 1050, attack: 83, defense: 79, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mandubianChief: { name: '만두비족 족장', type: 'spear', troops: 1050, attack: 81, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gobannitio: { name: '고반니티오', type: 'infantry', troops: 1120, attack: 82, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  boiiChief: { name: '보이족 족장', type: 'infantry', troops: 1150, attack: 84, defense: 80, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  germanCaptain: { name: '게르만 기병대장', type: 'cavalry', troops: 1150, attack: 88, defense: 77, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  forageTribune: { name: '식량대 호위관', type: 'cavalry', troops: 1050, attack: 83, defense: 76, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  campCenturion: { name: '진영의 백인대장', type: 'infantry', troops: 1150, attack: 85, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  centurionFabius: { name: '백인대장 루키우스 파비우스', type: 'infantry', troops: 1120, attack: 87, defense: 78, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  centurionPetronius: { name: '백인대장 마르쿠스 페트로니우스', type: 'infantry', troops: 1150, attack: 87, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  redoubtCaptain: { name: '보루 수비대장', type: 'infantry', troops: 1150, attack: 84, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 관우 편. 다섯 관문의 사람들은 『삼국지연의』에서 가져왔고, 병과와 능력치는 각색이다.
  huaxiong: { name: '화웅', type: 'cavalry', troops: 1200, attack: 90, defense: 78, intellect: 46, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lisu: { name: '이숙', type: 'cavalry', troops: 1050, attack: 78, defense: 74, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kongxiu: { name: '공수', type: 'spear', troops: 1100, attack: 79, defense: 78, intellect: 48, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hanfuLuo: { name: '한복', type: 'archer', troops: 1050, attack: 82, defense: 74, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  mengtan: { name: '맹탄', type: 'cavalry', troops: 1100, attack: 83, defense: 73, intellect: 42, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bianxi: { name: '변희', type: 'infantry', troops: 1150, attack: 84, defense: 78, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangzhi: { name: '왕식', type: 'spear', troops: 1100, attack: 80, defense: 78, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  qinqi: { name: '진기', type: 'cavalry', troops: 1100, attack: 84, defense: 74, intellect: 40, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huhua: { name: '호화', type: 'strategist', troops: 820, attack: 46, defense: 58, intellect: 82, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 3 } },
  huban: { name: '호반', type: 'archer', troops: 1000, attack: 78, defense: 72, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  pujing: { name: '보정', type: 'healer', troops: 900, attack: 58, defense: 74, intellect: 82, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 제갈량 편. 남중 사람들은 거의 『삼국지연의』에서 가져왔고, 병과와 능력치는 모두 각색이다.
  wangping: { name: '왕평', type: 'spear', troops: 1050, attack: 84, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangyiBoqi: { name: '장억', type: 'infantry', troops: 1080, attack: 85, defense: 80, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jiangwei: { name: '강유', type: 'cavalry', troops: 1080, attack: 90, defense: 79, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  masu: { name: '마속', type: 'strategist', troops: 800, attack: 56, defense: 58, intellect: 88, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 3 } },
  feiyi: { name: '비의', type: 'strategist', troops: 800, attack: 50, defense: 64, intellect: 88, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 3 } },
  yangyi: { name: '양의', type: 'healer', troops: 900, attack: 54, defense: 70, intellect: 84, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  guanxing: { name: '관흥', type: 'cavalry', troops: 1060, attack: 88, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangbao: { name: '장포', type: 'cavalry', troops: 1080, attack: 89, defense: 76, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mengyan: { name: '맹염', type: 'infantry', troops: 1100, attack: 84, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lvkai: { name: '여개', type: 'archer', troops: 1020, attack: 78, defense: 76, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  lihui: { name: '이회', type: 'cavalry', troops: 1030, attack: 82, defense: 76, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mengjie: { name: '맹절', type: 'healer', troops: 900, attack: 50, defense: 72, intellect: 86, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  badongCaptain: { name: '파동 수비대장', type: 'spear', troops: 1050, attack: 80, defense: 79, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  menghuo: { name: '맹획', type: 'infantry', troops: 1220, attack: 88, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mengyou: { name: '맹우', type: 'infantry', troops: 1120, attack: 84, defense: 77, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhurong: { name: '축융부인', type: 'horsearcher', troops: 1050, attack: 90, defense: 76, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jinhuan: { name: '금환삼결', type: 'infantry', troops: 1150, attack: 85, defense: 76, intellect: 38, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dongtuna: { name: '동도나', type: 'spear', troops: 1080, attack: 82, defense: 78, intellect: 54, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ahuinan: { name: '아회남', type: 'infantry', troops: 1080, attack: 82, defense: 77, intellect: 52, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mangya: { name: '망아장', type: 'archer', troops: 1050, attack: 82, defense: 73, intellect: 40, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  ehuan: { name: '악환', type: 'cavalry', troops: 1150, attack: 90, defense: 77, intellect: 48, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yongkai: { name: '옹개', type: 'infantry', troops: 1100, attack: 80, defense: 78, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhubao: { name: '주포', type: 'archer', troops: 1050, attack: 80, defense: 75, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  duosi: { name: '타사대왕', type: 'strategist', troops: 860, attack: 58, defense: 66, intellect: 84, tactics: { fire: 2, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 3 } },
  dailai: { name: '대래동주', type: 'spear', troops: 1080, attack: 83, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mulu: { name: '목록대왕', type: 'elephant', troops: 1250, attack: 86, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wutugu: { name: '올돌골', type: 'infantry', troops: 1300, attack: 92, defense: 88, intellect: 34, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yueji: { name: '월길', type: 'infantry', troops: 1180, attack: 88, defense: 80, intellect: 50, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yadan: { name: '아단', type: 'spear', troops: 1080, attack: 82, defense: 79, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  haozhao: { name: '학소', type: 'archer', troops: 1080, attack: 84, defense: 88, intellect: 84, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  wangshuang: { name: '왕쌍', type: 'cavalry', troops: 1180, attack: 92, defense: 78, intellect: 38, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mazun: { name: '마준', type: 'spear', troops: 1020, attack: 74, defense: 78, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sunli: { name: '손례', type: 'cavalry', troops: 1060, attack: 85, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  feiyao: { name: '비요', type: 'infantry', troops: 1100, attack: 82, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dailing: { name: '대릉', type: 'infantry', troops: 1080, attack: 81, defense: 79, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhanghu: { name: '장호', type: 'cavalry', troops: 1050, attack: 84, defense: 76, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yuechen: { name: '악침', type: 'archer', troops: 1050, attack: 83, defense: 75, intellect: 56, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  simayi: { name: '사마의', type: 'strategist', troops: 860, attack: 62, defense: 72, intellect: 97, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 3 } },
  simashi: { name: '사마사', type: 'cavalry', troops: 1050, attack: 85, defense: 77, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  simazhao: { name: '사마소', type: 'horsearcher', troops: 1020, attack: 82, defense: 75, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 한신 편. 이름은 『사기』와 『한서』에 있고, 초나라 별동대장은 이름이 전하지 않는다.
  zhanger: { name: '장이', type: 'healer', troops: 900, attack: 60, defense: 72, intellect: 80, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  lizuoche: { name: '이좌거', type: 'strategist', troops: 720, attack: 50, defense: 58, intellect: 95, tactics: { fire: 2, confuse: 2, heal: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  kuaitong: { name: '괴통', type: 'strategist', troops: 680, attack: 44, defense: 54, intellect: 94, tactics: { confuse: 4 }, growth: { troops: 34, attack: 2, defense: 2, intellect: 4 } },
  zhangcang: { name: '장창', type: 'strategist', troops: 780, attack: 56, defense: 62, intellect: 88, tactics: { fire: 2, confuse: 1, heal: 1 }, growth: { troops: 38, attack: 2, defense: 3, intellect: 3 } },
  fukuan: { name: '부관', type: 'cavalry', troops: 920, attack: 83, defense: 72, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kongcong: { name: '공총', type: 'spear', troops: 1060, attack: 82, defense: 78, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chenhe: { name: '진하', type: 'archer', troops: 880, attack: 82, defense: 68, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sunsu: { name: '손속', type: 'infantry', troops: 1050, attack: 80, defense: 76, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangxiang: { name: '왕양', type: 'infantry', troops: 1080, attack: 79, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xiangta: { name: '항타', type: 'spear', troops: 1050, attack: 79, defense: 75, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  weibao: { name: '위표', type: 'cavalry', troops: 1080, attack: 82, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baizhi: { name: '백직', type: 'infantry', troops: 1050, attack: 78, defense: 72, intellect: 44, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fengjing: { name: '풍경', type: 'cavalry', troops: 950, attack: 82, defense: 72, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiayue: { name: '하열', type: 'infantry', troops: 1100, attack: 80, defense: 80, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chenyu: { name: '진여', type: 'infantry', troops: 1200, attack: 84, defense: 82, intellect: 76, tactics: {}, growth: { troops: 58, attack: 3, defense: 3, intellect: 1 } },
  chuRaider: { name: '초나라 별동대장', type: 'cavalry', troops: 1000, attack: 84, defense: 72, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huawushang: { name: '화무상', type: 'cavalry', troops: 1000, attack: 83, defense: 73, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tianxie: { name: '전해', type: 'infantry', troops: 1080, attack: 80, defense: 78, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tianheng: { name: '전횡', type: 'cavalry', troops: 1120, attack: 87, defense: 78, intellect: 74, tactics: {}, growth: { troops: 52, attack: 4, defense: 2, intellect: 1 } },
  tianguang: { name: '제왕 전광', type: 'infantry', troops: 1100, attack: 80, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tianguangXiang: { name: '재상 전광', type: 'archer', troops: 950, attack: 78, defense: 72, intellect: 68, tactics: {}, growth: { troops: 48, attack: 3, defense: 2, intellect: 1 } },
  zhoulan: { name: '주란', type: 'horsearcher', troops: 950, attack: 82, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  // 광개토대왕 편. 성주와 추장, 왜와 동부여의 장수는 기록에 이름이 없어 벼슬이나 자리로 부른다.
  gwanggaeto: { name: '광개토대왕', type: 'horsearcher', troops: 950, attack: 83, defense: 74, intellect: 86, tactics: { confuse: 1 }, growth: { troops: 48, attack: 3, defense: 3, intellect: 2 } },
  modulu: { name: '모두루', type: 'horsearcher', troops: 930, attack: 82, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  yeommo: { name: '염모', type: 'infantry', troops: 1080, attack: 83, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  galno: { name: '갈로', type: 'cavalry', troops: 980, attack: 84, defense: 73, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maenggwang: { name: '맹광', type: 'spear', troops: 1060, attack: 82, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jinjasa: { name: '유주자사 진', type: 'strategist', troops: 720, attack: 50, defense: 58, intellect: 90, tactics: { fire: 2, confuse: 2, heal: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  goik: { name: '고익', type: 'healer', troops: 900, attack: 58, defense: 74, intellect: 82, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  silseong: { name: '실성', type: 'archer', troops: 900, attack: 81, defense: 70, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  damsi: { name: '담시', type: 'healer', troops: 900, attack: 58, defense: 72, intellect: 84, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  georyeon: { name: '거련', type: 'strategist', troops: 780, attack: 60, defense: 64, intellect: 88, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  seokhyeonLord: { name: '석현성주', type: 'spear', troops: 1060, attack: 82, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gwanmiLord: { name: '관미성주', type: 'infantry', troops: 1120, attack: 81, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jingamo: { name: '진가모', type: 'cavalry', troops: 980, attack: 84, defense: 73, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jinmu: { name: '진무', type: 'infantry', troops: 1150, attack: 85, defense: 80, intellect: 80, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sadu: { name: '사두', type: 'horsearcher', troops: 930, attack: 84, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  baekjeAdmiral: { name: '백제 수군장', type: 'archer', troops: 1000, attack: 81, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  adanLord: { name: '아단성주', type: 'infantry', troops: 1120, attack: 81, defense: 83, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  asin: { name: '아신왕', type: 'cavalry', troops: 1150, attack: 84, defense: 78, intellect: 74, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangjeHong: { name: '왕의 아우', type: 'cavalry', troops: 980, attack: 84, defense: 73, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  khitanChief: { name: '거란 추장', type: 'horsearcher', troops: 1050, attack: 84, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  piryeoChief: { name: '비려 추장', type: 'cavalry', troops: 1080, attack: 85, defense: 73, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  waeLord: { name: '왜군 대장', type: 'infantry', troops: 1150, attack: 84, defense: 79, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  waeVanguard: { name: '왜군 선봉장', type: 'spear', troops: 1060, attack: 85, defense: 74, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  isipum: { name: '이시품왕', type: 'spear', troops: 1150, attack: 82, defense: 84, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  waeAdmiral: { name: '왜 수군장', type: 'archer', troops: 1050, attack: 83, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  buyeoKing: { name: '동부여 왕', type: 'cavalry', troops: 1150, attack: 84, defense: 78, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  buyeoCaptain: { name: '동부여 장군', type: 'horsearcher', troops: 930, attack: 84, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  // 김유신 편. 성주와 부장은 기록에 이름이 없어 자리로 부른다.
  gimyusin: { name: '김유신', type: 'cavalry', troops: 1010, attack: 85, defense: 75, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 51, attack: 4, defense: 3, intellect: 2 } },
  gimseohyeon: { name: '김서현', type: 'infantry', troops: 1080, attack: 81, defense: 79, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yongchun: { name: '김용춘', type: 'spear', troops: 1060, attack: 82, defense: 78, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  immalli: { name: '임말리', type: 'infantry', troops: 1080, attack: 81, defense: 79, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baengnyong: { name: '백룡', type: 'archer', troops: 900, attack: 81, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  daein: { name: '대인', type: 'cavalry', troops: 980, attack: 84, defense: 73, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  heumsun: { name: '김흠순', type: 'spear', troops: 1060, attack: 83, defense: 78, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cheonjon: { name: '천존', type: 'archer', troops: 900, attack: 82, defense: 70, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  jukji: { name: '죽지', type: 'infantry', troops: 1080, attack: 82, defense: 79, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jinchun: { name: '진춘', type: 'cavalry', troops: 980, attack: 84, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  alcheon: { name: '알천', type: 'infantry', troops: 1120, attack: 84, defense: 79, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  milbon: { name: '밀본', type: 'healer', troops: 900, attack: 58, defense: 74, intellect: 84, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  gimchunchu: { name: '김춘추', type: 'strategist', troops: 740, attack: 50, defense: 62, intellect: 93, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  binyeongja: { name: '비녕자', type: 'cavalry', troops: 980, attack: 86, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  geojin: { name: '거진', type: 'cavalry', troops: 980, attack: 83, defense: 71, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hapjeol: { name: '합절', type: 'spear', troops: 1060, attack: 82, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pumil: { name: '품일', type: 'infantry', troops: 1080, attack: 83, defense: 79, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  inmun: { name: '김인문', type: 'strategist', troops: 740, attack: 50, defense: 58, intellect: 92, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  yangdo: { name: '양도', type: 'healer', troops: 900, attack: 58, defense: 74, intellect: 83, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  munyeong: { name: '김문영', type: 'cavalry', troops: 980, attack: 84, defense: 73, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  beopmin: { name: '김법민', type: 'horsearcher', troops: 930, attack: 84, defense: 73, intellect: 80, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  munmu: { name: '문무왕', type: 'horsearcher', troops: 960, attack: 84, defense: 75, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  gwanchang: { name: '관창', type: 'cavalry', troops: 940, attack: 88, defense: 68, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bangul: { name: '반굴', type: 'spear', troops: 1060, attack: 85, defense: 74, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yeolgi: { name: '열기', type: 'cavalry', troops: 980, attack: 85, defense: 73, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wonhyo: { name: '원효', type: 'healer', troops: 900, attack: 58, defense: 72, intellect: 92, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  nangbiLord: { name: '낭비성주', type: 'infantry', troops: 1120, attack: 81, defense: 81, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nangbiCaptain: { name: '낭비성 부장', type: 'cavalry', troops: 980, attack: 84, defense: 73, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gahyeLord: { name: '가혜성주', type: 'infantry', troops: 1120, attack: 81, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yunchung: { name: '윤충', type: 'spear', troops: 1120, attack: 85, defense: 79, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bidam: { name: '비담', type: 'infantry', troops: 1150, attack: 82, defense: 81, intellect: 74, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yeomjong: { name: '염종', type: 'spear', troops: 1060, attack: 83, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  uijik: { name: '의직', type: 'cavalry', troops: 1100, attack: 85, defense: 76, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  daeryangLord: { name: '대량성주', type: 'infantry', troops: 1150, attack: 83, defense: 81, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baekjeCaptain: { name: '백제 비장', type: 'cavalry', troops: 1040, attack: 85, defense: 73, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  akseongLord: { name: '악성주', type: 'spear', troops: 1150, attack: 82, defense: 82, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jinryeCastle: { name: '백제 진례성주', type: 'infantry', troops: 1150, attack: 81, defense: 83, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  eunsang: { name: '은상', type: 'cavalry', troops: 1150, attack: 85, defense: 77, intellect: 72, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jeongjung: { name: '정중', type: 'spear', troops: 1060, attack: 82, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jagyeon: { name: '자견', type: 'infantry', troops: 1080, attack: 81, defense: 79, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dobicheonLord: { name: '도비천성주', type: 'infantry', troops: 1150, attack: 81, defense: 83, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gyebaek: { name: '계백', type: 'spear', troops: 1250, attack: 90, defense: 85, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chungsang: { name: '충상', type: 'infantry', troops: 1100, attack: 81, defense: 79, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sangyeong: { name: '상영', type: 'archer', troops: 1000, attack: 81, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  buyeotae: { name: '부여태', type: 'infantry', troops: 1150, attack: 83, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sabiGeneral: { name: '사비성 수문장', type: 'spear', troops: 1100, attack: 82, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ongsanLord: { name: '옹산성 장수', type: 'spear', troops: 1150, attack: 84, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ihyeonCaptain: { name: '이현의 고구려 장수', type: 'cavalry', troops: 1100, attack: 85, defense: 73, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  noeeumsin: { name: '뇌음신', type: 'cavalry', troops: 1150, attack: 86, defense: 77, intellect: 72, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  adalhye: { name: '아달혜', type: 'horsearcher', troops: 930, attack: 84, defense: 70, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  chungseung: { name: '부여충승', type: 'infantry', troops: 1150, attack: 81, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chungji: { name: '부여충지', type: 'cavalry', troops: 1040, attack: 84, defense: 73, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  iohara: { name: '이오하라', type: 'spear', troops: 1150, attack: 86, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 계백 편. 백제 부흥군의 장수와 귀양 간 흥수가 황산벌에 함께 나선 것은 각색이다.
  heukchi: { name: '흑치상지', type: 'infantry', troops: 1130, attack: 84, defense: 81, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jisusin: { name: '지수신', type: 'infantry', troops: 1120, attack: 82, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  boksin: { name: '복신', type: 'cavalry', troops: 1000, attack: 85, defense: 73, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  satak: { name: '사타상여', type: 'horsearcher', troops: 930, attack: 82, defense: 71, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  dochim: { name: '도침', type: 'healer', troops: 920, attack: 62, defense: 75, intellect: 80, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  heungsu: { name: '흥수', type: 'strategist', troops: 720, attack: 48, defense: 58, intellect: 93, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  // 을지문덕 편. 고구려 장수들이 을지문덕과 함께 싸운 것은 각색이다. 을밀은 평양 을밀대의 전설에 나오는 장군이다.
  eulji: { name: '을지문덕', type: 'strategist', troops: 860, attack: 60, defense: 66, intellect: 97, tactics: { fire: 3, confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  geonmu: { name: '건무', type: 'cavalry', troops: 1020, attack: 87, defense: 78, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  goseung: { name: '고승', type: 'spear', troops: 1130, attack: 82, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gangisik: { name: '강이식', type: 'infantry', troops: 1140, attack: 85, defense: 83, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yeontaejo: { name: '연태조', type: 'cavalry', troops: 990, attack: 86, defense: 75, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gojeongui: { name: '고정의', type: 'archer', troops: 880, attack: 79, defense: 70, intellect: 84, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  eulmil: { name: '을밀', type: 'horsearcher', troops: 930, attack: 83, defense: 71, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  imunjin: { name: '이문진', type: 'healer', troops: 880, attack: 56, defense: 71, intellect: 88, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  jingyuanheng: { name: '형원항', type: 'cavalry', troops: 1030, attack: 83, defense: 75, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangjin: { name: '장근', type: 'infantry', troops: 1100, attack: 81, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cuihongsheng: { name: '최홍승', type: 'archer', troops: 930, attack: 79, defense: 72, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  zhaoxiaocai: { name: '조효재', type: 'infantry', troops: 1130, attack: 83, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yangyichen: { name: '양의신', type: 'cavalry', troops: 1080, attack: 89, defense: 79, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xinshixiong: { name: '신세웅', type: 'spear', troops: 1180, attack: 86, defense: 83, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xueshixiong: { name: '설세웅', type: 'cavalry', troops: 1070, attack: 87, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangrengong: { name: '왕인공', type: 'spear', troops: 1160, attack: 86, defense: 84, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuzhongwen: { name: '우중문', type: 'strategist', troops: 900, attack: 62, defense: 70, intellect: 88, tactics: { confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  yuwenshu: { name: '우문술', type: 'infantry', troops: 1220, attack: 87, defense: 84, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 강감찬 편. 귀주에 있던 것이 기록된 고려 장수는 강감찬과 강민첨, 김종현이고, 지채문과 홍협이 함께 싸운 것은 각색이다.
  ganggamchan: { name: '강감찬', type: 'strategist', troops: 880, attack: 56, defense: 72, intellect: 96, tactics: { confuse: 4, fire: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  gangminchem: { name: '강민첨', type: 'cavalry', troops: 1020, attack: 84, defense: 79, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gimjonghyeon: { name: '김종현', type: 'cavalry', troops: 1010, attack: 87, defense: 75, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jowon: { name: '조원', type: 'archer', troops: 900, attack: 80, defense: 72, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yucham: { name: '유참', type: 'spear', troops: 1120, attack: 80, defense: 81, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bakjonggeom: { name: '박종검', type: 'healer', troops: 880, attack: 56, defense: 71, intellect: 85, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  jichaemun: { name: '지채문', type: 'horsearcher', troops: 960, attack: 87, defense: 73, intellect: 68, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  hongyeop: { name: '홍협', type: 'infantry', troops: 1130, attack: 83, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sobaeap: { name: '소배압', type: 'horsearcher', troops: 1120, attack: 88, defense: 82, intellect: 84, tactics: {}, growth: { troops: 46, attack: 3, defense: 2, intellect: 1 } },
  yayulpalga: { name: '야율팔가', type: 'strategist', troops: 900, attack: 64, defense: 72, intellect: 86, tactics: { confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  haeri: { name: '해리', type: 'cavalry', troops: 1080, attack: 88, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  agwadal: { name: '아과달', type: 'cavalry', troops: 1050, attack: 86, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jakgo: { name: '작고', type: 'spear', troops: 1130, attack: 83, defense: 81, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gocheongmyeong: { name: '고청명', type: 'infantry', troops: 1140, attack: 83, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 시몬 볼리바르 편. 어느 싸움에 나갔는지 기록이 없는 장수의 자리와 병과는 각색이다.
  bolivar: { name: '시몬 볼리바르', type: 'cavalry', troops: 1090, attack: 87, defense: 80, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ribas: { name: '호세 펠릭스 리바스', type: 'infantry', troops: 1110, attack: 86, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  girardot: { name: '아타나시오 히라르도트', type: 'infantry', troops: 1080, attack: 87, defense: 78, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  urdaneta: { name: '라파엘 우르다네타', type: 'musket', troops: 1030, attack: 86, defense: 82, intellect: 76, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  elhuyar: { name: '루시아노 델루야르', type: 'musket', troops: 1000, attack: 85, defense: 79, intellect: 68, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  ricaurte: { name: '안토니오 리카우르테', type: 'musket', troops: 980, attack: 85, defense: 80, intellect: 70, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  carabano: { name: '미겔 카라바뇨', type: 'infantry', troops: 1040, attack: 80, defense: 77, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  montillaM: { name: '마리아노 몬티야', type: 'musket', troops: 980, attack: 82, defense: 79, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  villapol: { name: '마누엘 비야폴', type: 'cannon', troops: 850, attack: 87, defense: 74, intellect: 72, tactics: {}, growth: { troops: 40, attack: 4, defense: 2, intellect: 1 } },
  campoElias: { name: '비센테 캄포 엘리아스', type: 'cavalry', troops: 1010, attack: 88, defense: 74, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  marino: { name: '산티아고 마리뇨', type: 'cavalry', troops: 1000, attack: 83, defense: 76, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bermudez: { name: '호세 프란시스코 베르무데스', type: 'infantry', troops: 1130, attack: 88, defense: 78, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  palacios: { name: '호세 팔라시오스', type: 'healer', troops: 900, attack: 55, defense: 72, intellect: 82, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  briceno: { name: '페드로 브리세뇨 멘데스', type: 'strategist', troops: 870, attack: 58, defense: 70, intellect: 88, tactics: { confuse: 3, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  arismendi: { name: '후안 바우티스타 아리스멘디', type: 'infantry', troops: 1080, attack: 84, defense: 78, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lara: { name: '하신토 라라', type: 'infantry', troops: 1100, attack: 84, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  soublette: { name: '카를로스 수블레테', type: 'musket', troops: 1000, attack: 82, defense: 82, intellect: 82, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  torresP: { name: '페드로 레온 토레스', type: 'infantry', troops: 1120, attack: 88, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  valdesM: { name: '마누엘 발데스', type: 'musket', troops: 1040, attack: 87, defense: 80, intellect: 68, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  paez: { name: '호세 안토니오 파에스', type: 'cavalry', troops: 1110, attack: 93, defense: 78, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aramendi: { name: '프란시스코 아라멘디', type: 'cavalry', troops: 1040, attack: 88, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cedeno: { name: '마누엘 세데뇨', type: 'cavalry', troops: 1050, attack: 90, defense: 76, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  infante: { name: '레오나르도 인판테', type: 'cavalry', troops: 1030, attack: 88, defense: 75, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  santander: { name: '프란시스코 산탄데르', type: 'infantry', troops: 1070, attack: 82, defense: 82, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  anzoategui: { name: '호세 안토니오 안소아테기', type: 'infantry', troops: 1130, attack: 88, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cordova: { name: '호세 마리아 코르도바', type: 'infantry', troops: 1090, attack: 90, defense: 79, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rondon: { name: '후안 호세 론돈', type: 'cavalry', troops: 1050, attack: 91, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rook: { name: '제임스 룩', type: 'musket', troops: 1050, attack: 87, defense: 83, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  paris: { name: '호아킨 파리스', type: 'infantry', troops: 1060, attack: 82, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  foley: { name: '토머스 폴리', type: 'healer', troops: 880, attack: 54, defense: 70, intellect: 86, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  olearyD: { name: '다니엘 오리어리', type: 'strategist', troops: 860, attack: 60, defense: 72, intellect: 86, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  plaza: { name: '암브로시오 플라사', type: 'infantry', troops: 1090, attack: 86, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ferrier: { name: '토머스 페리어', type: 'musket', troops: 1060, attack: 88, defense: 85, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  silva: { name: '라우렌시오 실바', type: 'cavalry', troops: 1050, attack: 88, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sandes: { name: '아서 산데스', type: 'musket', troops: 1050, attack: 87, defense: 82, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  barreto: { name: '페드로 바레토', type: 'cavalry', troops: 1000, attack: 84, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  salom: { name: '바르톨로메 살롬', type: 'cannon', troops: 860, attack: 86, defense: 78, intellect: 76, tactics: {}, growth: { troops: 40, attack: 4, defense: 2, intellect: 1 } },
  flores: { name: '후안 호세 플로레스', type: 'cavalry', troops: 1010, attack: 84, defense: 76, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sucre: { name: '안토니오 호세 데 수크레', type: 'musket', troops: 1060, attack: 88, defense: 86, intellect: 92, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  necochea: { name: '마리아노 네코체아', type: 'cavalry', troops: 1050, attack: 89, defense: 77, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  millerW: { name: '윌리엄 밀러', type: 'cavalry', troops: 1030, attack: 86, defense: 78, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  suarezI: { name: '이시도로 수아레스', type: 'cavalry', troops: 1020, attack: 89, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  braun: { name: '오토 펠리페 브라운', type: 'cavalry', troops: 1020, attack: 86, defense: 76, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  carvajal: { name: '루카스 카르바할', type: 'cavalry', troops: 1010, attack: 86, defense: 75, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  saenzM: { name: '마누엘라 사엔스', type: 'cavalry', troops: 980, attack: 84, defense: 76, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  magdalenaCaptain: { name: '치리과나 수비대장', type: 'infantry', troops: 1020, attack: 79, defense: 76, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  correa: { name: '라몬 코레아', type: 'infantry', troops: 1080, attack: 82, defense: 79, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  izquierdo: { name: '훌리안 이스키에르도', type: 'infantry', troops: 1080, attack: 82, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  monteverde: { name: '도밍고 데 몬테베르데', type: 'infantry', troops: 1080, attack: 82, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  salomon: { name: '호세 미겔 살로몬', type: 'infantry', troops: 1100, attack: 83, defense: 83, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ceballos: { name: '호세 세바요스', type: 'infantry', troops: 1110, attack: 84, defense: 82, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yanez: { name: '호세 야녜스', type: 'cavalry', troops: 1060, attack: 88, defense: 75, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  boves: { name: '호세 토마스 보베스', type: 'cavalry', troops: 1140, attack: 94, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  moralesF: { name: '프란시스코 토마스 모랄레스', type: 'infantry', troops: 1130, attack: 88, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cajigal: { name: '후안 마누엘 카히갈', type: 'infantry', troops: 1100, attack: 82, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  calzada: { name: '세바스티안 데 라 칼사다', type: 'infantry', troops: 1090, attack: 84, defense: 79, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  marineCaptain: { name: '왕당파 상륙대장', type: 'musket', troops: 1000, attack: 83, defense: 77, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  renovales: { name: '토마스 레노발레스', type: 'musket', troops: 980, attack: 85, defense: 76, intellect: 72, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  lopezR: { name: '라파엘 로페스', type: 'cavalry', troops: 1040, attack: 87, defense: 75, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  barreiro: { name: '호세 마리아 바레이로', type: 'infantry', troops: 1130, attack: 85, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jimenezF: { name: '프란시스코 히메네스', type: 'infantry', troops: 1100, attack: 85, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  latorre: { name: '미겔 데 라토레', type: 'infantry', troops: 1150, attack: 86, defense: 84, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  garciaT: { name: '토마스 가르시아', type: 'musket', troops: 1080, attack: 88, defense: 86, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  garciaB: { name: '바실리오 가르시아', type: 'infantry', troops: 1150, attack: 85, defense: 87, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  agualongo: { name: '아구스틴 아구알롱고', type: 'infantry', troops: 1140, attack: 89, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  merchancano: { name: '에스타니슬라오 메르찬카노', type: 'musket', troops: 1010, attack: 82, defense: 78, intellect: 72, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  canterac: { name: '호세 데 칸테라크', type: 'cavalry', troops: 1110, attack: 88, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bedoya: { name: '라몬 데 베도야', type: 'cavalry', troops: 1070, attack: 87, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 술레이만 대제 편. 어느 싸움에 나갔는지 기록이 없는 장수의 자리와 병과는 각색이다. 일리야스와 오르한은 지어낸 사람이다.
  suleiman: { name: '술레이만', type: 'cavalry', troops: 1090, attack: 87, defense: 80, intellect: 92, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  piriM: { name: '피리 메흐메트 파샤', type: 'strategist', troops: 870, attack: 58, defense: 72, intellect: 90, tactics: { confuse: 3, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  ahmedH: { name: '하인 아흐메드 파샤', type: 'infantry', troops: 1110, attack: 86, defense: 80, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mustafaC: { name: '초반 무스타파 파샤', type: 'infantry', troops: 1120, attack: 84, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ayasP: { name: '아야스 파샤', type: 'infantry', troops: 1130, attack: 85, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kasimP: { name: '카심 파샤', type: 'cavalry', troops: 1030, attack: 84, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baliAga: { name: '발리 아아', type: 'musket', troops: 1040, attack: 88, defense: 81, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  ilyasY: { name: '일리야스', type: 'musket', troops: 1000, attack: 86, defense: 79, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  sinanM: { name: '미마르 시난', type: 'cannon', troops: 860, attack: 87, defense: 76, intellect: 88, tactics: {}, growth: { troops: 40, attack: 4, defense: 2, intellect: 1 } },
  hamonM: { name: '모세 하몬', type: 'healer', troops: 890, attack: 54, defense: 72, intellect: 88, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  kurtogluM: { name: '쿠르토을루 무슬리히딘', type: 'infantry', troops: 1070, attack: 87, defense: 76, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ibrahimP: { name: '파르갈리 이브라힘 파샤', type: 'cavalry', troops: 1060, attack: 86, defense: 80, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  behramP: { name: '베흐람 파샤', type: 'infantry', troops: 1120, attack: 84, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  baliBey: { name: '말코초을루 발리 베이', type: 'cavalry', troops: 1060, attack: 91, defense: 77, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  husrevB: { name: '가지 휘스레브 베이', type: 'cavalry', troops: 1060, attack: 89, defense: 79, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mihaloglu: { name: '미할오을루 메흐메트 베이', type: 'horsearcher', troops: 990, attack: 86, defense: 74, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  skenderC: { name: '이스켄데르 첼레비', type: 'strategist', troops: 850, attack: 56, defense: 70, intellect: 88, tactics: { confuse: 3, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  nasuhM: { name: '마트라크츠 나수흐', type: 'infantry', troops: 1070, attack: 88, defense: 79, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rustemP: { name: '뤼스템 파샤', type: 'strategist', troops: 860, attack: 57, defense: 72, intellect: 90, tactics: { confuse: 3, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  hadimSP: { name: '하듬 쉴레이만 파샤', type: 'infantry', troops: 1110, attack: 82, defense: 83, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yahyaoglu: { name: '야히야파샤을루 메흐메트 파샤', type: 'cavalry', troops: 1060, attack: 90, defense: 78, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sokolluM: { name: '소콜루 메흐메트', type: 'infantry', troops: 1100, attack: 85, defense: 83, intellect: 90, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ulamaP: { name: '울라마 파샤', type: 'cavalry', troops: 1040, attack: 87, defense: 76, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  karaAhmed: { name: '카라 아흐메드 파샤', type: 'musket', troops: 1050, attack: 88, defense: 82, intellect: 68, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  elkasM: { name: '엘카스 미르자', type: 'horsearcher', troops: 980, attack: 85, defense: 74, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  orhanT: { name: '토프추 오르한', type: 'cannon', troops: 860, attack: 88, defense: 76, intellect: 72, tactics: {}, growth: { troops: 40, attack: 4, defense: 2, intellect: 1 } },
  feridunB: { name: '페리둔 베이', type: 'strategist', troops: 850, attack: 57, defense: 71, intellect: 90, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  kaysuniB: { name: '카이수니자데', type: 'healer', troops: 880, attack: 52, defense: 71, intellect: 88, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  semsiA: { name: '솀시 아흐메드 파샤', type: 'cavalry', troops: 1050, attack: 87, defense: 78, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zalM: { name: '잘 마흐무트 파샤', type: 'infantry', troops: 1140, attack: 89, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  portukA: { name: '알리 포르투크', type: 'cannon', troops: 870, attack: 89, defense: 75, intellect: 74, tactics: {}, growth: { troops: 40, attack: 4, defense: 2, intellect: 1 } },
  olahB: { name: '올라흐 벌라주', type: 'infantry', troops: 1100, attack: 83, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moreM: { name: '모레 미하이', type: 'infantry', troops: 1080, attack: 84, defense: 78, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lisleAdam: { name: '필리프 빌리에 드 릴라당', type: 'infantry', troops: 1150, attack: 88, defense: 87, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  martinengo: { name: '가브리엘레 마르티넹고', type: 'cannon', troops: 870, attack: 87, defense: 80, intellect: 86, tactics: {}, growth: { troops: 40, attack: 4, defense: 2, intellect: 1 } },
  bastionKnight: { name: '잉글랜드 보루의 기사대장', type: 'infantry', troops: 1100, attack: 86, defense: 83, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  spanishKnight: { name: '에스파냐 보루의 기사대장', type: 'infantry', troops: 1110, attack: 87, defense: 83, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tomori: { name: '토모리 팔', type: 'cavalry', troops: 1120, attack: 90, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  perenyi: { name: '페레니 페테르', type: 'cavalry', troops: 1060, attack: 85, defense: 77, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  batthyany: { name: '바타니 페렌츠', type: 'cavalry', troops: 1060, attack: 86, defense: 77, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lajos2: { name: '라요시 2세', type: 'cavalry', troops: 1090, attack: 84, defense: 81, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nadasdy: { name: '나더슈디 토마시', type: 'infantry', troops: 1110, attack: 85, defense: 84, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  salm: { name: '니클라스 폰 잘름', type: 'infantry', troops: 1130, attack: 88, defense: 86, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  eckR: { name: '에크 폰 라이샤흐', type: 'spear', troops: 1050, attack: 87, defense: 81, intellect: 68, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  hagenW: { name: '볼프 하겐', type: 'spear', troops: 1060, attack: 88, defense: 79, intellect: 60, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  avalosL: { name: '루이스 데 아발로스', type: 'musket', troops: 1030, attack: 87, defense: 81, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  katzianer: { name: '한스 카치아너', type: 'infantry', troops: 1090, attack: 85, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jurisics: { name: '유리시치 미클로시', type: 'infantry', troops: 1130, attack: 87, defense: 87, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mountainKhan: { name: '산길의 사파비 칸', type: 'cavalry', troops: 1060, attack: 88, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rogendorf: { name: '빌헬름 폰 로겐도르프', type: 'cavalry', troops: 1080, attack: 85, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fieldGunner: { name: '강가의 독일 포병대장', type: 'cannon', troops: 850, attack: 86, defense: 75, intellect: 66, tactics: {}, growth: { troops: 40, attack: 4, defense: 2, intellect: 1 } },
  salamancaF: { name: '프란시스코 데 살라망카', type: 'musket', troops: 1040, attack: 85, defense: 81, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  varkocs: { name: '바르코치 죄르지', type: 'infantry', troops: 1130, attack: 89, defense: 84, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vanWarden: { name: '반 성 수비대장', type: 'infantry', troops: 1120, attack: 85, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zrinyi: { name: '즈리니 미클로시', type: 'infantry', troops: 1160, attack: 92, defense: 88, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  alapicG: { name: '가슈파르 알라피치', type: 'cavalry', troops: 1060, attack: 88, defense: 79, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  patacicP: { name: '페타르 파타치치', type: 'infantry', troops: 1080, attack: 87, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  juranicL: { name: '로브로 유라니치', type: 'infantry', troops: 1070, attack: 88, defense: 79, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 벨리사리우스 편. 어느 싸움에 나갔는지 기록이 없는 장수의 자리와 병과는 각색이고, 레온은 지어낸 사람이다. 안토니나와 테옥티스투스가 군사를 돌보는 병과인 것도 각색이다.
  belisarius: { name: '벨리사리우스', type: 'cavalry', troops: 1090, attack: 90, defense: 81, intellect: 94, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  leonB: { name: '레온', type: 'infantry', troops: 1090, attack: 86, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  procopiusC: { name: '프로코피우스', type: 'strategist', troops: 850, attack: 56, defense: 70, intellect: 91, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  antoninaB: { name: '안토니나', type: 'healer', troops: 880, attack: 54, defense: 71, intellect: 90, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  theoctistus: { name: '테옥티스투스', type: 'healer', troops: 880, attack: 52, defense: 71, intellect: 88, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  sittas: { name: '시타스', type: 'cavalry', troops: 1060, attack: 88, defense: 79, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  buzes: { name: '부제스', type: 'cavalry', troops: 1050, attack: 85, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hermogenesD: { name: '헤르모게네스', type: 'strategist', troops: 860, attack: 57, defense: 72, intellect: 89, tactics: { confuse: 3, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  pharas: { name: '파라스', type: 'cavalry', troops: 1040, attack: 88, defense: 77, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sunicas: { name: '수니카스', type: 'horsearcher', troops: 1000, attack: 89, defense: 75, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aigan: { name: '아이간', type: 'horsearcher', troops: 990, attack: 88, defense: 74, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  simmas: { name: '심마스', type: 'horsearcher', troops: 980, attack: 86, defense: 75, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ascan: { name: '아스칸', type: 'horsearcher', troops: 980, attack: 88, defense: 73, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  johnNic: { name: '니케타스의 아들 요한', type: 'cavalry', troops: 1040, attack: 84, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  andreasB: { name: '안드레아스', type: 'infantry', troops: 1080, attack: 89, defense: 78, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  peterS: { name: '페테르', type: 'infantry', troops: 1110, attack: 83, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mundusH: { name: '문두스', type: 'cavalry', troops: 1070, attack: 88, defense: 79, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  narsesE: { name: '나르세스', type: 'strategist', troops: 850, attack: 55, defense: 71, intellect: 92, tactics: { confuse: 3, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  johnArm: { name: '아르메니아의 요한', type: 'cavalry', troops: 1060, attack: 90, defense: 79, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  uliaris: { name: '울리아리스', type: 'cavalry', troops: 1050, attack: 87, defense: 76, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  solomonB: { name: '솔로몬', type: 'infantry', troops: 1090, attack: 84, defense: 82, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  martinusB: { name: '마르티누스', type: 'cavalry', troops: 1050, attack: 86, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  valerianB: { name: '발레리아누스', type: 'horsearcher', troops: 1000, attack: 86, defense: 76, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  althias: { name: '알티아스', type: 'horsearcher', troops: 990, attack: 89, defense: 75, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ildiger: { name: '일디게르', type: 'cavalry', troops: 1040, attack: 86, defense: 77, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  theodorusC: { name: '카파도키아의 테오도루스', type: 'infantry', troops: 1080, attack: 85, defense: 81, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ennesI: { name: '엔네스', type: 'infantry', troops: 1090, attack: 87, defense: 81, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  magnusB: { name: '마그누스', type: 'cavalry', troops: 1040, attack: 85, defense: 78, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  photiusB: { name: '포티우스', type: 'cavalry', troops: 1020, attack: 84, defense: 75, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bessasB: { name: '베사스', type: 'cavalry', troops: 1080, attack: 88, defense: 81, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  constantinus: { name: '콘스탄티누스', type: 'horsearcher', troops: 1010, attack: 88, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  trajanB: { name: '트라야누스', type: 'horsearcher', troops: 1000, attack: 89, defense: 76, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  visandusV: { name: '비산두스', type: 'cavalry', troops: 1060, attack: 90, defense: 82, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  peranius: { name: '페라니우스', type: 'infantry', troops: 1090, attack: 86, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  valentinusB: { name: '발렌티누스', type: 'cavalry', troops: 1030, attack: 86, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  principius: { name: '프린키피우스', type: 'infantry', troops: 1100, attack: 89, defense: 83, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tarmutus: { name: '타르무투스', type: 'infantry', troops: 1080, attack: 90, defense: 79, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mundilas: { name: '문딜라스', type: 'cavalry', troops: 1050, attack: 90, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  longinusI: { name: '롱기누스', type: 'infantry', troops: 1090, attack: 90, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  johnV: { name: '비탈리아누스의 조카 요한', type: 'cavalry', troops: 1070, attack: 90, defense: 80, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  johnGlut: { name: '대식가 요한', type: 'cavalry', troops: 1070, attack: 87, defense: 79, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  arethas: { name: '아레타스', type: 'horsearcher', troops: 1000, attack: 86, defense: 75, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  goths541: { name: '고트 기병대장', type: 'cavalry', troops: 1070, attack: 89, defense: 79, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cononI: { name: '코논', type: 'infantry', troops: 1090, attack: 85, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  isaacA: { name: '아르메니아의 이사크', type: 'cavalry', troops: 1040, attack: 86, defense: 76, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  diogenesB: { name: '디오게네스', type: 'cavalry', troops: 1050, attack: 88, defense: 80, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  athenodorus: { name: '아테노도루스', type: 'infantry', troops: 1080, attack: 89, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gubulgudu: { name: '구불구두', type: 'horsearcher', troops: 990, attack: 88, defense: 75, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  marcherP: { name: '국경의 페르시아 장군', type: 'cavalry', troops: 1060, attack: 85, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wreckerP: { name: '요새를 부수러 온 장군', type: 'cavalry', troops: 1080, attack: 87, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  youthP: { name: '말을 달려 나온 젊은이', type: 'cavalry', troops: 1000, attack: 88, defense: 74, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  grayRider: { name: '채찍을 든 노장', type: 'cavalry', troops: 1080, attack: 91, defense: 80, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pityaxes: { name: '피티악세스', type: 'cavalry', troops: 1080, attack: 87, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  perozesM: { name: '페로제스 미라네스', type: 'cavalry', troops: 1110, attack: 86, defense: 84, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baresmanas: { name: '바레스마나스', type: 'cavalry', troops: 1100, attack: 91, defense: 81, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  azarethes: { name: '아자레테스', type: 'cavalry', troops: 1110, attack: 88, defense: 83, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  alamundarus: { name: '알라문다라스', type: 'horsearcher', troops: 1010, attack: 90, defense: 77, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nabedes: { name: '나베데스', type: 'cavalry', troops: 1100, attack: 88, defense: 83, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bleschames: { name: '블레스카메스', type: 'cavalry', troops: 1090, attack: 87, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ammatas: { name: '암마타스', type: 'cavalry', troops: 1060, attack: 90, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gibamundus: { name: '기바문두스', type: 'cavalry', troops: 1040, attack: 85, defense: 75, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gelimer: { name: '겔리메르', type: 'cavalry', troops: 1110, attack: 88, defense: 81, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tzazo: { name: '차존', type: 'cavalry', troops: 1090, attack: 91, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  panormusG: { name: '팔레르모 수비대장', type: 'infantry', troops: 1100, attack: 85, defense: 83, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  naplesG: { name: '나폴리 수비대장', type: 'infantry', troops: 1100, attack: 86, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vanguardG: { name: '고트군 선봉장', type: 'cavalry', troops: 1080, attack: 90, defense: 79, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  vitiges: { name: '비티게스', type: 'cavalry', troops: 1130, attack: 89, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  towerG: { name: '공성탑의 고트 장수', type: 'infantry', troops: 1110, attack: 88, defense: 84, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  breachG: { name: '벽을 뚫은 고트 장수', type: 'infantry', troops: 1110, attack: 90, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rearG: { name: '다리 앞의 후위대장', type: 'infantry', troops: 1110, attack: 88, defense: 85, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ambushG: { name: '골짜기의 매복대장', type: 'infantry', troops: 1090, attack: 88, defense: 80, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  visandusA: { name: '오시모의 비산두스', type: 'infantry', troops: 1130, attack: 89, defense: 86, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  osdas: { name: '오스다스', type: 'spear', troops: 1080, attack: 92, defense: 82, intellect: 66, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  ruderic: { name: '루데리크', type: 'infantry', troops: 1100, attack: 90, defense: 83, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stormG: { name: '성문을 치는 고트 장수', type: 'infantry', troops: 1110, attack: 90, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bannerG: { name: '금팔찌를 찬 기수', type: 'cavalry', troops: 1080, attack: 90, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  totila: { name: '토틸라', type: 'cavalry', troops: 1120, attack: 92, defense: 83, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  greenLeader: { name: '녹색당 우두머리', type: 'infantry', troops: 1070, attack: 86, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  turnedGuard: { name: '돌아선 근위대장', type: 'infantry', troops: 1090, attack: 85, defense: 83, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stotzas: { name: '스토차스', type: 'infantry', troops: 1100, attack: 89, defense: 80, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zabergan: { name: '자베르간', type: 'horsearcher', troops: 1050, attack: 90, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kutrigurV: { name: '코트리구르 선봉장', type: 'horsearcher', troops: 1010, attack: 89, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 티무르 편. 어느 싸움에 나갔는지 기록이 없는 장수의 자리와 병과는 각색이고, 말지기 톨룬은 지어낸 사람이다. 올자이와 사라이 물크가 군사를 돌보는 병과인 것도 각색이다.
  timur: { name: '티무르', type: 'cavalry', troops: 1090, attack: 92, defense: 82, intellect: 95, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tollun: { name: '톨룬', type: 'horsearcher', troops: 1010, attack: 85, defense: 75, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  husaynM: { name: '후사인', type: 'cavalry', troops: 1080, attack: 86, defense: 79, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aljaiT: { name: '올자이', type: 'healer', troops: 900, attack: 53, defense: 71, intellect: 86, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  ilchiB: { name: '엘치 바하두르', type: 'archer', troops: 870, attack: 89, defense: 74, intellect: 58, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jakuB: { name: '자쿠 바를라스', type: 'cavalry', troops: 1080, attack: 87, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  muayyadA: { name: '무아이드', type: 'spear', troops: 1090, attack: 85, defense: 80, intellect: 66, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  sayfuddinT: { name: '세이페딘', type: 'cavalry', troops: 1060, attack: 87, defense: 80, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  akbughaT: { name: '아크부가 나이만', type: 'infantry', troops: 1090, attack: 86, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mubashirB: { name: '무바시르', type: 'infantry', troops: 1100, attack: 90, defense: 79, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aqtimurB: { name: '아크 티무르 바하두르', type: 'cavalry', troops: 1060, attack: 90, defense: 79, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shaykhAliB: { name: '셰이흐 알리 바하두르', type: 'cavalry', troops: 1060, attack: 89, defense: 78, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  khitayB: { name: '히타이 바하두르', type: 'horsearcher', troops: 1010, attack: 88, defense: 76, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  barakaS: { name: '세이드 베레케', type: 'strategist', troops: 850, attack: 55, defense: 71, intellect: 89, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  sarayMulk: { name: '사라이 물크', type: 'healer', troops: 870, attack: 54, defense: 72, intellect: 90, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  umarShaykhT: { name: '우마르 셰이흐', type: 'cavalry', troops: 1050, attack: 89, defense: 79, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  miranshahT: { name: '미란샤', type: 'cavalry', troops: 1080, attack: 88, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shahrukhT: { name: '샤루흐', type: 'cavalry', troops: 1050, attack: 86, defense: 81, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  muhammadSultanT: { name: '무함마드 술탄', type: 'cavalry', troops: 1050, attack: 90, defense: 80, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pirMuhammadJ: { name: '피르 무함마드', type: 'horsearcher', troops: 990, attack: 87, defense: 76, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  khalilSultanT: { name: '할릴 술탄', type: 'cavalry', troops: 1050, attack: 89, defense: 76, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abuBakrT: { name: '아부 베크르', type: 'cavalry', troops: 1060, attack: 91, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rustamT: { name: '루스템', type: 'horsearcher', troops: 1000, attack: 87, defense: 76, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  husaynG: { name: '술탄 후세인', type: 'cavalry', troops: 1080, attack: 89, defense: 76, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nuruddinT: { name: '셰이흐 누레딘', type: 'infantry', troops: 1110, attack: 91, defense: 82, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shahMalikT: { name: '샤멜리크', type: 'spear', troops: 1090, attack: 88, defense: 82, intellect: 78, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  allahdadT: { name: '알라다드', type: 'horsearcher', troops: 1010, attack: 88, defense: 76, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jahanshahB: { name: '자한 샤 바를라스', type: 'cavalry', troops: 1050, attack: 88, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sulaymanShahT: { name: '술레이만 샤', type: 'cavalry', troops: 1050, attack: 88, defense: 80, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  osmanAbbas: { name: '오스만 압바스', type: 'cavalry', troops: 1060, attack: 91, defense: 79, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aqbughaC: { name: '아크부가', type: 'archer', troops: 850, attack: 88, defense: 75, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  bikijekG: { name: '비키제크', type: 'archer', troops: 860, attack: 87, defense: 76, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  karaOsman: { name: '카라 오스만', type: 'cavalry', troops: 1050, attack: 88, defense: 79, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fazlullahT: { name: '파즐룰라', type: 'healer', troops: 870, attack: 52, defense: 71, intellect: 91, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  tekelT: { name: '테켈', type: 'cavalry', troops: 1070, attack: 87, defense: 78, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sistanA: { name: '시스탄의 매복대장', type: 'cavalry', troops: 1070, attack: 87, defense: 79, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bikichekM: { name: '베키치크', type: 'cavalry', troops: 1080, attack: 88, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ilyasKhoja: { name: '일리아스 호자', type: 'horsearcher', troops: 1020, attack: 86, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  musaK: { name: '무사', type: 'cavalry', troops: 1070, attack: 88, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  malikBa: { name: '말릭 바하두르', type: 'cavalry', troops: 1050, attack: 87, defense: 79, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qamarAD: { name: '카마르 앗딘', type: 'horsearcher', troops: 990, attack: 90, defense: 79, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  urganchG: { name: '우르겐치 수비대장', type: 'infantry', troops: 1090, attack: 88, defense: 83, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ghorC: { name: '구르의 산병대장', type: 'infantry', troops: 1080, attack: 89, defense: 81, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ghiyathK: { name: '기야스 앗딘', type: 'cavalry', troops: 1080, attack: 83, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qutbuddinS: { name: '쿠트브 앗딘', type: 'cavalry', troops: 1080, attack: 86, defense: 81, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  waliE: { name: '에미르 왈리', type: 'cavalry', troops: 1050, attack: 90, defense: 80, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bagratV: { name: '바그라트 5세', type: 'spear', troops: 1090, attack: 88, defense: 83, intellect: 76, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  toqtamysh: { name: '토크타미시', type: 'horsearcher', troops: 1000, attack: 91, defense: 81, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bekYaruq: { name: '벡 야룩', type: 'cavalry', troops: 1070, attack: 88, defense: 79, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yaghlibi: { name: '야글리비', type: 'cavalry', troops: 1060, attack: 91, defense: 79, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aqtau: { name: '악타우', type: 'horsearcher', troops: 1010, attack: 89, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  saadatW: { name: '사데트', type: 'infantry', troops: 1100, attack: 87, defense: 85, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shahMansur: { name: '샤 만수르', type: 'cavalry', troops: 1060, attack: 95, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hasanTk: { name: '하산', type: 'infantry', troops: 1110, attack: 88, defense: 84, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  odashuh: { name: '오다슈', type: 'spear', troops: 1100, attack: 89, defense: 83, intellect: 72, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  dulchand: { name: '라이 둘 찬드', type: 'infantry', troops: 1080, attack: 88, defense: 83, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  malluK: { name: '말루 칸', type: 'elephant', troops: 1220, attack: 90, defense: 82, intellect: 74, tactics: {}, growth: { troops: 65, attack: 3, defense: 3, intellect: 1 } },
  mahmudTq: { name: '마흐무드 투글루크', type: 'elephant', troops: 1200, attack: 84, defense: 82, intellect: 64, tactics: {}, growth: { troops: 65, attack: 3, defense: 3, intellect: 1 } },
  taghiK: { name: '타기 칸', type: 'cavalry', troops: 1070, attack: 88, defense: 79, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mubarakKh: { name: '무바라크 칸', type: 'cavalry', troops: 1070, attack: 88, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  malikShaykha: { name: '말리크 셰이하', type: 'cavalry', troops: 1060, attack: 90, defense: 79, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mustafaSv: { name: '무스타파', type: 'infantry', troops: 1100, attack: 88, defense: 84, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  timurtashA: { name: '테무르타시', type: 'cavalry', troops: 1070, attack: 87, defense: 81, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sudunD: { name: '수둔', type: 'cavalry', troops: 1060, attack: 89, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  syrianG: { name: '시리아군 대장', type: 'cavalry', troops: 1070, attack: 88, defense: 81, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  farrujB: { name: '파루즈', type: 'infantry', troops: 1090, attack: 87, defense: 85, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stefanL: { name: '스테판 라자레비치', type: 'cavalry', troops: 1070, attack: 92, defense: 84, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  suleymanCh: { name: '술레이만 첼레비', type: 'cavalry', troops: 1060, attack: 87, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mehmedCh: { name: '메흐메트 첼레비', type: 'cavalry', troops: 1060, attack: 87, defense: 80, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bayezidY: { name: '바예지트', type: 'cavalry', troops: 1070, attack: 93, defense: 83, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  janissaryC: { name: '예니체리 대장', type: 'infantry', troops: 1080, attack: 91, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  smyrnaM: { name: '스미르나의 기사단장', type: 'infantry', troops: 1100, attack: 90, defense: 86, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tralG: { name: '트랄', type: 'spear', troops: 1090, attack: 90, defense: 84, intellect: 72, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  // 쩐흥다오 편. 어느 싸움에 나갔는지 기록이 없는 장수의 자리와 병과, 티엔타인 공주가 군사를 돌보는 병과인 것은 각색이다. 룽 나루의 사공 란과 선봉 만호는 지어낸 사람이다.
  tranhungdao: { name: '쩐흥다오', type: 'spear', troops: 1110, attack: 90, defense: 84, intellect: 96, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  yetkieu: { name: '옛끼에우', type: 'infantry', sea: 'kwaeseon', troops: 1110, attack: 88, defense: 78, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  datuong: { name: '자뜨엉', type: 'elephant', troops: 1220, attack: 86, defense: 80, intellect: 60, tactics: {}, growth: { troops: 65, attack: 3, defense: 3, intellect: 1 } },
  phamngulao: { name: '팜응우라오', type: 'spear', troops: 1100, attack: 92, defense: 81, intellect: 80, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  nghienT: { name: '쩐꾸옥응이엔', type: 'cavalry', troops: 1060, attack: 88, defense: 80, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tangT: { name: '쩐꾸옥땅', type: 'cavalry', troops: 1040, attack: 90, defense: 78, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hienT: { name: '쩐꾸옥히엔', type: 'infantry', troops: 1120, attack: 88, defense: 80, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dialo: { name: '응우옌디아로', type: 'archer', troops: 850, attack: 90, defense: 74, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  khoaiN: { name: '응우옌코아이', type: 'infantry', sea: 'nuseon', troops: 1100, attack: 90, defense: 82, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thucN: { name: '응우옌특', type: 'spear', troops: 1110, attack: 87, defense: 83, intellect: 68, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  khanhduT: { name: '쩐카인즈', type: 'archer', sea: 'kwaeseon', troops: 870, attack: 88, defense: 76, intellect: 84, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  quoctoanT: { name: '쩐꾸옥또안', type: 'cavalry', troops: 1070, attack: 90, defense: 74, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  quoctungT: { name: '쩐꾸옥뚱', type: 'strategist', troops: 830, attack: 58, defense: 72, intellect: 91, tactics: { confuse: 3, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  thikien: { name: '쩐티끼엔', type: 'strategist', troops: 860, attack: 54, defense: 70, intellect: 90, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  hansieuT: { name: '쯔엉한시에우', type: 'strategist', troops: 860, attack: 53, defense: 70, intellect: 92, tactics: { confuse: 2, fire: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  thienthanh: { name: '티엔타인', type: 'healer', troops: 870, attack: 53, defense: 72, intellect: 88, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  lanRung: { name: '란', type: 'archer', sea: 'kwaeseon', troops: 860, attack: 84, defense: 73, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  luonguat: { name: '르엉우엇', type: 'spear', troops: 1110, attack: 85, defense: 82, intellect: 68, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  hatatnang: { name: '하떳낭', type: 'archer', troops: 840, attack: 87, defense: 76, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tansam: { name: '떤섬', type: 'infantry', troops: 1120, attack: 87, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  doanthai: { name: '도안타이', type: 'infantry', troops: 1080, attack: 85, defense: 83, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tranthieuT: { name: '쩐티에우', type: 'infantry', troops: 1120, attack: 89, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nhantongT: { name: '쩐년똥', type: 'cavalry', troops: 1040, attack: 86, defense: 80, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sunyouY: { name: '손우', type: 'cavalry', troops: 1040, attack: 87, defense: 78, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  libangxianY: { name: '이방헌', type: 'infantry', troops: 1100, attack: 88, defense: 80, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  boroqadarY: { name: '볼로카다르', type: 'cavalry', troops: 1080, attack: 89, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kuanchetY: { name: '관처', type: 'cavalry', troops: 1040, attack: 88, defense: 79, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nirunY: { name: '예윤', type: 'infantry', troops: 1080, attack: 88, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  omarY: { name: '오마르', type: 'cavalry', troops: 1040, attack: 91, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nohaiY: { name: '노카이', type: 'cavalry', troops: 1050, attack: 88, defense: 79, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lihengY: { name: '이항', type: 'cavalry', troops: 1040, attack: 91, defense: 83, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liushiyingY: { name: '유세영', type: 'infantry', troops: 1100, attack: 88, defense: 83, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tangudaiY: { name: '당고다이', type: 'cavalry', troops: 1080, attack: 89, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  toghanY: { name: '토곤', type: 'cavalry', troops: 1040, attack: 84, defense: 82, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abachiY: { name: '아바치', type: 'horsearcher', troops: 1020, attack: 91, defense: 81, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aoluchiY: { name: '아우룩치', type: 'infantry', troops: 1080, attack: 90, defense: 83, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vanguardY: { name: '선봉 만호', type: 'infantry', troops: 1080, attack: 88, defense: 81, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liuguiY: { name: '유규', type: 'infantry', troops: 1120, attack: 89, defense: 82, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fanjiY: { name: '번집', type: 'archer', troops: 880, attack: 88, defense: 80, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  siregiY: { name: '시레기', type: 'cavalry', troops: 1060, attack: 89, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangjunY: { name: '장균', type: 'spear', troops: 1100, attack: 91, defense: 84, intellect: 72, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  zhangyuY: { name: '장옥', type: 'infantry', troops: 1110, attack: 89, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 바부르 편. 안디잔 멜론밭의 굴나르는 지어낸 사람이다. 어느 싸움에 나갔는지 기록이 없는 장수의 자리와 병과, 사마르칸트의 베그와 항구·하자라의 족장은 각색이다.
  babur: { name: '바부르', type: 'horsearcher', troops: 1080, attack: 91, defense: 84, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gulnarB: { name: '굴나르', type: 'healer', troops: 820, attack: 52, defense: 74, intellect: 84, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  atakaB: { name: '아타카 박시', type: 'healer', troops: 840, attack: 54, defense: 73, intellect: 88, tactics: { heal: 4 }, growth: { troops: 48, attack: 2, defense: 3, intellect: 2 } },
  aisanD: { name: '이산 다울라트', type: 'strategist', troops: 830, attack: 54, defense: 72, intellect: 93, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  khwajaQazi: { name: '호자 카지', type: 'strategist', troops: 840, attack: 56, defense: 72, intellect: 91, tactics: { confuse: 3 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  ibrahimSaru: { name: '이브라힘 사루', type: 'archer', troops: 880, attack: 90, defense: 77, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  qasimQ: { name: '카심 베그', type: 'infantry', troops: 1130, attack: 87, defense: 84, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nuyanK: { name: '누얀 쿠쿨다시', type: 'cavalry', troops: 1060, attack: 91, defense: 76, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sayyidQasimB: { name: '사이드 카심', type: 'infantry', troops: 1110, attack: 87, defense: 81, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  qambarAliB: { name: '캄바르 알리', type: 'cavalry', troops: 1080, attack: 89, defense: 76, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  waisL: { name: '와이스 라가리', type: 'spear', troops: 1080, attack: 85, defense: 82, intellect: 74, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  kuchB: { name: '쿠치 베그', type: 'infantry', troops: 1120, attack: 89, defense: 80, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shirimT: { name: '시림 타가이', type: 'cavalry', troops: 1050, attack: 85, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dostB: { name: '도스트 베그', type: 'spear', troops: 1110, attack: 91, defense: 82, intellect: 70, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  kichikB: { name: '키치크 베그', type: 'cavalry', troops: 1060, attack: 90, defense: 76, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aliMubashirB: { name: '알리 무바시르', type: 'archer', troops: 860, attack: 89, defense: 75, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  babaSherzad: { name: '바바 셰르자드', type: 'infantry', troops: 1120, attack: 91, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jahangirB: { name: '자한기르', type: 'cavalry', troops: 1040, attack: 84, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nasirB: { name: '나시르', type: 'cavalry', troops: 1040, attack: 85, defense: 77, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baqiC: { name: '바키 차가니아니', type: 'strategist', troops: 830, attack: 60, defense: 71, intellect: 90, tactics: { confuse: 3, fire: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  khanMirzaB: { name: '미르자 한', type: 'cavalry', troops: 1040, attack: 85, defense: 76, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ahmadYusufB: { name: '아흐마드 유수프', type: 'archer', troops: 860, attack: 88, defense: 75, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tingriB: { name: '텡그리베르디', type: 'cavalry', troops: 1060, attack: 89, defense: 77, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  khwajaKalanB: { name: '호자 칼란', type: 'cavalry', troops: 1080, attack: 90, defense: 82, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nizamK: { name: '니잠 앗딘 칼리파', type: 'strategist', troops: 850, attack: 62, defense: 73, intellect: 92, tactics: { confuse: 3, fire: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  aliquliU: { name: '우스타드 알리쿨리', type: 'cannon', troops: 870, attack: 92, defense: 74, intellect: 86, tactics: {}, growth: { troops: 40, attack: 4, defense: 2, intellect: 1 } },
  mustafaRumi: { name: '무스타파 루미', type: 'cannon', troops: 860, attack: 90, defense: 75, intellect: 84, tactics: {}, growth: { troops: 40, attack: 4, defense: 2, intellect: 1 } },
  humayunB: { name: '후마윤', type: 'cavalry', troops: 1070, attack: 90, defense: 80, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chinTimurB: { name: '친 티무르', type: 'horsearcher', troops: 1040, attack: 90, defense: 78, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mahdiKhwajaB: { name: '마흐디 호자', type: 'infantry', troops: 1120, attack: 87, defense: 83, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  malikQasimB: { name: '말리크 카심', type: 'horsearcher', troops: 1030, attack: 92, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jangjangB: { name: '알리 장장', type: 'cavalry', troops: 1060, attack: 90, defense: 77, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abdulazizB: { name: '압둘아지즈', type: 'cavalry', troops: 1060, attack: 87, defense: 78, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yunusAliB: { name: '유누스 알리', type: 'infantry', troops: 1120, attack: 88, defense: 82, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  junaidB: { name: '주나이드 바를라스', type: 'spear', troops: 1100, attack: 87, defense: 83, intellect: 74, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  askariB: { name: '아스카리', type: 'cavalry', troops: 1040, attack: 86, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aisanTimurB: { name: '아이산 티무르', type: 'horsearcher', troops: 1030, attack: 90, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  uzunHasanB: { name: '우준 하산', type: 'cavalry', troops: 1070, attack: 86, defense: 80, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tambalB: { name: '탐발', type: 'cavalry', troops: 1090, attack: 89, defense: 81, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  galpukS: { name: '술탄 갈푸크', type: 'cavalry', troops: 1050, attack: 86, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bayazidTB: { name: '셰이흐 바야지드', type: 'cavalry', troops: 1050, attack: 86, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  khalilTB: { name: '할릴', type: 'archer', troops: 870, attack: 87, defense: 76, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  samarkandB: { name: '사마르칸트의 베그', type: 'infantry', troops: 1110, attack: 85, defense: 82, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fazilT: { name: '파질 타르한', type: 'infantry', troops: 1110, attack: 86, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shaibaniK: { name: '샤이바니 칸', type: 'horsearcher', troops: 1090, attack: 91, defense: 84, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  timurSultanU: { name: '티무르 술탄', type: 'cavalry', troops: 1070, attack: 90, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hamzaS: { name: '함자 술탄', type: 'cavalry', troops: 1070, attack: 88, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mahdiS: { name: '마흐디 술탄', type: 'horsearcher', troops: 1030, attack: 88, defense: 78, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ubaidU: { name: '우바이드 칸', type: 'horsearcher', troops: 1060, attack: 91, defense: 81, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sherakA: { name: '셰라크', type: 'cavalry', troops: 1050, attack: 85, defense: 79, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  muqimA: { name: '무킴 아르군', type: 'cavalry', troops: 1060, attack: 86, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shahBegA: { name: '샤 베그 아르군', type: 'cavalry', troops: 1080, attack: 89, defense: 82, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  farrukhA: { name: '파루흐 아르군', type: 'infantry', troops: 1110, attack: 86, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hanguM: { name: '항구의 족장', type: 'archer', troops: 870, attack: 87, defense: 76, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hazaraC: { name: '하자라의 족장', type: 'archer', troops: 870, attack: 87, defense: 77, intellect: 60, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  haidarAliB: { name: '하이다르 알리', type: 'spear', troops: 1100, attack: 87, defense: 83, intellect: 66, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  hatiK: { name: '하티 카카르', type: 'infantry', troops: 1110, attack: 89, defense: 81, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  husainDughlat: { name: '무함마드 후사인', type: 'horsearcher', troops: 1020, attack: 84, defense: 76, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abdurrazzaqM: { name: '압두라자크', type: 'cavalry', troops: 1050, attack: 87, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aliShabkur: { name: '알리 샵쿠르', type: 'cavalry', troops: 1060, attack: 89, defense: 78, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nazarU: { name: '나자르 우즈베크', type: 'horsearcher', troops: 1020, attack: 90, defense: 76, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yaqubTJ: { name: '야쿱 테즈장', type: 'infantry', troops: 1120, attack: 91, defense: 79, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  biharKhanL: { name: '비하르 한', type: 'cavalry', troops: 1060, attack: 86, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ibrahimL: { name: '이브라힘 로디', type: 'cavalry', troops: 1100, attack: 87, defense: 82, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dawudKhanL: { name: '다우드 한', type: 'elephant', troops: 1230, attack: 87, defense: 81, intellect: 62, tactics: {}, growth: { troops: 65, attack: 3, defense: 3, intellect: 1 } },
  bibanA: { name: '비반', type: 'cavalry', troops: 1060, attack: 88, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  marufF: { name: '마루프 파르물리', type: 'infantry', troops: 1110, attack: 86, defense: 81, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  makhdumB: { name: '마흐둠이 알람', type: 'infantry', troops: 1120, attack: 87, defense: 82, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  basantR: { name: '바산트 라오', type: 'spear', troops: 1100, attack: 89, defense: 82, intellect: 62, tactics: {}, growth: { troops: 52, attack: 3, defense: 3, intellect: 1 } },
  sangaR: { name: '라나 상가', type: 'cavalry', troops: 1120, attack: 92, defense: 84, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hasanMewati: { name: '하산 한 메와티', type: 'cavalry', troops: 1070, attack: 88, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  silhadi: { name: '실하디', type: 'cavalry', troops: 1060, attack: 87, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mediniR: { name: '메디니 라이', type: 'infantry', troops: 1120, attack: 89, defense: 83, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 도요토미 히데요시 편. 히데요시(hashiba)와 여러 장수는 오다 노부나가 편에 있다
  kiyomasaK: { name: '가토 기요마사', type: 'spear', troops: 1040, attack: 91, defense: 81, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  fukushimaM: { name: '후쿠시마 마사노리', type: 'spear', troops: 1050, attack: 92, defense: 80, intellect: 52, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  katagiriK: { name: '가타기리 가쓰모토', type: 'infantry', troops: 1070, attack: 86, defense: 82, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kasuyaT: { name: '가스야 다케노리', type: 'spear', troops: 1030, attack: 88, defense: 79, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hiranoN: { name: '히라노 나가야스', type: 'infantry', troops: 1080, attack: 87, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ishidaM: { name: '이시다 미쓰나리', type: 'healer', troops: 850, attack: 56, defense: 72, intellect: 90, tactics: { heal: 3, confuse: 1 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  otaniY: { name: '오타니 요시쓰구', type: 'strategist', troops: 650, attack: 55, defense: 60, intellect: 91, tactics: { fire: 2, confuse: 2 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  miyabeK: { name: '미야베 게이준', type: 'healer', troops: 890, attack: 62, defense: 74, intellect: 74, tactics: { heal: 3 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  sengokuH: { name: '센고쿠 히데히사', type: 'cavalry', troops: 920, attack: 87, defense: 76, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maenoN: { name: '마에노 나가야스', type: 'infantry', troops: 1070, attack: 85, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  horioY: { name: '호리오 요시하루', type: 'infantry', troops: 1080, attack: 85, defense: 84, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yamauchiK: { name: '야마우치 가즈토요', type: 'cavalry', troops: 930, attack: 86, defense: 79, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nakamuraK: { name: '나카무라 가즈우지', type: 'musket', troops: 900, attack: 87, defense: 78, intellect: 68, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  asanoN: { name: '아사노 나가마사', type: 'archer', troops: 890, attack: 86, defense: 77, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  katoM: { name: '가토 미쓰야스', type: 'cavalry', troops: 920, attack: 87, defense: 78, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hitotsuN: { name: '히토쓰야나기 나오스에', type: 'spear', troops: 1040, attack: 89, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  watanabeK: { name: '와타나베 간베에', type: 'spear', troops: 1030, attack: 91, defense: 78, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sugiharaI: { name: '스기하라 이에쓰구', type: 'healer', troops: 880, attack: 58, defense: 74, intellect: 76, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  hidetsuguT: { name: '도요토미 히데쓰구', type: 'cavalry', troops: 920, attack: 84, defense: 76, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ukitaH: { name: '우키타 히데이에', type: 'spear', troops: 1050, attack: 86, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  maedaT: { name: '마에다 도시나가', type: 'cavalry', troops: 910, attack: 87, defense: 78, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kobayakawaT: { name: '고바야카와 다카카게', type: 'strategist', troops: 670, attack: 56, defense: 62, intellect: 94, tactics: { confuse: 3, fire: 1 }, growth: { troops: 35, attack: 2, defense: 2, intellect: 4 } },
  kurodaN: { name: '구로다 나가마사', type: 'cavalry', troops: 920, attack: 89, defense: 78, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  iiN: { name: '이이 나오마사', type: 'cavalry', troops: 930, attack: 92, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ikedaT: { name: '이케다 데루마사', type: 'musket', troops: 900, attack: 88, defense: 78, intellect: 70, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  // 맞선 사람들
  besshoY: { name: '벳쇼 요시치카', type: 'spear', troops: 1050, attack: 88, defense: 80, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hayashiSM: { name: '하야시 시게자네', type: 'infantry', troops: 1090, attack: 84, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kikkawaM: { name: '깃카와 모토하루', type: 'spear', troops: 1070, attack: 91, defense: 85, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  iseS: { name: '이세 사다오키', type: 'spear', troops: 1040, attack: 87, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  atsujiS: { name: '아쓰지 사다유키', type: 'infantry', troops: 1080, attack: 84, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sajiS: { name: '사지 신스케', type: 'musket', troops: 900, attack: 88, defense: 79, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  shibataKM: { name: '시바타 가쓰마사', type: 'spear', troops: 1040, attack: 88, defense: 80, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  menjuI: { name: '멘주 이에테루', type: 'infantry', troops: 1080, attack: 88, defense: 84, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  haraN: { name: '하라 히코지로', type: 'spear', troops: 1050, attack: 87, defense: 79, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kagaiS: { name: '가가노이 시게무네', type: 'infantry', troops: 1080, attack: 85, defense: 83, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  oyaS: { name: '오타니 사다이진', type: 'musket', troops: 900, attack: 92, defense: 76, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  otaSakon: { name: '오타 사콘', type: 'infantry', troops: 1090, attack: 86, defense: 85, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  akutaA: { name: '아쿠타 아쿠로쿠베에', type: 'spear', troops: 1060, attack: 90, defense: 79, intellect: 50, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kumaiE: { name: '구마이 엣추', type: 'infantry', troops: 1090, attack: 85, defense: 85, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  matsudaY: { name: '마쓰다 야스나가', type: 'infantry', troops: 1090, attack: 87, defense: 86, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mamiyaY: { name: '마미야 야스토시', type: 'spear', troops: 1060, attack: 90, defense: 82, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  otaU: { name: '오타 우지후사', type: 'cavalry', troops: 930, attack: 88, defense: 79, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hirosawaS: { name: '히로사와 시게노부', type: 'spear', troops: 1050, attack: 89, defense: 79, intellect: 56, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 넬슨 편. 능력치는 게임용 각색이다. 이름이 남지 않은 사람은 맡은 자리로 부른다.
  soldierGunboat: { name: '무장 보트', soldier: true, type: 'infantry', sea: 'gunboat', troops: 740, attack: 66, defense: 60, intellect: 40, tactics: {}, growth: { troops: 40, attack: 3, defense: 3, intellect: 1 } },
  nelson: { name: '허레이쇼 넬슨', type: 'infantry', sea: 'liner', troops: 1040, attack: 91, defense: 79, intellect: 93, tactics: { confuse: 2, heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 영국: 카리브해와 아가멤논
  despardE: { name: '에드워드 데스파드', type: 'infantry', troops: 1070, attack: 87, defense: 82, intellect: 78, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  polsonJ: { name: '존 폴슨', type: 'musket', troops: 1030, attack: 88, defense: 82, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  dancerT: { name: '토머스 댄서', type: 'healer', troops: 870, attack: 50, defense: 70, intellect: 86, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  lawrieJ: { name: '제임스 로리', type: 'archer', troops: 1000, attack: 86, defense: 77, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  mounseyJ: { name: '제임스 마운지', type: 'musket', troops: 1030, attack: 89, defense: 79, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  hintonM: { name: '마틴 힌턴', type: 'infantry', troops: 1090, attack: 86, defense: 83, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dixonC: { name: '찰스 딕슨', type: 'infantry', troops: 1090, attack: 88, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kingJ: { name: '제임스 킹', type: 'strategist', troops: 850, attack: 60, defense: 72, intellect: 90, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  cunninghamC: { name: '찰스 커닝엄', type: 'infantry', troops: 1090, attack: 85, defense: 84, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  andrewsG: { name: '조지 앤드루스', type: 'infantry', troops: 1080, attack: 89, defense: 80, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hosteW: { name: '윌리엄 호스트', type: 'infantry', troops: 1050, attack: 90, defense: 77, intellect: 76, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nisbetJ: { name: '조사이아 니스벳', type: 'infantry', troops: 1070, attack: 88, defense: 79, intellect: 58, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jeffersonM: { name: '마이클 제퍼슨', type: 'healer', troops: 870, attack: 50, defense: 71, intellect: 86, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  villettesW: { name: '윌리엄 빌레트', type: 'musket', troops: 1040, attack: 88, defense: 84, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  duncanJ: { name: '존 덩컨', type: 'cannon', troops: 840, attack: 80, defense: 77, intellect: 78, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  stuartC: { name: '찰스 스튜어트', type: 'infantry', troops: 1070, attack: 88, defense: 86, intellect: 84, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hallowellB: { name: '벤저민 핼러웰', type: 'infantry', troops: 1100, attack: 91, defense: 84, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  serocoldW: { name: '월터 시로콜드', type: 'infantry', troops: 1080, attack: 89, defense: 79, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  paoliP: { name: '파스콸레 파올리', type: 'strategist', troops: 850, attack: 62, defense: 73, intellect: 91, tactics: { confuse: 2, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  fremantleT: { name: '토머스 프리맨틀', type: 'infantry', troops: 1080, attack: 89, defense: 83, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cockburnG: { name: '조지 코번', type: 'infantry', troops: 1070, attack: 90, defense: 82, intellect: 78, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hardyT: { name: '토머스 하디', type: 'infantry', troops: 1120, attack: 87, defense: 88, intellect: 76, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  culverhouseJ: { name: '존 컬버하우스', type: 'infantry', troops: 1090, attack: 86, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  prestonDA: { name: '다시 프레스턴', type: 'infantry', troops: 1090, attack: 86, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 영국: 넬슨의 형제들
  collingwoodC: { name: '커스버트 콜링우드', type: 'infantry', troops: 1100, attack: 90, defense: 88, intellect: 84, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  troubridgeT: { name: '토머스 트루브리지', type: 'infantry', troops: 1090, attack: 92, defense: 84, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  saumarezJ: { name: '제임스 소마레즈', type: 'infantry', troops: 1090, attack: 88, defense: 87, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  berryE: { name: '에드워드 베리', type: 'infantry', troops: 1080, attack: 93, defense: 77, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  millerR: { name: '랠프 밀러', type: 'infantry', troops: 1080, attack: 89, defense: 84, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fearneyW: { name: '윌리엄 피어니', type: 'infantry', troops: 1090, attack: 88, defense: 81, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  piersonC: { name: '찰스 피어슨', type: 'musket', troops: 1030, attack: 90, defense: 79, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  sykesJ: { name: '존 사이크스', type: 'infantry', troops: 1110, attack: 86, defense: 88, intellect: 60, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bowenR: { name: '리처드 보언', type: 'infantry', troops: 1080, attack: 91, defense: 79, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thompsonTB: { name: '토머스 톰프슨', type: 'infantry', troops: 1080, attack: 88, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hoodSam: { name: '젤러스호의 새뮤얼 후드', type: 'infantry', troops: 1090, attack: 90, defense: 84, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  foleyT: { name: '폴리 함장', type: 'infantry', troops: 1100, attack: 88, defense: 86, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  louisT: { name: '토머스 루이스', type: 'infantry', troops: 1090, attack: 88, defense: 85, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ballA: { name: '알렉산더 볼', type: 'infantry', troops: 1080, attack: 87, defense: 85, intellect: 82, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  peardS: { name: '슐덤 피어드', type: 'infantry', troops: 1060, attack: 90, defense: 77, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  parkerET: { name: '에드워드 파커', type: 'infantry', troops: 1070, attack: 89, defense: 78, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  riouE: { name: '에드워드 리우', type: 'infantry', troops: 1070, attack: 91, defense: 82, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gravesR: { name: '토머스 그레이브스 소장', type: 'infantry', troops: 1100, attack: 87, defense: 85, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  blighW: { name: '윌리엄 블라이', type: 'infantry', troops: 1080, attack: 88, defense: 83, intellect: 80, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stewartCol: { name: '스튜어트 대령', type: 'strategist', troops: 850, attack: 64, defense: 72, intellect: 88, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  murrayNav: { name: '에드거호의 조지 머리', type: 'infantry', troops: 1090, attack: 87, defense: 86, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  goreJ: { name: '존 고어', type: 'infantry', troops: 1080, attack: 87, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fyersW: { name: '파이어스', type: 'cannon', troops: 840, attack: 82, defense: 76, intellect: 78, tactics: { fire: 1 }, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  somervilleP: { name: '필립 서머빌', type: 'infantry', troops: 1080, attack: 89, defense: 79, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cotgraveI: { name: '아이작 코트그레이브', type: 'infantry', troops: 1090, attack: 87, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  harveyE: { name: '일라이어브 하비', type: 'infantry', troops: 1100, attack: 92, defense: 83, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  blackwoodH: { name: '헨리 블랙우드', type: 'infantry', sea: 'frigate', troops: 1070, attack: 88, defense: 82, intellect: 80, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  adairC: { name: '찰스 어데어', type: 'musket', troops: 1040, attack: 89, defense: 81, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  pascoJ: { name: '존 파스코', type: 'infantry', troops: 1070, attack: 85, defense: 82, intellect: 80, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  beattyW: { name: '윌리엄 비티', type: 'healer', troops: 880, attack: 52, defense: 72, intellect: 90, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  scottA: { name: '알렉산더 스콧', type: 'strategist', troops: 850, attack: 58, defense: 71, intellect: 93, tactics: { confuse: 2, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  pellewI: { name: '이즈리얼 펠루', type: 'infantry', troops: 1100, attack: 88, defense: 85, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuleJ: { name: '존 율', type: 'infantry', troops: 1090, attack: 88, defense: 83, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pollardJ: { name: '존 폴러드', type: 'musket', troops: 1010, attack: 91, defense: 75, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  // 에스파냐
  bartoloCaptain: { name: '산바르톨로메 포대장', type: 'musket', troops: 1040, attack: 86, defense: 80, intellect: 56, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  ayssaJ: { name: '후안 데 아이사', type: 'infantry', troops: 1100, attack: 85, defense: 87, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  stuartJac: { name: '하코보 스튜어트', type: 'infantry', troops: 1090, attack: 90, defense: 85, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cordovaJ: { name: '호세 데 코르도바', type: 'infantry', troops: 1120, attack: 84, defense: 86, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  geraldinoT: { name: '토마스 헤랄디노', type: 'infantry', troops: 1100, attack: 88, defense: 85, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  winthuysenF: { name: '프란시스코 빈투이센', type: 'infantry', troops: 1110, attack: 87, defense: 87, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tyrasonM: { name: '미겔 티라손', type: 'infantry', troops: 1080, attack: 92, defense: 80, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moleCaptain: { name: '방파제 포대장', type: 'musket', troops: 1050, attack: 88, defense: 83, intellect: 60, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  gutierrezA: { name: '안토니오 구티에레스', type: 'infantry', troops: 1110, attack: 85, defense: 89, intellect: 80, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cisnerosB: { name: '발타사르 시스네로스', type: 'infantry', troops: 1130, attack: 87, defense: 88, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 프랑스
  turksCaptain: { name: '터크스섬의 프랑스 대장', type: 'musket', troops: 1050, attack: 87, defense: 83, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  perreeJB: { name: '장바티스트 페레', type: 'infantry', troops: 1080, attack: 90, defense: 83, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gentiliA: { name: '앙투안 장티', type: 'infantry', troops: 1100, attack: 86, defense: 86, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  casabiancaR: { name: '라파엘 카자비앙카', type: 'infantry', troops: 1100, attack: 86, defense: 88, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  coudeL: { name: '루이마리 쿠데', type: 'infantry', troops: 1130, attack: 88, defense: 89, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  benoistC: { name: '상쇠르호의 브누아', type: 'infantry', troops: 1100, attack: 88, defense: 86, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  alassioCaptain: { name: '레졸뤼호의 함장', type: 'infantry', troops: 1080, attack: 86, defense: 81, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  genieCaptain: { name: '제니호의 함장', type: 'infantry', troops: 1080, attack: 87, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  brueysF: { name: '프랑수아폴 브뤼에스', type: 'infantry', troops: 1130, attack: 88, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  casabiancaL: { name: '뤼크 카자비앙카', type: 'infantry', troops: 1110, attack: 87, defense: 87, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  blanquetA: { name: '아르망 블랑케', type: 'infantry', troops: 1100, attack: 88, defense: 85, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  petitThouars: { name: '아리스티드 뒤 프티투아르', type: 'infantry', troops: 1110, attack: 92, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  latoucheT: { name: '루이르네 드 라투슈트레빌', type: 'infantry', troops: 1090, attack: 88, defense: 86, intellect: 82, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  villeneuveP: { name: '피에르 빌뇌브', type: 'infantry', troops: 1120, attack: 85, defense: 86, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lucasJJ: { name: '장자크 뤼카', type: 'musket', troops: 1060, attack: 92, defense: 84, intellect: 82, tactics: { confuse: 1 }, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  dupotetJ: { name: '앙리 뒤포테', type: 'infantry', troops: 1080, attack: 89, defense: 81, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yonF: { name: '자크 용', type: 'infantry', troops: 1060, attack: 91, defense: 77, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 덴마크
  fischerO: { name: '올페르트 피셔', type: 'infantry', troops: 1120, attack: 87, defense: 88, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thuraA: { name: '알베르트 투라', type: 'infantry', troops: 1100, attack: 89, defense: 85, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  braunF: { name: '페르디난 브라운', type: 'infantry', troops: 1110, attack: 88, defense: 86, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  willemoesP: { name: '페테르 빌레모에스', type: 'infantry', troops: 1050, attack: 92, defense: 82, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  strickerH: { name: '트레크로네르 요새 대장', type: 'cannon', troops: 900, attack: 82, defense: 82, intellect: 68, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  // 투트모세 3세 편. 능력치는 게임용 각색이다. 적의 우두머리는 이름이 전하지 않아 맡은 자리로 부른다.
  soldierChariot: { name: '전차대', soldier: true, type: 'chariot', troops: 720, attack: 69, defense: 58, intellect: 45, tactics: {}, growth: { troops: 38, attack: 3, defense: 3, intellect: 1 } },
  thutmose: { name: '투트모세 3세', type: 'chariot', troops: 980, attack: 92, defense: 80, intellect: 93, tactics: { confuse: 2, heal: 1 }, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 이집트
  tjaneni: { name: '타네니', type: 'strategist', troops: 860, attack: 58, defense: 73, intellect: 91, tactics: { confuse: 1, heal: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  thutyG: { name: '제후티 장군', type: 'strategist', troops: 870, attack: 66, defense: 75, intellect: 93, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  amenemheb: { name: '아메넴하브', type: 'infantry', troops: 1100, attack: 95, defense: 83, intellect: 72, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pekhsukher: { name: '페흐수케르', type: 'chariot', troops: 950, attack: 89, defense: 79, intellect: 66, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  nehiK: { name: '네히', type: 'archer', troops: 900, attack: 91, defense: 75, intellect: 80, tactics: { confuse: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  amenmoseC: { name: '아멘모세', type: 'infantry', troops: 1090, attack: 88, defense: 85, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yamunedjeh: { name: '야무네제흐', type: 'spear', troops: 1050, attack: 88, defense: 86, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nebamunC: { name: '함장 네바문', type: 'archer', troops: 920, attack: 88, defense: 79, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  nebamunD: { name: '의사 네바문', type: 'healer', troops: 870, attack: 50, defense: 71, intellect: 89, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  intefH: { name: '인테프', type: 'chariot', troops: 940, attack: 86, defense: 77, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  dediM: { name: '데디', type: 'archer', troops: 890, attack: 92, defense: 73, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  montuiywy: { name: '몬투이위', type: 'infantry', troops: 1100, attack: 87, defense: 86, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sennefer: { name: '센네페르', type: 'spear', troops: 1060, attack: 87, defense: 88, intellect: 76, tactics: { heal: 1 }, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  minmoseB: { name: '민모세', type: 'infantry', troops: 1110, attack: 86, defense: 89, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 카데시
  arunaG: { name: '아루나의 매복 대장', type: 'archer', troops: 900, attack: 87, defense: 76, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kadeshKing: { name: '카데시의 왕', type: 'chariot', troops: 980, attack: 91, defense: 83, intellect: 86, tactics: { confuse: 1 }, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  taanachKing: { name: '타아나크의 왕', type: 'chariot', troops: 940, attack: 87, defense: 78, intellect: 66, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  kadeshNobleA: { name: '카데시의 큰 귀족', type: 'spear', troops: 1060, attack: 88, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kadeshNobleB: { name: '카데시의 젊은 귀족', type: 'infantry', troops: 1050, attack: 90, defense: 78, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kadeshGate: { name: '카데시의 성문 대장', type: 'infantry', troops: 1130, attack: 88, defense: 90, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 가나안
  megiddoKing: { name: '메기도의 왕', type: 'infantry', troops: 1120, attack: 86, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yenoamChief: { name: '예노암의 우두머리', type: 'spear', troops: 1040, attack: 87, defense: 82, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nugesChief: { name: '누게스의 우두머리', type: 'infantry', troops: 1080, attack: 88, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  herenkeruChief: { name: '헤렌케루의 우두머리', type: 'archer', troops: 910, attack: 88, defense: 77, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tunipGarrison: { name: '튜니프 수비대장', type: 'infantry', troops: 1110, attack: 89, defense: 87, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  portChief: { name: '바닷가 도시의 우두머리', type: 'archer', troops: 900, attack: 86, defense: 78, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  arvadKing: { name: '아르바드의 왕', type: 'spear', troops: 1080, attack: 87, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  simyraChief: { name: '시미라의 우두머리', type: 'infantry', troops: 1090, attack: 87, defense: 86, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ullazaChief: { name: '울라자의 우두머리', type: 'infantry', troops: 1080, attack: 86, defense: 85, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tunipPrince: { name: '튜니프의 왕자', type: 'chariot', troops: 940, attack: 90, defense: 77, intellect: 78, tactics: { confuse: 1 }, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  tunipKing: { name: '튜니프의 왕', type: 'chariot', troops: 970, attack: 88, defense: 82, intellect: 82, tactics: { confuse: 1 }, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  senzarChief: { name: '센자르의 우두머리', type: 'spear', troops: 1080, attack: 88, defense: 88, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  erkatuChief: { name: '에르카투의 우두머리', type: 'infantry', troops: 1100, attack: 88, defense: 87, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fenkhuChief: { name: '펜쿠의 우두머리', type: 'spear', troops: 1050, attack: 89, defense: 82, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 미탄니
  wanCaptain: { name: '완의 언덕 수비대장', type: 'spear', troops: 1070, attack: 88, defense: 86, intellect: 64, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  aleppoKing: { name: '알레포의 왕', type: 'chariot', troops: 960, attack: 89, defense: 82, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  mitanniKing: { name: '미탄니의 왕', type: 'chariot', troops: 1000, attack: 92, defense: 84, intellect: 86, tactics: { confuse: 1 }, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  mitanniCharioteer: { name: '미탄니의 전차 대장', type: 'chariot', troops: 960, attack: 92, defense: 79, intellect: 66, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  carchemishKing: { name: '카르케미시의 왕', type: 'infantry', troops: 1120, attack: 86, defense: 89, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  naharinChief: { name: '나하린의 추장', type: 'chariot', troops: 980, attack: 90, defense: 83, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  tikhsiChief: { name: '티크시의 우두머리', type: 'infantry', troops: 1070, attack: 89, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 샤수
  shasuChief: { name: '샤수의 우두머리', type: 'spear', troops: 1060, attack: 90, defense: 82, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  shasuScout: { name: '샤수의 길잡이', type: 'archer', troops: 880, attack: 90, defense: 72, intellect: 78, tactics: { confuse: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 코끼리
  niyElephant: { name: '가장 큰 코끼리', type: 'elephant', troops: 1250, attack: 93, defense: 88, intellect: 30, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  // 락슈미바이 편. 능력치는 게임용 각색이다. 휴 로즈의 군대에는 스튜어트라는 준장이 둘이어서 이름을 끝까지 적는다.
  lakshmibai: { name: '락슈미바이', type: 'cavalry', troops: 990, attack: 93, defense: 80, intellect: 88, tactics: { confuse: 1, heal: 2 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 잔시와 함께 싸운 사람들
  ghausKhan: { name: '굴람 가우스 칸', type: 'cannon', troops: 920, attack: 93, defense: 76, intellect: 74, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  khudaBakhsh: { name: '쿠다 박시', type: 'cannon', troops: 900, attack: 88, defense: 78, intellect: 66, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  motiBai: { name: '모티 바이', type: 'cannon', troops: 880, attack: 90, defense: 73, intellect: 78, tactics: { heal: 1 }, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  jawahirSingh: { name: '자와히르 싱', type: 'infantry', troops: 1110, attack: 90, defense: 86, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  raghunathSingh: { name: '라구나트 싱', type: 'musket', troops: 920, attack: 89, defense: 77, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gulMuhammad: { name: '굴 무함마드', type: 'infantry', troops: 1090, attack: 94, defense: 81, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mundar: { name: '문다르', type: 'cavalry', troops: 960, attack: 90, defense: 77, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  deshmukh: { name: '람 찬드라 데슈무크', type: 'cavalry', troops: 950, attack: 87, defense: 79, intellect: 76, tactics: { heal: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mardanSingh: { name: '마르단 싱', type: 'spear', troops: 1060, attack: 88, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  moropant: { name: '모로판트 탐베', type: 'strategist', troops: 860, attack: 64, defense: 74, intellect: 88, tactics: { confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  laluBakhshi: { name: '랄루 박시', type: 'strategist', troops: 850, attack: 58, defense: 73, intellect: 90, tactics: { heal: 2, confuse: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  kashiBai: { name: '카시 바이', type: 'healer', troops: 870, attack: 56, defense: 72, intellect: 86, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  tantiaTope: { name: '타티아 토페', type: 'strategist', troops: 890, attack: 74, defense: 76, intellect: 94, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  raoSahib: { name: '라오 사히브', type: 'cavalry', troops: 940, attack: 86, defense: 78, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bandaNawab: { name: '반다의 나와브', type: 'cavalry', troops: 950, attack: 88, defense: 77, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 오르차
  natheKhan: { name: '나테 칸', type: 'cavalry', troops: 970, attack: 87, defense: 79, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  orchhaGunner: { name: '오르차의 포병 대장', type: 'cannon', troops: 890, attack: 85, defense: 75, intellect: 66, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  orchhaThakur: { name: '오르차의 타쿠르', type: 'infantry', troops: 1080, attack: 87, defense: 83, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 영국
  hughRose: { name: '휴 로즈', type: 'cavalry', troops: 980, attack: 92, defense: 84, intellect: 90, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  stuartCS: { name: '찰스 S. 스튜어트', type: 'infantry', troops: 1120, attack: 88, defense: 87, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lightfootJ: { name: '라이트풋', type: 'cannon', troops: 910, attack: 90, defense: 76, intellect: 74, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  mortarCaptain: { name: '박격포대장', type: 'cannon', troops: 900, attack: 88, defense: 77, intellect: 70, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  lowthH: { name: '라우스', type: 'infantry', troops: 1110, attack: 89, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dickW: { name: '딕', type: 'musket', troops: 900, attack: 90, defense: 74, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  meiklejohnH: { name: '메이클존', type: 'infantry', troops: 1060, attack: 91, defense: 79, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bonusJ: { name: '조지프 보너스', type: 'infantry', troops: 1070, attack: 88, defense: 81, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dartnellJ: { name: '존 다트넬', type: 'infantry', troops: 1090, attack: 93, defense: 81, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  darbyC: { name: '다비', type: 'infantry', troops: 1090, attack: 90, defense: 83, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gallR: { name: '리처드 골', type: 'cavalry', troops: 960, attack: 90, defense: 79, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dowkerW: { name: '도커', type: 'cavalry', troops: 960, attack: 92, defense: 76, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  forbesW: { name: '포브스', type: 'cavalry', troops: 960, attack: 87, defense: 80, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  smithMW: { name: '마이클 스미스', type: 'infantry', troops: 1130, attack: 87, defense: 89, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rainesJ: { name: '줄리어스 레인스', type: 'infantry', troops: 1110, attack: 89, defense: 87, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hicksJ: { name: '힉스', type: 'cavalry', troops: 970, attack: 91, defense: 79, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  heneageC: { name: '클레먼트 헤니지', type: 'cavalry', troops: 960, attack: 93, defense: 77, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 신디아
  jayajirao: { name: '자야지라오 신디아', type: 'cavalry', troops: 980, attack: 86, defense: 82, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sindhiaGuard: { name: '신디아의 친위대장', type: 'infantry', troops: 1120, attack: 90, defense: 88, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 관중 편. 능력치는 게임용 각색이다. 산융과 고죽, 북적의 장수 이름은 소설 『동주열국지』에서 왔다. 제나라에는 환공이 임금이 되기 전과 뒤의 모습이 따로 있다.
  guanyiwu: { name: '관중', type: 'strategist', troops: 890, attack: 70, defense: 76, intellect: 95, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 공자 규와 노나라
  shaohu: { name: '소홀', type: 'infantry', troops: 1120, attack: 92, defense: 85, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  luzhuang: { name: '노 장공', type: 'chariot', troops: 970, attack: 90, defense: 80, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  qinziL: { name: '진자', type: 'chariot', troops: 930, attack: 87, defense: 78, intellect: 66, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  liangziL: { name: '양자', type: 'spear', troops: 1070, attack: 86, defense: 84, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  caomo: { name: '조말', type: 'infantry', troops: 1090, attack: 94, defense: 78, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gongziyan: { name: '공자 언', type: 'archer', troops: 900, attack: 90, defense: 75, intellect: 80, tactics: { confuse: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  qingfu: { name: '공자 경보', type: 'infantry', troops: 1080, attack: 86, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 제나라
  xiaobai: { name: '공자 소백', type: 'chariot', troops: 940, attack: 85, defense: 78, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  qihuangong: { name: '제 환공', type: 'chariot', troops: 990, attack: 90, defense: 83, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  baoshuya: { name: '포숙아', type: 'infantry', troops: 1130, attack: 87, defense: 89, intellect: 86, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xipeng: { name: '습붕', type: 'healer', troops: 880, attack: 58, defense: 73, intellect: 90, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  binxuwu: { name: '빈수무', type: 'spear', troops: 1080, attack: 88, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  chengfu: { name: '왕자성보', type: 'chariot', troops: 980, attack: 92, defense: 82, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  ningqi: { name: '영척', type: 'archer', troops: 910, attack: 88, defense: 76, intellect: 84, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gaoxi: { name: '고혜', type: 'chariot', troops: 960, attack: 87, defense: 84, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  guoyi: { name: '국의중', type: 'infantry', troops: 1110, attack: 86, defense: 88, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yonglin: { name: '옹름', type: 'infantry', troops: 1090, attack: 91, defense: 80, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gaohei: { name: '고흑', type: 'spear', troops: 1060, attack: 87, defense: 83, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wukui: { name: '공자 무휴', type: 'chariot', troops: 940, attack: 86, defense: 79, intellect: 64, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 함께 싸운 임금과 장수
  yanzhuang: { name: '연 장공', type: 'chariot', troops: 950, attack: 85, defense: 81, intellect: 70, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  huerban: { name: '호아반', type: 'cavalry', troops: 970, attack: 91, defense: 78, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  songhuan: { name: '송 환공', type: 'chariot', troops: 960, attack: 86, defense: 83, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  weiwen: { name: '위 문공', type: 'archer', troops: 920, attack: 84, defense: 79, intellect: 82, tactics: { heal: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  zhengwen: { name: '정 문공', type: 'infantry', troops: 1080, attack: 85, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 산융과 고죽
  rongchief: { name: '산융의 우두머리', type: 'cavalry', troops: 980, attack: 90, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sumai: { name: '속매', type: 'cavalry', troops: 960, attack: 92, defense: 76, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  milu: { name: '밀로', type: 'cavalry', troops: 980, attack: 89, defense: 82, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huanghua: { name: '황화', type: 'cavalry', troops: 980, attack: 93, defense: 80, intellect: 76, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  guzhuScout: { name: '고죽의 순찰대장', type: 'horsearcher', troops: 900, attack: 88, defense: 75, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  dalihe: { name: '답리가', type: 'infantry', troops: 1130, attack: 87, defense: 87, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wulugu: { name: '올률고', type: 'strategist', troops: 870, attack: 62, defense: 74, intellect: 90, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 북적(狄)
  souman: { name: '수만', type: 'infantry', troops: 1150, attack: 93, defense: 84, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  diVan: { name: '북적의 선봉장', type: 'cavalry', troops: 960, attack: 91, defense: 76, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 채나라와 초나라
  caimu: { name: '채 목후', type: 'chariot', troops: 960, attack: 84, defense: 82, intellect: 68, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  caiGeneral: { name: '채나라의 수문장', type: 'spear', troops: 1080, attack: 87, defense: 87, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ziwen: { name: '자문', type: 'strategist', troops: 900, attack: 66, defense: 78, intellect: 94, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  douzhang: { name: '투장', type: 'chariot', troops: 970, attack: 91, defense: 80, intellect: 70, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  doulian: { name: '투렴', type: 'spear', troops: 1090, attack: 90, defense: 85, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 키루스 편. 능력치는 게임용 각색이다. 크로이소스는 적으로 만났다가 뒤에 우리 편의 책략가가 된다.
  cyrus: { name: '키루스 2세', type: 'horsearcher', troops: 970, attack: 93, defense: 83, intellect: 88, tactics: { confuse: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 페르시아와 메디아
  oebaras: { name: '오이바라스', type: 'infantry', troops: 1090, attack: 87, defense: 82, intellect: 86, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cambysesI: { name: '캄비세스 1세', type: 'spear', troops: 1080, attack: 83, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  harpagos: { name: '하르파고스', type: 'strategist', troops: 900, attack: 68, defense: 78, intellect: 93, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  spaco: { name: '스파코', type: 'healer', troops: 890, attack: 54, defense: 74, intellect: 82, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  hystaspes: { name: '히스타스페스', type: 'archer', troops: 920, attack: 90, defense: 78, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  pharnaspes: { name: '파르나스페스', type: 'infantry', troops: 1120, attack: 88, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mazares: { name: '마자레스', type: 'cavalry', troops: 970, attack: 91, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hyroiades: { name: '히로이아데스', type: 'infantry', troops: 1070, attack: 92, defense: 80, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tabalos: { name: '타발로스', type: 'spear', troops: 1090, attack: 86, defense: 89, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  artabazos: { name: '아르타바조스', type: 'horsearcher', troops: 910, attack: 89, defense: 77, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  chrysantas: { name: '크리산타스', type: 'infantry', troops: 1080, attack: 90, defense: 86, intellect: 88, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  abradatas: { name: '아브라다타스', type: 'chariot', troops: 960, attack: 94, defense: 80, intellect: 72, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  gobryas: { name: '고브리아스', type: 'cavalry', troops: 960, attack: 90, defense: 83, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gadatas: { name: '가다타스', type: 'spear', troops: 1060, attack: 88, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  amorges: { name: '아모르게스', type: 'horsearcher', troops: 940, attack: 92, defense: 79, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  eyeDoctor: { name: '이집트의 눈 의사', type: 'healer', troops: 860, attack: 52, defense: 72, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  cambysesII: { name: '캄비세스 2세', type: 'cavalry', troops: 980, attack: 92, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 메디아의 임금과 그 군대
  mediaRider: { name: '메디아의 기병대장', type: 'cavalry', troops: 960, attack: 90, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  artembares: { name: '아르템바레스', type: 'cavalry', troops: 990, attack: 89, defense: 83, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  astyages: { name: '아스티아게스', type: 'chariot', troops: 1000, attack: 90, defense: 84, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  spitamas: { name: '스피타마스', type: 'cavalry', troops: 970, attack: 91, defense: 81, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dreamMagus: { name: '꿈을 푸는 마고스', type: 'strategist', troops: 860, attack: 60, defense: 73, intellect: 89, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 리디아
  croesus: { name: '크로이소스', type: 'strategist', troops: 910, attack: 66, defense: 79, intellect: 91, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  lydiaRider: { name: '리디아의 기병대장', type: 'cavalry', troops: 1000, attack: 95, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ionianCaptain: { name: '이오니아 용병대장', type: 'spear', troops: 1110, attack: 90, defense: 88, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  egyptCaptain: { name: '이집트 보병대장', type: 'spear', troops: 1140, attack: 90, defense: 91, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sardisWarden: { name: '사르디스의 수문장', type: 'spear', troops: 1110, attack: 88, defense: 90, intellect: 58, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  pactyas: { name: '팍티아스', type: 'archer', troops: 890, attack: 85, defense: 76, intellect: 80, tactics: { fire: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 사카
  sparethra: { name: '스파레트라', type: 'horsearcher', troops: 960, attack: 94, defense: 82, intellect: 86, tactics: { confuse: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sakaArcher: { name: '사카의 활잡이 대장', type: 'horsearcher', troops: 920, attack: 92, defense: 76, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sakaRider: { name: '사카의 여기병대장', type: 'cavalry', troops: 970, attack: 93, defense: 79, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 바빌로니아
  belshazzar: { name: '벨사살', type: 'chariot', troops: 980, attack: 88, defense: 83, intellect: 66, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  opisWarden: { name: '오피스의 수비대장', type: 'infantry', troops: 1140, attack: 90, defense: 88, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  babylonArcher: { name: '바빌론의 궁병대장', type: 'archer', troops: 930, attack: 92, defense: 78, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  babylonSeer: { name: '바빌론의 점성술사', type: 'strategist', troops: 870, attack: 60, defense: 74, intellect: 93, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  palaceWarden: { name: '궁전의 경비대장', type: 'spear', troops: 1110, attack: 91, defense: 89, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 마사게타이
  spargapises: { name: '스파르가피세스', type: 'cavalry', troops: 980, attack: 92, defense: 80, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tomyris: { name: '토미리스', type: 'horsearcher', troops: 990, attack: 96, defense: 85, intellect: 88, tactics: { confuse: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  axeChief: { name: '마사게타이의 도끼대장', type: 'infantry', troops: 1130, attack: 95, defense: 84, intellect: 56, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  massaArcher: { name: '마사게타이의 활잡이 대장', type: 'horsearcher', troops: 930, attack: 94, defense: 78, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sunPriest: { name: '해를 섬기는 제사장', type: 'strategist', troops: 870, attack: 62, defense: 75, intellect: 90, tactics: { fire: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 찬드라굽타 편. 능력치는 게임용 각색이다. 라크샤사는 적으로 만났다가 뒤에 우리 편이 된다. 셀레우코스는 알렉산드로스 편과 같은 장수다.
  chandragupta: { name: '찬드라굽타', type: 'elephant', troops: 1120, attack: 90, defense: 86, intellect: 87, tactics: { confuse: 1 }, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  // 마우리아
  chanakya: { name: '차나키야', type: 'strategist', troops: 890, attack: 60, defense: 76, intellect: 98, tactics: { confuse: 3, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  simhabala: { name: '싱하발라', type: 'infantry', troops: 1100, attack: 89, defense: 86, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hunterC: { name: '사냥꾼 아버지', type: 'archer', troops: 920, attack: 90, defense: 78, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jivasiddhi: { name: '지바싯디', type: 'healer', troops: 870, attack: 54, defense: 74, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  balagupta: { name: '발라굽타', type: 'cavalry', troops: 950, attack: 87, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  purushadatta: { name: '푸루샤다타', type: 'cavalry', troops: 970, attack: 91, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dingarata: { name: '딩가라타', type: 'spear', troops: 1070, attack: 86, defense: 87, intellect: 64, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  bhadrabhata: { name: '바드라바타', type: 'elephant', troops: 1140, attack: 91, defense: 86, intellect: 60, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  rajasena: { name: '라자세나', type: 'archer', troops: 900, attack: 87, defense: 79, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  rohitaksha: { name: '로히탁샤', type: 'chariot', troops: 960, attack: 92, defense: 81, intellect: 70, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  vijayavarman: { name: '비자야바르만', type: 'spear', troops: 1090, attack: 89, defense: 88, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  parvataka: { name: '파르바타카', type: 'infantry', troops: 1130, attack: 91, defense: 87, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vairodhaka: { name: '바이로다카', type: 'cavalry', troops: 960, attack: 90, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  malayaketu: { name: '말라야케투', type: 'horsearcher', troops: 930, attack: 89, defense: 77, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  womanGuard: { name: '왕을 지키는 여자 무사', type: 'archer', troops: 930, attack: 92, defense: 80, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  pushyagupta: { name: '푸샤굽타', type: 'spear', troops: 1080, attack: 85, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  weaverChief: { name: '베 짜는 도성 지킴이', type: 'infantry', troops: 1070, attack: 88, defense: 84, intellect: 82, tactics: { fire: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rakshasa: { name: '라크샤사', type: 'cavalry', troops: 990, attack: 93, defense: 85, intellect: 95, tactics: { confuse: 2 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 알렉산드로스가 인도에 두고 간 군대
  garrisonChief: { name: '인도의 수비대장', type: 'spear', troops: 1080, attack: 86, defense: 86, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  eudemosI: { name: '에우데모스', type: 'infantry', troops: 1120, attack: 90, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  peithonI: { name: '페이톤', type: 'cavalry', troops: 960, attack: 90, defense: 81, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 난다
  dhanananda: { name: '다나난다', type: 'chariot', troops: 1020, attack: 89, defense: 84, intellect: 64, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  pandugati: { name: '판두가티', type: 'cavalry', troops: 980, attack: 91, defense: 82, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bhutapala: { name: '부타팔라', type: 'infantry', troops: 1130, attack: 90, defense: 87, intellect: 58, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  govishanaka: { name: '고비샤나카', type: 'archer', troops: 930, attack: 91, defense: 79, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  townLord: { name: '여신 도시의 성주', type: 'spear', troops: 1110, attack: 88, defense: 90, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  bhaddasala: { name: '바다살라', type: 'elephant', troops: 1180, attack: 94, defense: 89, intellect: 76, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  nandaMahout: { name: '난다의 코끼리 대장', type: 'elephant', troops: 1150, attack: 91, defense: 87, intellect: 56, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  vakranasa: { name: '바크트라나사', type: 'strategist', troops: 860, attack: 60, defense: 74, intellect: 91, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  wallArcher: { name: '성벽의 궁병대장', type: 'archer', troops: 940, attack: 93, defense: 80, intellect: 64, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 셀레우코스의 군대
  patroklesI: { name: '파트로클레스', type: 'infantry', troops: 1130, attack: 89, defense: 89, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bactrianChief: { name: '박트리아 궁기병대장', type: 'horsearcher', troops: 940, attack: 93, defense: 78, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sibyrtios: { name: '시비르티오스', type: 'cavalry', troops: 980, attack: 91, defense: 82, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  antiochosP: { name: '왕자 안티오코스', type: 'cavalry', troops: 980, attack: 92, defense: 81, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 카롤루스 편. 능력치는 게임용 각색이다. 헤시는 적으로 만났다가 뒤에 우리 편이 된다. 넴, 오지에, 조프루아, 티에리와 발리강의 사람들은 『롤랑의 노래』의 인물이다.
  charlemagne: { name: '카롤루스 대제', type: 'cavalry', troops: 1130, attack: 93, defense: 88, intellect: 90, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 프랑크
  bernard: { name: '베른하르트', type: 'cavalry', troops: 990, attack: 89, defense: 84, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  roland: { name: '롤랑', type: 'infantry', troops: 1120, attack: 94, defense: 87, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  eggihard: { name: '에기하르트', type: 'spear', troops: 1080, attack: 87, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  anselm: { name: '안셀름', type: 'infantry', troops: 1090, attack: 87, defense: 86, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fulrad: { name: '풀라트', type: 'healer', troops: 860, attack: 54, defense: 74, intellect: 91, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  isembard: { name: '이잠바르트', type: 'archer', troops: 920, attack: 91, defense: 78, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  wallClimber: { name: '벽을 넘은 병사', type: 'infantry', troops: 1090, attack: 91, defense: 83, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  theodericK: { name: '테오도리크', type: 'spear', troops: 1100, attack: 89, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  adalgisK: { name: '아달기스', type: 'cavalry', troops: 970, attack: 91, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  geilo: { name: '게일로', type: 'cavalry', troops: 980, attack: 92, defense: 79, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  audulf: { name: '아우둘프', type: 'spear', troops: 1090, attack: 88, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  geroldB: { name: '게롤트', type: 'cavalry', troops: 1000, attack: 92, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kingHunter: { name: '왕의 사냥대장', type: 'archer', troops: 930, attack: 90, defense: 79, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  angilbert: { name: '앙길베르트', type: 'strategist', troops: 860, attack: 56, defense: 74, intellect: 92, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  martinDeacon: { name: '마르티노 부제', type: 'strategist', troops: 850, attack: 55, defense: 73, intellect: 86, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  hessi: { name: '헤시', type: 'infantry', troops: 1110, attack: 89, defense: 87, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  witzan: { name: '비찬', type: 'horsearcher', troops: 940, attack: 90, defense: 79, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  charlesYounger: { name: '아들 카를', type: 'cavalry', troops: 990, attack: 91, defense: 83, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hildebold: { name: '힐데볼트', type: 'healer', troops: 870, attack: 55, defense: 75, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 『롤랑의 노래』의 프랑크 사람
  naimes: { name: '넴 공작', type: 'strategist', troops: 900, attack: 68, defense: 80, intellect: 94, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  ogierD: { name: '오지에', type: 'cavalry', troops: 1000, attack: 93, defense: 85, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  geoffreyAnjou: { name: '조프루아', type: 'spear', troops: 1090, attack: 89, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  thierryD: { name: '티에리', type: 'infantry', troops: 1080, attack: 90, defense: 84, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 아키텐과 작센
  hunald: { name: '후날트', type: 'cavalry', troops: 1000, attack: 89, defense: 82, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  eresKeeper: { name: '에레스부르크의 성주', type: 'infantry', troops: 1120, attack: 89, defense: 87, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sigiKeeper: { name: '지기부르크의 성주', type: 'spear', troops: 1110, attack: 90, defense: 90, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  saxonPriest: { name: '기둥의 사제', type: 'strategist', troops: 850, attack: 57, defense: 74, intellect: 88, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  brunoA: { name: '브루노', type: 'infantry', troops: 1120, attack: 91, defense: 87, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  westChief: { name: '베스트팔렌의 족장', type: 'infantry', troops: 1130, attack: 90, defense: 88, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  widukind: { name: '비두킨트', type: 'cavalry', troops: 1050, attack: 94, defense: 86, intellect: 88, tactics: { confuse: 2 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abbio: { name: '아비오', type: 'spear', troops: 1120, attack: 91, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nordChief: { name: '하델른의 족장', type: 'infantry', troops: 1160, attack: 92, defense: 90, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 랑고바르드
  adelchis: { name: '아델키스', type: 'cavalry', troops: 1010, attack: 92, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  desiderius: { name: '데시데리우스', type: 'spear', troops: 1110, attack: 88, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wallWarden: { name: '방벽의 수비대장', type: 'infantry', troops: 1120, attack: 88, defense: 90, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rotgaud: { name: '로트가우트', type: 'cavalry', troops: 1010, attack: 92, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  stabilinus: { name: '스타빌리누스', type: 'spear', troops: 1090, attack: 88, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 『롤랑의 노래』의 발리강과 신하들
  baligant: { name: '발리강', type: 'cavalry', troops: 1120, attack: 95, defense: 88, intellect: 84, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  malprime: { name: '말프리메', type: 'cavalry', troops: 980, attack: 92, defense: 80, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  canabeus: { name: '카나뵈', type: 'infantry', troops: 1120, attack: 91, defense: 87, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jangleu: { name: '장글뢰', type: 'strategist', troops: 860, attack: 58, defense: 75, intellect: 92, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 빌치와 아바르
  dragowit: { name: '드라고비트', type: 'infantry', troops: 1140, attack: 89, defense: 89, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kagan: { name: '카간', type: 'horsearcher', troops: 1010, attack: 93, defense: 84, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kampWarden: { name: '캄프강의 수비대장', type: 'spear', troops: 1130, attack: 90, defense: 91, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 주원장 편. 능력치는 게임용 각색이다. 무대형, 주양조, 강무재, 장지웅은 적으로 만났다가 뒤에 우리 편이 된다. 마씨가 싸움터에서 다친 사람을 돌보는 것도 각색이다.
  zhuyuanzhang: { name: '주원장', type: 'cavalry', troops: 1120, attack: 92, defense: 88, intellect: 93, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 홍건군과 응천의 사람들
  guozixing: { name: '곽자흥', type: 'infantry', troops: 1090, attack: 87, defense: 85, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tanghe: { name: '탕화', type: 'infantry', troops: 1100, attack: 88, defense: 88, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhoudexing: { name: '주덕흥', type: 'spear', troops: 1090, attack: 87, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  feiju: { name: '비취', type: 'infantry', troops: 1080, attack: 88, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pengda: { name: '팽대', type: 'cavalry', troops: 970, attack: 89, defense: 81, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mashi: { name: '마씨', type: 'healer', troops: 850, attack: 52, defense: 73, intellect: 93, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  xuda: { name: '서달', type: 'cavalry', troops: 1020, attack: 92, defense: 88, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huayun: { name: '화운', type: 'cavalry', troops: 990, attack: 94, defense: 84, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fengguoyong: { name: '풍국용', type: 'spear', troops: 1090, attack: 88, defense: 90, intellect: 88, tactics: { confuse: 1 }, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  fengsheng: { name: '풍승', type: 'horsearcher', troops: 950, attack: 90, defense: 80, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  lishanchang: { name: '이선장', type: 'strategist', troops: 870, attack: 56, defense: 76, intellect: 95, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  gengzaicheng: { name: '경재성', type: 'spear', troops: 1100, attack: 89, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhaodesheng: { name: '조덕승', type: 'cavalry', troops: 980, attack: 92, defense: 83, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dengyu: { name: '등유', type: 'spear', troops: 1080, attack: 90, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  changyuchun: { name: '상우춘', type: 'archer', troops: 980, attack: 96, defense: 82, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  liaoyongan: { name: '요영안', type: 'infantry', troops: 1090, attack: 90, defense: 85, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liaoyongzhong: { name: '요영충', type: 'infantry', troops: 1080, attack: 92, defense: 84, intellect: 82, tactics: { fire: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yutonghai: { name: '유통해', type: 'archer', troops: 950, attack: 91, defense: 81, intellect: 80, tactics: { fire: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  zhangdesheng: { name: '장덕승', type: 'infantry', troops: 1100, attack: 90, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  taoan: { name: '도안', type: 'healer', troops: 860, attack: 53, defense: 74, intellect: 91, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  hudahai: { name: '호대해', type: 'infantry', troops: 1140, attack: 92, defense: 89, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hudeji: { name: '호덕제', type: 'spear', troops: 1070, attack: 88, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  guoying: { name: '곽영', type: 'spear', troops: 1070, attack: 92, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liuji: { name: '유기', type: 'strategist', troops: 860, attack: 58, defense: 76, intellect: 98, tactics: { confuse: 3, fire: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  fuyoude: { name: '부우덕', type: 'cavalry', troops: 1010, attack: 94, defense: 85, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dingpulang: { name: '정보랑', type: 'infantry', troops: 1110, attack: 93, defense: 86, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hancheng: { name: '한성', type: 'spear', troops: 1080, attack: 88, defense: 88, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  miaodaheng: { name: '무대형', type: 'infantry', troops: 1090, attack: 88, defense: 86, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhuliangzu: { name: '주양조', type: 'cavalry', troops: 1020, attack: 93, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kangmaocai: { name: '강무재', type: 'infantry', troops: 1090, attack: 88, defense: 87, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 원
  jialu: { name: '가로', type: 'spear', troops: 1110, attack: 88, defense: 90, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangzhiyuan: { name: '장지원', type: 'cavalry', troops: 1000, attack: 89, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chuKeeper: { name: '저주의 수비대장', type: 'infantry', troops: 1110, attack: 88, defense: 87, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tuotuoVan: { name: '탈탈의 선봉장', type: 'cavalry', troops: 1030, attack: 92, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tujian: { name: '독견 태자', type: 'horsearcher', troops: 980, attack: 91, defense: 82, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  banzhuma: { name: '반주마', type: 'cavalry', troops: 1010, attack: 90, defense: 84, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chenyexian: { name: '진야선', type: 'infantry', troops: 1120, attack: 91, defense: 87, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  manzihaiya: { name: '만자해아', type: 'archer', troops: 980, attack: 90, defense: 84, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  caishiKeeper: { name: '채석의 수비대장', type: 'spear', troops: 1120, attack: 90, defense: 91, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  chenzhaoxian: { name: '진조선', type: 'infantry', troops: 1120, attack: 91, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fushou: { name: '복수', type: 'spear', troops: 1130, attack: 90, defense: 92, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yangzhongying: { name: '양중영', type: 'infantry', troops: 1100, attack: 88, defense: 86, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  biebuhua: { name: '별불화', type: 'archer', troops: 970, attack: 90, defense: 82, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  simohousun: { name: '석말후손', type: 'archer', troops: 970, attack: 89, defense: 84, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jimizhang: { name: '계미장', type: 'spear', troops: 1110, attack: 91, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 진우량의 한
  chenyouliang: { name: '진우량', type: 'infantry', troops: 1160, attack: 94, defense: 88, intellect: 90, tactics: { confuse: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhangdingbian: { name: '장정변', type: 'cavalry', troops: 1080, attack: 96, defense: 86, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangzhixiong: { name: '장지웅', type: 'infantry', troops: 1130, attack: 93, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chenyouren: { name: '진우인', type: 'infantry', troops: 1130, attack: 92, defense: 88, intellect: 86, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chenyougui: { name: '진우귀', type: 'spear', troops: 1110, attack: 90, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangbixian: { name: '장필선', type: 'cavalry', troops: 1060, attack: 95, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chentongqian: { name: '진동첨', type: 'spear', troops: 1100, attack: 94, defense: 85, intellect: 64, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 장사성의 오
  luzhen: { name: '여진', type: 'spear', troops: 1130, attack: 91, defense: 91, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zuojunbi: { name: '좌군필', type: 'cavalry', troops: 1020, attack: 90, defense: 83, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 순디아타 편. 능력치와 병과는 게임용 각색이다. 파콜리는 수마오로의 장수였다가 우리 편이 된다. 누이 콜론칸이 다친 사람을 돌보는 것도 각색이다.
  sundiata: { name: '순디아타 케이타', type: 'horsearcher', troops: 1090, attack: 95, defense: 86, intellect: 88, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 말리와 벗들
  mandingBory: { name: '만딩 보리', type: 'cavalry', troops: 960, attack: 87, defense: 82, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kolonkan: { name: '콜론칸', type: 'healer', troops: 840, attack: 50, defense: 72, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  moussaTounkara: { name: '무사 툰카라', type: 'cavalry', troops: 1000, attack: 90, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  memaRider: { name: '메마의 기병대장', type: 'cavalry', troops: 980, attack: 91, defense: 82, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  memaBowman: { name: '메마의 활잡이', type: 'archer', troops: 940, attack: 89, defense: 79, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  wagadouRider: { name: '와가두의 기병대장', type: 'cavalry', troops: 990, attack: 90, defense: 83, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  singbinMara: { name: '싱빈 마라 시세', type: 'strategist', troops: 850, attack: 54, defense: 74, intellect: 92, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  manjanBerete: { name: '만잔 베레테', type: 'infantry', troops: 1070, attack: 87, defense: 86, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kountounManian: { name: '쿤툰 마니안', type: 'strategist', troops: 840, attack: 52, defense: 73, intellect: 90, tactics: { confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  franKamara: { name: '프란 카마라', type: 'spear', troops: 1100, attack: 91, defense: 91, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kamandjan: { name: '카만잔 카마라', type: 'archer', troops: 970, attack: 93, defense: 83, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  siaraKonate: { name: '시아라 쿠만 코나테', type: 'infantry', troops: 1110, attack: 91, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tiramakan: { name: '티라마칸 트라오레', type: 'cavalry', troops: 1020, attack: 95, defense: 84, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  faonyConde: { name: '파오니 콩데', type: 'archer', troops: 950, attack: 91, defense: 81, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  fakoli: { name: '파콜리 코로마', type: 'infantry', troops: 1130, attack: 95, defense: 88, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ballaFasseke: { name: '발라 파세케', type: 'strategist', troops: 870, attack: 56, defense: 76, intellect: 95, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  nanaTriban: { name: '나나 트리반', type: 'healer', troops: 850, attack: 52, defense: 73, intellect: 91, tactics: { heal: 4 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 소소
  soumaoro: { name: '수마오로 칸테', type: 'infantry', troops: 1150, attack: 95, defense: 90, intellect: 94, tactics: { confuse: 2, fire: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sossoBalla: { name: '소소 발라', type: 'cavalry', troops: 1060, attack: 93, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sofaChief: { name: '소소의 기병대장', type: 'cavalry', troops: 1020, attack: 91, defense: 83, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  smithChief: { name: '대장장이 대장', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  noumounkeba: { name: '누문케바', type: 'infantry', troops: 1130, attack: 91, defense: 89, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 산 사람들, 디아간, 키타
  hillChief: { name: '산의 우두머리', type: 'infantry', troops: 1040, attack: 87, defense: 84, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  diaghanKing: { name: '디아간의 왕', type: 'cavalry', troops: 1080, attack: 94, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  diaghanRider: { name: '디아간의 기병대장', type: 'cavalry', troops: 1020, attack: 92, defense: 83, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kitaMansa: { name: '키타의 왕', type: 'archer', troops: 1040, attack: 92, defense: 87, intellect: 78, tactics: { fire: 1 }, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kitaKeeper: { name: '키타의 산지기', type: 'spear', troops: 1110, attack: 91, defense: 91, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 파차쿠티 편. 능력치와 병과는 게임용 각색이다. 안데스에는 말이 없어 기병이 없고, 활 자리의 장수는 돌팔매를 던진다.
  tupacInca: { name: '투팍 잉카 유팡키', type: 'infantry', troops: 1080, attack: 91, defense: 84, intellect: 86, tactics: { confuse: 1 }, growth: { troops: 50, attack: 3, defense: 3, intellect: 3 } },
  pachacuti: { name: '파차쿠티', type: 'infantry', troops: 1150, attack: 95, defense: 89, intellect: 92, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 잉카와 뒤에 벗이 된 찬카
  apuMayta: { name: '아푸 마이타', type: 'infantry', troops: 1110, attack: 92, defense: 88, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vicaquirau: { name: '비카키라우', type: 'spear', troops: 1110, attack: 91, defense: 91, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  incaRocca: { name: '잉카 로카', type: 'archer', troops: 980, attack: 94, defense: 82, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  mamacuna: { name: '마마쿠나', type: 'healer', troops: 850, attack: 50, defense: 73, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  micoymana: { name: '미르코이마나', type: 'strategist', troops: 850, attack: 53, defense: 74, intellect: 94, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  chananCuricoca: { name: '차냔 쿠리 코카', type: 'infantry', troops: 1080, attack: 92, defense: 85, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  urcoHuaranca: { name: '우르코 와랑카', type: 'archer', troops: 960, attack: 91, defense: 81, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  chimaChaui: { name: '치마 차우이', type: 'infantry', troops: 1080, attack: 89, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  paucarViracocha: { name: '비라코차 파우카르', type: 'spear', troops: 1080, attack: 88, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mamaAnahuarqui: { name: '마마 아나와르키', type: 'healer', troops: 870, attack: 54, defense: 76, intellect: 93, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  villacUma: { name: '대제사장', type: 'strategist', troops: 860, attack: 54, defense: 75, intellect: 95, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  tupacUasco: { name: '투팍 우아스코', type: 'spear', troops: 1120, attack: 93, defense: 90, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ancoAyllo: { name: '앙코 아이유', type: 'infantry', troops: 1120, attack: 95, defense: 87, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  capacYupanqui: { name: '카팍 유팡키', type: 'infantry', troops: 1110, attack: 93, defense: 87, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lloqueYupanqui: { name: '요케 유팡키', type: 'archer', troops: 980, attack: 91, defense: 83, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  amaruTupac: { name: '아마루 투팍', type: 'infantry', troops: 1110, attack: 92, defense: 88, intellect: 88, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  paucarUsnu: { name: '파우카르 우스누', type: 'spear', troops: 1100, attack: 92, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 찬카
  astoHuaraca: { name: '아스토 와라카', type: 'spear', troops: 1140, attack: 95, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tomayHuaraca: { name: '토마이 와라카', type: 'infantry', troops: 1130, attack: 93, defense: 88, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  statueBearer: { name: '상을 멘 대장', type: 'infantry', troops: 1130, attack: 90, defense: 91, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mallma: { name: '마이마', type: 'infantry', troops: 1110, attack: 91, defense: 87, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rapa: { name: '라파', type: 'spear', troops: 1110, attack: 91, defense: 89, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yanaVilca: { name: '야나 빌카', type: 'spear', troops: 1110, attack: 92, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tecloVilca: { name: '테클로 빌카', type: 'archer', troops: 980, attack: 91, defense: 83, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 우르코 편
  incaUrco: { name: '잉카 우르코', type: 'infantry', troops: 1130, attack: 91, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ambushChief: { name: '매복 대장', type: 'archer', troops: 980, attack: 90, defense: 83, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 쿠스코 둘레의 여러 신치(우두머리)
  caytoChani: { name: '카팍 차니', type: 'infantry', troops: 1040, attack: 86, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tocayCapac: { name: '토카이 카팍', type: 'spear', troops: 1130, attack: 92, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  paucarAncho: { name: '파우카르 안초', type: 'spear', troops: 1130, attack: 93, defense: 92, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tocoriTupac: { name: '토코리 투팍', type: 'archer', troops: 990, attack: 93, defense: 84, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  illacumpi: { name: '이야쿰피', type: 'infantry', troops: 1130, attack: 93, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  paucarTupac: { name: '파우카르 투팍', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  pumaLloqui: { name: '푸마 요키', type: 'archer', troops: 980, attack: 92, defense: 83, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  ascasCahuana: { name: '아스카스 카와나', type: 'infantry', troops: 1130, attack: 93, defense: 89, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  urcuCuna: { name: '우르쿠쿠나', type: 'spear', troops: 1110, attack: 92, defense: 90, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ocacique: { name: '오카시케', type: 'archer', troops: 1010, attack: 95, defense: 85, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  utuHuasi: { name: '우투 와시', type: 'infantry', troops: 1130, attack: 94, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chumpiChief: { name: '춤비빌카스의 신치', type: 'spear', troops: 1130, attack: 93, defense: 92, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yanahuaraChief: { name: '야나와라의 신치', type: 'infantry', troops: 1120, attack: 93, defense: 88, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 소라스
  huacralla: { name: '와크라야', type: 'infantry', troops: 1140, attack: 94, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chalcoPusaycu: { name: '찰코 푸사이쿠', type: 'spear', troops: 1120, attack: 92, defense: 91, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  vilcasElder: { name: '바위를 지킨 신치', type: 'spear', troops: 1130, attack: 91, defense: 93, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 코야
  chuchiCapac: { name: '추치 카팍', type: 'infantry', troops: 1160, attack: 95, defense: 90, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  collaCaptain: { name: '아툰코야의 장수', type: 'spear', troops: 1130, attack: 93, defense: 91, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  collaPrince: { name: '추치 카팍의 맏아들', type: 'infantry', troops: 1150, attack: 95, defense: 90, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  collaYounger: { name: '추치 카팍의 작은아들', type: 'archer', troops: 1010, attack: 94, defense: 85, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 아슈르바니팔 편. 능력치와 병과는 게임용 각색이다
  ashurbanipal: { name: '아슈르바니팔', type: 'chariot', troops: 980, attack: 93, defense: 80, intellect: 95, tactics: { confuse: 2 }, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 아시리아. 편지와 연대기에 이름이 남은 신하와 장수, 학자와 손을 잡은 왕들
  shaNabushu: { name: '샤나부슈', type: 'spear', troops: 1100, attack: 89, defense: 90, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nabuSharUsur: { name: '나부샤루우수르', type: 'cavalry', troops: 1000, attack: 92, defense: 80, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mardukSharUsur: { name: '마르두크샤루우수르', type: 'infantry', troops: 1100, attack: 90, defense: 87, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aqarBel: { name: '아카르벨루무르', type: 'chariot', troops: 950, attack: 90, defense: 79, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  nabuUshabshi: { name: '나부우샤브시', type: 'archer', troops: 980, attack: 92, defense: 82, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kudurruUruk: { name: '쿠두루', type: 'infantry', troops: 1090, attack: 90, defense: 88, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sinTabni: { name: '신타브니우수르', type: 'spear', troops: 1110, attack: 87, defense: 93, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  belIbni: { name: '벨이브니', type: 'horsearcher', troops: 980, attack: 93, defense: 79, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mushezib: { name: '무셰지브마르두크', type: 'cavalry', troops: 1000, attack: 93, defense: 79, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  balasiA: { name: '발라시', type: 'strategist', troops: 850, attack: 52, defense: 74, intellect: 95, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  nabuAhheEriba: { name: '나부아헤에리바', type: 'strategist', troops: 850, attack: 53, defense: 73, intellect: 94, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  adadShum: { name: '아다드슈무우수르', type: 'healer', troops: 860, attack: 50, defense: 74, intellect: 94, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  uradNanaya: { name: '우라드나나야', type: 'healer', troops: 870, attack: 51, defense: 76, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  ummanigash: { name: '움마니가시', type: 'archer', troops: 980, attack: 90, defense: 82, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tammaritu: { name: '탐마리투', type: 'archer', troops: 990, attack: 92, defense: 82, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kamashalta: { name: '카마샬타', type: 'cavalry', troops: 980, attack: 91, defense: 80, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 갈대밭의 사자. 부대 자리를 빌려 사자 떼를 그린다
  blackMane: { name: '갈기 검은 사자', type: 'cavalry', troops: 1120, attack: 95, defense: 80, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  scarLioness: { name: '흉터 난 암사자', type: 'infantry', troops: 1080, attack: 94, defense: 82, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 쿠시 왕조의 이집트
  kushCommander: { name: '타하르카의 장수', type: 'spear', troops: 1130, attack: 92, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kushBowman: { name: '누비아 활잡이 대장', type: 'archer', troops: 1000, attack: 95, defense: 81, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tantamani: { name: '탄타마니', type: 'chariot', troops: 1000, attack: 93, defense: 83, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 티로스
  tyreSally: { name: '티로스의 돌격대장', type: 'infantry', troops: 1130, attack: 93, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tyreRower: { name: '노꾼들의 대장', type: 'spear', troops: 1100, attack: 91, defense: 89, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 만나이
  ahsheri: { name: '아흐셰리', type: 'cavalry', troops: 1050, attack: 92, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nightRaider: { name: '밤길의 대장', type: 'infantry', troops: 1110, attack: 93, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  raidishadi: { name: '라이디샤디', type: 'spear', troops: 1120, attack: 92, defense: 91, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 엘람
  urtaku: { name: '우르타쿠', type: 'archer', troops: 1010, attack: 93, defense: 84, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  mardukIbni: { name: '마르두크슘이브니', type: 'cavalry', troops: 1010, attack: 91, defense: 82, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  teumman: { name: '테움만', type: 'chariot', troops: 1040, attack: 95, defense: 86, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  teummanSon: { name: '테움만의 맏아들', type: 'archer', troops: 1000, attack: 93, defense: 83, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  teummanInLaw: { name: '테움만의 사위', type: 'cavalry', troops: 1010, attack: 92, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ituni: { name: '이투니', type: 'archer', troops: 990, attack: 93, defense: 82, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  undashi: { name: '운다시', type: 'chariot', troops: 1000, attack: 94, defense: 82, intellect: 72, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  attametu: { name: '아타메투', type: 'archer', troops: 1000, attack: 95, defense: 82, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  neshu: { name: '네슈', type: 'infantry', troops: 1130, attack: 93, defense: 89, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  imbappi: { name: '임밥피', type: 'spear', troops: 1140, attack: 93, defense: 93, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ummanaldash: { name: '움마날다시', type: 'archer', troops: 1020, attack: 94, defense: 86, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  idideWarden: { name: '이디데의 파수장', type: 'spear', troops: 1120, attack: 92, defense: 91, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  susaKeeper: { name: '수사의 성지기', type: 'infantry', troops: 1140, attack: 94, defense: 91, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  susaPriest: { name: '수사의 사제', type: 'strategist', troops: 900, attack: 56, defense: 80, intellect: 95, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 감불루와 바빌론, 바닷가 나라
  belIqisha: { name: '벨이키샤', type: 'infantry', troops: 1110, attack: 91, defense: 87, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dunanu: { name: '두나누', type: 'infantry', troops: 1130, attack: 93, defense: 90, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  samgunu: { name: '삼구누', type: 'archer', troops: 990, attack: 92, defense: 82, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  nabuBelShumate: { name: '나부벨슈마테', type: 'cavalry', troops: 1030, attack: 94, defense: 84, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  babylonCaptain: { name: '바빌론의 성문 대장', type: 'spear', troops: 1140, attack: 93, defense: 93, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 아랍
  uaite: { name: '우아이테', type: 'cavalry', troops: 1040, attack: 94, defense: 83, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abiyate: { name: '아비야테', type: 'horsearcher', troops: 1010, attack: 95, defense: 82, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aimu: { name: '아이무', type: 'cavalry', troops: 1010, attack: 94, defense: 81, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  atarChief: { name: '아타르사마인의 족장', type: 'horsearcher', troops: 1000, attack: 93, defense: 82, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 자야바르만 7세 편. 능력치와 병과는 게임용 각색이다
  jayavarman: { name: '자야바르만 7세', type: 'elephant', troops: 1140, attack: 90, defense: 88, intellect: 92, tactics: { confuse: 2 }, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  // 크메르. 비문에 이름이 남은 왕자와 신하, 스승. 당인 상단의 대장과 사공장은 돋을새김에서 떠올렸다
  srindra: { name: '스린드라쿠마라', type: 'infantry', troops: 1090, attack: 92, defense: 86, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sanjakDeva: { name: '산작 데바', type: 'infantry', troops: 1100, attack: 90, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sanjakVardhana: { name: '산작 바르다나', type: 'spear', troops: 1100, attack: 88, defense: 91, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sanjakArjuna: { name: '산작 아르주나', type: 'archer', troops: 990, attack: 93, defense: 82, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  sanjakDharadeva: { name: '산작 다라데바푸라', type: 'spear', troops: 1110, attack: 88, defense: 92, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nripasimha: { name: '느리파싱하바르만', type: 'spear', troops: 1110, attack: 90, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  princeIn: { name: '인 왕자', type: 'infantry', troops: 1080, attack: 89, defense: 87, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  indraLavo: { name: '라보의 인드라바르만', type: 'cavalry', troops: 1000, attack: 91, defense: 80, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tangCaptain: { name: '당인 상단의 대장', type: 'archer', troops: 990, attack: 92, defense: 83, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  boatMaster: { name: '톤레사프의 사공장', type: 'infantry', troops: 1090, attack: 90, defense: 86, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jayamangala: { name: '자야망갈라르타', type: 'strategist', troops: 850, attack: 52, defense: 74, intellect: 96, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  jayakirti: { name: '자야키르티데바', type: 'healer', troops: 870, attack: 50, defense: 76, intellect: 94, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  viraKumara: { name: '비라쿠마라', type: 'archer', troops: 980, attack: 91, defense: 82, intellect: 86, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  bhupendra: { name: '부펜드라판디타', type: 'strategist', troops: 850, attack: 52, defense: 73, intellect: 95, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  suryabhatta: { name: '수리야바타', type: 'healer', troops: 860, attack: 50, defense: 75, intellect: 93, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  vidyanandana: { name: '비디야난다나', type: 'horsearcher', troops: 1000, attack: 94, defense: 82, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dhanapati: { name: '다나파티그라마', type: 'spear', troops: 1110, attack: 90, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 참파
  chekLord: { name: '체크 카탕의 성주', type: 'spear', troops: 1120, attack: 91, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  chekArcher: { name: '산성의 활잡이 대장', type: 'archer', troops: 990, attack: 92, defense: 82, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tavalVira: { name: '타발 비라싱하', type: 'infantry', troops: 1130, attack: 93, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tavalSura: { name: '타발 수라디카바르마', type: 'cavalry', troops: 1030, attack: 93, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tavalVikranta: { name: '타발 비크란타싱하', type: 'spear', troops: 1120, attack: 92, defense: 90, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  chamRider: { name: '말 탄 활잡이 대장', type: 'horsearcher', troops: 1000, attack: 93, defense: 81, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chamAdmiral: { name: '참파 함대의 대장', type: 'infantry', troops: 1130, attack: 93, defense: 90, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hookCaptain: { name: '갈고리 배의 대장', type: 'infantry', troops: 1110, attack: 93, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jayaIndra: { name: '자야 인드라바르만', type: 'elephant', troops: 1200, attack: 94, defense: 90, intellect: 84, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  vatuv: { name: '옹 바투브', type: 'elephant', troops: 1210, attack: 95, defense: 90, intellect: 80, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  chamMahout: { name: '참파의 코끼리 대장', type: 'elephant', troops: 1170, attack: 92, defense: 88, intellect: 68, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  vijayaGuard: { name: '비자야의 성문 대장', type: 'spear', troops: 1140, attack: 93, defense: 93, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  chamPriest: { name: '비자야의 사제', type: 'strategist', troops: 900, attack: 56, defense: 80, intellect: 95, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  rashupati: { name: '라슈파티', type: 'cavalry', troops: 1030, attack: 93, defense: 83, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 샤푸르 1세 편. 능력치와 병과는 게임용 각색이다
  shapur: { name: '샤푸르 1세', type: 'cavalry', troops: 1070, attack: 96, defense: 86, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 페르시아. 비문에 이름이 남은 왕과 왕자, 신하. 의사와 코끼리 대장, 땅굴 장인은 지은 사람이다
  ardashirKing: { name: '아르다시르 1세', type: 'cavalry', troops: 1050, attack: 95, defense: 86, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abursam: { name: '아부르삼', type: 'strategist', troops: 850, attack: 54, defense: 74, intellect: 95, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  rakhshSpahbed: { name: '라흐시', type: 'spear', troops: 1110, attack: 90, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  karenPeroz: { name: '카렌 페로즈', type: 'cavalry', troops: 1040, attack: 93, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  surenSasan: { name: '수렌 사산', type: 'horsearcher', troops: 1010, attack: 94, defense: 82, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  papakHazaruft: { name: '천부장 파파크', type: 'spear', troops: 1130, attack: 90, defense: 92, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  perozAspbed: { name: '기병대장 페로즈', type: 'cavalry', troops: 1040, attack: 94, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  andiganNarseh: { name: '안디간의 나르세', type: 'archer', troops: 990, attack: 93, defense: 82, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  vahunam: { name: '바후남', type: 'strategist', troops: 850, attack: 52, defense: 74, intellect: 95, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  kartir: { name: '카르티르', type: 'healer', troops: 870, attack: 52, defense: 77, intellect: 94, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  hormizdScribe: { name: '서기 호르미즈드', type: 'strategist', troops: 840, attack: 50, defense: 73, intellect: 94, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  courtPhysician: { name: '왕의 의사', type: 'healer', troops: 860, attack: 50, defense: 76, intellect: 93, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  elephantMaster: { name: '코끼리 대장', type: 'elephant', troops: 1170, attack: 91, defense: 88, intellect: 72, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  sapperMaster: { name: '땅굴 장인', type: 'infantry', troops: 1090, attack: 89, defense: 88, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hormizdArdashir: { name: '호르미즈드아르다시르', type: 'cavalry', troops: 1050, attack: 95, defense: 85, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bahramGilan: { name: '길란의 바흐람', type: 'infantry', troops: 1080, attack: 89, defense: 87, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  narsehSaka: { name: '사카의 나르세', type: 'horsearcher', troops: 1000, attack: 93, defense: 83, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ardashirAdiabene: { name: '아디아베네의 아르다시르', type: 'spear', troops: 1110, attack: 89, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hamazasp: { name: '하마자스프', type: 'cavalry', troops: 1030, attack: 92, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 파르티아
  artabanus: { name: '아르타바누스 4세', type: 'cavalry', troops: 1070, attack: 94, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dadbundad: { name: '다드분다드', type: 'archer', troops: 980, attack: 91, defense: 80, intellect: 88, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 하트라
  sanatruq: { name: '사나트루크 2세', type: 'cavalry', troops: 1060, attack: 93, defense: 90, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hatraBowman: { name: '하트라의 활잡이 대장', type: 'archer', troops: 990, attack: 93, defense: 82, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 길란과 다일람
  gilanChief: { name: '길란의 우두머리', type: 'infantry', troops: 1130, attack: 93, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  daylamSpear: { name: '다일람의 투창 대장', type: 'spear', troops: 1120, attack: 92, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 화라즘
  khwarazmKing: { name: '화라즘의 왕', type: 'cavalry', troops: 1060, attack: 94, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  steppeCaptain: { name: '초원 기병의 대장', type: 'horsearcher', troops: 1000, attack: 93, defense: 81, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 로마
  nisibisPrefect: { name: '니시비스의 수비대장', type: 'spear', troops: 1130, attack: 91, defense: 93, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  osrhoeneArcher: { name: '오스로에네의 활잡이 대장', type: 'archer', troops: 990, attack: 93, defense: 82, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  timesitheus: { name: '티메시테우스', type: 'infantry', troops: 1130, attack: 93, defense: 91, intellect: 94, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  danubeTribune: { name: '도나우의 천인대장', type: 'infantry', troops: 1130, attack: 92, defense: 90, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gordian3: { name: '고르디아누스 3세', type: 'cavalry', troops: 1050, attack: 89, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gothCaptain: { name: '고트 용병대장', type: 'infantry', troops: 1140, attack: 95, defense: 86, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  syriaLegate: { name: '시리아 총독', type: 'infantry', troops: 1130, attack: 91, defense: 92, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  eagleBearer: { name: '독수리 깃발의 고참', type: 'spear', troops: 1130, attack: 92, defense: 92, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  antiochGuard: { name: '안티오크의 수비대장', type: 'spear', troops: 1130, attack: 91, defense: 92, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  theatreWatch: { name: '극장의 순찰대장', type: 'infantry', troops: 1110, attack: 91, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  duraCommander: { name: '두라의 대장', type: 'spear', troops: 1140, attack: 92, defense: 93, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  counterMiner: { name: '맞굴의 백인대장', type: 'infantry', troops: 1130, attack: 94, defense: 88, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  edessaPrefect: { name: '에데사의 수비대장', type: 'spear', troops: 1140, attack: 92, defense: 94, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  valerianEmperor: { name: '발레리아누스 황제', type: 'cavalry', troops: 1070, attack: 90, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  successianus: { name: '수케시아누스', type: 'infantry', troops: 1140, attack: 94, defense: 92, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moorLancer: { name: '마우레타니아 기병대장', type: 'horsearcher', troops: 1000, attack: 94, defense: 81, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  demosthenesCaesarea: { name: '데모스테네스', type: 'cavalry', troops: 1070, attack: 96, defense: 89, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tetrapylonGuard: { name: '네거리의 부대장', type: 'spear', troops: 1120, attack: 91, defense: 91, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ballista: { name: '발리스타', type: 'infantry', troops: 1130, attack: 94, defense: 89, intellect: 90, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  valerianFleet: { name: '로마 함대의 대장', type: 'infantry', troops: 1110, attack: 92, defense: 87, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 에메사와 팔미라
  sampsigeramus: { name: '삼프시게라무스', type: 'strategist', troops: 900, attack: 58, defense: 80, intellect: 95, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  emesaSlinger: { name: '에메사의 투석 대장', type: 'archer', troops: 990, attack: 93, defense: 81, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  odaenathus: { name: '오다이나투스', type: 'cavalry', troops: 1070, attack: 97, defense: 88, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hairanPalmyra: { name: '하이란', type: 'horsearcher', troops: 1010, attack: 94, defense: 82, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zabdas: { name: '자브다스', type: 'cavalry', troops: 1050, attack: 94, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 악비 편. 능력치와 병과는 게임용 각색이다
  yuefei: { name: '악비', type: 'cavalry', troops: 1110, attack: 98, defense: 88, intellect: 94, tactics: { confuse: 2 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 2 } },
  // 악가군. 손혁과 우붕은 막료이고, 탕회는 소설 『설악전전』의 사람, 군의는 지은 사람이다
  wanggui: { name: '왕귀', type: 'cavalry', troops: 1050, attack: 91, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xuqing: { name: '서경', type: 'infantry', troops: 1100, attack: 89, defense: 87, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tanghuai: { name: '탕회', type: 'spear', troops: 1090, attack: 90, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sunge: { name: '손혁', type: 'strategist', troops: 850, attack: 52, defense: 75, intellect: 94, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  campDoctor: { name: '악가군의 군의', type: 'healer', troops: 860, attack: 50, defense: 76, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  yueheng: { name: '악형', type: 'horsearcher', troops: 1000, attack: 92, defense: 81, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jiqian: { name: '길천', type: 'infantry', troops: 1090, attack: 90, defense: 84, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhangxian: { name: '장헌', type: 'cavalry', troops: 1070, attack: 94, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yaozheng: { name: '요정', type: 'infantry', troops: 1090, attack: 88, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fuqing: { name: '부경', type: 'cavalry', troops: 1040, attack: 93, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangwanYue: { name: '왕만', type: 'spear', troops: 1110, attack: 89, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  fuxuan: { name: '부선', type: 'archer', troops: 990, attack: 92, defense: 82, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yueyun: { name: '악운', type: 'infantry', troops: 1120, attack: 97, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  yangzaixing: { name: '양재흥', type: 'cavalry', troops: 1080, attack: 99, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  niugao: { name: '우고', type: 'cavalry', troops: 1080, attack: 93, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dongxian: { name: '동선', type: 'infantry', troops: 1100, attack: 91, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lishanYue: { name: '이산', type: 'spear', troops: 1100, attack: 89, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yupeng: { name: '우붕', type: 'strategist', troops: 850, attack: 51, defense: 76, intellect: 94, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  huangzuo: { name: '황좌', type: 'infantry', troops: 1080, attack: 89, defense: 85, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yangqin: { name: '양흠', type: 'infantry', troops: 1090, attack: 92, defense: 85, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wanggang: { name: '왕강', type: 'horsearcher', troops: 1010, attack: 94, defense: 82, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huojian: { name: '곽견', type: 'cavalry', troops: 1050, attack: 90, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huqing: { name: '호청', type: 'spear', troops: 1100, attack: 90, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liruoxu: { name: '이약허', type: 'strategist', troops: 850, attack: 50, defense: 76, intellect: 95, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  chencui: { name: '진쉬', type: 'spear', troops: 1090, attack: 89, defense: 88, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 금나라. 이름이 전하지 않는 대장은 싸움터의 이름으로 불렀다
  iceSwordsman: { name: '칼 쓰는 맹장', type: 'infantry', troops: 1080, attack: 93, defense: 82, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caozhouCaptain: { name: '조주의 금군 대장', type: 'spear', troops: 1100, attack: 90, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ahlibie: { name: '아리별', type: 'infantry', troops: 1100, attack: 90, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jinStandard: { name: '금의 깃발 대장', type: 'cavalry', troops: 1020, attack: 90, defense: 83, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangsuo: { name: '왕삭', type: 'cavalry', troops: 1050, attack: 92, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  blackWind: { name: '흑풍대왕', type: 'cavalry', troops: 1090, attack: 96, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tuobaYewu: { name: '탁발야오', type: 'cavalry', troops: 1040, attack: 92, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sishuiRider: { name: '사수관의 금군 장수', type: 'cavalry', troops: 1040, attack: 93, defense: 83, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhuluCommander: { name: '죽로도의 금군 대장', type: 'spear', troops: 1110, attack: 90, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  majiaVanguard: { name: '금군의 선봉장', type: 'cavalry', troops: 1060, attack: 94, defense: 86, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangquanJin: { name: '왕권', type: 'spear', troops: 1100, attack: 91, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  qingshuiCommander: { name: '청수정의 금군 대장', type: 'cavalry', troops: 1060, attack: 93, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  niutouCommander: { name: '우두산 아래의 금군 대장', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wuzhu: { name: '올출', type: 'cavalry', troops: 1130, attack: 97, defense: 91, intellect: 88, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 3, intellect: 1 } },
  gaoTaibao: { name: '고태보', type: 'cavalry', troops: 1070, attack: 94, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nanbaCommander: { name: '남패교의 금군 대장', type: 'cavalry', troops: 1070, attack: 94, defense: 86, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  longhuKing: { name: '용호대왕', type: 'cavalry', troops: 1090, attack: 95, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaitianKing: { name: '개천대왕', type: 'cavalry', troops: 1080, attack: 94, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hanchang: { name: '한상', type: 'horsearcher', troops: 1050, attack: 96, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  alidaBeijin: { name: '아리타', type: 'cavalry', troops: 1080, attack: 95, defense: 88, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liuheJin: { name: '유합', type: 'cavalry', troops: 1070, attack: 93, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  luzhouCommander: { name: '여주를 에워싼 대장', type: 'cavalry', troops: 1070, attack: 94, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 제나라. 금이 유예를 세워 만든 나라다
  licheng: { name: '이성', type: 'cavalry', troops: 1110, attack: 97, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jingchao: { name: '경초', type: 'infantry', troops: 1130, attack: 97, defense: 90, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liujiQi: { name: '유집', type: 'strategist', troops: 840, attack: 51, defense: 75, intellect: 90, tactics: { confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  gaozhong: { name: '고중', type: 'spear', troops: 1110, attack: 91, defense: 91, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 도적과 떠도는 군대
  taojun: { name: '도준', type: 'infantry', troops: 1060, attack: 89, defense: 81, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jiajin: { name: '가진', type: 'cavalry', troops: 1000, attack: 88, defense: 80, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangshan: { name: '왕선', type: 'cavalry', troops: 1070, attack: 92, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangyong: { name: '장용', type: 'spear', troops: 1100, attack: 92, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yizhangqing: { name: '일장청', type: 'cavalry', troops: 1050, attack: 95, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sunsheng: { name: '손승', type: 'infantry', troops: 1070, attack: 90, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sunqing: { name: '손청', type: 'spear', troops: 1070, attack: 90, defense: 85, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  qifang: { name: '척방', type: 'archer', troops: 1030, attack: 95, defense: 85, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  majin: { name: '마진', type: 'cavalry', troops: 1080, attack: 94, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  majinVanguard: { name: '마진의 선봉장', type: 'infantry', troops: 1080, attack: 91, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhaowan: { name: '조만', type: 'infantry', troops: 1090, attack: 92, defense: 86, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  taipingKeeper: { name: '태평장을 지키는 대장', type: 'spear', troops: 1100, attack: 91, defense: 89, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wangyuanCao: { name: '왕연', type: 'spear', troops: 1110, attack: 92, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hanshunfu: { name: '한순부', type: 'infantry', troops: 1080, attack: 90, defense: 84, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caocheng: { name: '조성', type: 'cavalry', troops: 1100, attack: 94, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pengyou: { name: '팽우', type: 'cavalry', troops: 1090, attack: 96, defense: 86, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lidongtian: { name: '이동천', type: 'archer', troops: 1040, attack: 94, defense: 88, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gushiChief: { name: '고석동의 두령', type: 'infantry', troops: 1090, attack: 92, defense: 88, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 동정호의 양요군
  yangyao: { name: '양요', type: 'infantry', troops: 1110, attack: 94, defense: 90, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhongyi: { name: '종의', type: 'infantry', troops: 1070, attack: 89, defense: 87, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  quancong: { name: '전종', type: 'infantry', troops: 1080, attack: 92, defense: 87, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liushen: { name: '유선', type: 'infantry', troops: 1070, attack: 91, defense: 87, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 수보로프 편. 능력치는 게임용 각색이다
  suvorov: { name: '수보로프', type: 'infantry', troops: 1130, attack: 98, defense: 84, intellect: 93, tactics: { confuse: 2, heal: 1 }, growth: { troops: 55, attack: 4, defense: 2, intellect: 2 } },
  tekely: { name: '표트르 테켈리', type: 'cavalry', troops: 1050, attack: 90, defense: 79, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  medem: { name: '메뎀', type: 'cavalry', troops: 1040, attack: 87, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  durovCossack: { name: '두로베로프', type: 'cavalry', troops: 1020, attack: 88, defense: 76, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  taubrin: { name: '타우브린', type: 'infantry', troops: 1070, attack: 88, defense: 82, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  svGunner: { name: '러시아 포병 장교', type: 'cannon', troops: 900, attack: 89, defense: 76, intellect: 72, tactics: {}, growth: { troops: 43, attack: 3, defense: 2, intellect: 1 } },
  svJaeger: { name: '러시아 엽병 대장', type: 'musket', troops: 1010, attack: 88, defense: 80, intellect: 68, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  svSurgeon: { name: '러시아 야전 군의', type: 'healer', troops: 860, attack: 48, defense: 72, intellect: 84, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 첫 폴란드 전쟁과 다뉴브강
  kastelli: { name: '카스텔리', type: 'cavalry', troops: 1060, attack: 91, defense: 79, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shepelev: { name: '셰펠레프', type: 'cavalry', troops: 1050, attack: 89, defense: 82, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ribock: { name: '리보크', type: 'infantry', troops: 1100, attack: 92, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kiselevS: { name: '키셀료프', type: 'infantry', troops: 1100, attack: 91, defense: 86, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bakhul: { name: '바훌', type: 'cavalry', troops: 1030, attack: 89, defense: 78, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maurinov: { name: '마우리노프', type: 'musket', troops: 1040, attack: 89, defense: 82, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  motchebelov: { name: '모체벨로프', type: 'infantry', troops: 1090, attack: 88, defense: 86, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rosenHussar: { name: '로젠 남작', type: 'cavalry', troops: 1050, attack: 90, defense: 79, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 흑해와 림니크, 이즈마일
  reck: { name: '레크', type: 'infantry', troops: 1100, attack: 88, defense: 87, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  orlovV: { name: '바실리 오를로프', type: 'cavalry', troops: 1050, attack: 90, defense: 79, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  isaevCossack: { name: '이사예프', type: 'cavalry', troops: 1050, attack: 91, defense: 79, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  novikov: { name: '스테판 노비코프', type: 'musket', troops: 1050, attack: 92, defense: 82, intellect: 56, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  derfelden: { name: '데르펠덴', type: 'infantry', troops: 1130, attack: 90, defense: 88, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  karaczay: { name: '카라차이', type: 'cavalry', troops: 1070, attack: 95, defense: 82, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shakhovsky: { name: '샤홉스코이', type: 'infantry', troops: 1090, attack: 88, defense: 86, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  coburg: { name: '코부르크 공', type: 'infantry', troops: 1120, attack: 86, defense: 88, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lacyB: { name: '보리스 라시', type: 'infantry', troops: 1110, attack: 90, defense: 87, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lvovS: { name: '세르게이 리보프', type: 'infantry', troops: 1080, attack: 89, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  deRibas: { name: '호세 데 리바스', type: 'musket', troops: 1040, attack: 88, defense: 82, intellect: 88, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  kutkinsky: { name: '트로핌 쿠트킨스키', type: 'healer', troops: 880, attack: 58, defense: 76, intellect: 82, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 1794년과 1799년
  shevich: { name: '셰비치', type: 'cavalry', troops: 1070, attack: 92, defense: 81, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  islenyev: { name: '이슬레니예프', type: 'cavalry', troops: 1060, attack: 89, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  buxhoeveden: { name: '북스회브덴', type: 'infantry', troops: 1120, attack: 87, defense: 88, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fersen: { name: '페르젠', type: 'infantry', troops: 1120, attack: 89, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  potemkinP: { name: '파벨 포툠킨', type: 'infantry', troops: 1090, attack: 86, defense: 84, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  beloposki: { name: '벨로폴스키', type: 'healer', troops: 880, attack: 48, defense: 73, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  denisovCossack: { name: '안드리안 데니소프', type: 'cavalry', troops: 1060, attack: 93, defense: 80, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rosenbergA: { name: '안드레이 로젠베르크', type: 'infantry', troops: 1130, attack: 88, defense: 89, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chasteler: { name: '샤스텔러', type: 'strategist', troops: 860, attack: 56, defense: 74, intellect: 93, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  schveikovski: { name: '시베이콥스키', type: 'infantry', troops: 1110, attack: 90, defense: 87, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fuchsE: { name: '예고르 푹스', type: 'strategist', troops: 850, attack: 48, defense: 70, intellect: 92, tactics: { confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  kray: { name: '크라이', type: 'infantry', troops: 1130, attack: 90, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rehbinder: { name: '레빈데르', type: 'infantry', troops: 1110, attack: 90, defense: 88, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  trubnikov: { name: '트루브니코프', type: 'musket', troops: 1040, attack: 91, defense: 82, intellect: 64, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  trevogin: { name: '트레보긴', type: 'infantry', troops: 1080, attack: 91, defense: 85, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kamenskyN: { name: '니콜라이 카멘스키', type: 'infantry', troops: 1090, attack: 92, defense: 84, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 7년 전쟁의 프로이센과 바르 연맹
  landsbergHussar: { name: '란츠베르크의 후사르 대장', type: 'cavalry', troops: 1020, attack: 87, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gollnowCaptain: { name: '골나우 수비대장', type: 'infantry', troops: 1070, attack: 86, defense: 85, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fpulaski: { name: '프란치셰크 풀라스키', type: 'cavalry', troops: 1030, attack: 91, defense: 78, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  orzeszko: { name: '오제슈코', type: 'cavalry', troops: 1020, attack: 88, defense: 78, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  moszczynski: { name: '모슈친스키', type: 'cavalry', troops: 1050, attack: 89, defense: 81, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dumouriez: { name: '뒤무리에', type: 'strategist', troops: 880, attack: 62, defense: 78, intellect: 92, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  miaczynski: { name: '미온친스키', type: 'cavalry', troops: 1050, attack: 88, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sapiehaBar: { name: '사피에하 공', type: 'cavalry', troops: 1040, attack: 88, defense: 79, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  stolowiczeGuard: { name: '스타워비체 수비대장', type: 'infantry', troops: 1090, attack: 88, defense: 87, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  oginski: { name: '오긴스키', type: 'strategist', troops: 900, attack: 58, defense: 78, intellect: 86, tactics: { confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  belak: { name: '유제프 벨라크', type: 'cavalry', troops: 1080, attack: 94, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  choisy: { name: '슈아지', type: 'infantry', troops: 1100, attack: 90, defense: 89, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  galibert: { name: '갈리베르', type: 'musket', troops: 1050, attack: 90, defense: 83, intellect: 74, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  // 오스만
  bimPasha: { name: '빔 파샤', type: 'cavalry', troops: 1060, attack: 91, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  turtukaiBey: { name: '투르투카이의 베이', type: 'infantry', troops: 1090, attack: 88, defense: 87, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  saryMehmed: { name: '사리 메흐메트 파샤', type: 'cavalry', troops: 1090, attack: 95, defense: 84, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hirsovaPasha: { name: '히르소바로 온 파샤', type: 'cavalry', troops: 1090, attack: 92, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  janissaryAga: { name: '예니체리 대장', type: 'musket', troops: 1070, attack: 93, defense: 83, intellect: 62, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  kozludzhiPasha: { name: '코즐루자의 파샤', type: 'cavalry', troops: 1110, attack: 91, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kinburnAga: { name: '상륙군의 아가', type: 'infantry', troops: 1110, attack: 93, defense: 88, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  engineerFrench: { name: '프랑스인 공병 장교', type: 'strategist', troops: 850, attack: 50, defense: 74, intellect: 90, tactics: { fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  swordTurk: { name: '칼을 든 튀르크 용사', type: 'infantry', troops: 1080, attack: 95, defense: 84, intellect: 54, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ochakovPasha: { name: '오차코프의 파샤', type: 'infantry', troops: 1120, attack: 91, defense: 90, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  osmanPashaF: { name: '오스만 파샤', type: 'cavalry', troops: 1100, attack: 93, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fokshaniAga: { name: '폭샤니의 아가', type: 'infantry', troops: 1110, attack: 91, defense: 90, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tirguPasha: { name: '투르고쿠쿨리의 파샤', type: 'cavalry', troops: 1110, attack: 92, defense: 86, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cenazeHasan: { name: '제나제 하산 파샤', type: 'infantry', troops: 1150, attack: 90, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  izmailAgha: { name: '이즈마일의 예니체리 대장', type: 'musket', troops: 1080, attack: 94, defense: 86, intellect: 66, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  aidosMehmed: { name: '아이도스 메흐메트 파샤', type: 'infantry', troops: 1160, attack: 95, defense: 93, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kaplanGiray: { name: '카플란 기라이', type: 'cavalry', troops: 1100, attack: 97, defense: 85, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 폴란드 봉기군
  kobrynCaptain: { name: '코브린의 기병대장', type: 'cavalry', troops: 1070, attack: 90, defense: 82, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  serakowski: { name: '시에라코프스키', type: 'infantry', troops: 1130, attack: 90, defense: 90, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bischewski: { name: '비셰프스키', type: 'infantry', troops: 1110, attack: 90, defense: 88, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zajaczek: { name: '유제프 자욘체크', type: 'infantry', troops: 1120, attack: 91, defense: 88, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jasinskiJ: { name: '야쿠프 야신스키', type: 'musket', troops: 1080, attack: 94, defense: 84, intellect: 80, tactics: {}, growth: { troops: 46, attack: 3, defense: 3, intellect: 1 } },
  berek: { name: '베레크 요셀레비치', type: 'cavalry', troops: 1080, attack: 94, defense: 85, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 1799년의 프랑스군
  moreau: { name: '모로', type: 'infantry', troops: 1140, attack: 92, defense: 90, intellect: 92, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dombrowski: { name: '얀 헨리크 돔브로프스키', type: 'cavalry', troops: 1100, attack: 94, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  salme: { name: '살므', type: 'infantry', troops: 1100, attack: 92, defense: 88, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  halfBrigade17: { name: '제17반여단장', type: 'infantry', troops: 1100, attack: 91, defense: 90, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  saintCyr: { name: '생시르', type: 'infantry', troops: 1120, attack: 90, defense: 93, intellect: 88, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gudin: { name: '귀댕', type: 'infantry', troops: 1110, attack: 92, defense: 90, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lecourbe: { name: '르쿠르브', type: 'infantry', troops: 1120, attack: 95, defense: 91, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 백기 편. 능력치와 병과는 게임용 각색이다
  baiqi: { name: '백기', type: 'infantry', troops: 1130, attack: 98, defense: 87, intellect: 96, tactics: { confuse: 3 }, growth: { troops: 55, attack: 4, defense: 2, intellect: 2 } },
  // 진나라. 임비는 힘으로 이름난 장사이고, 물길 놓는 이와 의원, 쇠뇌와 전차 대장은 지은 사람이다
  simacuo: { name: '사마조', type: 'strategist', troops: 850, attack: 54, defense: 78, intellect: 95, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  renbi: { name: '임비', type: 'infantry', troops: 1120, attack: 96, defense: 87, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  weiSili: { name: '사리', type: 'cavalry', troops: 1050, attack: 91, defense: 83, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qinCharioteer: { name: '진나라 전차 대장', type: 'chariot', troops: 1000, attack: 91, defense: 81, intellect: 70, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  qinCrossbowman: { name: '진나라 쇠뇌 대장', type: 'archer', troops: 1000, attack: 93, defense: 82, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  qinHydraulic: { name: '물길 놓는 이', type: 'strategist', troops: 840, attack: 50, defense: 77, intellect: 92, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  qinPhysician: { name: '진나라 의원', type: 'healer', troops: 860, attack: 49, defense: 76, intellect: 93, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  mengwu: { name: '몽무', type: 'cavalry', troops: 1060, attack: 92, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangruo: { name: '장약', type: 'archer', troops: 1000, attack: 90, defense: 84, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  zhangtang: { name: '장당', type: 'spear', troops: 1100, attack: 90, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  huyangQin: { name: '호양', type: 'cavalry', troops: 1070, attack: 94, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mengao: { name: '몽오', type: 'cavalry', troops: 1070, attack: 93, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangheQin: { name: '왕흘', type: 'spear', troops: 1120, attack: 93, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wanglingQin: { name: '왕릉', type: 'infantry', troops: 1100, attack: 90, defense: 87, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  simageng: { name: '사마경', type: 'cavalry', troops: 1060, attack: 93, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  simajin: { name: '사마근', type: 'archer', troops: 1010, attack: 94, defense: 84, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 한나라. 이름이 전하지 않는 장수는 싸움터의 이름으로 불렀다
  xinchengKeeper: { name: '신성을 지키는 대장', type: 'spear', troops: 1080, attack: 88, defense: 86, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hanVanguard: { name: '한나라 정예의 대장', type: 'spear', troops: 1110, attack: 92, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gongsunxi: { name: '공손희', type: 'chariot', troops: 1060, attack: 92, defense: 85, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  wusuiKeeper: { name: '다섯 성의 대장', type: 'infantry', troops: 1080, attack: 89, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  anyiKeeper: { name: '안읍 동쪽의 대장', type: 'archer', troops: 1000, attack: 90, defense: 84, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  xingKeeper: { name: '형성을 지키는 대장', type: 'spear', troops: 1120, attack: 92, defense: 91, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  taihangKeeper: { name: '태항산 고개의 대장', type: 'archer', troops: 1020, attack: 93, defense: 87, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yewangKeeper: { name: '야왕의 태수', type: 'spear', troops: 1110, attack: 90, defense: 90, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 위나라
  xiwu: { name: '서무', type: 'chariot', troops: 1050, attack: 92, defense: 84, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  yuanKeeper: { name: '원성을 지키는 대장', type: 'archer', troops: 1000, attack: 90, defense: 85, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hexiKeeper: { name: '하서의 대장', type: 'spear', troops: 1100, attack: 90, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yuanNewKeeper: { name: '원성의 새 대장', type: 'infantry', troops: 1090, attack: 91, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  twinKeeper: { name: '두 성의 대장', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mangmao: { name: '망묘', type: 'strategist', troops: 900, attack: 58, defense: 82, intellect: 96, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 초나라
  wanKeeper: { name: '완을 지키는 대장', type: 'infantry', troops: 1100, attack: 93, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dengKeeper: { name: '등성을 지키는 대장', type: 'spear', troops: 1100, attack: 90, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  canalRaider: { name: '물길을 치는 대장', type: 'cavalry', troops: 1070, attack: 94, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yanKeeper: { name: '언성을 지키는 대장', type: 'spear', troops: 1130, attack: 93, defense: 91, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yingKeeper: { name: '영의 문을 지키는 대장', type: 'chariot', troops: 1070, attack: 94, defense: 87, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  yilingKeeper: { name: '이릉의 묘지기 대장', type: 'spear', troops: 1100, attack: 91, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  jinglingRear: { name: '경릉의 후군 대장', type: 'chariot', troops: 1070, attack: 93, defense: 88, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  wuChief: { name: '무 땅의 우두머리', type: 'archer', troops: 1040, attack: 95, defense: 87, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 조나라
  guanglangKeeper: { name: '광랑성의 대장', type: 'horsearcher', troops: 1030, attack: 93, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  siegeCaptain: { name: '화양을 에워싼 대장', type: 'cavalry', troops: 1090, attack: 94, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jiayan: { name: '가언', type: 'cavalry', troops: 1090, attack: 95, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhaokuo: { name: '조괄', type: 'cavalry', troops: 1110, attack: 96, defense: 86, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rearCaptain: { name: '양식 길의 대장', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gapCaptain: { name: '보루 사이의 대장', type: 'horsearcher', troops: 1050, attack: 95, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fengting: { name: '풍정', type: 'spear', troops: 1120, attack: 92, defense: 92, intellect: 88, tactics: { confuse: 1 }, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  reliefCaptain: { name: '구원군의 대장', type: 'cavalry', troops: 1090, attack: 95, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  columnA: { name: '첫째 부대의 도위', type: 'spear', troops: 1100, attack: 93, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  columnB: { name: '둘째 부대의 도위', type: 'infantry', troops: 1100, attack: 94, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 누르하치 편. 능력치와 병과는 게임용 각색이다
  nurhaci: { name: '누르하치', type: 'horsearcher', troops: 1100, attack: 97, defense: 85, intellect: 94, tactics: { confuse: 2 }, growth: { troops: 55, attack: 4, defense: 2, intellect: 2 } },
  // 건주여진과 후금. 이름 없는 이는 지은 사람이다
  eidu: { name: '어이두', type: 'cavalry', troops: 1110, attack: 97, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  anfiyanggu: { name: '안피양구', type: 'infantry', troops: 1110, attack: 93, defense: 89, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  murhaci: { name: '무르하치', type: 'cavalry', troops: 1040, attack: 90, defense: 82, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  surgaci: { name: '슈르가치', type: 'spear', troops: 1090, attack: 90, defense: 87, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gongzhenglu: { name: '공정륙', type: 'strategist', troops: 820, attack: 50, defense: 76, intellect: 92, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  ginsengHealer: { name: '인삼 캐는 의원', type: 'healer', troops: 850, attack: 52, defense: 76, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  yambulu: { name: '얌부루', type: 'spear', troops: 1080, attack: 90, defense: 87, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  uringga: { name: '우링가', type: 'archer', troops: 990, attack: 92, defense: 80, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  orgoni: { name: '오르고니', type: 'archer', troops: 1010, attack: 95, defense: 81, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  loko: { name: '로코', type: 'archer', troops: 1000, attack: 94, defense: 80, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  fiongdon: { name: '피옹돈', type: 'archer', troops: 1040, attack: 98, defense: 84, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hohori: { name: '호호리', type: 'spear', troops: 1110, attack: 92, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hurhan: { name: '후르한', type: 'cavalry', troops: 1080, attack: 94, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yanggurli: { name: '양구리', type: 'infantry', troops: 1100, attack: 95, defense: 86, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cuyen: { name: '추옌', type: 'cavalry', troops: 1080, attack: 95, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  erdeni: { name: '에르데니', type: 'strategist', troops: 840, attack: 52, defense: 78, intellect: 97, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  daisan: { name: '다이샨', type: 'cavalry', troops: 1110, attack: 96, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  amin: { name: '아민', type: 'spear', troops: 1100, attack: 94, defense: 87, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  manggultai: { name: '망굴타이', type: 'infantry', troops: 1120, attack: 95, defense: 86, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hongtaiji: { name: '홍타이지', type: 'cavalry', troops: 1090, attack: 95, defense: 86, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fanwencheng: { name: '범문정', type: 'strategist', troops: 840, attack: 50, defense: 78, intellect: 98, tactics: { fire: 2, confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  unege: { name: '우네거', type: 'horsearcher', troops: 1050, attack: 93, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yotoM: { name: '요토', type: 'cavalry', troops: 1080, attack: 93, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 여진의 다른 부족. 성의 대장은 이름이 전하지 않아 성 이름으로 불렀다
  turunKeeper: { name: '투룬성의 대장', type: 'infantry', troops: 1000, attack: 84, defense: 80, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lidai: { name: '리다이', type: 'spear', troops: 1040, attack: 86, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nesin: { name: '너신', type: 'cavalry', troops: 1040, attack: 89, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  donggoAhai: { name: '아하이', type: 'archer', troops: 1000, attack: 89, defense: 82, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  onggoloKeeper: { name: '옹골로성의 대장', type: 'spear', troops: 1070, attack: 88, defense: 87, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  bamuni: { name: '바무니', type: 'horsearcher', troops: 1000, attack: 89, defense: 81, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tomohoChief: { name: '토모호의 우두머리', type: 'infantry', troops: 1060, attack: 88, defense: 85, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  olhonKeeper: { name: '올혼성의 대장', type: 'spear', troops: 1090, attack: 90, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  altaiJ: { name: '아르타이', type: 'archer', troops: 1000, attack: 90, defense: 83, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  daidu: { name: '다이두 머르건', type: 'archer', troops: 1030, attack: 92, defense: 85, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  ningucin: { name: '닝구친', type: 'spear', troops: 1100, attack: 91, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  menggebulu: { name: '멩거불루', type: 'cavalry', troops: 1070, attack: 91, defense: 84, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bujai: { name: '부자이', type: 'cavalry', troops: 1100, attack: 95, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gintaisi: { name: '긴타이시', type: 'spear', troops: 1130, attack: 93, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  narimbulu: { name: '나림불루', type: 'cavalry', troops: 1100, attack: 93, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bujantai: { name: '부잔타이', type: 'cavalry', troops: 1110, attack: 95, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baindari: { name: '바인다리', type: 'archer', troops: 1050, attack: 91, defense: 89, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  jinzhouUla: { name: '금주성의 대장', type: 'spear', troops: 1100, attack: 91, defense: 90, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 몽골
  minggan: { name: '밍간', type: 'horsearcher', troops: 1050, attack: 93, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jaisai: { name: '자이사이', type: 'horsearcher', troops: 1090, attack: 95, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nangnuk: { name: '낭누크', type: 'horsearcher', troops: 1080, attack: 95, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 명나라
  liyongfang: { name: '이영방', type: 'musket', troops: 1020, attack: 90, defense: 85, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  zhangchengyin: { name: '장승윤', type: 'cavalry', troops: 1120, attack: 94, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zouchuxian: { name: '추저현', type: 'spear', troops: 1120, attack: 93, defense: 92, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  dusong: { name: '두송', type: 'cavalry', troops: 1140, attack: 98, defense: 87, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhaomenglin: { name: '조몽린', type: 'cavalry', troops: 1090, attack: 94, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gongniansui: { name: '공념수', type: 'cannon', troops: 1020, attack: 92, defense: 90, intellect: 78, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  malin: { name: '마림', type: 'cannon', troops: 1040, attack: 92, defense: 89, intellect: 80, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  mayanM: { name: '마암', type: 'cavalry', troops: 1090, attack: 94, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  panzongyan: { name: '반종안', type: 'musket', troops: 1040, attack: 92, defense: 91, intellect: 90, tactics: { fire: 1 }, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  yuhualong: { name: '우화룡', type: 'spear', troops: 1100, attack: 92, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yuchengming: { name: '유성명', type: 'musket', troops: 1050, attack: 93, defense: 90, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  mashinan: { name: '마시남', type: 'musket', troops: 1030, attack: 92, defense: 87, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  heshixian: { name: '하세현', type: 'cavalry', troops: 1150, attack: 98, defense: 87, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  youshigong: { name: '우세공', type: 'spear', troops: 1120, attack: 93, defense: 91, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  qinbangping: { name: '진방병', type: 'spear', troops: 1140, attack: 96, defense: 91, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhoudunji: { name: '주돈길', type: 'infantry', troops: 1120, attack: 96, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chence: { name: '진책', type: 'infantry', troops: 1110, attack: 93, defense: 90, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tongzhongkui: { name: '동중규', type: 'infantry', troops: 1150, attack: 96, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  qijin: { name: '척금', type: 'musket', troops: 1080, attack: 95, defense: 91, intellect: 84, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  libingcheng: { name: '이병성', type: 'cavalry', troops: 1100, attack: 93, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  houshilu: { name: '후세록', type: 'cavalry', troops: 1100, attack: 94, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liangzhongshan: { name: '양중선', type: 'spear', troops: 1100, attack: 93, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yuanyingtai: { name: '원응태', type: 'strategist', troops: 960, attack: 60, defense: 88, intellect: 92, tactics: { fire: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  luoyiguan: { name: '나일관', type: 'musket', troops: 1100, attack: 95, defense: 94, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  heiyunhe: { name: '흑운학', type: 'cavalry', troops: 1080, attack: 94, defense: 85, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liuqu: { name: '유거', type: 'cavalry', troops: 1130, attack: 95, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qibingzhong: { name: '기병충', type: 'spear', troops: 1140, attack: 95, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sundegong: { name: '손득공', type: 'cavalry', troops: 1060, attack: 90, defense: 84, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yuanchonghuan: { name: '원숭환', type: 'cannon', troops: 1100, attack: 97, defense: 95, intellect: 97, tactics: { fire: 2 }, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  mangui: { name: '만계', type: 'cavalry', troops: 1140, attack: 97, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zudashou: { name: '조대수', type: 'musket', troops: 1100, attack: 95, defense: 91, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 곽거병 편. 능력치와 병과는 게임용 각색이다
  huoqubing: { name: '곽거병', type: 'cavalry', troops: 1110, attack: 98, defense: 85, intellect: 86, tactics: {}, growth: { troops: 55, attack: 4, defense: 2, intellect: 2 } },
  // 한나라. 길잡이와 마의는 지은 사람이다
  weiqing: { name: '위청', type: 'cavalry', troops: 1120, attack: 96, defense: 90, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gongsunao: { name: '공손오', type: 'cavalry', troops: 1060, attack: 88, defense: 83, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gongsunhe: { name: '공손하', type: 'cavalry', troops: 1060, attack: 87, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sujian: { name: '소건', type: 'spear', troops: 1080, attack: 88, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liguang: { name: '이광', type: 'archer', troops: 1060, attack: 99, defense: 82, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  liju: { name: '이저', type: 'archer', troops: 1020, attack: 89, defense: 84, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  haoxian: { name: '학현', type: 'spear', troops: 1050, attack: 87, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangqian: { name: '장건', type: 'strategist', troops: 850, attack: 58, defense: 80, intellect: 94, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  horseDoctor: { name: '말을 고치는 의원', type: 'healer', troops: 850, attack: 52, defense: 76, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  mengyi: { name: '맹이', type: 'cavalry', troops: 1040, attack: 89, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhaoponu: { name: '조파노', type: 'cavalry', troops: 1090, attack: 94, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaobushi: { name: '고불식', type: 'horsearcher', troops: 1040, attack: 92, defense: 82, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  puduo: { name: '복다', type: 'horsearcher', troops: 1040, attack: 91, defense: 83, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xuziwei: { name: '서자위', type: 'infantry', troops: 1100, attack: 91, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  desertGuide: { name: '사막의 길잡이', type: 'strategist', troops: 830, attack: 52, defense: 76, intellect: 93, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  ligan: { name: '이감', type: 'cavalry', troops: 1090, attack: 96, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lubode: { name: '노박덕', type: 'infantry', troops: 1120, attack: 92, defense: 91, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  weishan: { name: '위산', type: 'spear', troops: 1100, attack: 92, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  fuluzhi: { name: '복륙지', type: 'horsearcher', troops: 1060, attack: 94, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yijiqian: { name: '이즉간', type: 'cavalry', troops: 1070, attack: 92, defense: 84, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhaoanji: { name: '조안계', type: 'horsearcher', troops: 1050, attack: 92, defense: 83, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 흉노. 이름이 전하지 않는 이는 땅이나 부족의 이름으로 불렀다
  dingxiangKing: { name: '정양 북쪽의 왕', type: 'horsearcher', troops: 1000, attack: 85, defense: 81, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chanXiongnu: { name: '적약후 산', type: 'infantry', troops: 1020, attack: 86, defense: 84, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  luogubi: { name: '나고비', type: 'cavalry', troops: 1040, attack: 88, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  supuKeeper: { name: '속복의 대장', type: 'spear', troops: 1050, attack: 87, defense: 85, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hunuKing: { name: '호노수의 왕', type: 'horsearcher', troops: 1030, attack: 88, defense: 83, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hunuKing2: { name: '호노수 남쪽의 왕', type: 'infantry', troops: 1070, attack: 87, defense: 86, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yanzhiKeeper: { name: '연지산의 도위', type: 'cavalry', troops: 1070, attack: 90, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhelanKing: { name: '절란왕', type: 'cavalry', troops: 1100, attack: 94, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  luhouKing: { name: '노호왕', type: 'infantry', troops: 1110, attack: 92, defense: 88, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hunyePrince: { name: '혼야왕의 아들', type: 'cavalry', troops: 1060, attack: 91, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hunyeChancellor: { name: '혼야왕의 상국', type: 'archer', troops: 1020, attack: 89, defense: 85, intellect: 84, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  xiutuKing: { name: '휴도왕', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  junqiKeeper: { name: '균기의 대장', type: 'cavalry', troops: 1070, attack: 90, defense: 85, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  juyanKeeper: { name: '거연의 대장', type: 'spear', troops: 1090, attack: 90, defense: 88, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  qiutuKing: { name: '추도왕', type: 'infantry', troops: 1110, attack: 91, defense: 90, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  supuKing: { name: '속복왕', type: 'cavalry', troops: 1100, attack: 94, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jijuKing: { name: '계저왕', type: 'horsearcher', troops: 1060, attack: 93, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shanhuanKing: { name: '단환왕', type: 'cavalry', troops: 1110, attack: 94, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fiveKing: { name: '역득의 왕', type: 'horsearcher', troops: 1070, attack: 92, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hunyeRebel: { name: '혼야왕의 비장', type: 'cavalry', troops: 1100, attack: 94, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiutuRebel: { name: '휴도왕의 비장', type: 'horsearcher', troops: 1070, attack: 93, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangquH: { name: '장거', type: 'horsearcher', troops: 1070, attack: 92, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bijuqi: { name: '비거기', type: 'spear', troops: 1140, attack: 95, defense: 91, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  leftGeneral: { name: '좌대장 쌍', type: 'cavalry', troops: 1140, attack: 97, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tuntouKing: { name: '둔두왕', type: 'cavalry', troops: 1120, attack: 95, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hanKingX: { name: '흉노의 한왕', type: 'infantry', troops: 1140, attack: 94, defense: 92, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zuoxianKing: { name: '좌현왕', type: 'horsearcher', troops: 1150, attack: 98, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 척계광 편. 능력치와 병과는 게임용 각색이다
  qijiguang: { name: '척계광', type: 'infantry', troops: 1130, attack: 94, defense: 90, intellect: 94, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 2 } },
  // 명나라. 군의와 갯벌 길잡이는 지은 사람이다
  yudayou: { name: '유대유', type: 'spear', troops: 1110, attack: 93, defense: 91, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tanlun: { name: '담륜', type: 'strategist', troops: 880, attack: 66, defense: 82, intellect: 94, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  lutang: { name: '노당', type: 'archer', troops: 1040, attack: 88, defense: 85, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  liuxian: { name: '유현', type: 'infantry', troops: 1120, attack: 96, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wuchengqi: { name: '오성기', type: 'archer', troops: 1030, attack: 95, defense: 82, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  armySurgeon: { name: '척가군의 의원', type: 'healer', troops: 850, attack: 52, defense: 76, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  mudGuide: { name: '갯벌의 길잡이', type: 'strategist', troops: 840, attack: 54, defense: 76, intellect: 92, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  chendacheng: { name: '진대성', type: 'infantry', troops: 1100, attack: 91, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dingbangyan: { name: '정방언', type: 'musket', troops: 1050, attack: 91, defense: 83, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  hushouren: { name: '호수인', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangyuanxun: { name: '장원훈', type: 'cavalry', troops: 1090, attack: 95, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lounan: { name: '누남', type: 'spear', troops: 1080, attack: 90, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  chenhao: { name: '진호', type: 'infantry', troops: 1100, attack: 90, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangrulong: { name: '왕여룡', type: 'infantry', troops: 1110, attack: 95, defense: 87, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wuweizhong: { name: '오유충', type: 'spear', troops: 1100, attack: 92, defense: 90, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhaodahe: { name: '조대하', type: 'strategist', troops: 850, attack: 58, defense: 80, intellect: 93, tactics: { fire: 2, confuse: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  tangyaochen: { name: '당요신', type: 'strategist', troops: 860, attack: 60, defense: 80, intellect: 91, tactics: { confuse: 2, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  wangdaokun: { name: '왕도곤', type: 'strategist', troops: 860, attack: 56, defense: 80, intellect: 96, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  zhujiulong: { name: '주구룡', type: 'spear', troops: 1080, attack: 91, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  dingmao: { name: '정무', type: 'musket', troops: 1050, attack: 91, defense: 82, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  lichaoM: { name: '이초', type: 'cavalry', troops: 1070, attack: 91, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gengzongyuan: { name: '경종원', type: 'cannon', troops: 1030, attack: 90, defense: 83, intellect: 76, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  jinke: { name: '금과', type: 'musket', troops: 1050, attack: 91, defense: 83, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  fuyingjia: { name: '부응가', type: 'infantry', troops: 1080, attack: 91, defense: 86, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shichen: { name: '사신', type: 'cavalry', troops: 1080, attack: 93, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  luoduan: { name: '나단', type: 'horsearcher', troops: 1050, attack: 92, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qijimei: { name: '척계미', type: 'archer', troops: 1040, attack: 90, defense: 84, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  lichengliangM: { name: '이성량', type: 'cavalry', troops: 1130, attack: 96, defense: 87, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 왜구. 이름이 전하지 않는 두령은 싸운 땅의 이름으로 불렀다
  maohaifeng: { name: '모해봉', type: 'infantry', troops: 1020, attack: 87, defense: 84, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shanmiao: { name: '선묘', type: 'spear', troops: 1010, attack: 86, defense: 85, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gebuChief: { name: '갈부의 두령', type: 'infantry', troops: 1030, attack: 88, defense: 84, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  longshanFirst: { name: '용산의 첫째 두령', type: 'infantry', troops: 1020, attack: 88, defense: 83, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  longshanSecond: { name: '용산의 둘째 두령', type: 'infantry', troops: 1000, attack: 87, defense: 82, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  longshanThird: { name: '용산의 셋째 두령', type: 'archer', troops: 980, attack: 88, defense: 80, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  xinheChief: { name: '신하소의 두령', type: 'infantry', troops: 1060, attack: 90, defense: 85, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huajieChief: { name: '화가의 두령', type: 'infantry', troops: 1080, attack: 91, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gualingChief: { name: '과릉강의 두령', type: 'spear', troops: 1070, attack: 89, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  shangfengChief: { name: '상풍령의 두령', type: 'infantry', troops: 1100, attack: 92, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shangjieChief: { name: '상계령의 두령', type: 'spear', troops: 1080, attack: 90, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhujiaChief: { name: '백수양의 두령', type: 'infantry', troops: 1090, attack: 91, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tenglingChief: { name: '등령의 두령', type: 'infantry', troops: 1080, attack: 91, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wulangW: { name: '오랑', type: 'infantry', troops: 1060, attack: 90, defense: 85, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  rulang: { name: '여랑', type: 'spear', troops: 1040, attack: 88, defense: 86, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  jianrulang: { name: '건여랑', type: 'archer', troops: 1020, attack: 89, defense: 83, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  hengyuChief: { name: '횡서의 두령', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  niutianChief: { name: '우전의 두령', type: 'infantry', troops: 1100, attack: 91, defense: 89, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lindunChief: { name: '임돈의 두령', type: 'infantry', troops: 1110, attack: 92, defense: 89, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dongyingChief: { name: '동영오의 두령', type: 'infantry', troops: 1100, attack: 93, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pinghaiRider: { name: '말을 탄 두령', type: 'cavalry', troops: 1110, attack: 95, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pinghaiChief: { name: '평해위의 두령', type: 'infantry', troops: 1130, attack: 93, defense: 90, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mabiChief: { name: '마비의 두령', type: 'spear', troops: 1100, attack: 91, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yuxiChief: { name: '어계의 두령', type: 'infantry', troops: 1110, attack: 93, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xianyouSouth: { name: '선유 남쪽의 두령', type: 'infantry', troops: 1130, attack: 94, defense: 90, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xianyouEast: { name: '선유 동쪽의 두령', type: 'spear', troops: 1110, attack: 92, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  xianyouWest: { name: '선유 서쪽의 두령', type: 'infantry', troops: 1110, attack: 93, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ladderWright: { name: '여공거의 목수', type: 'strategist', troops: 900, attack: 62, defense: 82, intellect: 94, tactics: { fire: 2, confuse: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  wangcangVan: { name: '왕창평의 두령', type: 'infantry', troops: 1130, attack: 95, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caipiChief: { name: '채비령의 두령', type: 'infantry', troops: 1130, attack: 94, defense: 91, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  spotInterpreter: { name: '눈에 흰 점이 있는 통사', type: 'strategist', troops: 900, attack: 62, defense: 82, intellect: 95, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  yongningChief: { name: '영녕의 두령', type: 'infantry', troops: 1110, attack: 93, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 해적과 산적
  shangfangChief: { name: '상방의 두령', type: 'infantry', troops: 1080, attack: 90, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wuping: { name: '오평', type: 'musket', troops: 1100, attack: 93, defense: 87, intellect: 84, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  zengyiben: { name: '증일본', type: 'infantry', troops: 1110, attack: 94, defense: 88, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lindaoqian: { name: '임도건', type: 'archer', troops: 1070, attack: 93, defense: 85, intellect: 84, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 몽골. 타안의 추장들과 토만
  qingshanChief: { name: '청산구의 추장', type: 'cavalry', troops: 1090, attack: 93, defense: 86, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  donghuli: { name: '동호리', type: 'horsearcher', troops: 1080, attack: 93, defense: 86, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  changang: { name: '장앙', type: 'cavalry', troops: 1100, attack: 95, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  changtu: { name: '장독', type: 'cavalry', troops: 1080, attack: 91, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tumanKhan: { name: '토만 칸', type: 'cavalry', troops: 1140, attack: 96, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  subahai: { name: '속파해', type: 'horsearcher', troops: 1110, attack: 95, defense: 86, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 유유 편. 능력치와 병과는 게임용 각색이다
  liuyu: { name: '유유', type: 'infantry', troops: 1140, attack: 96, defense: 88, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 2 } },
  // 유유의 군대. 의원과 뱃사공은 지은 사람이다
  liulaozhi: { name: '유뢰지', type: 'spear', troops: 1130, attack: 93, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liujingxuan: { name: '유경선', type: 'cavalry', troops: 1080, attack: 91, defense: 83, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baosizhi: { name: '포사지', type: 'archer', troops: 960, attack: 82, defense: 74, intellect: 62, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kuaien: { name: '괴은', type: 'archer', troops: 1090, attack: 94, defense: 86, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  liuzhong: { name: '유종', type: 'infantry', troops: 1100, attack: 92, defense: 88, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuqiujin: { name: '우구진', type: 'spear', troops: 1080, attack: 89, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sunjigao: { name: '손처', type: 'archer', troops: 1050, attack: 89, defense: 85, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  beifuHealer: { name: '북부군의 의원', type: 'healer', troops: 850, attack: 52, defense: 76, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  seaPilot: { name: '경구의 뱃사공', type: 'strategist', troops: 840, attack: 54, defense: 76, intellect: 92, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  hewuji: { name: '하무기', type: 'infantry', troops: 1110, attack: 92, defense: 86, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tanpingzhi: { name: '단빙지', type: 'spear', troops: 1080, attack: 90, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  xiangmi: { name: '향미', type: 'infantry', troops: 1100, attack: 93, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tanshao: { name: '단소', type: 'cavalry', troops: 1080, attack: 91, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  menghuaiyu: { name: '맹회옥', type: 'spear', troops: 1090, attack: 90, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  menglongfu: { name: '맹용부', type: 'cavalry', troops: 1090, attack: 96, defense: 80, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zangxi: { name: '장희', type: 'infantry', troops: 1070, attack: 88, defense: 86, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liudaolian: { name: '유도련', type: 'spear', troops: 1040, attack: 80, defense: 82, intellect: 60, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhulingshi: { name: '주령석', type: 'spear', troops: 1090, attack: 92, defense: 87, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhuchaoshi: { name: '주초석', type: 'archer', troops: 1090, attack: 94, defense: 85, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  shentianzi: { name: '심전자', type: 'infantry', troops: 1100, attack: 94, defense: 85, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shenlinzi: { name: '심임자', type: 'spear', troops: 1090, attack: 92, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wangzhongde: { name: '왕중덕', type: 'strategist', troops: 880, attack: 66, defense: 83, intellect: 93, tactics: { confuse: 2, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  wangzhene: { name: '왕진악', type: 'strategist', troops: 890, attack: 74, defense: 80, intellect: 96, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  liumuzhi: { name: '유목지', type: 'strategist', troops: 850, attack: 50, defense: 78, intellect: 97, tactics: { confuse: 2, heal: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  hufan: { name: '호번', type: 'horsearcher', troops: 1100, attack: 95, defense: 85, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  suomiao: { name: '삭막', type: 'cavalry', troops: 1090, attack: 92, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhanggang: { name: '장강', type: 'strategist', troops: 860, attack: 58, defense: 80, intellect: 95, tactics: { fire: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  tandaoji: { name: '단도제', type: 'cavalry', troops: 1120, attack: 94, defense: 88, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dingwu: { name: '정오', type: 'infantry', troops: 1120, attack: 97, defense: 86, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xiehui: { name: '사회', type: 'strategist', troops: 860, attack: 62, defense: 78, intellect: 94, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  fuhongzhi: { name: '부홍지', type: 'cavalry', troops: 1090, attack: 94, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liurongzu: { name: '유영조', type: 'horsearcher', troops: 1070, attack: 92, defense: 83, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 오두미도의 반란군. 이름이 전하지 않는 두령은 싸운 땅의 이름으로 불렀다
  sunen: { name: '손은', type: 'strategist', troops: 960, attack: 74, defense: 80, intellect: 92, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  yaosheng: { name: '요성', type: 'spear', troops: 1050, attack: 89, defense: 85, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wuRoadChief: { name: '오 땅의 두령', type: 'infantry', troops: 980, attack: 86, defense: 80, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shanyinChief: { name: '산음의 두령', type: 'infantry', troops: 1000, attack: 87, defense: 82, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gouzhangChief: { name: '절강구의 두령', type: 'spear', troops: 1020, attack: 88, defense: 84, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangpiao: { name: '장표', type: 'infantry', troops: 1040, attack: 89, defense: 84, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  haiyanChief: { name: '해염의 두령', type: 'infantry', troops: 1050, attack: 90, defense: 84, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  louxianChief: { name: '누현의 두령', type: 'spear', troops: 1060, attack: 90, defense: 85, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yuzhouChief: { name: '욱주의 두령', type: 'infantry', troops: 1070, attack: 90, defense: 85, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huduChief: { name: '호독의 두령', type: 'spear', troops: 1080, attack: 91, defense: 86, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  luxunHai: { name: '노순', type: 'strategist', troops: 1020, attack: 78, defense: 84, intellect: 94, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  xudaofu: { name: '서도복', type: 'infantry', troops: 1140, attack: 94, defense: 89, intellect: 92, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhangshidao: { name: '장사도', type: 'spear', troops: 1100, attack: 92, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  shitouChief: { name: '큰 배의 두령', type: 'infantry', troops: 1110, attack: 92, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nantangChief: { name: '긴 칼의 두령', type: 'infantry', troops: 1130, attack: 95, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 환현의 초나라와 형주의 군대
  huanxiu: { name: '환수', type: 'spear', troops: 1020, attack: 82, defense: 82, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  diaohong: { name: '조홍', type: 'infantry', troops: 1010, attack: 84, defense: 82, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wufuzhi: { name: '오보지', type: 'cavalry', troops: 1100, attack: 95, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huangfufu: { name: '황보부', type: 'cavalry', troops: 1120, attack: 96, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huanqian: { name: '환겸', type: 'spear', troops: 1080, attack: 86, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  bianfanzhi: { name: '변범지', type: 'strategist', troops: 920, attack: 64, defense: 80, intellect: 93, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  yuyizhi: { name: '유이지', type: 'infantry', troops: 1080, attack: 91, defense: 86, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  simaxiuzhi: { name: '사마휴지', type: 'spear', troops: 1110, attack: 87, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  simawensi: { name: '사마문사', type: 'infantry', troops: 1070, attack: 89, defense: 82, intellect: 60, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  luzongzhi: { name: '노종지', type: 'infantry', troops: 1120, attack: 93, defense: 89, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lugui: { name: '노궤', type: 'cavalry', troops: 1110, attack: 97, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hanyanzhi: { name: '한연지', type: 'strategist', troops: 900, attack: 60, defense: 80, intellect: 94, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 남연의 선비
  murongchao: { name: '모용초', type: 'cavalry', troops: 1120, attack: 91, defense: 86, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gongsunwulou: { name: '공손오루', type: 'cavalry', troops: 1080, attack: 89, defense: 83, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  heilailu: { name: '하뢰로', type: 'horsearcher', troops: 1080, attack: 92, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  duanhui: { name: '단휘', type: 'cavalry', troops: 1120, attack: 94, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  murongzhen: { name: '모용진', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 북위의 기병
  abogan: { name: '아박간', type: 'cavalry', troops: 1130, attack: 95, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  changsunsong: { name: '장손숭', type: 'cavalry', troops: 1140, attack: 93, defense: 90, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  eqing: { name: '아청', type: 'horsearcher', troops: 1090, attack: 93, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 곽자의 편. 능력치와 병과는 게임용 각색이다
  guoziyi: { name: '곽자의', type: 'cavalry', troops: 1140, attack: 91, defense: 90, intellect: 94, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 3, intellect: 2 } },
  // 곽자의의 군대. 의원과 길잡이, 의병장과 사수는 지은 사람이다
  puguhuaien: { name: '복고회은', type: 'cavalry', troops: 1130, attack: 96, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liguangbi: { name: '이광필', type: 'spear', troops: 1130, attack: 91, defense: 93, intellect: 93, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hunshizhi: { name: '혼석지', type: 'cavalry', troops: 1080, attack: 90, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hunzhen: { name: '혼감', type: 'horsearcher', troops: 1110, attack: 95, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaojun: { name: '고준', type: 'cavalry', troops: 1040, attack: 86, defense: 82, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gongsunqiongyan: { name: '공손경암', type: 'cavalry', troops: 1060, attack: 89, defense: 82, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chenhuiguang: { name: '진회광', type: 'spear', troops: 1050, attack: 87, defense: 85, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  guoxi: { name: '곽희', type: 'cavalry', troops: 1090, attack: 91, defense: 85, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangyongji: { name: '장용제', type: 'infantry', troops: 1090, attack: 91, defense: 86, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangzhongsheng: { name: '왕중승', type: 'archer', troops: 1050, attack: 87, defense: 81, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  liruoyou: { name: '이약유', type: 'strategist', troops: 860, attack: 58, defense: 80, intellect: 89, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  zhaofu: { name: '조복', type: 'infantry', troops: 1000, attack: 83, defense: 81, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hanmin: { name: '한민', type: 'strategist', troops: 840, attack: 58, defense: 78, intellect: 88, tactics: { fire: 2, confuse: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  lisiye: { name: '이사업', type: 'infantry', troops: 1160, attack: 98, defense: 87, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangsili: { name: '왕사례', type: 'cavalry', troops: 1090, attack: 91, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangnande: { name: '왕난득', type: 'cavalry', troops: 1090, attack: 95, defense: 83, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  malinT: { name: '마린', type: 'cavalry', troops: 1100, attack: 94, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baiyuanguang: { name: '백원광', type: 'cavalry', troops: 1090, attack: 93, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lihuaiguang: { name: '이회광', type: 'cavalry', troops: 1110, attack: 94, defense: 87, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liguochen: { name: '이국신', type: 'cavalry', troops: 1090, attack: 92, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  weichuyu: { name: '위초옥', type: 'infantry', troops: 1050, attack: 87, defense: 84, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gaoshengTang: { name: '고승', type: 'spear', troops: 1050, attack: 87, defense: 85, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhuyuancong: { name: '주원종', type: 'archer', troops: 1050, attack: 88, defense: 81, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  shuofangHealer: { name: '삭방군의 의원', type: 'healer', troops: 850, attack: 52, defense: 76, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  ordosGuide: { name: '사막의 길잡이', type: 'strategist', troops: 840, attack: 54, defense: 76, intellect: 92, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  hebeiRebel: { name: '하북의 의병장', type: 'spear', troops: 1000, attack: 84, defense: 82, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wallShooter: { name: '담 위의 사수', type: 'archer', troops: 1080, attack: 93, defense: 80, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 안녹산과 안경서, 사사명의 연나라
  gaoxiuyan: { name: '고수암', type: 'spear', troops: 1000, attack: 84, defense: 82, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhouwanqing: { name: '주만경', type: 'cavalry', troops: 1000, attack: 86, defense: 80, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xuezhongyi: { name: '설충의', type: 'cavalry', troops: 1040, attack: 89, defense: 81, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shisiming: { name: '사사명', type: 'cavalry', troops: 1140, attack: 94, defense: 88, intellect: 92, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  caixide: { name: '채희덕', type: 'cavalry', troops: 1080, attack: 91, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lilijie: { name: '이입절', type: 'cavalry', troops: 1060, attack: 93, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  guoxianqiu: { name: '곽헌구', type: 'infantry', troops: 1030, attack: 84, defense: 85, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  niutingjie: { name: '우정개', type: 'spear', troops: 1070, attack: 89, defense: 86, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yinziqi: { name: '윤자기', type: 'cavalry', troops: 1100, attack: 92, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cuiqianyou: { name: '최건우', type: 'infantry', troops: 1110, attack: 91, defense: 87, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  anshouzhong: { name: '안수충', type: 'cavalry', troops: 1130, attack: 94, defense: 86, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liguiren: { name: '이귀인', type: 'cavalry', troops: 1120, attack: 96, defense: 84, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tianqianzhen: { name: '전건진', type: 'cavalry', troops: 1090, attack: 91, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangtongru: { name: '장통유', type: 'spear', troops: 1090, attack: 87, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yanzhuangTang: { name: '엄장', type: 'strategist', troops: 900, attack: 62, defense: 79, intellect: 92, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  antaiqing: { name: '안태청', type: 'spear', troops: 1090, attack: 89, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  anqingxu: { name: '안경서', type: 'cavalry', troops: 1090, attack: 87, defense: 84, intellect: 56, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  anqinghe: { name: '안경화', type: 'cavalry', troops: 1050, attack: 87, defense: 82, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tianchengsi: { name: '전승사', type: 'cavalry', troops: 1110, attack: 92, defense: 88, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xuesong: { name: '설숭', type: 'horsearcher', troops: 1090, attack: 92, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhouzhi: { name: '주지', type: 'infantry', troops: 1090, attack: 90, defense: 86, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 회흘
  yehu: { name: '엽호', type: 'cavalry', troops: 1100, attack: 94, defense: 85, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gelouzhi: { name: '갈라지', type: 'horsearcher', troops: 1070, attack: 91, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  guchuo: { name: '골철', type: 'horsearcher', troops: 1080, attack: 92, defense: 83, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yaogeluo: { name: '약갈라', type: 'horsearcher', troops: 1120, attack: 94, defense: 86, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 토번. 이름이 전하지 않는 두 장수는 지었다
  shangjiexizan: { name: '상결식찬', type: 'spear', troops: 1110, attack: 90, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mazhongying: { name: '마중영', type: 'cavalry', troops: 1130, attack: 94, defense: 87, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tuboCommander: { name: '토번의 천호장', type: 'spear', troops: 1110, attack: 91, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tuboRearguard: { name: '뒤를 맡은 천호장', type: 'cavalry', troops: 1100, attack: 92, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 동라
  ashinacongli: { name: '아사나종례', type: 'horsearcher', troops: 1090, attack: 92, defense: 83, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tuoluoChief: { name: '동라의 추장', type: 'cavalry', troops: 1070, attack: 91, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 이원호 편. 능력치와 병과는 게임용 각색이다
  liyuanhao: { name: '이원호', type: 'cavalry', troops: 1150, attack: 95, defense: 88, intellect: 96, tactics: { confuse: 2 }, growth: { troops: 50, attack: 4, defense: 3, intellect: 2 } },
  // 이원호의 군대. 의원과 사수, 철기의 대장, 포수, 뗏목장이는 지은 사람이다
  yeliwangrong: { name: '야리왕영', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yeliyuqi: { name: '야리우기', type: 'cavalry', troops: 1130, attack: 95, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yelirenrong: { name: '야리인영', type: 'strategist', troops: 860, attack: 56, defense: 80, intellect: 96, tactics: { heal: 1, confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  weimingshanyu: { name: '외명산우', type: 'cavalry', troops: 1110, attack: 93, defense: 87, intellect: 85, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sunuer: { name: '소노아', type: 'spear', troops: 1050, attack: 87, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  eyuXia: { name: '와우', type: 'horsearcher', troops: 1060, attack: 90, defense: 82, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chengbu: { name: '성포', type: 'spear', troops: 1080, attack: 88, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kechengshang: { name: '극성상', type: 'infantry', troops: 1090, attack: 90, defense: 87, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  duoduomaXia: { name: '다다마', type: 'horsearcher', troops: 1080, attack: 92, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  weijiXia: { name: '두유길', type: 'archer', troops: 1050, attack: 89, defense: 81, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yangshousu: { name: '양수소', type: 'strategist', troops: 860, attack: 55, defense: 80, intellect: 94, tactics: { fire: 1, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  zhangyuanXia: { name: '장원', type: 'strategist', troops: 880, attack: 60, defense: 79, intellect: 97, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  wuhaoXia: { name: '오호', type: 'strategist', troops: 850, attack: 58, defense: 78, intellect: 91, tactics: { fire: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  weimingshouquan: { name: '외명수전', type: 'infantry', troops: 1070, attack: 87, defense: 88, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yebuyishougui: { name: '야포이수귀', type: 'infantry', troops: 1060, attack: 88, defense: 85, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  duwoXia: { name: '도와', type: 'spear', troops: 1080, attack: 90, defense: 86, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  nuoyishangdu: { name: '낙이상도', type: 'cavalry', troops: 1100, attack: 92, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maiyixiangre: { name: '매이향열', type: 'horsearcher', troops: 1080, attack: 92, defense: 83, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  weiminglangbu: { name: '외명랑포', type: 'cavalry', troops: 1090, attack: 91, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yemielangluo: { name: '야먀랑라', type: 'infantry', troops: 1100, attack: 91, defense: 88, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mieluo: { name: '먀라', type: 'strategist', troops: 850, attack: 60, defense: 79, intellect: 88, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  ironHawk: { name: '철요자의 대장', type: 'cavalry', troops: 1140, attack: 95, defense: 91, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  poxiGunner: { name: '발희의 포수', type: 'cannon', troops: 1000, attack: 91, defense: 78, intellect: 76, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  hengshanArcher: { name: '횡산의 사수', type: 'archer', troops: 1060, attack: 92, defense: 82, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  raftman: { name: '황하의 뗏목장이', type: 'infantry', troops: 1040, attack: 85, defense: 84, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xiaHealer: { name: '흥경부의 의원', type: 'healer', troops: 850, attack: 52, defense: 77, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 북송
  yangzunSong: { name: '양준', type: 'cavalry', troops: 1040, attack: 88, defense: 83, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  luxunSong: { name: '노훈', type: 'cavalry', troops: 1020, attack: 86, defense: 80, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qizongju: { name: '제종구', type: 'cavalry', troops: 1050, attack: 87, defense: 82, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangwenSong: { name: '왕문', type: 'spear', troops: 1020, attack: 84, defense: 82, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liuhuaizhong: { name: '유회충', type: 'spear', troops: 1060, attack: 89, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  luShouqin: { name: '노수근', type: 'spear', troops: 1010, attack: 80, defense: 83, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  diqing: { name: '적청', type: 'cavalry', troops: 1140, attack: 97, defense: 88, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xuhuaide: { name: '허회덕', type: 'horsearcher', troops: 1080, attack: 93, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangjianhou: { name: '장건후', type: 'cavalry', troops: 1040, attack: 87, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lishibin: { name: '이사빈', type: 'cavalry', troops: 1110, attack: 93, defense: 87, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lihuaibao: { name: '이회보', type: 'cavalry', troops: 1040, attack: 89, defense: 80, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liuping: { name: '유평', type: 'cavalry', troops: 1110, attack: 91, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shiyuansun: { name: '석원손', type: 'spear', troops: 1070, attack: 86, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  guozun: { name: '곽준', type: 'infantry', troops: 1120, attack: 97, defense: 86, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huangdehe: { name: '황덕화', type: 'cavalry', troops: 1010, attack: 78, defense: 78, intellect: 52, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  moqizheng: { name: '묵기정', type: 'spear', troops: 1050, attack: 88, defense: 85, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wangjiyuan: { name: '왕계원', type: 'infantry', troops: 1030, attack: 86, defense: 84, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gaoyande: { name: '고연덕', type: 'spear', troops: 1070, attack: 87, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yangbaoji: { name: '양보길', type: 'cavalry', troops: 1060, attack: 89, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liujizong: { name: '유계종', type: 'spear', troops: 1040, attack: 85, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liweiSong: { name: '이위', type: 'archer', troops: 1020, attack: 85, defense: 80, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  guolunSong: { name: '곽륜', type: 'infantry', troops: 1060, attack: 88, defense: 89, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangguiSong: { name: '왕규', type: 'infantry', troops: 1130, attack: 97, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  renfu: { name: '임복', type: 'cavalry', troops: 1130, attack: 94, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sangyi: { name: '상역', type: 'infantry', troops: 1110, attack: 95, defense: 85, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liusuSong: { name: '유숙', type: 'cavalry', troops: 1050, attack: 88, defense: 83, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  renhuailiang: { name: '임회량', type: 'cavalry', troops: 1020, attack: 89, defense: 80, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wuyingSong: { name: '무영', type: 'cavalry', troops: 1080, attack: 91, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhuguan: { name: '주관', type: 'spear', troops: 1080, attack: 88, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhaojin: { name: '조진', type: 'cavalry', troops: 1050, attack: 87, defense: 84, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gengfu: { name: '경부', type: 'strategist', troops: 850, attack: 58, defense: 79, intellect: 91, tactics: { fire: 1, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  wangkai: { name: '왕개', type: 'spear', troops: 1100, attack: 92, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wangjiSong: { name: '왕길', type: 'infantry', troops: 1070, attack: 92, defense: 84, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangshidan: { name: '왕세단', type: 'spear', troops: 1040, attack: 85, defense: 86, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhejimin: { name: '절계민', type: 'spear', troops: 1110, attack: 91, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhangzhi: { name: '장지', type: 'strategist', troops: 850, attack: 60, defense: 80, intellect: 90, tactics: { fire: 2, confuse: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  wangyuqing: { name: '왕여경', type: 'spear', troops: 1060, attack: 86, defense: 88, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sunjiSong: { name: '손길', type: 'archer', troops: 1040, attack: 87, defense: 82, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  zhangjie: { name: '장절', type: 'cavalry', troops: 1120, attack: 96, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gehuaimin: { name: '갈회민', type: 'cavalry', troops: 1110, attack: 89, defense: 86, intellect: 58, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  caoying: { name: '조영', type: 'spear', troops: 1080, attack: 89, defense: 87, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liuheSong: { name: '유하', type: 'cavalry', troops: 1060, attack: 88, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liuzhanSong: { name: '유담', type: 'cavalry', troops: 1050, attack: 87, defense: 83, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiangjin: { name: '향진', type: 'archer', troops: 1050, attack: 88, defense: 82, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  zhaoxunSong: { name: '조순', type: 'strategist', troops: 860, attack: 62, defense: 79, intellect: 93, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  jingtai: { name: '경태', type: 'horsearcher', troops: 1110, attack: 93, defense: 88, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 감주의 회흘과 하서의 도시들
  yeluoge: { name: '야락격', type: 'horsearcher', troops: 1080, attack: 89, defense: 83, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ganzhouMinister: { name: '감주의 재상', type: 'strategist', troops: 840, attack: 54, defense: 77, intellect: 88, tactics: { confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  liangzhouChief: { name: '양주의 회흘 수장', type: 'cavalry', troops: 1070, attack: 89, defense: 84, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shazhouGeneral: { name: '사주의 귀의군 장수', type: 'spear', troops: 1060, attack: 87, defense: 88, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  suzhouChief: { name: '숙주의 회흘 수장', type: 'horsearcher', troops: 1070, attack: 90, defense: 83, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 청당의 토번과 난주의 부족
  gusiluo: { name: '곡시라', type: 'strategist', troops: 900, attack: 64, defense: 84, intellect: 97, tactics: { confuse: 4 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  anziluo: { name: '안자라', type: 'cavalry', troops: 1130, attack: 94, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maoniuLord: { name: '묘우성의 성주', type: 'spear', troops: 1060, attack: 87, defense: 89, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zonggeLord: { name: '종가성의 성주', type: 'spear', troops: 1070, attack: 88, defense: 89, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  lanzhouChief: { name: '난주 부족의 추장', type: 'infantry', troops: 1090, attack: 91, defense: 86, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  maxianChief: { name: '마함산의 추장', type: 'archer', troops: 1060, attack: 90, defense: 83, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 요나라와 산서의 부족
  daierChief: { name: '태아족의 추장', type: 'cavalry', troops: 1080, attack: 91, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liaoxingzong: { name: '요 흥종', type: 'cavalry', troops: 1100, attack: 88, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiaohui: { name: '소혜', type: 'cavalry', troops: 1130, attack: 92, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiaodieli: { name: '소질리득', type: 'cavalry', troops: 1120, attack: 96, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gudieLiao: { name: '고질', type: 'spear', troops: 1100, attack: 96, defense: 86, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yeluzhongyuan: { name: '야율중원', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiaoxiaoyou: { name: '소효우', type: 'spear', troops: 1090, attack: 87, defense: 87, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  xiaohudu: { name: '소호도', type: 'horsearcher', troops: 1080, attack: 90, defense: 82, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 완안아골타 편. 능력치와 병과는 게임용 각색이다
  aguda: { name: '완안아골타', type: 'horsearcher', troops: 1160, attack: 97, defense: 88, intellect: 90, tactics: { confuse: 2 }, growth: { troops: 50, attack: 4, defense: 3, intellect: 2 } },
  // 완안부와 금나라. 의원 노릇을 하는 무당과 매꾼은 지은 사람이다
  huandu: { name: '환도', type: 'infantry', troops: 1110, attack: 93, defense: 88, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huolahu: { name: '활랍호', type: 'spear', troops: 1060, attack: 88, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  shahudai: { name: '사홀대', type: 'cavalry', troops: 1060, attack: 88, defense: 82, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wuyashu: { name: '오아속', type: 'cavalry', troops: 1080, attack: 86, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cibushi: { name: '사불실', type: 'cavalry', troops: 1100, attack: 92, defense: 86, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sagai: { name: '살개', type: 'strategist', troops: 870, attack: 60, defense: 83, intellect: 95, tactics: { heal: 1, confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  alihemen: { name: '아리합만', type: 'strategist', troops: 860, attack: 57, defense: 80, intellect: 94, tactics: { heal: 1, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  pujianu: { name: '포가노', type: 'cavalry', troops: 1080, attack: 90, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  polhuo: { name: '파로화', type: 'infantry', troops: 1090, attack: 90, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zonghan: { name: '점한', type: 'cavalry', troops: 1130, attack: 95, defense: 88, intellect: 92, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zonggan: { name: '알본', type: 'spear', troops: 1090, attack: 89, defense: 88, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zongxiong: { name: '모량호', type: 'horsearcher', troops: 1110, attack: 94, defense: 85, intellect: 87, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiyin: { name: '곡신', type: 'strategist', troops: 870, attack: 64, defense: 81, intellect: 97, tactics: { confuse: 4 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  loushi: { name: '누실', type: 'cavalry', troops: 1140, attack: 96, defense: 89, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yinshuke: { name: '은출가', type: 'cavalry', troops: 1110, attack: 93, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  digunai: { name: '적고내', type: 'spear', troops: 1090, attack: 90, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  xieye: { name: '사야', type: 'cavalry', troops: 1110, attack: 93, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dumu: { name: '도모', type: 'infantry', troops: 1100, attack: 92, defense: 86, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zongwang: { name: '알리부', type: 'cavalry', troops: 1120, attack: 95, defense: 86, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huonuJin: { name: '활녀', type: 'infantry', troops: 1080, attack: 91, defense: 85, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  menggua: { name: '몽괄', type: 'infantry', troops: 1110, attack: 91, defense: 91, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dihudie: { name: '적홀질', type: 'archer', troops: 1060, attack: 90, defense: 82, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  falconer: { name: '해동청의 매꾼', type: 'archer', troops: 1040, attack: 89, defense: 80, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  wanyanShaman: { name: '안출호의 무당', type: 'healer', troops: 850, attack: 52, defense: 77, intellect: 91, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 여진의 다른 부족
  womuhan: { name: '와모한', type: 'infantry', troops: 1080, attack: 90, defense: 86, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  taiyu: { name: '태욕', type: 'cavalry', troops: 1070, attack: 93, defense: 81, intellect: 50, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pursuerChief: { name: '뒤쫓는 추장', type: 'horsearcher', troops: 1050, attack: 88, defense: 81, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  machan: { name: '마산', type: 'horsearcher', troops: 1090, attack: 93, defense: 83, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bahei: { name: '발흑', type: 'spear', troops: 1050, attack: 88, defense: 84, intellect: 64, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  bolikai: { name: '파립개', type: 'archer', troops: 1040, attack: 87, defense: 80, intellect: 66, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  bate: { name: '발특', type: 'cavalry', troops: 1080, attack: 92, defense: 83, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liukeCaptain: { name: '류가성의 우두머리', type: 'spear', troops: 1070, attack: 89, defense: 87, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhadu: { name: '사도', type: 'archer', troops: 1040, attack: 88, defense: 81, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  zhaosan: { name: '조삼', type: 'cavalry', troops: 1080, attack: 90, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ahuchan: { name: '아골산', type: 'infantry', troops: 1090, attack: 91, defense: 86, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 요나라. 소해리는 요나라를 배반한 사람이다
  xiaohaili: { name: '소해리', type: 'cavalry', troops: 1120, attack: 94, defense: 86, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  odala: { name: '알달랄', type: 'horsearcher', troops: 1060, attack: 89, defense: 82, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xieshi: { name: '야율사십', type: 'cavalry', troops: 1110, attack: 93, defense: 85, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bohaiCaptain: { name: '발해군의 장수', type: 'spear', troops: 1080, attack: 90, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  dayaoshinu: { name: '대약사노', type: 'infantry', troops: 1070, attack: 87, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xiaotabuye: { name: '소달불야', type: 'cavalry', troops: 1090, attack: 90, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiaosixian: { name: '소사선', type: 'cavalry', troops: 1050, attack: 78, defense: 78, intellect: 54, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cuigongyi: { name: '최공의', type: 'infantry', troops: 1070, attack: 89, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xingying: { name: '형영', type: 'archer', troops: 1050, attack: 88, defense: 82, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yelufoliu: { name: '야율불류', type: 'spear', troops: 1060, attack: 88, defense: 86, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  xiaodiliLiao: { name: '소적리', type: 'cavalry', troops: 1080, attack: 87, defense: 85, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yelueliduo: { name: '야율알리타', type: 'cavalry', troops: 1110, attack: 90, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiaoyixue: { name: '소을설', type: 'horsearcher', troops: 1080, attack: 89, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangnu: { name: '야율장노', type: 'cavalry', troops: 1100, attack: 92, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiefoliu: { name: '소사불류', type: 'spear', troops: 1070, attack: 88, defense: 88, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yeluning: { name: '야율녕', type: 'spear', troops: 1090, attack: 88, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hlCaptain: { name: '황룡부의 활 대장', type: 'archer', troops: 1050, attack: 90, defense: 84, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tianzuodi: { name: '천조제', type: 'horsearcher', troops: 1100, attack: 86, defense: 85, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiaotemo: { name: '소특말', type: 'cavalry', troops: 1120, attack: 92, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiaochala: { name: '소찰랄', type: 'cavalry', troops: 1100, attack: 91, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hudugu: { name: '소호도고', type: 'horsearcher', troops: 1080, attack: 89, defense: 84, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  linhuangRelief: { name: '상경 구원군의 대장', type: 'cavalry', troops: 1110, attack: 92, defense: 86, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liushouTabuye: { name: '상경유수 달불야', type: 'infantry', troops: 1110, attack: 89, defense: 91, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xiaogan: { name: '소간', type: 'cavalry', troops: 1130, attack: 94, defense: 88, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gateCaptain: { name: '거용관의 수문장', type: 'spear', troops: 1090, attack: 89, defense: 92, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gaoliu: { name: '고륙', type: 'infantry', troops: 1060, attack: 86, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 양소 편. 능력치와 병과는 게임용 각색이다
  yangsu: { name: '양소', type: 'cavalry', troops: 1150, attack: 94, defense: 88, intellect: 97, tactics: { fire: 2, confuse: 2 }, growth: { troops: 50, attack: 4, defense: 3, intellect: 2 } },
  // 북주와 수나라. 종군 의원과 오아함의 키잡이, 아버지의 옛 부하는 지은 사람이다
  fatherVeteran: { name: '아버지의 옛 부하', type: 'spear', troops: 1070, attack: 87, defense: 88, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yuwenxian: { name: '우문헌', type: 'spear', troops: 1110, attack: 92, defense: 90, intellect: 90, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liangshiyan: { name: '양사언', type: 'infantry', troops: 1110, attack: 90, defense: 92, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuwenxinZhou: { name: '우문흔', type: 'cavalry', troops: 1090, attack: 92, defense: 85, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  duanwenzhen: { name: '단문진', type: 'cavalry', troops: 1080, attack: 91, defense: 85, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangguiZhou: { name: '왕궤', type: 'infantry', troops: 1100, attack: 89, defense: 89, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  weixiaokuan: { name: '위효관', type: 'strategist', troops: 880, attack: 66, defense: 84, intellect: 97, tactics: { confuse: 4 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  yangyue: { name: '양약', type: 'strategist', troops: 850, attack: 54, defense: 78, intellect: 94, tactics: { heal: 1, confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  junyiSui: { name: '종군 의원', type: 'healer', troops: 850, attack: 52, defense: 78, intellect: 91, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  liurenen: { name: '유인은', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangchangxi: { name: '왕장습', type: 'infantry', troops: 1090, attack: 90, defense: 87, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lianSui: { name: '이안', type: 'infantry', troops: 1080, attack: 88, defense: 87, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  badan: { name: '파단의 활잡이', type: 'archer', troops: 1060, attack: 91, defense: 82, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  wuyaPilot: { name: '오아함의 키잡이', type: 'strategist', troops: 860, attack: 58, defense: 82, intellect: 90, tactics: { fire: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  shiwansui: { name: '사만세', type: 'cavalry', troops: 1140, attack: 97, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maitiezhang: { name: '맥철장', type: 'infantry', troops: 1100, attack: 94, defense: 85, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  laihuer: { name: '내호아', type: 'infantry', troops: 1110, attack: 93, defense: 88, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  duyanSui: { name: '두언', type: 'spear', troops: 1080, attack: 90, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  huangfuji: { name: '황보적', type: 'spear', troops: 1060, attack: 84, defense: 89, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  fengdeyi: { name: '봉덕이', type: 'strategist', troops: 860, attack: 56, defense: 80, intellect: 95, tactics: { heal: 1, confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  yangxuangan: { name: '양현감', type: 'cavalry', troops: 1130, attack: 94, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhouluohou: { name: '주라후', type: 'cavalry', troops: 1120, attack: 93, defense: 87, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  licheSui: { name: '이철', type: 'cavalry', troops: 1100, attack: 90, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liangmo: { name: '양묵', type: 'cavalry', troops: 1120, attack: 95, defense: 85, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangsunsheng: { name: '장손성', type: 'horsearcher', troops: 1110, attack: 95, defense: 84, intellect: 94, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qimin: { name: '계민가한', type: 'horsearcher', troops: 1070, attack: 87, defense: 82, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangxutuo: { name: '장수타', type: 'spear', troops: 1120, attack: 94, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 북제
  heyinCaptain: { name: '하음성의 대장', type: 'infantry', troops: 1070, attack: 87, defense: 88, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuxianggui: { name: '위상귀', type: 'spear', troops: 1090, attack: 88, defense: 89, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gaoanahong: { name: '고아나굉', type: 'cavalry', troops: 1080, attack: 86, defense: 84, intellect: 60, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaowei: { name: '북제 후주', type: 'cavalry', troops: 1080, attack: 84, defense: 86, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  luonvCaptain: { name: '낙녀채의 대장', type: 'infantry', troops: 1080, attack: 89, defense: 89, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gaoyanzong: { name: '고연종', type: 'cavalry', troops: 1130, attack: 94, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  moduolou: { name: '막다루경현', type: 'spear', troops: 1090, attack: 90, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  murongsanzang: { name: '모용삼장', type: 'infantry', troops: 1110, attack: 91, defense: 91, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 남쪽의 진나라
  wumingche: { name: '오명철', type: 'infantry', troops: 1100, attack: 88, defense: 89, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xiaomohe: { name: '소마하', type: 'cavalry', troops: 1140, attack: 97, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fanyiChen: { name: '번의', type: 'spear', troops: 1090, attack: 89, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  xuyiCaptain: { name: '우이성의 대장', type: 'infantry', troops: 1070, attack: 87, defense: 88, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhongliCaptain: { name: '종리성의 대장', type: 'spear', troops: 1080, attack: 88, defense: 89, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  qixin: { name: '척흔', type: 'infantry', troops: 1090, attack: 89, defense: 88, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  luzhongsu: { name: '여중숙', type: 'spear', troops: 1110, attack: 92, defense: 90, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  jingmenCaptain: { name: '연주의 뱃머리', type: 'archer', troops: 1060, attack: 90, defense: 83, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 울지형 편
  yuwenzhou: { name: '우문주', type: 'cavalry', troops: 1100, attack: 90, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 강남의 봉기군
  zhumowen: { name: '주막문', type: 'infantry', troops: 1080, attack: 88, defense: 86, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gushixing: { name: '고세흥', type: 'spear', troops: 1090, attack: 89, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  baoqian: { name: '포천', type: 'cavalry', troops: 1080, attack: 91, defense: 85, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yelve: { name: '엽략', type: 'infantry', troops: 1080, attack: 89, defense: 87, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shenxuankuai: { name: '심현쾌', type: 'spear', troops: 1090, attack: 90, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  lumengsun: { name: '육맹손', type: 'infantry', troops: 1110, attack: 93, defense: 87, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shenxue: { name: '심설', type: 'infantry', troops: 1090, attack: 90, defense: 89, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shenneng: { name: '심능', type: 'archer', troops: 1070, attack: 91, defense: 84, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  gaozhihui: { name: '고지혜', type: 'infantry', troops: 1120, attack: 92, defense: 89, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  caidaoren: { name: '채도인', type: 'spear', troops: 1090, attack: 90, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wangwenjin: { name: '왕문진', type: 'infantry', troops: 1120, attack: 92, defense: 90, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shenxiaoche: { name: '심효철', type: 'spear', troops: 1110, attack: 92, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  linhaiChief: { name: '임해 산골의 우두머리', type: 'archer', troops: 1080, attack: 91, defense: 85, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  wangguoqing: { name: '왕국경', type: 'infantry', troops: 1120, attack: 91, defense: 89, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 돌궐
  datou: { name: '달두가한', type: 'horsearcher', troops: 1150, attack: 95, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  datouVan: { name: '달두의 앞장수', type: 'cavalry', troops: 1110, attack: 93, defense: 85, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  awusili: { name: '아물사력', type: 'horsearcher', troops: 1120, attack: 94, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  turkRear: { name: '뒤를 지키는 돌궐 장수', type: 'cavalry', troops: 1100, attack: 92, defense: 86, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  turkRaider: { name: '다시 온 돌궐 장수', type: 'horsearcher', troops: 1110, attack: 94, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 한왕 군
  hedangui: { name: '흘단귀', type: 'cavalry', troops: 1110, attack: 91, defense: 87, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangdanHan: { name: '왕담', type: 'infantry', troops: 1100, attack: 89, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  zhaozikai: { name: '조자개', type: 'spear', troops: 1130, attack: 91, defense: 91, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gaobiCaptain: { name: '고벽의 목책장', type: 'infantry', troops: 1090, attack: 90, defense: 90, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  wangshizong: { name: '왕세종', type: 'infantry', troops: 1090, attack: 90, defense: 87, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yangliang: { name: '한왕 양량', type: 'cavalry', troops: 1130, attack: 88, defense: 90, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 야율휴가 편. 능력치와 병과는 게임용 각색이다
  xiuge: { name: '야율휴가', type: 'cavalry', troops: 1160, attack: 95, defense: 89, intellect: 96, tactics: { confuse: 3 }, growth: { troops: 50, attack: 4, defense: 3, intellect: 2 } },
  // 요나라. 연경의 약손과 수레꾼, 나무꾼, 재생례의 무당은 지은 사람이다
  xiaoganBei: { name: '재상 소간', type: 'cavalry', troops: 1090, attack: 89, defense: 87, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yelvxianshi: { name: '야율현적', type: 'strategist', troops: 870, attack: 62, defense: 80, intellect: 94, tactics: { heal: 1, confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  xiezhen: { name: '야율사진', type: 'horsearcher', troops: 1130, attack: 93, defense: 87, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  handerang: { name: '한덕양', type: 'strategist', troops: 880, attack: 64, defense: 84, intellect: 96, tactics: { heal: 1, confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  yelvsha: { name: '야율사', type: 'cavalry', troops: 1110, attack: 90, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xiaotaogu: { name: '소토고', type: 'cavalry', troops: 1100, attack: 90, defense: 85, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yelvxidi: { name: '야율해저', type: 'horsearcher', troops: 1100, attack: 91, defense: 85, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yelvmozhi: { name: '야율말지', type: 'infantry', troops: 1100, attack: 88, defense: 91, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yelvxuegu: { name: '야율학고', type: 'spear', troops: 1100, attack: 89, defense: 92, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yelvshanbu: { name: '야율선보', type: 'cavalry', troops: 1080, attack: 87, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chouning: { name: '해왕 주녕', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  punuling: { name: '소포노녕', type: 'horsearcher', troops: 1100, attack: 91, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  puling: { name: '야율포령', type: 'cavalry', troops: 1090, attack: 89, defense: 86, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pode: { name: '야율파덕', type: 'cavalry', troops: 1110, attack: 92, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  talin: { name: '소달름', type: 'horsearcher', troops: 1120, attack: 93, defense: 86, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sosonnyeong: { name: '소손녕', type: 'cavalry', troops: 1100, attack: 90, defense: 86, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaobaXg: { name: '휴가의 아들 고팔', type: 'cavalry', troops: 1080, attack: 89, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaoshiXg: { name: '휴가의 아들 고십', type: 'horsearcher', troops: 1070, attack: 88, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cartDriver: { name: '양털 수레꾼', type: 'spear', troops: 1070, attack: 86, defense: 88, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  woodcutterYan: { name: '연경의 나무꾼', type: 'archer', troops: 1060, attack: 90, defense: 82, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yanjingHealer: { name: '연경의 약손', type: 'healer', troops: 850, attack: 52, defense: 77, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  shamanLiao: { name: '재생례의 무당', type: 'healer', troops: 850, attack: 52, defense: 78, intellect: 90, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 오고부
  wuguRaider: { name: '유림욕의 오고 장수', type: 'horsearcher', troops: 1090, attack: 90, defense: 84, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wuguChief: { name: '오고의 추장', type: 'cavalry', troops: 1120, attack: 91, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 송나라
  mengxuanzhe: { name: '맹현철', type: 'infantry', troops: 1090, attack: 87, defense: 88, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  liuyuSong: { name: '유우', type: 'spear', troops: 1100, attack: 89, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  songTaizong: { name: '송 태종', type: 'strategist', troops: 900, attack: 68, defense: 84, intellect: 92, tactics: { fire: 2, confuse: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  cuihanSong: { name: '최한', type: 'cavalry', troops: 1120, attack: 92, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fuqianSong: { name: '부잠', type: 'infantry', troops: 1100, attack: 87, defense: 89, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kongshouzheng: { name: '공수정', type: 'cavalry', troops: 1110, attack: 92, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liutinghan: { name: '유정한', type: 'infantry', troops: 1120, attack: 91, defense: 91, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dinghan: { name: '정한', type: 'spear', troops: 1090, attack: 91, defense: 87, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zhaoyanjin: { name: '조연진', type: 'strategist', troops: 880, attack: 66, defense: 84, intellect: 95, tactics: { confuse: 4 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  lihanqiong: { name: '이한경', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lijilong: { name: '이계륭', type: 'cavalry', troops: 1130, attack: 93, defense: 89, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangshiSong: { name: '와교관의 장사', type: 'infantry', troops: 1110, attack: 90, defense: 90, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuanjizhong: { name: '원계충', type: 'infantry', troops: 1110, attack: 90, defense: 90, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jingsiSong: { name: '형사', type: 'spear', troops: 1130, attack: 94, defense: 90, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  cuiyanjin: { name: '최언진', type: 'cavalry', troops: 1110, attack: 90, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mozhouRelief: { name: '다시 온 관남의 장수', type: 'horsearcher', troops: 1090, attack: 89, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wallCaptain: { name: '성 쌓는 감독', type: 'archer', troops: 1080, attack: 88, defense: 89, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  strayCaptain: { name: '외딴 진영의 대장', type: 'infantry', troops: 1070, attack: 87, defense: 88, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  grainCaptain: { name: '식량 나르는 대장', type: 'spear', troops: 1080, attack: 87, defense: 89, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mixinSong: { name: '미신', type: 'archer', troops: 1140, attack: 95, defense: 88, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  dujuangui: { name: '두언규', type: 'infantry', troops: 1100, attack: 89, defense: 88, intellect: 62, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lubinSong: { name: '노빈', type: 'spear', troops: 1100, attack: 88, defense: 91, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  caobinSong: { name: '조빈', type: 'strategist', troops: 910, attack: 70, defense: 88, intellect: 94, tactics: { heal: 1, fire: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  lijixuan: { name: '이계선', type: 'cavalry', troops: 1110, attack: 94, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  guoshouwen: { name: '곽수문', type: 'spear', troops: 1110, attack: 91, defense: 91, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  wangduCaptain: { name: '망도의 대장', type: 'archer', troops: 1080, attack: 89, defense: 88, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  lijingyuan: { name: '이경원', type: 'cavalry', troops: 1110, attack: 91, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liutingrang: { name: '유정양', type: 'infantry', troops: 1130, attack: 90, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yangchongjin: { name: '양중진', type: 'spear', troops: 1120, attack: 93, defense: 90, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sangzanSong: { name: '상찬', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yizhouCommander: { name: '역주의 지휘사', type: 'cavalry', troops: 1090, attack: 90, defense: 87, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lixingSong: { name: '정주의 이흥', type: 'infantry', troops: 1100, attack: 90, defense: 90, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jingsaiRider: { name: '정새군 기병대장', type: 'cavalry', troops: 1130, attack: 95, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  summerCommander: { name: '장마에 온 대장', type: 'infantry', troops: 1110, attack: 89, defense: 90, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  taizhouCaptain: { name: '태주의 대장', type: 'archer', troops: 1100, attack: 90, defense: 88, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  yinjilun: { name: '윤계륜', type: 'infantry', troops: 1150, attack: 95, defense: 91, intellect: 88, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fantingzhao: { name: '범정소', type: 'horsearcher', troops: 1120, attack: 93, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 수레나 편. 능력치와 병과는 게임용 각색이다
  surena: { name: '수레나', type: 'horsearcher', troops: 1160, attack: 95, defense: 87, intellect: 97, tactics: { confuse: 3 }, growth: { troops: 50, attack: 4, defense: 3, intellect: 2 } },
  // 파르티아. 수레나 집안의 사람들과 철갑기병 대장은 지은 사람이다
  sillaces: { name: '실라케스', type: 'cavalry', troops: 1100, attack: 90, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pomaxathres: { name: '포막사트레스', type: 'cavalry', troops: 1120, attack: 94, defense: 86, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  vagises: { name: '바기세스', type: 'strategist', troops: 860, attack: 58, defense: 80, intellect: 95, tactics: { confuse: 4 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  cataphractSu: { name: '철갑기병 대장', type: 'cavalry', troops: 1130, attack: 92, defense: 93, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cousinSu: { name: '수레나의 사촌', type: 'horsearcher', troops: 1090, attack: 91, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  camelKeeperSu: { name: '낙타 몰이꾼', type: 'archer', troops: 1060, attack: 88, defense: 83, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  drummerSu: { name: '큰북 치는 사람', type: 'strategist', troops: 880, attack: 62, defense: 82, intellect: 90, tactics: { heal: 1, confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  grandDrummer: { name: '말지기 우두머리', type: 'spear', troops: 1070, attack: 86, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  bowyerSu: { name: '활 짓는 장인', type: 'archer', troops: 1080, attack: 92, defense: 82, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  healerSu: { name: '수렌 집안의 의원', type: 'healer', troops: 850, attack: 52, defense: 78, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 오스로에네와 아랍. 이름은 디오의 『로마사』에 나온다
  abgarOs: { name: '압가르', type: 'horsearcher', troops: 1100, attack: 90, defense: 84, intellect: 93, tactics: { confuse: 2 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  alchaudonius: { name: '알카우도니오스', type: 'cavalry', troops: 1080, attack: 89, defense: 84, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 미트리다테스의 군대
  exileRider: { name: '돌아온 기병대장', type: 'horsearcher', troops: 1090, attack: 89, defense: 84, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wallGreek: { name: '성벽대장', type: 'spear', troops: 1100, attack: 88, defense: 92, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gateGreek: { name: '성문대장', type: 'infantry', troops: 1110, attack: 90, defense: 91, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  archerGreek: { name: '시민 궁수대장', type: 'archer', troops: 1080, attack: 90, defense: 84, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 로마. 이름이 전하지 않는 대장들은 지은 사람이다
  garrisonRoman: { name: '겨울 수비대의 대장', type: 'infantry', troops: 1110, attack: 90, defense: 91, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gateRoman: { name: '성문 백인대장', type: 'spear', troops: 1100, attack: 89, defense: 91, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  scoutRoman: { name: '척후대의 대장', type: 'cavalry', troops: 1090, attack: 90, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  frontCenturion: { name: '앞줄 백인대장', type: 'infantry', troops: 1120, attack: 92, defense: 92, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lightRoman: { name: '투창병 대장', type: 'archer', troops: 1090, attack: 91, defense: 84, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  rustius: { name: '루스티우스', type: 'infantry', troops: 1090, attack: 88, defense: 88, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  crassus: { name: '크라수스', type: 'strategist', troops: 910, attack: 64, defense: 86, intellect: 80, tactics: { heal: 1, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  cassius: { name: '카시우스', type: 'cavalry', troops: 1110, attack: 91, defense: 88, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  censorinus: { name: '켄소리누스', type: 'cavalry', troops: 1100, attack: 89, defense: 87, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  megabacchus: { name: '메가바쿠스', type: 'cavalry', troops: 1120, attack: 94, defense: 87, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaulRider: { name: '갈리아 기병대장', type: 'cavalry', troops: 1130, attack: 94, defense: 85, intellect: 64, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  archerRoman: { name: '로마 궁수대장', type: 'archer', troops: 1090, attack: 90, defense: 84, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  octaviusLeg: { name: '부관 옥타비우스', type: 'infantry', troops: 1140, attack: 93, defense: 92, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  petronius: { name: '페트로니우스', type: 'cavalry', troops: 1100, attack: 90, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  paccianus: { name: '파키아누스', type: 'infantry', troops: 1090, attack: 87, defense: 89, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  roscius: { name: '로스키우스 형제', type: 'spear', troops: 1100, attack: 89, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  vargunteius: { name: '바르군테이우스', type: 'infantry', troops: 1130, attack: 93, defense: 91, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lictorSu: { name: '릭토르', type: 'spear', troops: 1090, attack: 89, defense: 90, intellect: 62, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 아부 무슬림 편. 능력치와 병과는 게임용 각색이다
  abumuslim: { name: '아부 무슬림', type: 'strategist', troops: 910, attack: 64, defense: 84, intellect: 98, tactics: { heal: 1, confuse: 3 }, growth: { troops: 40, attack: 2, defense: 3, intellect: 4 } },
  // 아바스 운동의 사람들. 봉화지기와 북 치는 사람, 의원은 지은 사람이다
  malikAm: { name: '말리크 이븐 알하이삼', type: 'infantry', troops: 1130, attack: 93, defense: 90, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sulaymanAm: { name: '술라이만 이븐 카시르', type: 'strategist', troops: 860, attack: 58, defense: 78, intellect: 92, tactics: { confuse: 2, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  qasimAm: { name: '카심 이븐 무자시', type: 'spear', troops: 1100, attack: 88, defense: 90, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  lahizAm: { name: '라히즈 이븐 쿠라이즈', type: 'cavalry', troops: 1090, attack: 90, defense: 84, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  shiblAm: { name: '시블 이븐 타흐만', type: 'infantry', troops: 1110, attack: 92, defense: 87, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  asidAm: { name: '아시드 이븐 압달라', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abuIshaqAm: { name: '아부 이샤크', type: 'spear', troops: 1100, attack: 89, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kamilAm: { name: '카밀 이븐 무자파르', type: 'strategist', troops: 850, attack: 54, defense: 78, intellect: 93, tactics: { confuse: 2, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  muhrizAm: { name: '무흐리즈 이븐 이브라힘', type: 'spear', troops: 1120, attack: 90, defense: 91, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  taiAm: { name: '압달라 앗타이', type: 'infantry', troops: 1110, attack: 94, defense: 86, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  abuDawudAm: { name: '아부 다우드', type: 'cavalry', troops: 1120, attack: 92, defense: 88, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nizakAm: { name: '니자크', type: 'cavalry', troops: 1110, attack: 93, defense: 87, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hasanAm: { name: '하산 이븐 카흐타바', type: 'infantry', troops: 1130, attack: 93, defense: 91, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  humaydAm: { name: '하미드 이븐 카흐타바', type: 'cavalry', troops: 1130, attack: 95, defense: 86, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  khazimAm: { name: '하짐 이븐 후자이마', type: 'spear', troops: 1140, attack: 94, defense: 92, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  beaconAm: { name: '시카단즈의 봉화지기', type: 'archer', troops: 1060, attack: 88, defense: 82, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  drummerAm: { name: '밤북 치는 사람', type: 'strategist', troops: 870, attack: 60, defense: 82, intellect: 89, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  healerAm: { name: '참호의 의원', type: 'healer', troops: 850, attack: 52, defense: 78, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  // 메르브의 예멘계 아랍 사람
  aliKirmani: { name: '알리 이븐 알키르마니', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 호라산 총독 나스르의 사람들. 성문대장은 지은 사람이다
  nasrAm: { name: '나스르 이븐 사이야르', type: 'strategist', troops: 900, attack: 62, defense: 82, intellect: 94, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  yazidAm: { name: '해방민 야지드', type: 'cavalry', troops: 1090, attack: 89, defense: 85, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dhayyalAm: { name: '아부 알다이얄', type: 'cavalry', troops: 1090, attack: 90, defense: 84, intellect: 62, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maymunAm: { name: '왼손잡이 마이문', type: 'archer', troops: 1080, attack: 91, defense: 82, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  salmAm: { name: '살름 이븐 아흐와즈', type: 'infantry', troops: 1120, attack: 92, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aqilAm: { name: '아킬 이븐 마킬', type: 'cavalry', troops: 1100, attack: 90, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gateMervAm: { name: '메르브의 성문대장', type: 'spear', troops: 1100, attack: 88, defense: 92, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hakamAm: { name: '하캄 이븐 누마일라', type: 'cavalry', troops: 1100, attack: 91, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tamimAm: { name: '타밈 이븐 나스르', type: 'horsearcher', troops: 1090, attack: 92, defense: 84, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 강 건너의 사람들. 지야드 말고는 지은 사람이다
  dihqanAm: { name: '소그드의 디흐칸', type: 'horsearcher', troops: 1100, attack: 91, defense: 85, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gateSogdAm: { name: '소그드의 성문대장', type: 'spear', troops: 1100, attack: 88, defense: 92, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ziyadAm: { name: '지야드 이븐 살리흐', type: 'infantry', troops: 1130, attack: 93, defense: 90, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ferryAm: { name: '지야드의 나루대장', type: 'archer', troops: 1080, attack: 91, defense: 83, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 압달라 이븐 알리의 시리아군. 수비대장과 궁수대장은 지은 사람이다
  abdallahAm: { name: '압달라 이븐 알리', type: 'cavalry', troops: 1140, attack: 93, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  samadAm: { name: '압드 앗사마드', type: 'cavalry', troops: 1130, attack: 95, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bakkarAm: { name: '바카르 이븐 무슬림', type: 'cavalry', troops: 1120, attack: 93, defense: 88, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  habibAm: { name: '하비브 이븐 수와이드', type: 'infantry', troops: 1120, attack: 92, defense: 90, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  suraqaAm: { name: '이븐 수라카', type: 'strategist', troops: 880, attack: 60, defense: 80, intellect: 92, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  hayyashAm: { name: '하이야시 이븐 하비브', type: 'infantry', troops: 1110, attack: 92, defense: 88, intellect: 64, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  campSyAm: { name: '빈 진영의 수비대장', type: 'spear', troops: 1100, attack: 88, defense: 92, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  archerSyAm: { name: '시리아의 궁수대장', type: 'archer', troops: 1090, attack: 92, defense: 83, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 크리슈나데바라야 편. 능력치와 병과는 게임용 각색이다
  krishnadevaraya: { name: '크리슈나데바라야', type: 'cavalry', troops: 1130, attack: 94, defense: 89, intellect: 92, tactics: { heal: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 2 } },
  // 비자야나가르의 사람들. 석공과 코끼리꾼, 의원은 지은 사람이다
  timmarasuVj: { name: '살루바 팀마라수', type: 'strategist', troops: 890, attack: 58, defense: 80, intellect: 98, tactics: { confuse: 3, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  ramalingaVj: { name: '페마사니 라말링가', type: 'infantry', troops: 1130, attack: 95, defense: 89, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kamaVj: { name: '카마 나야카', type: 'spear', troops: 1130, attack: 91, defense: 93, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ayyamarasuVj: { name: '아야마라수', type: 'cavalry', troops: 1100, attack: 91, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  timmapaVj: { name: '팀마파 나야카', type: 'archer', troops: 1090, attack: 92, defense: 83, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  adapaVj: { name: '아다파 나야카', type: 'cavalry', troops: 1120, attack: 93, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  trimbakaVj: { name: '트림바카 나야카', type: 'infantry', troops: 1110, attack: 90, defense: 90, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kondamarasuVj: { name: '라야삼 콘다마라수', type: 'spear', troops: 1110, attack: 89, defense: 91, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gopaVj: { name: '나딘들라 고파', type: 'strategist', troops: 860, attack: 56, defense: 80, intellect: 93, tactics: { confuse: 2, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  kumaraVj: { name: '쿠마라 비라야', type: 'elephant', troops: 1220, attack: 92, defense: 88, intellect: 76, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  peddanaVj: { name: '알라사니 페다나', type: 'strategist', troops: 850, attack: 54, defense: 78, intellect: 94, tactics: { confuse: 2, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  waterVj: { name: '물주머니 대장', type: 'healer', troops: 880, attack: 56, defense: 80, intellect: 86, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  herbVj: { name: '약초 의원', type: 'healer', troops: 850, attack: 52, defense: 78, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  mahoutVj: { name: '왕의 코끼리꾼', type: 'elephant', troops: 1200, attack: 90, defense: 87, intellect: 66, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  stonecutterVj: { name: '바위 깨는 석공', type: 'infantry', troops: 1120, attack: 91, defense: 91, intellect: 68, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 포르투갈 사람
  figueiredoVj: { name: '피게이레두', type: 'musket', troops: 1080, attack: 94, defense: 82, intellect: 84, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 우마투르와 카투이르. 우마투르의 강가 라자 말고는 지은 이름이다
  gangaVj: { name: '강가 라자', type: 'infantry', troops: 1120, attack: 91, defense: 90, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gateUmVj: { name: '섬 요새의 문지기', type: 'spear', troops: 1090, attack: 88, defense: 91, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  catuirVj: { name: '카투이르의 영주', type: 'cavalry', troops: 1120, attack: 92, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  moatVj: { name: '해자를 지키는 대장', type: 'spear', troops: 1110, attack: 89, defense: 92, intellect: 68, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 가자파티의 사람들. 탑지기와 고갯길의 대장은 지은 사람이다
  prataparudraVj: { name: '프라타파루드라', type: 'elephant', troops: 1230, attack: 91, defense: 88, intellect: 82, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  raghavaVj: { name: '라가바라야', type: 'spear', troops: 1120, attack: 90, defense: 92, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  towerUdVj: { name: '산성의 탑지기', type: 'archer', troops: 1080, attack: 91, defense: 83, intellect: 68, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  kasavaVj: { name: '카사바 파트라', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  virabhadraVj: { name: '비라바드라', type: 'infantry', troops: 1130, attack: 96, defense: 89, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  narahariVj: { name: '나라하리 파트라', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  uddandaVj: { name: '우단다 칸', type: 'archer', troops: 1080, attack: 92, defense: 83, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  praharesvaraVj: { name: '프라하레슈바라', type: 'infantry', troops: 1130, attack: 92, defense: 91, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bodajannaVj: { name: '보다잔나', type: 'elephant', troops: 1210, attack: 91, defense: 88, intellect: 66, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  bijiliVj: { name: '비질리 칸', type: 'archer', troops: 1080, attack: 92, defense: 83, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  chitapVj: { name: '시타프 칸', type: 'archer', troops: 1100, attack: 93, defense: 85, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  passVj: { name: '고갯길의 궁수대장', type: 'archer', troops: 1080, attack: 92, defense: 83, intellect: 70, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 비자푸르와 세 술탄의 사람들. 이름이 전하지 않는 대장들은 지은 이름으로 불렀다
  tentKhanVj: { name: '세 술탄의 선봉장', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  venkojiVj: { name: '벤코지', type: 'strategist', troops: 860, attack: 56, defense: 78, intellect: 91, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  trabucoVj: { name: '투석기 대장', type: 'cannon', troops: 1060, attack: 92, defense: 82, intellect: 72, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  gateRaVj: { name: '라이추르 문지기', type: 'spear', troops: 1120, attack: 90, defense: 93, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gunnerBjVj: { name: '참호의 포병대장', type: 'cannon', troops: 1080, attack: 94, defense: 83, intellect: 76, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  asadVj: { name: '아사드 칸', type: 'cavalry', troops: 1120, attack: 91, defense: 89, intellect: 93, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sallyVj: { name: '강가의 기병대장', type: 'cavalry', troops: 1100, attack: 91, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  salabatVj: { name: '살라바트 칸', type: 'cavalry', troops: 1160, attack: 98, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  renegadeVj: { name: '돌아선 포르투갈인', type: 'musket', troops: 1090, attack: 94, defense: 84, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  raichurCapVj: { name: '라이추르의 성주', type: 'spear', troops: 1130, attack: 91, defense: 93, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  citadelVj: { name: '안쪽 성의 대장', type: 'infantry', troops: 1120, attack: 91, defense: 91, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gulbargaVj: { name: '굴바르가의 성주', type: 'infantry', troops: 1130, attack: 92, defense: 92, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gulgunVj: { name: '굴바르가의 포수장', type: 'cannon', troops: 1080, attack: 93, defense: 83, intellect: 70, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  // 이츠코아틀 편. 능력치와 병과는 게임용 각색이다
  itzcoatl: { name: '이츠코아틀', type: 'infantry', troops: 1130, attack: 94, defense: 90, intellect: 91, tactics: { heal: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 2 } },
  // 멕시카와 함께 싸운 사람들. 신을 업는 사제와 약초 의원, 젊은이의 집 스승은 지은 사람이다
  tlacaelelIz: { name: '틀라카엘렐', type: 'infantry', troops: 1120, attack: 93, defense: 87, intellect: 96, tactics: { confuse: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  moctezumaIz: { name: '모테쿠소마 일우이카미나', type: 'archer', troops: 1100, attack: 94, defense: 85, intellect: 88, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  tlacahuepanIz: { name: '틀라카우에판', type: 'infantry', troops: 1120, attack: 94, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cuatlecoatlIz: { name: '쿠아틀레코아틀', type: 'spear', troops: 1120, attack: 91, defense: 92, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  epcoatlIz: { name: '에프코아틀', type: 'infantry', troops: 1100, attack: 90, defense: 89, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tlatolzacaIz: { name: '틀라톨사카', type: 'archer', troops: 1080, attack: 91, defense: 83, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  totopillaIz: { name: '토토필라친', type: 'archer', troops: 1080, attack: 92, defense: 83, intellect: 78, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  telpochIz: { name: '텔포치', type: 'infantry', troops: 1100, attack: 91, defense: 87, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cuauhtlatoaIz: { name: '콰우틀라토아친', type: 'spear', troops: 1120, attack: 91, defense: 91, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  cuitlahuacIz: { name: '쿠이틀라우악친', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  godBearerIz: { name: '신을 업는 사제', type: 'healer', troops: 880, attack: 56, defense: 80, intellect: 88, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  herbIz: { name: '선인장 의원', type: 'healer', troops: 850, attack: 52, defense: 78, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  schoolIz: { name: '젊은이의 집 스승', type: 'strategist', troops: 860, attack: 58, defense: 80, intellect: 92, tactics: { confuse: 3, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 텟스코코와 틀라코판, 산 너머에서 온 사람들
  nezahualIz: { name: '네사우알코요틀', type: 'infantry', troops: 1130, attack: 94, defense: 88, intellect: 96, tactics: { heal: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  temayahuaIz: { name: '테마야우아친', type: 'infantry', troops: 1120, attack: 93, defense: 89, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  xayacamachIz: { name: '샤야카마찬', type: 'archer', troops: 1090, attack: 92, defense: 84, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  totoquihuaIz: { name: '토토키우아친', type: 'spear', troops: 1110, attack: 90, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 테파넥 사람들. 막스틀라와 쿠에쿠엑스 말고는 이름이 전하지 않아 지은 이름으로 불렀다
  roadTepIz: { name: '둑길의 파수대장', type: 'spear', troops: 1090, attack: 88, defense: 90, intellect: 66, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  oarTepIz: { name: '뱃머리의 대장', type: 'infantry', troops: 1090, attack: 90, defense: 86, intellect: 66, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dikeTepIz: { name: '흙담의 대장', type: 'spear', troops: 1120, attack: 90, defense: 93, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  archTepIz: { name: '흙담 위의 궁수장', type: 'archer', troops: 1080, attack: 92, defense: 83, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  plumeTepIz: { name: '금빛 깃의 장수', type: 'infantry', troops: 1130, attack: 94, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  borderTepIz: { name: '경계 요새의 대장', type: 'spear', troops: 1120, attack: 91, defense: 93, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  maxtlaIz: { name: '막스틀라', type: 'infantry', troops: 1160, attack: 95, defense: 91, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  palaceTepIz: { name: '왕궁의 경비대장', type: 'spear', troops: 1120, attack: 92, defense: 93, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  templeTepIz: { name: '신전 계단의 사제', type: 'strategist', troops: 860, attack: 56, defense: 78, intellect: 91, tactics: { confuse: 2, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  snakeTenIz: { name: '뱀 담의 대장', type: 'infantry', troops: 1120, attack: 92, defense: 91, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tolTenIz: { name: '톨티틀란의 창잡이', type: 'spear', troops: 1110, attack: 91, defense: 90, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  cuecuexIz: { name: '쿠에쿠엑스', type: 'infantry', troops: 1140, attack: 97, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  towerCoyIz: { name: '코요아칸의 파수대장', type: 'archer', troops: 1090, attack: 93, defense: 84, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 네사우알코요틀에게 등을 돌린 아콜우아의 영주들
  iztlacauhIz: { name: '이스틀라카우친', type: 'infantry', troops: 1140, attack: 94, defense: 91, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  nonoalcaIz: { name: '노노우알카친', type: 'archer', troops: 1090, attack: 93, defense: 84, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  motoliniaIz: { name: '모톨리니아친', type: 'spear', troops: 1120, attack: 91, defense: 91, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 소치밀코 사람들. 두 영주 말고는 지은 사람이다
  yacaxaIz: { name: '야카샤포테쿠틀리', type: 'infantry', troops: 1140, attack: 94, defense: 90, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pachimalIz: { name: '파치말카틀테쿠틀리', type: 'spear', troops: 1140, attack: 92, defense: 94, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  flowerArchIz: { name: '꽃밭의 궁수장', type: 'archer', troops: 1090, attack: 93, defense: 84, intellect: 72, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  wallXoIz: { name: '담을 지키는 대장', type: 'spear', troops: 1120, attack: 91, defense: 93, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  omenXoIz: { name: '징조를 읽는 사제', type: 'strategist', troops: 870, attack: 56, defense: 79, intellect: 93, tactics: { confuse: 3 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 쿠이틀라우악 사람들. 영주 말고는 지은 사람이다
  xochitlOlinIz: { name: '소치틀롤린키', type: 'infantry', troops: 1150, attack: 95, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  boatCuiIz: { name: '호수의 뱃사람 대장', type: 'infantry', troops: 1120, attack: 93, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  snakeCuiIz: { name: '물뱀을 부르는 사제', type: 'strategist', troops: 880, attack: 57, defense: 80, intellect: 94, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 틀랄우이카 사람들. 이름은 게임을 위해 지었다
  cuauhnaIz: { name: '콰우나우악의 영주', type: 'infantry', troops: 1160, attack: 95, defense: 92, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ravineTlaIz: { name: '골짜기 다리의 대장', type: 'spear', troops: 1140, attack: 93, defense: 94, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  cottonTlaIz: { name: '목화밭의 궁수장', type: 'archer', troops: 1110, attack: 94, defense: 85, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 카를 5세 편. 능력치와 병과는 게임용 각색이다
  charles5: { name: '카를 5세', type: 'cavalry', troops: 1130, attack: 94, defense: 91, intellect: 92, tactics: { heal: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 2 } },
  // 황제와 함께 싸운 사람들. 몰타의 간호 기사와 깃발 기사, 헝가리 기병대장은 지은 사람이다
  albaC5: { name: '알바 공작', type: 'cavalry', troops: 1110, attack: 93, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  vastoC5: { name: '바스토 후작', type: 'musket', troops: 1080, attack: 92, defense: 84, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  luisC5: { name: '루이스 왕자', type: 'cavalry', troops: 1080, attack: 91, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  alarconC5: { name: '에르난도 데 알라르콘', type: 'spear', troops: 1110, attack: 89, defense: 93, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gonzagaC5: { name: '페란테 곤사가', type: 'cavalry', troops: 1090, attack: 92, defense: 86, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  quijadaC5: { name: '루이스 키하다', type: 'spear', troops: 1100, attack: 89, defense: 92, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  orgazC5: { name: '오르가스 백작', type: 'infantry', troops: 1090, attack: 91, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  doriaC5: { name: '안드레아 도리아', type: 'cannon', troops: 1050, attack: 93, defense: 82, intellect: 90, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  granvelleC5: { name: '그랑벨', type: 'strategist', troops: 860, attack: 56, defense: 80, intellect: 95, tactics: { confuse: 3, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  avilaC5: { name: '루이스 데 아빌라', type: 'strategist', troops: 870, attack: 58, defense: 80, intellect: 93, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  matthysC5: { name: '의사 마티스', type: 'healer', troops: 860, attack: 52, defense: 80, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  hospitalC5: { name: '몰타의 간호 기사', type: 'healer', troops: 900, attack: 58, defense: 84, intellect: 86, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  maltaC5: { name: '몰타의 깃발 기사', type: 'infantry', troops: 1120, attack: 93, defense: 90, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sandeC5: { name: '알바로 데 산데', type: 'musket', troops: 1080, attack: 93, defense: 85, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  colonnaC5: { name: '카밀로 콜론나', type: 'spear', troops: 1090, attack: 89, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  cortesC5: { name: '에르난 코르테스', type: 'infantry', troops: 1100, attack: 93, defense: 88, intellect: 90, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  egmontC5: { name: '에흐몬트 백작', type: 'cavalry', troops: 1090, attack: 93, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  reneC5: { name: '오라녜 공 르네', type: 'cavalry', troops: 1080, attack: 92, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  monsalvaC5: { name: '몬살바 대위', type: 'infantry', troops: 1080, attack: 93, defense: 86, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bravoC5: { name: '루이스 브라보', type: 'infantry', troops: 1080, attack: 94, defense: 84, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mauriceC5: { name: '모리츠 공작', type: 'cavalry', troops: 1100, attack: 93, defense: 87, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  maxC5: { name: '막시밀리안 대공', type: 'cavalry', troops: 1080, attack: 90, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  savoyC5: { name: '에마누엘레 필리베르토', type: 'cavalry', troops: 1090, attack: 92, defense: 87, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  marignanoC5: { name: '마리냐노 후작', type: 'cannon', troops: 1050, attack: 92, defense: 82, intellect: 84, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  burenC5: { name: '뷔런 백작', type: 'cavalry', troops: 1090, attack: 91, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aldanaC5: { name: '알다나 대위', type: 'musket', troops: 1070, attack: 92, defense: 84, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  ferdinandC5: { name: '페르디난트', type: 'cavalry', troops: 1090, attack: 90, defense: 89, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hussarC5: { name: '헝가리 기병대장', type: 'horsearcher', troops: 1050, attack: 91, defense: 82, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  navarreteC5: { name: '알폰소 데 나바레테', type: 'musket', troops: 1080, attack: 93, defense: 85, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  manriqueC5: { name: '후안 만리케', type: 'cannon', troops: 1050, attack: 93, defense: 82, intellect: 80, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  alcibiadesC5: { name: '알브레히트 알키비아데스', type: 'cavalry', troops: 1090, attack: 94, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 바르바로사의 사람들. 올리브 숲의 기병대장은 지은 사람이다
  groveC5: { name: '올리브 숲의 기병대장', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jaferC5: { name: '자페르', type: 'infantry', troops: 1100, attack: 91, defense: 88, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sinanC5: { name: '시난 레이스', type: 'infantry', troops: 1140, attack: 93, defense: 93, intellect: 88, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  cachidiabloC5: { name: '카치디아블로', type: 'infantry', troops: 1130, attack: 95, defense: 88, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  hayreddinC5: { name: '바르바로사 하이렛딘', type: 'infantry', troops: 1170, attack: 96, defense: 92, intellect: 92, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 알제를 지킨 사람들. 하산 아가 말고는 지은 사람이다
  hillC5: { name: '언덕의 기병대장', type: 'cavalry', troops: 1120, attack: 93, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hasanC5: { name: '하산 아가', type: 'cavalry', troops: 1160, attack: 95, defense: 92, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gateC5: { name: '성문의 대장', type: 'infantry', troops: 1130, attack: 93, defense: 90, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  riverC5: { name: '강가의 기병대장', type: 'cavalry', troops: 1140, attack: 94, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 클레베의 수비대. 포수장은 지은 사람이다
  vlattenC5: { name: '게르하르트 폰 플라텐', type: 'infantry', troops: 1170, attack: 94, defense: 95, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  powderC5: { name: '흙벽의 포수장', type: 'cannon', troops: 1080, attack: 94, defense: 84, intellect: 74, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  // 프랑스 사람들
  annebautC5: { name: '안보 원수', type: 'cavalry', troops: 1150, attack: 94, defense: 90, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dauphinC5: { name: '도팽 앙리', type: 'cavalry', troops: 1150, attack: 95, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lalandeC5: { name: '라 랑드', type: 'spear', troops: 1150, attack: 92, defense: 95, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sancerreC5: { name: '상세르 백작', type: 'infantry', troops: 1160, attack: 94, defense: 95, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  guiseC5: { name: '기즈 공작 프랑수아', type: 'cavalry', troops: 1190, attack: 97, defense: 94, intellect: 92, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  strozziC5: { name: '피에로 스트로치', type: 'musket', troops: 1130, attack: 96, defense: 87, intellect: 84, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  neversC5: { name: '느베르 공작', type: 'cavalry', troops: 1160, attack: 95, defense: 91, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 신교 동맹. 깃발 기병대장 둘과 후위대장, 강둑의 총대장은 지은 사람이다
  philipC5: { name: '헤센 방백 필리프', type: 'cavalry', troops: 1180, attack: 96, defense: 91, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yellowC5: { name: '노란 깃발의 기병대장', type: 'cavalry', troops: 1120, attack: 93, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  redC5: { name: '붉은 깃발의 기병대장', type: 'cavalry', troops: 1130, attack: 94, defense: 87, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  brunswickC5: { name: '알브레히트 폰 브라운슈바이크', type: 'cavalry', troops: 1170, attack: 96, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rearC5: { name: '골짜기의 후위대장', type: 'spear', troops: 1130, attack: 92, defense: 93, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  bankC5: { name: '강둑의 총대장', type: 'musket', troops: 1150, attack: 95, defense: 90, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  johnC5: { name: '요한 프리드리히', type: 'cavalry', troops: 1200, attack: 96, defense: 94, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ernestC5: { name: '에른스트 폰 브라운슈바이크', type: 'cavalry', troops: 1150, attack: 94, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 바이바르스 편. 능력치와 병과는 게임용 각색이다
  baibars: { name: '바이바르스', type: 'cavalry', troops: 1130, attack: 95, defense: 90, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 2 } },
  // 바이바르스와 함께 싸운 사람들. 바흐리의 약사와 병영의 서기는 지은 사람이다
  aktayBB: { name: '파리스 앗딘 악타이', type: 'cavalry', troops: 1110, attack: 94, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qalawunBB: { name: '칼라운', type: 'cavalry', troops: 1110, attack: 93, defense: 90, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sunqurBB: { name: '손코르 알아슈카르', type: 'horsearcher', troops: 1080, attack: 93, defense: 85, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baysariBB: { name: '바이사리', type: 'horsearcher', troops: 1070, attack: 92, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bektashBB: { name: '벡타시 알파크리', type: 'spear', troops: 1100, attack: 90, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  balabanBB: { name: '발라반 알라시디', type: 'infantry', troops: 1100, attack: 92, defense: 89, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aidekinBB: { name: '아이데킨 분두크다르', type: 'archer', troops: 1050, attack: 91, defense: 83, intellect: 80, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  medicBB: { name: '바흐리의 약사', type: 'healer', troops: 880, attack: 54, defense: 82, intellect: 86, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  sanjarBB: { name: '산자르 알할라비', type: 'spear', troops: 1090, attack: 90, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  clerkBB: { name: '병영의 서기', type: 'strategist', troops: 860, attack: 56, defense: 79, intellect: 92, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  taybarsBB: { name: '타이바르스 알와지리', type: 'cavalry', troops: 1080, attack: 91, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qutuzBB: { name: '쿠투즈', type: 'cavalry', troops: 1120, attack: 95, defense: 89, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  atabegBB: { name: '아타벡 악타이', type: 'strategist', troops: 870, attack: 60, defense: 82, intellect: 93, tactics: { confuse: 3, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  mansurBB: { name: '하마의 만수르', type: 'cavalry', troops: 1080, attack: 91, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bilikBB: { name: '빌리크 알하즈나다르', type: 'spear', troops: 1100, attack: 91, defense: 91, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  rumiBB: { name: '손코르 알루미', type: 'cavalry', troops: 1090, attack: 92, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aframBB: { name: '아이벡 알아프람', type: 'cannon', troops: 1060, attack: 92, defense: 83, intellect: 92, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  nafisBB: { name: '이븐 안나피스', type: 'healer', troops: 860, attack: 50, defense: 82, intellect: 97, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  hannaBB: { name: '바하 앗딘 이븐 한나', type: 'strategist', troops: 860, attack: 54, defense: 81, intellect: 95, tactics: { confuse: 2, heal: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  isaBB: { name: '이사 이븐 무한나', type: 'horsearcher', troops: 1070, attack: 92, defense: 84, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abdzahirBB: { name: '이븐 압드 앗자히르', type: 'strategist', troops: 860, attack: 55, defense: 80, intellect: 96, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  khadirBB: { name: '셰이크 카디르', type: 'strategist', troops: 870, attack: 60, defense: 80, intellect: 88, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  // 프랑스 십자군
  artoisBB: { name: '로베르 다르투아', type: 'cavalry', troops: 1150, attack: 96, defense: 88, intellect: 66, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sonnacBB: { name: '기욤 드 소냐크', type: 'cavalry', troops: 1120, attack: 93, defense: 91, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  longswordBB: { name: '윌리엄 롱제스페', type: 'cavalry', troops: 1120, attack: 94, defense: 90, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chatillonBB: { name: '고셰 드 샤티용', type: 'cavalry', troops: 1160, attack: 97, defense: 91, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 쿠투즈의 카이로군. 모래 언덕의 기병대장은 지은 사람이다
  sandBB: { name: '모래 언덕의 기병대장', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 일 칸국의 몽골군. 선봉장과 바이산의 대장, 강둑의 대장은 지은 사람이다
  baydaraBB: { name: '바이다라', type: 'horsearcher', troops: 1130, attack: 94, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kitbugaBB: { name: '키트부카', type: 'cavalry', troops: 1190, attack: 97, defense: 93, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  banyasBB: { name: '바니아스의 사이드', type: 'cavalry', troops: 1110, attack: 92, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  thunderBB: { name: '몽골 선봉장', type: 'horsearcher', troops: 1130, attack: 95, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ridgeBB: { name: '바이산 언덕의 대장', type: 'horsearcher', troops: 1160, attack: 96, defense: 90, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  darbayBB: { name: '다르바이', type: 'cavalry', troops: 1160, attack: 95, defense: 92, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bankBB: { name: '강둑의 대장', type: 'spear', troops: 1140, attack: 93, defense: 94, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tudaunBB: { name: '투다운', type: 'cavalry', troops: 1190, attack: 96, defense: 93, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tokuBB: { name: '투쿠', type: 'cavalry', troops: 1170, attack: 96, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  georgianBB: { name: '조지아의 용사', type: 'cavalry', troops: 1140, attack: 96, defense: 88, intellect: 70, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 아크레의 프랑크. 석궁대장과 두 성의 대장, 평야의 두 대장은 지은 사람이다
  sarginesBB: { name: '조프루아 드 사르진', type: 'cavalry', troops: 1160, attack: 95, defense: 93, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  orchardBB: { name: '과수원의 석궁대장', type: 'archer', troops: 1090, attack: 93, defense: 86, intellect: 74, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  caesareaBB: { name: '카이사레아의 성주', type: 'infantry', troops: 1170, attack: 93, defense: 95, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  greenBB: { name: '초록 성채의 석궁대장', type: 'archer', troops: 1100, attack: 94, defense: 88, intellect: 76, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  plainBB: { name: '아크레 평야의 기사대장', type: 'cavalry', troops: 1150, attack: 95, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  millBB: { name: '방앗간 탑의 수비대장', type: 'spear', troops: 1130, attack: 92, defense: 94, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  crezequeBB: { name: '로베르 드 크레제크', type: 'cavalry', troops: 1160, attack: 97, defense: 89, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  baldwinBB: { name: '보두앵 드 생조르주', type: 'cavalry', troops: 1130, attack: 94, defense: 89, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 구호기사단. 이름이 전하지 않아 지은 사람들이다
  arsufBB: { name: '아르수프의 성주', type: 'infantry', troops: 1180, attack: 94, defense: 95, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tunnelBB: { name: '땅굴의 기사', type: 'spear', troops: 1130, attack: 93, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  krakBB: { name: '크라크의 성주', type: 'infantry', troops: 1200, attack: 95, defense: 97, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  outerBB: { name: '바깥 성벽의 기사', type: 'spear', troops: 1140, attack: 93, defense: 94, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 성전기사단. 이름이 전하지 않아 지은 사람들이다
  safedBB: { name: '사파드의 지휘관', type: 'infantry', troops: 1190, attack: 94, defense: 96, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sallyBB: { name: '출격하는 성전기사', type: 'cavalry', troops: 1140, attack: 96, defense: 88, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  beaufortBB: { name: '보포르의 지휘관', type: 'infantry', troops: 1180, attack: 94, defense: 96, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  outworkBB: { name: '새 성의 성전기사', type: 'spear', troops: 1130, attack: 93, defense: 93, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 튜턴 기사단. 이름이 전하지 않아 지은 사람들이다
  montfortBB: { name: '몽포르의 성주', type: 'infantry', troops: 1190, attack: 95, defense: 96, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pigeonBB: { name: '비둘기를 날린 기사', type: 'archer', troops: 1110, attack: 94, defense: 88, intellect: 82, tactics: {}, growth: { troops: 45, attack: 3, defense: 2, intellect: 1 } },
  // 안티오키아
  manselBB: { name: '시몽 만셀', type: 'cavalry', troops: 1150, attack: 95, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  silpiusBB: { name: '산성벽의 수비대장', type: 'infantry', troops: 1170, attack: 94, defense: 95, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 킬리키아. 고갯길의 두 대장은 지은 사람이다
  gateLordBB: { name: '고갯길의 영주', type: 'cavalry', troops: 1180, attack: 96, defense: 93, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rockBB: { name: '바위 문의 대장', type: 'spear', troops: 1140, attack: 93, defense: 95, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 구스타브 아돌프 편. 능력치와 병과는 게임용 각색이다
  gustav: { name: '구스타브 아돌프', type: 'cavalry', troops: 1130, attack: 96, defense: 90, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 2 } },
  // 구스타브 아돌프와 함께 싸운 사람들. 달라르나의 농부와 젊은 포수, 야전 외과의는 지은 사람이다
  axelGA: { name: '악셀 옥센셰르나', type: 'strategist', troops: 860, attack: 56, defense: 82, intellect: 98, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  skytteGA: { name: '요한 쉬테', type: 'strategist', troops: 850, attack: 52, defense: 79, intellect: 95, tactics: { confuse: 2, heal: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  wrangelGA: { name: '헤르만 브랑겔', type: 'infantry', troops: 1110, attack: 92, defense: 92, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  larssonGA: { name: '토마스 라르손', type: 'cavalry', troops: 1070, attack: 91, defense: 85, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  medicGA: { name: '야전 외과의', type: 'healer', troops: 870, attack: 52, defense: 82, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  gyllenGA: { name: '칼 윌렌히엘름', type: 'spear', troops: 1080, attack: 90, defense: 90, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  dalaGA: { name: '달라르나의 농부', type: 'infantry', troops: 1100, attack: 91, defense: 89, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gunnerGA: { name: '젊은 포수', type: 'cannon', troops: 1050, attack: 92, defense: 83, intellect: 82, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  evertGA: { name: '에베르트 호른', type: 'cavalry', troops: 1100, attack: 93, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jakobGA: { name: '야코브 데 라 가르디에', type: 'spear', troops: 1110, attack: 92, defense: 91, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  karlGA: { name: '칼 필립', type: 'cavalry', troops: 1050, attack: 90, defense: 85, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hornGA: { name: '구스타브 호른', type: 'spear', troops: 1120, attack: 93, defense: 94, intellect: 90, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  banerGA: { name: '요한 바네르', type: 'cavalry', troops: 1120, attack: 95, defense: 88, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  torstenGA: { name: '렌나르트 토르스텐손', type: 'cannon', troops: 1070, attack: 95, defense: 84, intellect: 92, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  thurnGA: { name: '투른 백작', type: 'cavalry', troops: 1080, attack: 91, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  stalhanGA: { name: '토르스텐 스톨한스케', type: 'cavalry', troops: 1100, attack: 95, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rheinGA: { name: '라인그라프 오토 루트비히', type: 'cavalry', troops: 1090, attack: 95, defense: 84, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hepburnGA: { name: '존 헵번', type: 'spear', troops: 1110, attack: 94, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  monroGA: { name: '로버트 먼로', type: 'musket', troops: 1070, attack: 92, defense: 85, intellect: 84, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  leslieGA: { name: '알렉산더 레슬리', type: 'infantry', troops: 1100, attack: 92, defense: 91, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  knypGA: { name: '도도 크뉩하우젠', type: 'spear', troops: 1100, attack: 90, defense: 94, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tottGA: { name: '오케 토트', type: 'cavalry', troops: 1080, attack: 93, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fabriciusGA: { name: '야코브 파브리시우스', type: 'healer', troops: 860, attack: 50, defense: 82, intellect: 94, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  baudissinGA: { name: '볼프 바우디신', type: 'cavalry', troops: 1090, attack: 93, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sadlerGA: { name: '필리프 자틀러', type: 'strategist', troops: 850, attack: 52, defense: 79, intellect: 94, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  bernardGA: { name: '바이마르의 베른하르트', type: 'cavalry', troops: 1120, attack: 96, defense: 88, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lillieGA: { name: '악셀 릴리에', type: 'musket', troops: 1080, attack: 93, defense: 86, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  nilsGA: { name: '닐스 브라헤', type: 'infantry', troops: 1110, attack: 93, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  taupadelGA: { name: '게오르크 타우파델', type: 'cavalry', troops: 1080, attack: 93, defense: 85, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 덴마크군. 이름이 전하지 않아 지은 사람들이다
  borgGA: { name: '보리홀름 사령관', type: 'infantry', troops: 1140, attack: 93, defense: 94, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kristGA: { name: '크리스티아노펠 사령관', type: 'infantry', troops: 1140, attack: 93, defense: 93, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  iceGA: { name: '덴마크 기병대장', type: 'cavalry', troops: 1150, attack: 95, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 러시아군. 이름이 전하지 않아 지은 사람들이다
  gdovGA: { name: '그도프의 사령관', type: 'infantry', troops: 1160, attack: 94, defense: 95, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  streltsyGA: { name: '스트렐치 대장', type: 'musket', troops: 1090, attack: 93, defense: 87, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 폴란드군. 리가의 시민대장과 경기병대장, 로키트켄의 대장은 지은 사람이다
  rigaGA: { name: '리가의 시민대장', type: 'infantry', troops: 1160, attack: 93, defense: 95, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  radziwillGA: { name: '크시슈토프 라지비우', type: 'cavalry', troops: 1160, attack: 96, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sapiehaGA: { name: '얀 사피에하', type: 'cavalry', troops: 1160, attack: 94, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gosiewskiGA: { name: '알렉산데르 고시에프스키', type: 'cavalry', troops: 1140, attack: 94, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wladysGA: { name: '브와디스와프 왕자', type: 'cavalry', troops: 1170, attack: 95, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  meweGA: { name: '폴란드 경기병대장', type: 'horsearcher', troops: 1110, attack: 94, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  koniecGA: { name: '스타니스와프 코니에츠폴스키', type: 'cavalry', troops: 1190, attack: 97, defense: 91, intellect: 92, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  rokitGA: { name: '로키트켄의 총병대장', type: 'musket', troops: 1100, attack: 94, defense: 87, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 황제군. 나폴리 기병대장과 크로아티아 기병대장은 지은 사람이다
  arnimGA: { name: '한스 게오르크 폰 아르님', type: 'cavalry', troops: 1160, attack: 95, defense: 91, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  napoliGA: { name: '나폴리 기병대장', type: 'cavalry', troops: 1150, attack: 95, defense: 90, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ponteGA: { name: '퀸티 델 폰테', type: 'cavalry', troops: 1110, attack: 92, defense: 87, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  capuaGA: { name: '페르디난도 디 카푸아', type: 'infantry', troops: 1160, attack: 95, defense: 94, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  schaumGA: { name: '하니발 폰 샤움부르크', type: 'infantry', troops: 1160, attack: 94, defense: 93, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  butlerGA: { name: '월터 버틀러', type: 'spear', troops: 1150, attack: 95, defense: 94, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sparreGA: { name: '에른스트 게오르크 슈파레', type: 'cavalry', troops: 1150, attack: 94, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  croatGA: { name: '크로아티아 기병대장', type: 'horsearcher', troops: 1120, attack: 94, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wallensteinGA: { name: '알브레히트 폰 발렌슈타인', type: 'infantry', troops: 1200, attack: 95, defense: 95, intellect: 97, tactics: { confuse: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  aldrinGA: { name: '요한 폰 알드링겐', type: 'spear', troops: 1150, attack: 94, defense: 92, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  piccoGA: { name: '오타비오 피콜로미니', type: 'cavalry', troops: 1160, attack: 97, defense: 89, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  colloGA: { name: '루돌프 폰 콜로레도', type: 'infantry', troops: 1140, attack: 94, defense: 93, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  holkGA: { name: '하인리히 홀크', type: 'cavalry', troops: 1140, attack: 95, defense: 88, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  isolaniGA: { name: '요한 루트비히 이솔라니', type: 'horsearcher', troops: 1120, attack: 95, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 가톨릭 동맹. 라인도르프의 기병대장과 왈론 연대장은 지은 사람이다
  rheindorfGA: { name: '라인도르프의 기병대장', type: 'cavalry', troops: 1150, attack: 95, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tillyGA: { name: '요한 체르클라에스 틸리', type: 'infantry', troops: 1190, attack: 95, defense: 96, intellect: 92, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pappenGA: { name: '고트프리트 파펜하임', type: 'cavalry', troops: 1190, attack: 98, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  furstenGA: { name: '에곤 폰 퓌르스텐베르크', type: 'cavalry', troops: 1140, attack: 94, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wallonGA: { name: '왈론 연대장', type: 'spear', troops: 1160, attack: 94, defense: 96, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kellerGA: { name: '사령관 켈러', type: 'infantry', troops: 1160, attack: 94, defense: 96, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  maxGA: { name: '막시밀리안 1세', type: 'infantry', troops: 1160, attack: 92, defense: 94, intellect: 88, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 에스파냐
  silvaGA: { name: '펠리페 데 실바', type: 'infantry', troops: 1170, attack: 94, defense: 94, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 얀 소비에스키 편. 능력치와 병과는 게임용 각색이다
  sobieski: { name: '얀 소비에스키', type: 'cavalry', troops: 1130, attack: 96, defense: 91, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 2 } },
  // 얀 소비에스키와 함께 싸운 폴란드 사람들. 용기병과 농부, 서기, 군목은 지은 사람이다
  marekSO: { name: '마레크 소비에스키', type: 'cavalry', troops: 1080, attack: 93, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  czarnieckiSO: { name: '스테판 차르니에츠키', type: 'cavalry', troops: 1120, attack: 96, defense: 87, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  polanowskiSO: { name: '알렉산데르 폴라노프스키', type: 'cavalry', troops: 1090, attack: 95, defense: 84, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jablonSO: { name: '스타니스와프 야브워노프스키', type: 'cavalry', troops: 1120, attack: 94, defense: 91, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  orchowskiSO: { name: '스타니스와프 오르호프스키', type: 'strategist', troops: 850, attack: 52, defense: 80, intellect: 95, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  chaplainSO: { name: '종군 신부', type: 'healer', troops: 860, attack: 50, defense: 82, intellect: 93, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  wilczkowskiSO: { name: '빌치코프스키', type: 'cavalry', troops: 1090, attack: 93, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  potockiSO: { name: '안제이 포토츠키', type: 'cavalry', troops: 1100, attack: 92, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dragonSO: { name: '젊은 용기병', type: 'musket', troops: 1060, attack: 92, defense: 85, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  katskiSO: { name: '마르친 카트스키', type: 'cannon', troops: 1070, attack: 95, defense: 84, intellect: 92, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  clerkSO: { name: '헤트만의 서기', type: 'strategist', troops: 850, attack: 52, defense: 79, intellect: 95, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  peasantSO: { name: '도리깨 든 농부', type: 'infantry', troops: 1110, attack: 91, defense: 90, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bidzinskiSO: { name: '스테판 비진스키', type: 'cavalry', troops: 1100, attack: 94, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sieniawSO: { name: '미코와이 시에니아프스키', type: 'cavalry', troops: 1110, attack: 94, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ruszczycSO: { name: '알렉산데르 루슈치츠', type: 'horsearcher', troops: 1060, attack: 93, defense: 84, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  dymitrSO: { name: '디미트르 비시니오비에츠키', type: 'cavalry', troops: 1110, attack: 92, defense: 90, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lubomSO: { name: '히에로님 루보미르스키', type: 'spear', troops: 1110, attack: 94, defense: 91, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  radziwSO: { name: '미하우 라지비우', type: 'cavalry', troops: 1110, attack: 93, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pacSO: { name: '미하우 파츠', type: 'infantry', troops: 1110, attack: 92, defense: 92, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jonasSO: { name: '의사 요나스', type: 'healer', troops: 870, attack: 50, defense: 82, intellect: 95, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  dupontSO: { name: '필리프 뒤퐁', type: 'strategist', troops: 860, attack: 56, defense: 82, intellect: 96, tactics: { confuse: 2, fire: 2 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  jakubSO: { name: '야쿠프 소비에스키', type: 'cavalry', troops: 1070, attack: 91, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  matczSO: { name: '마레크 마트친스키', type: 'spear', troops: 1110, attack: 92, defense: 94, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kalmukSO: { name: '칼미크 소년', type: 'horsearcher', troops: 1030, attack: 91, defense: 83, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 함께 싸운 코사크
  sirkoSO: { name: '이반 시르코', type: 'horsearcher', troops: 1090, attack: 95, defense: 85, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hanenkoSO: { name: '미하일로 하넨코', type: 'musket', troops: 1070, attack: 92, defense: 86, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 빈을 구하러 온 황제군과 독일의 제후들
  lorraineSO: { name: '로트링겐 공 카를', type: 'cavalry', troops: 1120, attack: 94, defense: 92, intellect: 92, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  waldeckSO: { name: '발데크 공', type: 'infantry', troops: 1110, attack: 92, defense: 92, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  maxEmSO: { name: '막시밀리안 에마누엘', type: 'cavalry', troops: 1100, attack: 95, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  starhemSO: { name: '슈타렘베르크 백작', type: 'infantry', troops: 1120, attack: 93, defense: 95, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 코사크
  bohdanSO: { name: '보흐단 흐멜니츠키', type: 'infantry', troops: 1190, attack: 95, defense: 94, intellect: 95, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  bohunSO: { name: '이반 보훈', type: 'cavalry', troops: 1140, attack: 96, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jurijSO: { name: '유리 흐멜니츠키', type: 'infantry', troops: 1130, attack: 91, defense: 91, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tsetsuraSO: { name: '티모피 체추라', type: 'musket', troops: 1120, attack: 93, defense: 89, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  doroshSO: { name: '페트로 도로셴코', type: 'musket', troops: 1160, attack: 94, defense: 91, intellect: 90, tactics: { confuse: 1 }, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  hryhorSO: { name: '흐리호리 도로셴코', type: 'musket', troops: 1120, attack: 92, defense: 91, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  bernataSO: { name: '이반 베르나타', type: 'musket', troops: 1120, attack: 93, defense: 88, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 크림 칸국. 브라츠와프와 페레리타의 대장, 부자크 대장은 지은 사람이다
  islamSO: { name: '이슬람 기레이', type: 'horsearcher', troops: 1160, attack: 95, defense: 88, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kerimSO: { name: '크름 기레이', type: 'horsearcher', troops: 1170, attack: 96, defense: 88, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  czambulSO: { name: '타타르 부대장', type: 'horsearcher', troops: 1150, attack: 95, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tohtarSO: { name: '토흐타르카지 무르자', type: 'horsearcher', troops: 1160, attack: 97, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jambetSO: { name: '잠베트 기레이', type: 'horsearcher', troops: 1150, attack: 95, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nuradynSO: { name: '누라딘 사파 기레이', type: 'horsearcher', troops: 1160, attack: 96, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hadjiSO: { name: '아지 기레이', type: 'horsearcher', troops: 1140, attack: 95, defense: 86, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  adilSO: { name: '아딜 기레이', type: 'horsearcher', troops: 1150, attack: 94, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  selimSO: { name: '셀림 기레이', type: 'horsearcher', troops: 1180, attack: 96, defense: 89, intellect: 94, tactics: { confuse: 1 }, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bujukSO: { name: '부자크 타타르 대장', type: 'horsearcher', troops: 1130, attack: 95, defense: 86, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pererSO: { name: '페레리타의 무르자', type: 'horsearcher', troops: 1160, attack: 96, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 오스만과 그 편. 성을 지킨 사령관들은 이름이 전하지 않아 지은 사람이다
  husseinSO: { name: '후세인 파샤', type: 'infantry', troops: 1180, attack: 94, defense: 95, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sulejmanSO: { name: '술레이만 파샤', type: 'cavalry', troops: 1170, attack: 97, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  barSO: { name: '바르의 사령관', type: 'infantry', troops: 1160, attack: 93, defense: 95, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shishmanSO: { name: '이브라힘 시슈만', type: 'infantry', troops: 1180, attack: 95, defense: 94, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  szejtanSO: { name: '이브라힘 셰이탄', type: 'infantry', troops: 1190, attack: 96, defense: 95, intellect: 90, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  mehmedSO: { name: '카라 메흐메트', type: 'cavalry', troops: 1190, attack: 97, defense: 91, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  karaSO: { name: '카라 무스타파', type: 'infantry', troops: 1200, attack: 96, defense: 96, intellect: 88, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  budaSO: { name: '부다의 이브라힘', type: 'spear', troops: 1160, attack: 94, defense: 95, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  granSO: { name: '에스테르곰의 파샤', type: 'musket', troops: 1160, attack: 94, defense: 95, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  szecsenSO: { name: '세체니의 베이', type: 'infantry', troops: 1160, attack: 93, defense: 95, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jazSO: { name: '야즈워비에츠의 아가', type: 'musket', troops: 1160, attack: 94, defense: 94, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  cantemirSO: { name: '콘스탄틴 칸테미르', type: 'cavalry', troops: 1140, attack: 93, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 스웨덴과 브란덴부르크
  karlXSO: { name: '카를 10세 구스타브', type: 'cavalry', troops: 1190, attack: 97, defense: 92, intellect: 92, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  electorSO: { name: '프리드리히 빌헬름', type: 'musket', troops: 1150, attack: 93, defense: 92, intellect: 88, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 러시아
  sheremSO: { name: '바실리 셰레메티예프', type: 'infantry', troops: 1180, attack: 94, defense: 95, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 바인나웅 편. 능력치와 병과는 게임용 각색이다
  bayinnaung: { name: '바인나웅', type: 'elephant', troops: 1140, attack: 96, defense: 92, intellect: 94, tactics: { confuse: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  // 바인나웅과 함께 싸운 사람들. 의원과 약초 할머니, 코끼리 몰이꾼, 뗏목꾼, 서기, 모네의 창잡이, 친위대장은 지은 사람이다
  tabinBN: { name: '따빈슈웨티', type: 'cavalry', troops: 1120, attack: 95, defense: 86, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tihathuBN: { name: '밍예 티하투', type: 'spear', troops: 1100, attack: 90, defense: 92, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  minkhaungBN: { name: '밍카웅', type: 'spear', troops: 1120, attack: 93, defense: 92, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tadoduBN: { name: '타도 담마야자', type: 'elephant', troops: 1130, attack: 95, defense: 89, intellect: 80, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  minsawBN: { name: '타도민소', type: 'cavalry', troops: 1110, attack: 94, defense: 89, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nandaBN: { name: '난다바인', type: 'cavalry', troops: 1100, attack: 95, defense: 87, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kamaniBN: { name: '바야 까마니', type: 'infantry', troops: 1130, attack: 94, defense: 94, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  dalaBN: { name: '빈냐 달라', type: 'strategist', troops: 860, attack: 54, defense: 82, intellect: 96, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  payuBN: { name: '스밈 빠유', type: 'archer', troops: 1060, attack: 92, defense: 85, intellect: 88, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  cayeyroBN: { name: '주앙 카예이루', type: 'cannon', troops: 1070, attack: 94, defense: 84, intellect: 86, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  soaresBN: { name: '디오구 소아르스', type: 'musket', troops: 1090, attack: 96, defense: 86, intellect: 86, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  doctorBN: { name: '궁중 의원', type: 'healer', troops: 870, attack: 50, defense: 82, intellect: 94, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  herbBN: { name: '약초 캐는 할머니', type: 'healer', troops: 860, attack: 52, defense: 81, intellect: 95, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  mahoutBN: { name: '어린 코끼리 몰이꾼', type: 'elephant', troops: 1080, attack: 91, defense: 88, intellect: 76, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  raftBN: { name: '뗏목꾼', type: 'infantry', troops: 1100, attack: 91, defense: 90, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  scribeBN: { name: '야자잎 서기', type: 'strategist', troops: 850, attack: 52, defense: 79, intellect: 94, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  spearBN: { name: '모네의 창잡이', type: 'spear', troops: 1100, attack: 93, defense: 91, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mobyeBN: { name: '모비에 나라빠띠', type: 'cavalry', troops: 1100, attack: 92, defense: 88, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  nawadeBN: { name: '나와데지', type: 'strategist', troops: 860, attack: 53, defense: 80, intellect: 97, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  guardBN: { name: '금 투구 친위대장', type: 'musket', troops: 1090, attack: 95, defense: 87, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  kyandawBN: { name: '빈냐 짠도', type: 'archer', troops: 1080, attack: 94, defense: 87, intellect: 88, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  sithuBN: { name: '시투쪼틴', type: 'elephant', troops: 1150, attack: 94, defense: 91, intellect: 86, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  thammaBN: { name: '마하 탐마라차', type: 'elephant', troops: 1150, attack: 94, defense: 91, intellect: 90, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  setkiBN: { name: '아욱뱌 셋키', type: 'infantry', troops: 1140, attack: 93, defense: 92, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 한타와디의 몬 사람들과 그 편. 수문장과 코끼리 대장은 지은 사람이다
  lawBN: { name: '빈냐 로', type: 'elephant', troops: 1130, attack: 94, defense: 89, intellect: 84, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  kyanBN: { name: '빈냐 짠', type: 'spear', troops: 1130, attack: 93, defense: 92, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  aungnaingBN: { name: '밍예 아웅나잉', type: 'elephant', troops: 1160, attack: 94, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  tuskBN: { name: '몬 코끼리 대장', type: 'elephant', troops: 1140, attack: 95, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  sawbinnyaBN: { name: '소빈냐', type: 'infantry', troops: 1170, attack: 92, defense: 95, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  seixasBN: { name: '파울루 세이샤스', type: 'musket', troops: 1130, attack: 95, defense: 87, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  smimhtawBN: { name: '스밈 토', type: 'elephant', troops: 1180, attack: 97, defense: 91, intellect: 92, tactics: { confuse: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  dallaBN: { name: '달라의 장수', type: 'archer', troops: 1130, attack: 94, defense: 88, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  kyinBN: { name: '반란의 두목', type: 'infantry', troops: 1180, attack: 95, defense: 93, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  captiveBN: { name: '끌려온 소년', type: 'archer', troops: 1090, attack: 92, defense: 86, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 아바와 프롬, 문을 닫은 버마의 고을들. 수문장 둘은 지은 사람이다
  thohanBN: { name: '또한브와', type: 'elephant', troops: 1160, attack: 95, defense: 89, intellect: 76, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  gateBN: { name: '따웅우의 수문장', type: 'spear', troops: 1120, attack: 92, defense: 94, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tadothuBN: { name: '타도두', type: 'infantry', troops: 1160, attack: 93, defense: 94, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  promeBN: { name: '프롬의 수문장', type: 'spear', troops: 1130, attack: 92, defense: 95, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sagaingBN: { name: '사가잉의 장수', type: 'cavalry', troops: 1140, attack: 95, defense: 88, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 샨의 소브와들
  monyinBN: { name: '모닌의 소브와', type: 'cavalry', troops: 1150, attack: 96, defense: 88, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  konmaingBN: { name: '콘마잉', type: 'elephant', troops: 1180, attack: 95, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  yawngBN: { name: '냥쉐의 소브와', type: 'spear', troops: 1140, attack: 93, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  momeikBN: { name: '모메익의 소브와', type: 'infantry', troops: 1160, attack: 93, defense: 94, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  onbaungBN: { name: '띠보의 소브와', type: 'elephant', troops: 1150, attack: 95, defense: 90, intellect: 80, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  mogaungBN: { name: '모가웅의 성주', type: 'cavalry', troops: 1170, attack: 96, defense: 90, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  moneBN: { name: '모네의 소브와', type: 'elephant', troops: 1170, attack: 95, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  yaukBN: { name: '욕속의 소브와', type: 'horsearcher', troops: 1130, attack: 95, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mohnyinBN: { name: '모닌의 성주', type: 'cavalry', troops: 1180, attack: 97, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 아라칸. 부대장은 지은 사람이다
  minbinBN: { name: '민빈', type: 'cannon', troops: 1190, attack: 95, defense: 94, intellect: 95, tactics: {}, growth: { troops: 45, attack: 4, defense: 2, intellect: 1 } },
  arakanBN: { name: '아라칸의 대장', type: 'spear', troops: 1150, attack: 94, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  captainBN: { name: '아라칸의 부대장', type: 'archer', troops: 1120, attack: 93, defense: 87, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 아유타야. 수문장은 지은 사람이다
  chakkraBN: { name: '짜끄라팟', type: 'elephant', troops: 1190, attack: 95, defense: 92, intellect: 90, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  ramesuanBN: { name: '라메수안', type: 'elephant', troops: 1150, attack: 96, defense: 88, intellect: 82, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  mahinBN: { name: '마힌', type: 'spear', troops: 1170, attack: 93, defense: 92, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  tokarotBN: { name: '시암의 장수 또까롯', type: 'cavalry', troops: 1130, attack: 95, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kamphaengBN: { name: '깜팽펫의 성주', type: 'infantry', troops: 1170, attack: 93, defense: 95, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  oyaramBN: { name: '오야 람', type: 'elephant', troops: 1180, attack: 97, defense: 92, intellect: 92, tactics: {}, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  yothaBN: { name: '성문의 장수', type: 'spear', troops: 1150, attack: 94, defense: 95, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  // 란나와 란상
  mekutiBN: { name: '메꾸티', type: 'infantry', troops: 1180, attack: 93, defense: 94, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lannaBN: { name: '란나의 대장', type: 'spear', troops: 1140, attack: 94, defense: 92, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  setthaBN: { name: '세타티랏', type: 'elephant', troops: 1190, attack: 96, defense: 91, intellect: 95, tactics: { confuse: 1 }, growth: { troops: 55, attack: 4, defense: 3, intellect: 1 } },
  lagunBN: { name: '빈냐 라군', type: 'cavalry', troops: 1150, attack: 95, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lawaBN: { name: '빈냐 롸', type: 'archer', troops: 1160, attack: 95, defense: 90, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 이스마일 1세 편
  ismail: { name: '이스마일 1세', type: 'cavalry', troops: 1120, attack: 96, defense: 88, intellect: 91, tactics: { confuse: 1 }, growth: { troops: 52, attack: 4, defense: 3, intellect: 1 } },
  husaynLalaIS: { name: '후사인 베그 랄라', type: 'spear', troops: 1120, attack: 90, defense: 94, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  abdalIS: { name: '압달 베그 데데', type: 'infantry', troops: 1130, attack: 92, defense: 92, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  khadimIS: { name: '하딤 베그', type: 'strategist', troops: 870, attack: 58, defense: 83, intellect: 94, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  bayramIS: { name: '바이람 베그 카라만루', type: 'cavalry', troops: 1120, attack: 93, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qarachaIS: { name: '카라차 일리아스', type: 'horsearcher', troops: 1070, attack: 92, defense: 84, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  muhammadUIS: { name: '무함마드 베그 우스타즐루', type: 'cavalry', troops: 1130, attack: 96, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  iliasIS: { name: '일리아스 베그', type: 'infantry', troops: 1120, attack: 91, defense: 91, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  abdiIS: { name: '압디 베그 샴루', type: 'spear', troops: 1110, attack: 92, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  piriIS: { name: '피리 베그 카자르', type: 'cavalry', troops: 1110, attack: 97, defense: 84, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  saruAliIS: { name: '인장지기 사루 알리', type: 'spear', troops: 1100, attack: 89, defense: 91, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mansurIS: { name: '만수르 베그 킵차크', type: 'horsearcher', troops: 1080, attack: 93, defense: 85, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  mahmudQIS: { name: '마흐무드 베그 카자르', type: 'infantry', troops: 1120, attack: 95, defense: 89, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  najmGoldIS: { name: '금세공인 나즘', type: 'strategist', troops: 850, attack: 54, defense: 82, intellect: 95, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  amirBegIS: { name: '아미르 베그 모술루', type: 'cavalry', troops: 1120, attack: 93, defense: 88, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  divIS: { name: '디브 술탄 룸루', type: 'spear', troops: 1140, attack: 95, defense: 92, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  chayanIS: { name: '차얀 술탄 우스타즐루', type: 'cavalry', troops: 1130, attack: 95, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zaynalIS: { name: '자이날 베그 샴루', type: 'cavalry', troops: 1110, attack: 93, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  badinjanIS: { name: '바딘잔 술탄 룸루', type: 'infantry', troops: 1130, attack: 92, defense: 91, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  talishIS: { name: '미르자 무함마드 탈리시', type: 'horsearcher', troops: 1080, attack: 92, defense: 86, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  najmSaniIS: { name: '나즘 이 사니', type: 'strategist', troops: 860, attack: 58, defense: 82, intellect: 93, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  nurAliIS: { name: '누르 알리 할리파', type: 'cavalry', troops: 1130, attack: 96, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  durmishIS: { name: '두르미시 칸 샴루', type: 'cavalry', troops: 1110, attack: 93, defense: 86, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  khalilIS: { name: '할릴 술탄 둘카디르', type: 'horsearcher', troops: 1090, attack: 92, defense: 86, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  mantashaIS: { name: '만타샤 술탄 우스타즐루', type: 'spear', troops: 1130, attack: 94, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  khizrIS: { name: '히즈르 아가', type: 'cavalry', troops: 1120, attack: 91, defense: 92, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aliAfsharIS: { name: '술탄 알리 미르자 아프샤르', type: 'cavalry', troops: 1120, attack: 93, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hunterIS: { name: '할와치오을루', type: 'archer', troops: 1080, attack: 94, defense: 84, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  healerIS: { name: '의원 니마툴라', type: 'healer', troops: 870, attack: 50, defense: 82, intellect: 94, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  scribeIS: { name: '샴숫딘 라히지', type: 'strategist', troops: 840, attack: 52, defense: 80, intellect: 96, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  minerIS: { name: '굴 파는 하이다르', type: 'infantry', troops: 1120, attack: 90, defense: 92, intellect: 82, tactics: { fire: 1 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  deputyIS: { name: '요새의 부장', type: 'infantry', troops: 1110, attack: 91, defense: 88, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shakiIS: { name: '샤키의 지휘관', type: 'cavalry', troops: 1110, attack: 92, defense: 86, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  farrukhIS: { name: '파루흐 야사르', type: 'cavalry', troops: 1160, attack: 93, defense: 90, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bakuIS: { name: '바쿠 성주의 아내', type: 'archer', troops: 1130, attack: 93, defense: 94, intellect: 90, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  alwandIS: { name: '알완드', type: 'cavalry', troops: 1160, attack: 94, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qarchaghayIS: { name: '무함마드 카르차가이', type: 'cavalry', troops: 1140, attack: 96, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  muradIS: { name: '술탄 무라드', type: 'horsearcher', troops: 1150, attack: 91, defense: 90, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  islamishIS: { name: '이슬람시 베그', type: 'cavalry', troops: 1160, attack: 99, defense: 87, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  aliTurkmanIS: { name: '알리 베그 튀르크만', type: 'cavalry', troops: 1130, attack: 93, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gulLordIS: { name: '굴이한단의 성주', type: 'spear', troops: 1140, attack: 92, defense: 94, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  aliKiyaIS: { name: '알리 키야 자만다르', type: 'spear', troops: 1150, attack: 93, defense: 95, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  muradJahanIS: { name: '무라드 베그 자한샬루', type: 'cavalry', troops: 1150, attack: 96, defense: 88, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  satilmishIS: { name: '사탈미시', type: 'infantry', troops: 1140, attack: 94, defense: 90, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  karraIS: { name: '무함마드 카라', type: 'archer', troops: 1150, attack: 94, defense: 92, intellect: 86, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  beqarIS: { name: '베카르베그', type: 'cavalry', troops: 1150, attack: 95, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yarAhmadIS: { name: '야르 아흐마드 아가', type: 'spear', troops: 1160, attack: 93, defense: 95, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  muhammadDarIS: { name: '데르벤트의 무함마드 베그', type: 'archer', troops: 1130, attack: 93, defense: 91, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  janWafaIS: { name: '잔 와파 미르자', type: 'cavalry', troops: 1140, attack: 95, defense: 89, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qambarUIS: { name: '캄바르 베그', type: 'horsearcher', troops: 1140, attack: 95, defense: 88, intellect: 86, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  selimIS: { name: '술탄 셀림 1세', type: 'musket', troops: 1180, attack: 99, defense: 93, intellect: 93, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  malkocIS: { name: '말코치오을루', type: 'cavalry', troops: 1160, attack: 100, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  mahalIS: { name: '미할오을루', type: 'cavalry', troops: 1150, attack: 96, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  // 셰르 샤 편
  shershah: { name: '셰르 샤', type: 'infantry', troops: 1150, attack: 94, defense: 92, intellect: 95, tactics: { confuse: 2 }, growth: { troops: 55, attack: 3, defense: 3, intellect: 2 } },
  nizamSS: { name: '니잠 칸', type: 'spear', troops: 1120, attack: 90, defense: 92, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  khawasSS: { name: '카와스 칸', type: 'cavalry', troops: 1120, attack: 98, defense: 87, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jalalSS: { name: '잘랄 칸', type: 'cavalry', troops: 1120, attack: 94, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  adilSS: { name: '아딜 칸', type: 'cavalry', troops: 1120, attack: 92, defense: 88, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  qutbSonSS: { name: '아들 쿠트브 칸', type: 'cavalry', troops: 1120, attack: 93, defense: 84, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  haibatSS: { name: '하이바트 칸 니아지', type: 'cavalry', troops: 1120, attack: 96, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  isaNiaziSS: { name: '이사 칸 니아지', type: 'spear', troops: 1120, attack: 93, defense: 92, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  isaHajibSS: { name: '이사 칸 하지브', type: 'infantry', troops: 1130, attack: 93, defense: 92, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shujaatSS: { name: '슈자아트 칸', type: 'cavalry', troops: 1120, attack: 95, defense: 88, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  habibSS: { name: '하비브 칸 카카르', type: 'archer', troops: 1080, attack: 94, defense: 84, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  qutbLodiSS: { name: '쿠트브 칸 로디', type: 'cavalry', troops: 1120, attack: 92, defense: 89, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sarmastSS: { name: '사르마스트 칸', type: 'spear', troops: 1120, attack: 95, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  azamSS: { name: '아잠 후마윤 사르와니', type: 'infantry', troops: 1130, attack: 91, defense: 92, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jalalJaluSS: { name: '잘랄 칸 잘로이', type: 'horsearcher', troops: 1080, attack: 93, defense: 85, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  hajiSS: { name: '하지 칸 바트니', type: 'cavalry', troops: 1120, attack: 94, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  husainJSS: { name: '라이 후사인 잘와니', type: 'cavalry', troops: 1120, attack: 93, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  barmazidSS: { name: '브라흐마지트 가우르', type: 'cavalry', troops: 1120, attack: 95, defense: 87, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  daryaSS: { name: '다리야 칸', type: 'musket', troops: 1080, attack: 92, defense: 86, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  khalilSS: { name: '샤이크 할릴', type: 'strategist', troops: 860, attack: 54, defense: 82, intellect: 95, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  mahmudGSS: { name: '손자 마흐무드', type: 'archer', troops: 1080, attack: 88, defense: 84, intellect: 90, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  healerSS: { name: '약초꾼 카리마', type: 'healer', troops: 870, attack: 50, defense: 82, intellect: 94, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  hunterSS: { name: '사냥꾼 세와', type: 'archer', troops: 1080, attack: 94, defense: 84, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  diggerSS: { name: '흙손 람두', type: 'infantry', troops: 1130, attack: 90, defense: 94, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  scribeSS: { name: '서기 랄찬드', type: 'strategist', troops: 860, attack: 52, defense: 80, intellect: 96, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  maheshSS: { name: '이장 마헤시', type: 'cavalry', troops: 1120, attack: 89, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  headmanSS: { name: '숲 마을의 우두머리', type: 'infantry', troops: 1160, attack: 92, defense: 90, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kutbBSS: { name: '벵골의 쿠트브 칸', type: 'cavalry', troops: 1150, attack: 93, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  ibrahimBSS: { name: '벵골의 이브라힘 칸', type: 'cavalry', troops: 1150, attack: 94, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  vilhalobosSS: { name: '주앙 드 빌랄로부스', type: 'musket', troops: 1110, attack: 94, defense: 92, intellect: 84, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  correaSS: { name: '주앙 코헤아', type: 'musket', troops: 1110, attack: 92, defense: 90, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  rohtasSS: { name: '로타스의 수비대장', type: 'spear', troops: 1150, attack: 92, defense: 94, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  fazliSS: { name: '미르 파즐리', type: 'spear', troops: 1150, attack: 92, defense: 94, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  babaBegSS: { name: '바바 베그 잘라이르', type: 'archer', troops: 1110, attack: 94, defense: 94, intellect: 88, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  zamanSS: { name: '무함마드 자만 미르자', type: 'cavalry', troops: 1150, attack: 94, defense: 88, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  convoySS: { name: '보급대장', type: 'cavalry', troops: 1150, attack: 92, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  haidarSS: { name: '미르자 하이다르', type: 'horsearcher', troops: 1110, attack: 95, defense: 90, intellect: 92, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  hindalSS: { name: '힌달', type: 'cavalry', troops: 1150, attack: 94, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sarangSS: { name: '사랑 가카르', type: 'cavalry', troops: 1150, attack: 95, defense: 92, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  adamSS: { name: '아담 가카르', type: 'horsearcher', troops: 1110, attack: 93, defense: 89, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  puranSS: { name: '푸란 말', type: 'cavalry', troops: 1150, attack: 96, defense: 92, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  jaitaSS: { name: '자이타', type: 'spear', troops: 1150, attack: 99, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kumpaSS: { name: '쿰파', type: 'spear', troops: 1150, attack: 98, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kiratSS: { name: '키라트 싱', type: 'archer', troops: 1110, attack: 94, defense: 95, intellect: 84, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 탁발도 편
  tuobatao: { name: '탁발도', type: 'cavalry', troops: 1140, attack: 98, defense: 90, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tuobaqiTW: { name: '탁발제', type: 'cavalry', troops: 1120, attack: 96, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  doudaitianTW: { name: '두대전', type: 'horsearcher', troops: 1080, attack: 97, defense: 86, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  weijuanTW: { name: '위권', type: 'cavalry', troops: 1120, attack: 95, defense: 87, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  changsunhanTW: { name: '장손한', type: 'cavalry', troops: 1120, attack: 95, defense: 89, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  heduoluoTW: { name: '하다라', type: 'horsearcher', troops: 1080, attack: 92, defense: 85, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  cuihaoTW: { name: '최호', type: 'strategist', troops: 860, attack: 48, defense: 80, intellect: 99, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  qiuduiTW: { name: '구퇴', type: 'infantry', troops: 1130, attack: 90, defense: 90, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tuobajianTW: { name: '탁발건', type: 'cavalry', troops: 1120, attack: 95, defense: 87, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tuobapiTW: { name: '탁발비', type: 'spear', troops: 1120, attack: 91, defense: 91, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  gubiTW: { name: '고필', type: 'spear', troops: 1120, attack: 90, defense: 91, intellect: 92, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  qiujuanTW: { name: '구권', type: 'cavalry', troops: 1120, attack: 94, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xijinTW: { name: '해근', type: 'infantry', troops: 1130, attack: 91, defense: 91, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yifuTW: { name: '이발', type: 'infantry', troops: 1130, attack: 97, defense: 91, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yuanheTW: { name: '원하', type: 'cavalry', troops: 1120, attack: 97, defense: 89, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chenjianTW: { name: '진건', type: 'spear', troops: 1120, attack: 95, defense: 94, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  huangTW: { name: '태자 탁발황', type: 'horsearcher', troops: 1080, attack: 88, defense: 85, intellect: 93, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  lixiaoboTW: { name: '이효백', type: 'strategist', troops: 860, attack: 52, defense: 81, intellect: 97, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  changsunzhenTW: { name: '장손진', type: 'cavalry', troops: 1120, attack: 94, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  healerTW: { name: '초원의 약손 사란', type: 'healer', troops: 870, attack: 50, defense: 82, intellect: 94, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  hunterTW: { name: '칙륵 사냥꾼 부쿠르', type: 'archer', troops: 1080, attack: 95, defense: 84, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  groomTW: { name: '말먹이꾼 아수', type: 'cavalry', troops: 1120, attack: 90, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  masonTW: { name: '벽돌장이 석만', type: 'infantry', troops: 1130, attack: 90, defense: 95, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  haroTW: { name: '글자 줍는 하로', type: 'strategist', troops: 860, attack: 52, defense: 80, intellect: 96, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  daetanTW: { name: '대단', type: 'cavalry', troops: 1150, attack: 95, defense: 92, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yuzhijinTW: { name: '어척근', type: 'cavalry', troops: 1150, attack: 95, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tarkhanTW: { name: '유연의 대인', type: 'cavalry', troops: 1150, attack: 94, defense: 90, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  elderTW: { name: '천막의 노장', type: 'horsearcher', troops: 1110, attack: 92, defense: 89, intellect: 86, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  rearTW: { name: '유연의 후위대장', type: 'cavalry', troops: 1150, attack: 95, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  helianchangTW: { name: '혁련창', type: 'cavalry', troops: 1150, attack: 98, defense: 90, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  huliTW: { name: '곡려', type: 'spear', troops: 1150, attack: 94, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  heliandingTW: { name: '혁련정', type: 'cavalry', troops: 1150, attack: 99, defense: 92, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wushibaTW: { name: '오시발', type: 'cavalry', troops: 1150, attack: 93, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sallyTW: { name: '화룡의 출전대장', type: 'cavalry', troops: 1150, attack: 94, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  gaoshaoTW: { name: '고소', type: 'spear', troops: 1150, attack: 90, defense: 94, intellect: 86, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  bailongTW: { name: '백룡', type: 'infantry', troops: 1160, attack: 95, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  chiefTW: { name: '숨은 장사의 두목', type: 'spear', troops: 1150, attack: 94, defense: 89, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mujianTW: { name: '저거목건', type: 'infantry', troops: 1160, attack: 88, defense: 94, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  donglaiTW: { name: '저거동래', type: 'cavalry', troops: 1150, attack: 92, defense: 89, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  xueyongzongTW: { name: '설영종', type: 'cavalry', troops: 1150, attack: 94, defense: 92, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chenxianTW: { name: '진헌', type: 'spear', troops: 1150, attack: 94, defense: 97, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  xuanmoTW: { name: '왕현모', type: 'infantry', troops: 1160, attack: 88, defense: 92, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  huzhiTW: { name: '원호지', type: 'spear', troops: 1150, attack: 94, defense: 91, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  zangzhiTW: { name: '장질', type: 'spear', troops: 1150, attack: 95, defense: 96, intellect: 90, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  shenpuTW: { name: '심박', type: 'archer', troops: 1110, attack: 91, defense: 96, intellect: 90, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  // 테오도리크 편
  theodoric: { name: '테오도리크', type: 'cavalry', troops: 1180, attack: 97, defense: 91, intellect: 91, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  soasTH: { name: '소아스', type: 'cavalry', troops: 1120, attack: 95, defense: 91, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  theudimundTH: { name: '테우디문트', type: 'cavalry', troops: 1120, attack: 92, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  astatTH: { name: '아스타트', type: 'infantry', troops: 1130, attack: 94, defense: 90, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  inviliaTH: { name: '인빌리아', type: 'spear', troops: 1120, attack: 93, defense: 91, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  fredericTH: { name: '루기족 프레데리크', type: 'cavalry', troops: 1120, attack: 95, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pitziaTH: { name: '피치아', type: 'infantry', troops: 1130, attack: 94, defense: 91, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ibbaTH: { name: '이바', type: 'spear', troops: 1120, attack: 95, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  visigothTH: { name: '서고트의 장수', type: 'cavalry', troops: 1120, attack: 95, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  leontiaTH: { name: '필경사 레온티아', type: 'strategist', troops: 860, attack: 50, defense: 80, intellect: 95, tactics: { confuse: 3, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  hildeTH: { name: '의원 힐데', type: 'healer', troops: 870, attack: 50, defense: 82, intellect: 91, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  wambaTH: { name: '수레장이 왐바', type: 'spear', troops: 1120, attack: 92, defense: 93, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  ragnarisTH: { name: '사냥꾼 라그나리스', type: 'archer', troops: 1080, attack: 95, defense: 82, intellect: 79, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  babaiTH: { name: '바바이', type: 'cavalry', troops: 1120, attack: 94, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  lancerTH: { name: '바바이의 창기병대장', type: 'cavalry', troops: 1120, attack: 93, defense: 86, intellect: 72, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cityTH: { name: '싱기두눔의 사르마티아 대장', type: 'infantry', troops: 1130, attack: 92, defense: 91, intellect: 77, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gateTH: { name: '싱기두눔의 문지기', type: 'spear', troops: 1120, attack: 91, defense: 91, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  stobiTH: { name: '스토비의 수비대장', type: 'infantry', troops: 1130, attack: 92, defense: 91, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  centurionTH: { name: '스토비의 백인대장', type: 'spear', troops: 1120, attack: 92, defense: 92, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  bulgarTH: { name: '불가르의 우두머리', type: 'cavalry', troops: 1120, attack: 96, defense: 88, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  scoutTH: { name: '불가르의 앞선 기마대장', type: 'cavalry', troops: 1120, attack: 94, defense: 85, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  traustilaTH: { name: '트라우스틸라', type: 'infantry', troops: 1130, attack: 95, defense: 91, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fenTH: { name: '늪가의 게피다이 대장', type: 'spear', troops: 1120, attack: 93, defense: 91, intellect: 74, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  storeTH: { name: '곡식 수레의 대장', type: 'infantry', troops: 1130, attack: 90, defense: 90, intellect: 70, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  odoacerTH: { name: '오도아케르', type: 'cavalry', troops: 1120, attack: 95, defense: 92, intellect: 88, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  bridgeTH: { name: '다리를 지킨 대장', type: 'spear', troops: 1120, attack: 93, defense: 92, intellect: 73, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  kingletTH: { name: '여러 왕 가운데 하나', type: 'cavalry', troops: 1120, attack: 92, defense: 85, intellect: 68, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tufaTH: { name: '투파', type: 'cavalry', troops: 1120, attack: 95, defense: 88, intellect: 85, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  onoulfTH: { name: '오노울프', type: 'infantry', troops: 1130, attack: 95, defense: 90, intellect: 79, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pieriusTH: { name: '피에리우스', type: 'infantry', troops: 1130, attack: 95, defense: 93, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  guardTH: { name: '근위대의 대장', type: 'spear', troops: 1120, attack: 94, defense: 91, intellect: 75, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  levilaTH: { name: '레빌라', type: 'cavalry', troops: 1120, attack: 96, defense: 89, intellect: 81, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  herulTH: { name: '헤룰리 대장', type: 'infantry', troops: 1130, attack: 96, defense: 84, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 라젠드라 1세 편
  rajendra: { name: '라젠드라 1세', type: 'elephant', troops: 1230, attack: 98, defense: 90, intellect: 90, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  ramanRJ: { name: '크리슈난 라만', type: 'infantry', troops: 1130, attack: 93, defense: 93, intellect: 90, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  vandiyaRJ: { name: '반디야데바르', type: 'cavalry', troops: 1120, attack: 93, defense: 88, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  chandranRJ: { name: '나칸 찬디란', type: 'spear', troops: 1120, attack: 98, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  manijaRJ: { name: '마니자', type: 'archer', troops: 1080, attack: 96, defense: 84, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  nolambaRJ: { name: '놀람바디라자', type: 'cavalry', troops: 1120, attack: 94, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  araiyanRJ: { name: '아라이얀 라자라잔', type: 'infantry', troops: 1130, attack: 97, defense: 90, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  arulmoliRJ: { name: '마라얀 아룰몰리', type: 'spear', troops: 1120, attack: 92, defense: 92, intellect: 84, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  sundaraRJ: { name: '순다라 촐라판디야', type: 'cavalry', troops: 1120, attack: 93, defense: 88, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pallavaRJ: { name: '팔라바라이얀', type: 'infantry', troops: 1130, attack: 95, defense: 91, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kodaiRJ: { name: '의원 코다이', type: 'healer', troops: 870, attack: 50, defense: 82, intellect: 92, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  velanRJ: { name: '코끼리꾼 벨란', type: 'elephant', troops: 1210, attack: 91, defense: 88, intellect: 74, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  marudanRJ: { name: '석수 마루단', type: 'strategist', troops: 860, attack: 52, defense: 80, intellect: 95, tactics: { confuse: 3, heal: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  kadalanRJ: { name: '뱃사람 카달란', type: 'archer', troops: 1080, attack: 93, defense: 84, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  tulunadRJ: { name: '툴루바의 장수', type: 'cavalry', troops: 1120, attack: 92, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  konkanaRJ: { name: '콩카나의 장수', type: 'spear', troops: 1120, attack: 91, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  harborRJ: { name: '후추 창고 대장', type: 'infantry', troops: 1130, attack: 90, defense: 91, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  doabRJ: { name: '두 강 고을의 장수', type: 'cavalry', troops: 1120, attack: 94, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fordRJ: { name: '여울의 대장', type: 'infantry', troops: 1130, attack: 92, defense: 92, intellect: 72, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kadambaRJ: { name: '바나바시의 영주', type: 'infantry', troops: 1130, attack: 93, defense: 92, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  gateVanRJ: { name: '바나바시의 문지기', type: 'spear', troops: 1120, attack: 91, defense: 92, intellect: 70, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hedgeRJ: { name: '숲울타리 대장', type: 'archer', troops: 1080, attack: 93, defense: 84, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  kulpakRJ: { name: '콜리파카이의 성주', type: 'infantry', troops: 1130, attack: 93, defense: 92, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  thornRJ: { name: '가시문의 대장', type: 'spear', troops: 1120, attack: 92, defense: 92, intellect: 72, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  mannaiRJ: { name: '만나이의 수비대장', type: 'infantry', troops: 1130, attack: 94, defense: 93, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  tuskerRJ: { name: '큰 코끼리의 대장', type: 'elephant', troops: 1210, attack: 95, defense: 90, intellect: 66, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  satyashrayaRJ: { name: '사티아슈라야', type: 'elephant', troops: 1210, attack: 96, defense: 91, intellect: 88, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  chaserRJ: { name: '뒤쫓는 기병대장', type: 'cavalry', troops: 1120, attack: 94, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  pandyaKingRJ: { name: '판디야의 왕', type: 'elephant', troops: 1210, attack: 92, defense: 89, intellect: 80, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  pearlRJ: { name: '진주 지기 대장', type: 'archer', troops: 1080, attack: 93, defense: 84, intellect: 76, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  keralaRJ: { name: '케랄라의 왕', type: 'infantry', troops: 1130, attack: 95, defense: 90, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  passRJ: { name: '고개의 대장', type: 'archer', troops: 1080, attack: 93, defense: 85, intellect: 74, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  nairRJ: { name: '케랄라를 도운 장수', type: 'infantry', troops: 1130, attack: 94, defense: 88, intellect: 74, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  salaiRJ: { name: '살라이의 무예 스승', type: 'infantry', troops: 1130, attack: 97, defense: 89, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  shipRJ: { name: '물가의 선장', type: 'archer', troops: 1080, attack: 92, defense: 86, intellect: 78, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  jayasimhaRJ: { name: '자야심하 2세', type: 'elephant', troops: 1210, attack: 95, defense: 91, intellect: 88, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  rattaRJ: { name: '라타의 앞줄 장수', type: 'cavalry', troops: 1120, attack: 95, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  oddaRJ: { name: '오타의 왕', type: 'elephant', troops: 1210, attack: 95, defense: 90, intellect: 80, tactics: {}, growth: { troops: 60, attack: 3, defense: 3, intellect: 1 } },
  oddaBroRJ: { name: '오타 왕의 아우', type: 'cavalry', troops: 1120, attack: 94, defense: 88, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  kulutaRJ: { name: '비말라디티야', type: 'infantry', troops: 1130, attack: 92, defense: 90, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  // 이존욱 편
  licunxu: { name: '이존욱', type: 'cavalry', troops: 1140, attack: 100, defense: 88, intellect: 91, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhoudeweiLX: { name: '주덕위', type: 'spear', troops: 1120, attack: 96, defense: 93, intellect: 92, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  siyuanLX: { name: '이사원', type: 'cavalry', troops: 1120, attack: 98, defense: 91, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cunshenLX: { name: '이존심', type: 'infantry', troops: 1130, attack: 93, defense: 94, intellect: 94, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  sizhaoLX: { name: '이사소', type: 'cavalry', troops: 1120, attack: 96, defense: 88, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  cunzhangLX: { name: '이존장', type: 'infantry', troops: 1130, attack: 90, defense: 92, intellect: 86, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jianjiLX: { name: '이건급', type: 'spear', troops: 1120, attack: 97, defense: 92, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  shijiantangLX: { name: '사건당', type: 'horsearcher', troops: 1080, attack: 95, defense: 86, intellect: 84, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  xingqinLX: { name: '원행흠', type: 'cavalry', troops: 1120, attack: 97, defense: 87, intellect: 74, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  luqiLX: { name: '하노기', type: 'infantry', troops: 1130, attack: 97, defense: 91, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yanbaoLX: { name: '염보', type: 'spear', troops: 1120, attack: 91, defense: 91, intellect: 88, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  anjinquanLX: { name: '안금전', type: 'horsearcher', troops: 1080, attack: 91, defense: 87, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  chongtaoLX: { name: '곽숭도', type: 'strategist', troops: 860, attack: 54, defense: 82, intellect: 98, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  congkeLX: { name: '이종가', type: 'infantry', troops: 1130, attack: 96, defense: 89, intellect: 78, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  jingtangLX: { name: '석경당', type: 'cavalry', troops: 1120, attack: 95, defense: 90, intellect: 86, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  fuxiLX: { name: '부습', type: 'spear', troops: 1120, attack: 92, defense: 91, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  yanxiaoLX: { name: '강연효', type: 'cavalry', troops: 1120, attack: 95, defense: 87, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  yanqingLX: { name: '이언경', type: 'archer', troops: 1080, attack: 97, defense: 86, intellect: 82, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  chengyeLX: { name: '장승업', type: 'strategist', troops: 860, attack: 48, defense: 82, intellect: 98, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  cunjinLX: { name: '이존진', type: 'infantry', troops: 1130, attack: 91, defense: 93, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fujinLX: { name: '하복진', type: 'spear', troops: 1120, attack: 93, defense: 90, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  quanbinLX: { name: '왕전빈', type: 'infantry', troops: 1130, attack: 94, defense: 90, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  healerLX: { name: '군영의 약사 백지', type: 'healer', troops: 870, attack: 50, defense: 82, intellect: 94, tactics: { heal: 5 }, growth: { troops: 50, attack: 2, defense: 3, intellect: 2 } },
  clapLX: { name: '박판 치는 아록', type: 'strategist', troops: 860, attack: 52, defense: 80, intellect: 96, tactics: { confuse: 3, fire: 1 }, growth: { troops: 45, attack: 2, defense: 2, intellect: 3 } },
  hawkLX: { name: '매 부리는 발야', type: 'horsearcher', troops: 1080, attack: 93, defense: 85, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  ferryLX: { name: '얼음 재는 한삼', type: 'spear', troops: 1120, attack: 90, defense: 92, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  smithLX: { name: '도끼 벼리는 곽쇠', type: 'infantry', troops: 1130, attack: 93, defense: 91, intellect: 76, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  fudaozhaoLX: { name: '부도소', type: 'infantry', troops: 1160, attack: 94, defense: 91, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  kanghuaiyingLX: { name: '강회영', type: 'cavalry', troops: 1150, attack: 95, defense: 89, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangjingrenLX: { name: '왕경인', type: 'cavalry', troops: 1150, attack: 95, defense: 91, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  hanqingLX: { name: '한경', type: 'infantry', troops: 1160, attack: 94, defense: 91, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  lisianLX: { name: '이사안', type: 'spear', troops: 1150, attack: 96, defense: 89, intellect: 78, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  luozhouhanLX: { name: '나주한', type: 'archer', troops: 1110, attack: 86, defense: 90, intellect: 80, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  gatekeeperLX: { name: '관음문의 수비대장', type: 'spear', troops: 1150, attack: 94, defense: 92, intellect: 76, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  liushouguangLX: { name: '유수광', type: 'horsearcher', troops: 1110, attack: 95, defense: 90, intellect: 70, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  lixiaoxiLX: { name: '이소희', type: 'infantry', troops: 1160, attack: 92, defense: 88, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  ambushLX: { name: '갈대숲의 대장', type: 'infantry', troops: 1160, attack: 94, defense: 90, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  raiderLX: { name: '청평을 친 대장', type: 'cavalry', troops: 1150, attack: 94, defense: 90, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  liuxunLX: { name: '유심', type: 'infantry', troops: 1160, attack: 91, defense: 95, intellect: 97, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  yangyanzhiLX: { name: '양연직', type: 'cavalry', troops: 1150, attack: 92, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  anyanzhiLX: { name: '안언지', type: 'spear', troops: 1150, attack: 91, defense: 92, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  xieyanzhangLX: { name: '사언장', type: 'cavalry', troops: 1150, attack: 97, defense: 91, intellect: 90, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangyanzhangLX: { name: '왕언장', type: 'spear', troops: 1150, attack: 101, defense: 94, intellect: 80, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  heguiLX: { name: '하괴', type: 'infantry', troops: 1160, attack: 93, defense: 93, intellect: 84, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  raftLX: { name: '몽충의 뱃대장', type: 'infantry', troops: 1160, attack: 93, defense: 93, intellect: 80, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
  pikemanLX: { name: '양나라의 기병대장', type: 'cavalry', troops: 1150, attack: 95, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  wangzanLX: { name: '왕찬', type: 'spear', troops: 1150, attack: 91, defense: 93, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  daisiyuanLX: { name: '대사원', type: 'cavalry', troops: 1150, attack: 92, defense: 90, intellect: 82, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhangchujinLX: { name: '장처근', type: 'spear', troops: 1150, attack: 90, defense: 92, intellect: 82, tactics: {}, growth: { troops: 50, attack: 3, defense: 3, intellect: 1 } },
  hanzhengshiLX: { name: '한정시', type: 'cavalry', troops: 1150, attack: 94, defense: 88, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  sonLX: { name: '아보기의 아들', type: 'cavalry', troops: 1150, attack: 95, defense: 88, intellect: 76, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  tuneiLX: { name: '독뇌', type: 'cavalry', troops: 1150, attack: 97, defense: 91, intellect: 78, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  abaojiLX: { name: '야율아보기', type: 'horsearcher', troops: 1110, attack: 97, defense: 94, intellect: 94, tactics: {}, growth: { troops: 48, attack: 4, defense: 2, intellect: 1 } },
  duyanqiuLX: { name: '두안구', type: 'cavalry', troops: 1150, attack: 94, defense: 90, intellect: 84, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  zhanghanjieLX: { name: '장한걸', type: 'cavalry', troops: 1150, attack: 86, defense: 87, intellect: 80, tactics: {}, growth: { troops: 50, attack: 4, defense: 2, intellect: 1 } },
  congqianLX: { name: '곽종겸', type: 'infantry', troops: 1160, attack: 94, defense: 89, intellect: 82, tactics: {}, growth: { troops: 55, attack: 3, defense: 3, intellect: 1 } },
};

for (const { id, model, name } of relief) officers[id] = { ...officers[model], name, fictional: true };
