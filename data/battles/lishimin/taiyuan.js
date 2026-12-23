import { J, T, X, come, fight, startle } from './kit.js';

// 615년부터 618년까지. 수나라가 무너지는 동안 태원에서 장안까지

// 황제가 돌궐에게 에워싸인 안문. 열여덟 살의 이세민이 깃발로 큰 군대가 온 것처럼 꾸몄다.
export const yanmen = fight('안문의 깃발', 'turk', `
  mmf.......ffmm
  mf..........fm
  f....f.......f
  ........f.....
  ..............
  ccc...........
  ccc......f....
  ........f.....
  f....f.......f
  mf..........fm
  mmf.......ffmm`, {
  ours: '수', bonus: 0,
  me: [['lishimin', 3, 5], ['yundingxing', 2, 4]],
  foe: [['shibi', 12, 5, 3, 'hold'], ['horsearcher', 9, 3], ['cavalry', 9, 6], ['cavalry', 10, 5], ['horsearcher', 11, 3, 0, 'hold'], ['horsearcher', 11, 7, 0, 'hold'], ['cavalry', 12, 4, 0, 'hold']],
  size: [4, 5], spots: [[3, 4], [3, 6], [2, 6]], choose: 'duanzhixuan zhangsunshunde liuhongji zhangsunwuji',
  win: { hold: 8 },
  turns: [
    [1, [], J(null, '수나라 양제가 안문에서 돌궐에게 에워싸였다. 태종은 군사를 모은다는 말을 듣고 둔위장군 운정흥의 진영에 들어갔다.'), J('lishimin', '깃발과 북을 넉넉히 가져가 의심스러운 군대로 보이게 하십시오. 시필은 나라 군대를 다 끌고 와 천자를 에워쌌습니다. 우리가 갑자기 구하러 오지 못할 것이라 여긴 것입니다.')],
    [3, [], J('lishimin', '낮에는 깃발을 수십 리에 잇고, 밤에는 징과 북을 서로 울리게 합시다. 적은 구원병이 구름처럼 모였다고 여겨 먼지만 보고도 달아날 것입니다.'), X('yundingxing', '열여덟 살 먹은 아이의 말인데, 틀린 데가 없군.')],
    [5, [come('shibi', 'horsearcher-2', 'horsearcher-3', 'cavalry-3')], X('shibi', '깃발이 저리 많은데 오는 군사는 왜 이리 적으냐? 앞으로 나가 보아라!')],
    [7, [], J(null, '군대가 곽현에 이르자 돌궐의 척후가 달려가 시필에게 알렸다. “황제의 군대가 크게 옵니다!”')],
  ],
});

// 작서곡. 아버지 이연이 견적아에게 겹겹이 에워싸였다.
export const lishanfei = fight('작서곡의 역산비', 'bandit', `
  mmmff......ffmm
  mmf.........fmm
  mf...........fm
  f..............
  ......f........
  ...............
  ......f........
  f..............
  mf...........fm
  mmf.........fmm
  mmmff......ffmm`, {
  ours: '수', name: '역산비', bonus: 12,
  me: [['lishimin', 1, 5], ['liyuan', 6, 5]],
  foe: [['zhendier', 12, 5, 3, 'hold'], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 9, 5], ['cavalry', 9, 2], ['cavalry', 9, 8], ['archer', 10, 4], ['archer', 10, 6], ['infantry', 11, 3, 0, 'hold'], ['infantry', 11, 7, 0, 'hold'], ['cavalry', 13, 5, 0, 'hold']],
  size: [4, 5], spots: [[1, 4], [1, 6], [2, 5]], choose: 'duanzhixuan zhangsunshunde liuhongji zhangsunwuji',
  win: 'zhendier',
  turns: [
    [1, [], T(null, '태원 유수가 된 당공 이연이 견적아를 치다가 작서곡에서 만났다. 이연의 군사는 고작 수천이었고, 적은 이연을 몇 겹으로 에워쌌다.'), X('liyuan', '너무 깊이 들어왔구나. 등을 맞대고 버텨라!')],
    [2, [], J(null, '태종은 가벼운 기병으로 포위를 뚫고 나아가며 활을 쏘았다. 향하는 곳마다 적이 쓰러졌다.'), X('lishimin', '아버지, 제 뒤로 붙으십시오!')],
    [5, [come('zhendier', 'infantry-3', 'infantry-4', 'cavalry-3')], X('zhendier', '저 어린놈 하나를 못 막느냐! 내가 나간다!')],
  ],
});

