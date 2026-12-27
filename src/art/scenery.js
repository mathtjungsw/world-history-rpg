import {landscape} from './landscape.js';

function generator(text) {
  let n=17;
  for(const c of text)n=Math.imul(n^c.charCodeAt(0),16777619);
  return ()=>((n=Math.imul(n,1664525)+1013904223)>>>0)/4294967296;
}

// Use scenario coordinates, never current unit positions or remaining objectives.
export function scenery(state,data=state,style=landscape(data)){
  const {rows,theme}=state, w=rows[0].length,h=rows.length;
  const parts=[];
  if(theme==='deck')return parts;
  const blocked=new Set();
  const reserve=(x,y)=>blocked.add(x+','+y);
  const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
  const entrance=(x,y)=>{
    reserve(x,y);
    for(const [i,j] of dirs)reserve(x+i,y+j);
  };
  for(const spec of [state,data]){
    for(const o of [...spec.win??[],...spec.lose??[],...spec.pickups??[]]){
      reserve(o.x,o.y);
      for(const [x,y] of o.cells??[])reserve(x,y);
    }
    if(spec.siege?.gate)entrance(...spec.siege.gate);
    for(const p of spec.siege?.passages??[]){
      for(const cell of p.cells??[])if(Array.isArray(cell))entrance(...cell);
    }
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)
    if('bBnN'.includes(rows[y][x]))entrance(x,y);
  const free=(x,y)=>rows[y]?.[x]==='.'&&!blocked.has(x+','+y);
  const rand=generator((data.title??'')+rows.join('/'));
  const dry=theme==='sand'||style.region==='arid', snow=style.season==='winter';
  const field=style.region==='east'||style.region==='tropical';
  const occupied=new Set((data.units??[]).map(u=>u.x+','+u.y));
  // A worn strip follows an uninterrupted run of open land. Fade both ends.
  let best=4,road;
  for(const [dx,dy] of [[1,0],[0,1]])for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    if(!free(x,y)||free(x-dx,y-dy))continue;
    let n=1;
    while(free(x+dx*n,y+dy*n))n++;
    const score=n+rand()*2+(rows[y-dy]?.[x-dx]==='c'||rows[y+n*dy]?.[x+n*dx]==='c'?3:0);
    if(n>=4&&score>best){
      best=score;road={x,y,dx,dy,n,kind:'road',snow,dry,seed:rand()};
    }
  }
  if(road)parts.push({...road,tracks:!['highland','lake'].includes(style.region)});
  const pool=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    if(!free(x,y)||occupied.has(x+','+y))continue;
    const near=dirs.map(([i,j])=>rows[y+j]?.[x+i]??'#').join('');
    const water=near.search(/[rd]/),town=near.includes('c'),ridge=near.includes('m');
    const edge=near.includes('#')||near.includes('f');
    const pick=rand();
    let kind;
    if(water>=0)kind='reed';
    else if(town)kind=pick<.32?'well':pick<.59?'fence':pick<.8?'ruin':'cart';
    else if(ridge)kind=pick<.75?'rock':'ruin';
    else if(edge)kind=pick<.3?'tent':pick<.56?'banner':pick<.75?'cart':'rock';
    else if(!dry&&!snow&&pick<.34)kind=field?'paddy':'farm';
    else kind=pick<.68?'relic':'rock';
    if((kind==='cart'||kind==='well')&&['highland','lake'].includes(style.region))kind='rock';
    const side=water>=0?water:rand()<.5?2:3;
    pool.push({kind,x,y,side,snow,dry,seed:rand(),priority:rand()+(town||water>=0 ? .52 : edge||ridge ? .26 : 0)});
  }
  const counts={};
  const limit=Math.ceil(pool.length*.23);
  let used=0;
  for(const p of pool.sort((a,b)=>b.priority-a.priority)){
    if(used>=limit)break;
    if(parts.some(q=>q.kind!=='road'&&Math.abs(q.x-p.x)+Math.abs(q.y-p.y)<2))continue;
    if((counts[p.kind]??0)>=(['reed','rock'].includes(p.kind)?5:2))continue;
    counts[p.kind]=(counts[p.kind]??0)+1;
    parts.push(p);used++;
  }
  return parts;
}

