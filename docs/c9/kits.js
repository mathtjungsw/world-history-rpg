import {cast} from './cast.js'
export const weapons={s:'검',p:'장창',b:'활',f:'지휘 부채',g:'총',a:'화포',m:'흑요석 목검',c:'청동 곤봉',h:'극',d:'장병도'}
const mounts={r:'갈색 말',w:'회색 말',b:'흑마',e:'코끼리',v:'전차',a:'포차','-':'도보'}
// Weapon, mount (uppercase = barding), cloak. Game choices only.
const entries=`
liubang s - 88323b
xiangyu h B 6d2957
hannibal p r 316968
yisunsin b - 264d80
genghis b r 296974
alexander p b 853057
caesar s - a32537
yiseonggye b w 245782
caocao s B 363f88
napoleon a a 203e73
lishimin b R a53929
saladin s w 247255
jeanne p W 3555a0
wanggeon s r 375775
nobunaga g - 663775
washington s w 284772
liubei s - 236443
wellington s - 993944
richard s R b33230
scipio s - 8f3a29
gyeonhwon p B 772c3c
vercingetorix p r 3a704c
guanyu d r 196243
zhugeliang f - 326374
hanxin s - 3a4883
gwanggaeto b B 743237
gimyusin s W 8b3360
gyebaek p - 77412f
eulji f - 34556b
ganggamchan f - 554179
bolivar s w 284a75
suleiman s W 8f2645
belisarius p R 604179
timur p B 1c6476
tranhungdao p - a43d28
babur b r 286548
hashiba s - 9a5826
nelson s - 203e67
thutmose b v 216678
lakshmibai s w 9b4230
guanyiwu f - 765031
cyrus b w 7d3664
chandragupta p e 965428
charlemagne s R 374a83
zhuyuanzhang s B 982c24
sundiata b r 9b6021
pachacuti c - 9a342f
ashurbanipal b v 823b36
jayavarman p e 237469
shapur p W 8c3241
yuefei p W 2f6175
suvorov s - 24614b
baiqi s - 36324d
nurhaci b r b36823
huoqubing p w 9c3928
qijiguang s - 9a3c28
liuyu s - 374474
guoziyi p W 81343d
liyuanhao p B 764164
aguda b b 984629
yangsu p R 39477a
xiuge p B 216471
surena b w 863149
abumuslim f - 36303e
krishnadevaraya s r 93421c
itzcoatl m - 137567
charles5 s B 722944
baibars s r 217356
gustav s w 315783
sobieski p R 992e3a
bayinnaung p e 934525
ieyasu s - 443675
`
export const kits=new Map(entries.trim().split('\n').map(row=>{
 const [id,weapon,code,hex]=row.split(' '),key=code.toLowerCase()
 const heavy=key!==code,coat='rwb'.indexOf(key)
 return [id,{...cast[id],id,weapon,coat,heavy,mount:mounts[key]+(heavy?' · 마갑':''),color:'#'+hex}]
}))
export const resolve=unit=>kits.get(unit.officer)