// 군사를 일으키자마자 돌궐 수만이 진양에 들이닥쳤다. 이연은 성문을 모두 열어 두었다.
export const openGates = fight('성문을 연 진양', 'turk', `
  f..........f..
  ..............
  ...........f..
  cccc..........
  ...c..........
  ....f.........
  ...c..........
  cccc..........
  ...........f..
  ..............
  f..........f..`, {
  ours: '의군',
  me: [['lishimin', 2, 5], ['liyuan', 1, 4]],
  foe: [['horsearcher', 8, 2], ['horsearcher', 8, 8], ['cavalry', 9, 4], ['cavalry', 9, 6], ['horsearcher', 10, 5], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 7, 0, 'hold'], ['horsearcher', 12, 5, 1, 'hold'], ['cavalry', 13, 4, 0, 'hold'], ['cavalry', 13, 6, 0, 'hold']],
  size: [5, 6], spots: [[3, 4], [3, 6], [2, 4], [2, 6]], choose: 'liuhongji zhangsunshunde duanzhixuan yinkaishan zhangsunwuji liuwenjing',
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '돌궐 수만이 진양을 덮쳤다. 가벼운 기병이 바깥성 북문으로 들어와 동문으로 나갔다. 이연은 군사를 갖춘 채 성문을 모두 열게 했다.'), X('liyuan', '문을 닫으면 겁먹은 줄 안다. 열어 두고, 들어오는 자만 쳐라.')],
    [4, [come('cavalry-3', 'cavalry-4', 'horsearcher-4')], T(null, '장수 왕강달이 천여 명을 데리고 나가 싸우다 모두 죽었다. 성안이 두려움에 떨었다.')],
    [6, [come('cavalry-5', 'cavalry-6')], T(null, '이연은 밤에 군사를 몰래 내보냈다가, 아침이면 다른 길에서 깃발을 세우고 북을 울리며 들어오게 했다. 구원병이 오는 것처럼 보였다.'), X('lishimin', '안문에서 쓴 깃발을 여기서 또 쓰는구나.')],
  ],
});