export function paintScenery(c,parts,size){
  for(const p of parts){
    const rand=generator(String(p.seed));
    c.save();
    c.translate(p.x*size,p.y*size);
    c.scale(size/64,size/64);
    const dot=(k,x,y,w=1,h=1)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)};
    const line=(k,x,y,u,v,b=1)=>{
      const n=Math.max(1,Math.abs(u-x),Math.abs(v-y));
      for(let i=0;i<=n;i++)dot(k,x+(u-x)*i/n,y+(v-y)*i/n,b,b);
    };
    if(p.kind==='road'){
      if(p.dy)c.transform(0,1,1,0,0,0);
      const length=p.n*64;
      for(let i=0;i<length;i++){
        const mid=32+8*Math.sin(i/54+p.seed*9)+3*Math.cos(i/26);
        const fade=Math.min(1,i/52,(length-i)/52);
        for(let j=-15;j<=15;j++){
          const edge=Math.max(0,1-Math.abs(j)/15);
          c.globalAlpha=fade*edge*(.34+rand()*.46);
          dot(p.snow?'#b2a994':p.dry?'#bb8751':'#be965f',i,mid+j);
        }
        if(p.tracks)for(const j of [-5,5]){
          c.globalAlpha=fade*(.1+rand()*.29);
          dot('#543820',i,mid+j,1,2);dot('#ffe4a2',i,mid+j+2);
        }
        c.globalAlpha=fade*.4;
        dot(rand()<.5?'#533922':'#efdfae',i,mid+rand()*22-11);
      }
      c.restore();continue;
    }
    const dark='#443324',wood='#936237',sun='#dbab69',shade='#251b1a70';
    const pale=p.snow?'#fff8e1':'#d6caab',stone='#928877';
    c.translate(p.side===0?50:p.side===1?14:18+Math.floor(rand()*29),p.side===2?18:p.side===3?59:34);
    c.globalAlpha=.91;
    dot(shade,-9,-2,22,3);dot('#33261740',-6,1,20,2);
    const rock=(x,y,r)=>{
      for(let j=0;j<r;j++){
        const w=r+Math.floor(j*.7);
        dot(dark,x-(w>>1),y-j,w+1);
        if(j)dot(j>=r-2?pale:stone,x-(w>>1),y-j,w-1);
      }
    };
    switch(p.kind){
      case 'rock':case 'ruin':
        if(p.kind==='ruin')for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){
          const x=i*7-10+j%2*2,y=-5-j*4;
          dot(dark,x,y,7,5);dot(stone,x,y,6,4);dot(pale,x,y,6);
        }
        rock(-6,0,6);rock(2,-1,8);rock(8,1,4);rock(-11,1,3);break;
      case 'reed':
        for(let i=-10;i<10;i+=2){
          const y=-4-Math.floor(rand()*12),x=i+Math.floor(rand()*6)-2;
          line('#465028',i,0,x,y);line(p.snow?pale:'#b9ae59',i+1,-1,x+1,y);
          if(i%4===0)dot('#79522f',x,y,2,4);
        }break;
      case 'farm':case 'paddy':
        dot('#71532a88',-14,-14,28,14);
        for(let j=0;j<4;j++){
          dot(p.kind==='paddy'?'#82a39b':'#cca257',-13,-13+j*3,26,2);
          for(let i=-12;i<13;i+=4){dot('#53602e',i,-14+j*3,2,3);dot('#cbd174',i,-14+j*3)}
        }break;
      case 'fence':
        for(const y of [-8,-4]){dot(dark,-12,y,25,3);dot(sun,-12,y,25)}
        for(const x of [-11,-1,9]){dot(dark,x,-11,3,12);dot(wood,x,-10,2,10);dot(sun,x,-11,2)}break;
      case 'well':
        dot(dark,-8,-7,17,8);dot(stone,-7,-6,15,5);dot(pale,-8,-8,17,3);dot('#253038',-5,-8,11,2);
        for(const x of [-8,7])dot(dark,x,-15,2,11);
        dot(wood,-10,-16,21,3);dot(sun,-10,-16,21);dot(sun,1,-13,1,6);break;
      case 'tent':
        for(let j=0;j<15;j++){
          dot(dark,-4-Math.floor(j*.62),j-15,9+j);
          dot('#a58158',-4-Math.floor(j*.62),j-15,7+j);
          dot(pale,-4-Math.floor(j*.62),j-15,1+j);
          if(j>5)dot(dark,-5-Math.floor((j-6)/3),j-15,1+Math.floor((j-6)*.65));
        }
        line(sun,-4,-15,4,-15);break;
      case 'cart':
        line(dark,5,-5,14,-2,2);dot(dark,-11,-10,19,7);dot(wood,-10,-9,17,5);
        for(const x of [-9,-2]){dot('#684828',x,-14,7,7);dot(sun,x,-14,6,5);dot(wood,x+3,-14,1,5)}
        dot(sun,-10,-7,17);
        for(const x of [-7,4]){dot(dark,x-3,-5,7,5);dot(dark,x-2,-6,5,7);dot(sun,x-1,-4,3,3);dot(wood,x,-3)}break;
      case 'banner':
        dot(dark,-4,-17,2,18);dot(sun,-4,-17,1,16);
        for(let i=0;i<13;i++){const y=-16+Math.round(Math.sin(i/3));dot('#642c23',i-2,y,1,9);dot('#aa4830',i-2,y,1,7);dot(sun,i-2,y+1)}
        rock(-4,1,4);break;
      case 'relic':
        line(dark,-11,-1,0,-9,2);line(sun,-11,-1,0,-9);
        line(dark,4,-11,10,-15,2);line(pale,4,-11,10,-15);
        dot(dark,-3,-8,11,8);dot(wood,-2,-7,9,6);dot(sun,2,-7,1,6);dot(pale,1,-5,3,2);break;
    }
    c.restore();
  }
}
