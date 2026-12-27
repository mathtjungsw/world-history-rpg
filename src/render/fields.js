// 열전과 전투 ID를 함께 사용한다. 아래 그림은 전투 자료의 사건을 표현한 장식이다.
const mud = {kind:'waterloo'};
export const fields = {
  zhouyu:{chibi:{kind:'fireboats',ignite:3,naval:true}},
  caocao:{
    chibi:{kind:'fireboats',ignite:1}, guanduSiege:{kind:'towers'},
    wuchao:{kind:'stores',ignite:3}, changban:{kind:'flight'}
  },
  liubei:{redCliff:{kind:'fireboats',ignite:3,naval:true},zhangfeiBridge:{kind:'flight',west:true}},
  hannibal:{alps:{kind:'pass'},cannae:{kind:'dust'}},
  scipio:{cannaeRiver:{kind:'dust',dusk:true}},
  napoleon:{pyramids:{kind:'giza'},hougoumont:mud,lahaye:mud,plancenoit:mud,guard:mud},
  wellington:{hougoumontGate:mud,laHaye:mud,erlonAttack:mud,greatSquares:mud,lastGuard:mud}
};

export function paintField(c,rows,style,active,mask,rand,size) {
  const {kind}=style;
  const w=rows[0].length*size,h=rows.length*size;
  function box(color,x,y,a,b) {
    c.fillStyle=color;
    c.fillRect(Math.round(x),Math.round(y),a,b);
  }
  function poly(color,...points) {
    c.fillStyle=color;
    c.beginPath();
    for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    c.fill();
  }
  function haze(x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(1,'transparent');
    box(g,x-r,y-r,2*r,2*r);
  }
  function flame(x,y) {
    haze(x,y,84,'#ff5300ee');
    for(let i=0;i<32;i++){
      const t=rand(i+5);
      box('#30222942',x-14+rand(i)*34-t*25,y-20-t*60,15,13);
      box('#ffb142',x-25+rand(i)*46,y-t*56,2,3);
    }
    for(let i=0;i<10;i++){
      const a=x-21+i*4,b=y-13-rand(i+7)*28;
      poly('#ef4411',a,y,a-6,b,a+10,y);
      poly('#ffaf18',a+1,y,a-2,b+9,a+7,y);
      box('#fff4a2',a+1,y-5,4,5);
    }
  }
  function house(x,y,straw) {
    box('#21191677',x-19,y-4,45,10);
    box(straw?'#af7337':'#ebd4ac',x-17,y-18,34,18);
    box('#694634',x+10,y-18,7,18);
    box('#422d23',x-5,y-12,8,12);
    for(const n of [-14,5])box('#493631',x+n,y-13,4,6);
    poly('#4d3026',x-22,y-16,x-12,y-32,x+12,y-32,x+22,y-16);
    for(let i=0;i<12;i++)box(straw?(i%2?'#dcab56':'#ffd07b'):(i%2?'#ac4930':'#c66541'),x-12-i*.65,y-31+i,24+i,1);
    if(straw)for(let j=0;j<3;j++)box('#f6ce75',x+10+j*5,y-6,4,6);
  }
  if(kind==='fireboats'){
    if(!active)return;
    mask(c,rows,'rs');
    const boats=style.naval?[[4,2],[5.8,1.15],[7,3.1],[6.3,7.4],[8,8.6],[9.7,7.8]] :
      [[12.9,1.2],[14,2.7],[14.25,5],[14.1,7.4],[13,9.7],[14,11]];
    for(const [a,b] of boats){
      const x=a*size,y=b*size;
      for(let i=0;i<23;i++)box(i%2?'#ff9d3888':'#f7531288',x-18+rand(i)*22,y+i*1.7,7+rand(i+1)*18,2);
      poly('#251c21',x-32,y-12,x+32,y-12,x+20,y+3,x-19,y+3);
      box('#a85a2d',x-24,y-9,49,5);
      box('#342125',x,y-48,3,40);
      flame(x,y-11);
    }
  } else if(kind==='towers'){
    mask(c,rows,'m.');
    for(const x of [5.45*size,9.5*size]){
      const y=88;
      haze(x,y,70,'#cb8233cb');
      for(let j=0;j<24;j++)box(j%2?'#ae783d':'#b68349',x-17-j,y-6+j,34+2*j,1);
      for(const a of [-16,12]) box('#452b1a',x+a,y-42,5,48);
      for(let j=0;j<4;j++)box('#734321',x-16,y-33+j*11,33,4);
      box('#d39950',x-20,y-44,40,11);
      for(let j=-20;j<21;j+=5)box('#583322',x+j,y-49,3,16);
      box('#492e21',x-4,y-75,3,32);
      poly('#ae291e',x-1,y-75,x+25,y-69,x-1,y-61);
    }
  } else if(kind==='stores'){
    mask(c,rows,'.');
    for(const [a,b] of [[7.5,4],[8.5,4],[8.5,6.9],[9.5,6.9],[9.5,5.6]]){
      house(a*size,b*size,true);
      if(active)flame(a*size,b*size-21);
    }
  } else if(kind==='flight'){
    const x=style.west?6:10,y=style.west?4:7;
    // 나무 교각과 피란 행렬은 다리 및 접근로에만 배치한다.
    mask(c,rows,style.west?'.':'b.');
    for(const r of [y,y+1]){
      for(let i=0;i<16;i++){
        if(style.west && i>=6 && i<=9){
          if(i===6 || i===9)box('#64422c',x*size+i*6,r*size+6,4,i===6?13:24);
          continue;
        }
        box(i%2?'#955f35':'#bf8a50',x*size+i*6,r*size,5,size);
      }
      for(const d of [1,44]){
        box('#523320',x*size,r*size+d,style.west?35:96,3);
        if(style.west)box('#523320',x*size+60,r*size+d,36,3);
      }
    }
    for(let i=0;i<14;i++){
      const a=x*size-14-i*12,b=(y+1.55)*size+rand(i)*12-i*2;
      box('#36292280',a-4,b,12,3);
      poly(['#725044','#b89765','#656058'][i%3],a-5,b,a,b-16,a+5,b);
      box('#432b23',a-3,b-17,6,6);
      poly('#e4c483',a-7,b-15,a,b-21,a+7,b-15);
      if(i%4===1){
        box('#693c24',a-9,b+5,20,9);
        box('#d5b77c',a-7,b+2,16,8);
        for(const d of [-7,4])box('#342221',a+d,b+12,5,5);
      }
    }
  } else if(kind==='giza'){
    mask(c,rows,'.');
    box('#e9b95862',0,0,w,h);
    for(const [x,y,r] of [[290,85,57],[155,99,91],[55,114,44]]){
      poly('#764d2b63',x,y,x+r+65,y+14,x+r,y-7);
      for(let i=0;i<r;i+=3){
        box(i%9?'#e8b861':'#f5d48a',x-i,y-r+i,1.24*i+1,3);
        box(i%9?'#936139':'#ac7440',x+.24*i,y-r+i,.76*i+1,3);
      }
      haze(x,y+12,r*.67,'#ffdb91a6');
    }
  } else if(kind==='pass'){
    mask(c,rows,'m');
    for(const [x,y,r] of [[60,80,65],[262,281,68],[530,95,85],[603,330,56],[114,509,78],[420,534,77]]){
      poly('#546375',x-r,y,x,y-r,x+r,y);
      poly('#9cb1c0',x-r,y,x,y-r,x-12,y-33);
      for(let i=0;i<22;i++){
        const a=rand(i)*2-1;
        poly(i%2?'#d0e1ef':'#fcffff',x,y-r,x+a*r*.66,y-r+Math.max(.68*Math.abs(a),rand(i+2)*.76)*r,x+a*r*.44,y-r*.63);
      }
    }
  } else if(kind==='dust'){
    mask(c,rows,'.f');
    box(style.dusk?'#83372944':'#d08c3544',0,0,w,h);
    for(let i=0;i<100;i++){
      const x=rand(i+4)*w,y=rand(i+134)*h;
      c.save();
      c.translate(x,y);
      c.rotate(-.25);
      c.scale(1,.24);
      haze(0,0,58+rand(i)*110,style.dusk?'#ffa0658f':'#f9d583a8');
      for(let n=0;n<12;n++)box('#ffecaa88',rand(n+i)*110-55,rand(n+41)*64-32,3,5);
      c.restore();
    }
  } else if(kind==='waterloo'){
    mask(c,rows,'.');
    box('#62433240',0,0,w,h);
    for(let j=0;j<4;j++)for(let x=0;x<w;x+=3){
      const y=h*(j+.35)/4+Math.sin(x/110+j)*32+rand(x)*4;
      box('#51302455',x,y-4,4,18);
      for(const n of [0,10])box('#543625a8',x,y+n,4,3);
      if(rand(x+j)>.88)box('#acb5ae9a',x,y+3,14,4);
    }
    for(let y=1;y<rows.length-1;y++)for(let x=1;x<rows[y].length-1;x++){
      if(rows[y][x]==='.' && rows[y][x-1]==='c' && rows[y-1][x]==='c')
        house((x+.5)*size,(y+.92)*size,false);
    }
  }
}