// 의군의 첫 출정. 아흐레 만에 다녀왔다.
export const xihe = fight('서하의 고덕유', 'sui', `
  ff......cccccc
  f.......c....c
  ......f.c....c
  ........cc...c
  ..f...........
  ..............
  ..f.....cc...c
  ........c....c
  ......f.c....c
  f.......c....c
  ff......cccccc`, {
  ours: '의군', bonus: 10, name: '서하',
  me: [['lishimin', 1, 5], ['lijiancheng', 1, 4]],
  foe: [['gaoderu', 11, 5, 3, 'hold'], ['spear', 8, 4], ['spear', 8, 5], ['infantry', 7, 3], ['infantry', 7, 7], ['archer', 8, 2, 0, 'hold'], ['archer', 8, 8, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['infantry', 10, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 5], [1, 6], [1, 3], [1, 7]], choose: 'duanzhixuan liuhongji wendayou zhangsunshunde yinkaishan zhangsunwuji',
  win: 'gaoderu',
  turns: [
    [1, [], T(null, '서하군이 명령을 따르지 않자 이연은 건성과 세민을 보냈다. 갓 모인 군사라 훈련이 안 되어 있었지만, 둘은 병사와 고생을 함께하고 적을 만나면 앞장섰다.'), X('lishimin', '길가의 과일 하나도 돈을 내지 않고는 먹지 마라. 훔친 자가 있으면 내가 임자를 찾아 물어 주겠다.')],
    [4, [come('infantry-3', 'infantry-4')], T(null, '성에 들어가려는 백성은 모두 들여보내 주었다. 군사와 백성이 다 고마워했다.')],
    [6, [], T('lishimin', '너는 들새를 가리켜 난새라고 하여 임금을 속이고 높은 벼슬을 얻었다. 내가 의로운 군사를 일으킨 것은 바로 아첨하는 자를 치기 위해서다!')],
  ],
});

// 곽읍. 비가 그친 아침, 성급한 송로생을 끌어냈다.
export const huoyi = fight('곽읍의 송로생', 'sui', `
  ..........ccc..
  .........cc.c..
  ..f......c..c..
  .........c..c..
  ......f..ccccc.
  ...............
  ..f............
  ..........f....
  mm.............
  fmmf......f....
  ffmmff.........`, {
  ours: '의군', bonus: 13,
  me: [['lishimin', 5, 9], ['duanzhixuan', 6, 9], ['liyuan', 2, 4]],
  foe: [['songlaosheng', 12, 5, 4, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 8, 4], ['cavalry', 8, 6], ['cavalry', 9, 6], ['archer', 9, 5], ['spear', 11, 6, 0, 'hold'], ['infantry', 12, 6, 0, 'hold'], ['archer', 11, 5, 0, 'hold'], ['cavalry', 13, 6, 0, 'hold'], ['archer', 10, 2, 0, 'guard']],
  size: [6, 7], spots: [[3, 4], [4, 9], [3, 5], [5, 10]], choose: 'liuhongji lijiancheng yinkaishan chaishao zhangsunshunde liuwenjing wendayou',
  win: 'songlaosheng',
  turns: [
    [1, [], T('lishimin', '송로생은 용감하나 꾀가 없습니다. 가벼운 기병으로 건드리면 나오지 않을 리 없습니다.'), T(null, '세민은 수십 기를 데리고 성 밑에서 채찍을 들어 가리키며 에워쌀 듯이 굴고 욕을 했다. 송로생이 성이 나 삼만을 끌고 나왔다.')],
    [3, [], T(null, '이연과 건성의 군사가 조금 밀렸다. 세민과 단지현은 남쪽 언덕에서 말을 달려 내려가 송로생의 진을 가르고 뒤로 나왔다.'), X('duanzhixuan', '칼이 다 이가 빠졌습니다. 소매에 핀 것이 꽃입니까, 피입니까?')],
    [5, [come('songlaosheng', 'spear-2', 'infantry-3', 'archer-2', 'cavalry-3')], X('songlaosheng', '애송이가 뒤로 돌았다고? 돌아서서 짓밟아라!')],
    [8, [startle('sui')], T(null, '의군이 소리쳤다. “송로생을 이미 사로잡았다!” 송로생의 군사가 크게 무너졌다.')],
  ],
});

// 해가 저문 뒤, 사다리도 없이 성벽을 올랐다.
export const huoyiWall = fight('해 질 녘의 곽읍 성벽', 'sui', `
  ff....ccccccc.
  f.....c.....c.
  ......c.....c.
  ..f...c..cc.c.
  ......c..cc.c.
  ......cc..c.c.
  ..f...c..cc.c.
  ......c.....c.
  ......c.....c.
  f.....c.....c.
  ff....ccccccc.`, {
  ours: '의군',
  me: [['lishimin', 1, 5], ['liuhongji', 2, 5]],
  foe: [['spear', 6, 5, 0, 'guard'], ['infantry', 6, 3, 0, 'hold'], ['infantry', 6, 7, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['infantry', 7, 5, 0, 'hold'], ['spear', 8, 5, 1, 'guard'], ['infantry', 8, 3], ['infantry', 8, 7], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['spear', 10, 5, 1, 'guard'], ['infantry', 11, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: 'duanzhixuan yinkaishan zhangsunshunde lijiancheng liuwenjing wendayou',
  win: { reach: [[10, 4], [10, 3], [11, 4], [11, 3], [11, 6], [11, 5]], to: '곽읍 관아' },
  turns: [
    [1, [], T(null, '송로생은 닫힌 성문 앞에서 말을 내려 해자로 뛰어들었고, 유홍기가 그 자리에서 베었다. 이미 해가 저물었지만 이연은 곧바로 성을 오르게 했다.'), X('liuhongji', '사다리가 없습니다. 어깨를 밟고 오르겠습니다!')],
    [4, [], T(null, '성을 칠 도구가 없어 장수와 병사들은 맨몸으로 붙어 올랐고, 마침내 성을 얻었다.')],
    [7, [come('infantry-3', 'infantry-6')], X('lishimin', '항복하는 자는 해치지 마라. 어제까지 수나라 백성이던 것은 우리도 같다.')],
  ],
});

// 위수 북쪽을 돌며 군사를 모으다 만난 유요자
export const jingyangTang = fight('경양의 유요자', 'bandit', `
  ff........ff..
  f..........f..
  ....rr........
  .....rr....f..
  ......rr......
  .......r......
  ......rr......
  .....rr....f..
  ....rr........
  f..........f..
  ff........ff..`, {
  ours: '의군', bonus: 10, name: '유요자의',
  me: [['lishimin', 1, 5], ['liuhongji', 2, 4]],
  foe: [['liuyaozi', 12, 5, 3, 'hold'], ['cavalry', 9, 4], ['cavalry', 9, 6], ['horsearcher', 10, 3], ['horsearcher', 10, 7], ['infantry', 9, 5], ['cavalry', 11, 2, 0, 'hold'], ['cavalry', 11, 8, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'], ['spear', 10, 5]],
  size: [5, 6], spots: [[2, 6], [1, 4], [1, 6], [2, 5]], choose: 'yinkaishan duanzhixuan zhangsunwuji fangxuanling pingyang houjunji',
  win: 'liuyaozi',
  turns: [
    [1, [], J(null, '태종이 앞장서 황하를 건너 위수 북쪽을 안정시켰다. 노인을 부축하고 아이 손을 잡은 백성이 날마다 천 명씩 군문을 찾아왔다.'), X('lishimin', '남은 것은 저 유요자뿐이다. 백성을 터는 자를 뒤에 두고 장안으로 갈 수는 없다.')],
    [4, [come('liuyaozi', 'infantry-2', 'cavalry-3', 'cavalry-4')], X('liuyaozi', '강을 건너는 놈부터 차례로 털어라!')],
    [6, [], J(null, '경양에 이르렀을 때 군사는 구만이었다. 유요자를 깨뜨리고 그 무리까지 거두었다.')],
  ],
});

// 장안. 이십만이 성을 에워쌌다.
export const changan = fight('장안 함락', 'sui', `
  ....ccccccccccc
  ....c.....c...c
  ....c..c..c...c
  ....cc.c..cc..c
  ....c.....c...c
  ........c.....c
  ....c.....c...c
  ....cc.c..cc..c
  ....c..c..c...c
  ....c.....c...c
  ....ccccccccccc`, {
  ours: '의군', bonus: 15,
  me: [['lishimin', 1, 5], ['liuhongji', 2, 4], ['duanzhixuan', 2, 6]],
  foe: [['yinshishi', 12, 5, 3, 'hold'], ['guyi', 11, 7, 3, 'hold'], ['spear', 4, 5, 0, 'guard'], ['infantry', 4, 3, 0, 'hold'], ['infantry', 4, 7, 0, 'hold'], ['archer', 5, 3, 0, 'hold'], ['archer', 5, 7, 0, 'hold'], ['infantry', 6, 5], ['spear', 7, 4], ['spear', 7, 6], ['archer', 8, 5, 0, 'guard'], ['infantry', 10, 5, 0, 'hold'], ['archer', 11, 3, 0, 'guard'], ['infantry', 12, 4, 0, 'hold']],
  size: [7, 8], spots: [[1, 4], [1, 6], [2, 5], [1, 3], [1, 7]], choose: 'yinkaishan chaishao pingyang fangxuanling zhangsunwuji houjunji lijiancheng dougui',
  win: 'yinshishi guyi',
  turns: [
    [1, [], T(null, '이연은 여러 번 사람을 보내 수나라를 받들겠다고 알렸지만 답이 없었다. 음세사와 골의가 어린 대왕을 받들고 성을 지켰다.'), J(null, '장안의 노인들이 고기와 술을 들고 군문을 찾아왔다. 태종은 위로해 돌려보내고 하나도 받지 않았다.')],
    [5, [come('infantry-4', 'spear-2')], X('lishimin', '성벽 위의 궁병부터 떼어 놓아라. 백성의 집에는 불을 놓지 마라!')],
    [9, [come('yinshishi', 'infantry-5')], X('yinshishi', '무덤을 파고 식구를 죽인 원수가 되었으니, 이제 항복할 길도 없다.')],
  ],
});

// 부풍. 장안을 얻자마자 설거의 아들이 쳐들어왔다.
export const fufeng = fight('부풍의 설인고', 'xueqin', `
  mmff.......ffmm
  mf...........fm
  f......f......f
  ....f..........
  ...........f...
  ...............
  ...........f...
  ....f..........
  f......f......f
  mf...........fm
  mmff.......ffmm`, {
  bonus: 11,
  me: [['lishimin', 1, 5], ['yinkaishan', 2, 5]],
  foe: [['xuerengao', 12, 5, 4, 'hold'], ['cavalry', 8, 4], ['cavalry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 8], ['spear', 9, 5], ['horsearcher', 10, 3], ['horsearcher', 10, 7], ['spear', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold'], ['cavalry', 13, 4, 0, 'hold'], ['cavalry', 13, 6, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 3]], choose: 'liuhongji duanzhixuan fangxuanling chaishao zhangsunwuji houjunji dougui',
  win: 'xuerengao',
  turns: [
    [1, [], T(null, '금성의 설거가 아들 설인고를 보내 부풍을 빼앗고 삼십만이라 큰소리치며 장안을 노렸다. 이연은 세민에게 군사를 주어 치게 했다.'), X('xuerengao', '장안이 새 주인을 맞았다더니, 스무 살짜리를 내보냈구나!')],
    [4, [come('xuerengao', 'spear-2', 'spear-3', 'cavalry-5', 'cavalry-6')], X('lishimin', '창을 앞에 세우고 말이 멈추면 쏘아라. 농서의 말은 처음 달릴 때만 무섭다.')],
    [7, [], T(null, '크게 지고 농산 언덕까지 쫓긴 설거가 신하들에게 물었다. “예부터 천자가 항복한 일이 있는가?”')],
  ],
});

// 낙양에서 물러나는 길. 쫓아올 줄 알고 세 곳에 군사를 숨겼다.
export const sanwang = fight('삼왕릉의 세 복병', 'sui', `
  mmmff......ffmm
  mff..........fm
  f....ff.......f
  .....f.........
  ...............
  ...............
  ...............
  .....f.........
  f....ff.......f
  mff..........fm
  mmmff......ffmm`, {
  bonus: 11,
  me: [['lishimin', 2, 5], ['shidanai', 4, 3]],
  foe: [['duanda', 12, 5, 4, 'hold'], ['infantry', 7, 4], ['infantry', 7, 6], ['cavalry', 8, 5], ['spear', 8, 3], ['spear', 8, 7], ['archer', 9, 4], ['archer', 9, 6], ['cavalry', 10, 5], ['infantry', 11, 3, 0, 'hold'], ['infantry', 11, 7, 0, 'hold'], ['archer', 11, 5, 0, 'hold'], ['cavalry', 13, 5, 0, 'hold']],
  size: [6, 7], spots: [[4, 7], [4, 4], [4, 6], [3, 5], [2, 6]], choose: 'liuhongji duanzhixuan qututong fangxuanling yinkaishan zhangsunwuji houjunji lijingTang',
  win: 'duanda',
  turns: [
    [1, [], T('lishimin', '막 관중을 얻어 뿌리가 굳지 않았다. 멀리 와서 동도를 얻은들 지킬 수 없다.'), J('lishimin', '적은 우리가 돌아가는 것을 보면 반드시 쫓아온다.'), J(null, '태종은 세 곳에 군사를 숨기고 기다렸다. 이윽고 단달이 만여 명을 이끌고 뒤따라와 삼왕릉을 지났다.')],
    [2, [startle('sui')], X('lishimin', '지금이다! 세 길에서 함께 일어나라!')],
    [5, [come('duanda', 'infantry-3', 'infantry-4', 'archer-3', 'cavalry-3')], X('duanda', '물러나는 군대라더니! 성문까지 뛰어라, 아니, 나를 두고 가지 마라!')],
  ],
});
