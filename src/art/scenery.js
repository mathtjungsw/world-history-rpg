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
    for(const o of [...spec.win??[],...spec.lose??[],...spec.pickups??[],...spec.route?.stages??[]]){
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
    // Leave the wheel ruts open. Put the largest props by shelter or a settlement.
    const onRoad=road && (road.dx ? y===road.y&&x>=road.x&&x<road.x+road.n
      : x===road.x&&y>=road.y&&y<road.y+road.n);
    if(onRoad)kind='relic';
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
    const plot=['farm','paddy'].includes(p.kind);
    const large=plot||['cart','tent'].includes(p.kind);
    const cx=large?29+Math.floor(rand()*7):p.side===0?50:p.side===1?14:18+Math.floor(rand()*29);
    const cy=large?(p.side===2?34:55):p.side===2?20:p.side===3?57:34;
    c.translate(cx,cy);
    const oval=(color,x,y,w,h)=>{
      for(let i=-h;i<=h;i++){
        const r=Math.round(w*Math.sqrt(1-i*i/(h*h)));
        dot(color,x-r,y+i,2*r+1);
      }
    };
    const light=p.snow?'#f7fbff':'#ffe2aa';
    const seedGrass=()=>{
      const x=Math.floor(rand()*43)-21,y=Math.floor(rand()*6)-2;
      dot(p.snow?'#dae2e4':p.dry?'#c7a26a':'#677138',x,y,2,2);
      dot(p.snow?'#fafafa':'#cfc173',x+1,y-1);
    };
    if(!plot){
      const radius=large?19:10;
      oval('#241b161e',large?5:2,-1,radius+1,large?7:4);
      oval(shade,large?4:1,-1,radius,large?4:2);
      oval('#1c191958',0,-1,radius-2,1);
    }
    c.globalAlpha=.95;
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
      case 'farm':case 'paddy': {
        // Following the contour gives each terrace a grassy lip and a shaded bank.
        const wet=p.kind==='paddy', tilt=rand()>.5?1:-1;
        const tone=wet?'#789587':'#916435';
        for(let row=0;row<3;row++){
          const start=-24+Math.floor(rand()*6),end=20+Math.floor(rand()*5);
          for(let x=start;x<=end;x++){
            const y=-23+row*8+Math.round(tilt*x*.105+1.6*Math.sin(x/10+row*.38));
            const edge=Math.min(x-start,end-x);
            const depth=Math.min(7,edge+2);
            dot('#44381f70',x,y+1,1,depth+2);
            dot(tone,x,y,1,depth);
            dot(wet?'#b2b891':'#ac8e4c',x,y+depth-1);
            if(edge<3||rand()<.12)continue;
            if(wet)dot('#c5d3ab',x,y+2);
            if((x+row)%3===0){
              for(const j of [1,4]){
                dot('#3a5026',x,y+j,2,2);
                dot(wet?'#7d9a39':'#cc9837',x,y+j-2,1,3);
                dot(wet?'#bad468':'#f6d770',x-1,y+j-2);
              }
            }
          }
        }
        for(let i=0;i<22;i++)seedGrass();
        break;
      }
      case 'fence':
        for(const y of [-8,-4]){dot(dark,-12,y,25,3);dot(sun,-12,y,25)}
        for(const x of [-11,-1,9]){dot(dark,x,-11,3,12);dot(wood,x,-10,2,10);dot(sun,x,-11,2)}break;
      case 'well':
        dot(dark,-8,-7,17,8);dot(stone,-7,-6,15,5);dot(pale,-8,-8,17,3);dot('#253038',-5,-8,11,2);
        for(const x of [-8,7])dot(dark,x,-15,2,11);
        dot(wood,-10,-16,21,3);dot(sun,-10,-16,21);dot(sun,1,-13,1,6);break;
      case 'tent': {
        // Ridge tent, lit from the upper left. Ropes terminate at two stakes.
        for(let i=0;i<21;i++){
          const x=-7-Math.round(i*.68),y=-25+i;
          dot(dark,x,y,19+Math.round(i*1.09),2);
          dot('#986947',x+1,y,17+Math.round(i*1.09));
          dot(i%5===0?'#ebcc97':'#cb9c67',-6+Math.round(i*.46),y,16);
          dot(p.snow?'#e9e6d8':'#efcf99',x+1,y,1+Math.floor(i*1.13));
          if(i>5)dot('#423226',-8-Math.floor((i-6)*.32),y,1+Math.floor((i-6)*.58));
        }
        for(const x of [-6,1,8])line('#8a6042',x,-24,x+10,-5);
        dot(light,-7,-26,19,2);
        line(light,-7,-24,-20,-5);
        line('#704833',-7,-21,-13,-4);
        dot('#73533c',-20,-4,41,3);dot('#b58755',-19,-4,23,2);
        dot('#342720',-12,-5,9,4);
        for(const d of [-1,1]){
          line('#dcc295',d*15,-15,d*25,0);
          dot(dark,d*25,-3,2,5);
        }
        if(p.snow)dot(light,3,-5,17,2);
        break;
      }
      case 'cart': {
        const wheel=(x,y)=>{
          oval('#392820',x,y,6,7);oval('#bb8749',x,y,5,6);oval('#4b3827',x,y,4,5);
          for(const d of [-1,1])line(sun,x-3,y-3*d,x+3,y+3*d);
          dot(wood,x-1,y-5,2,11);dot(light,x-1,y-1,3,3);
        };
        wheel(4,-11);
        for(const y of [-12,-7])line('#614029',5,y,24,y+5,2);
        dot(dark,-18,-17,27,11);
        for(const x of [-16,-5]){
          dot(dark,x,-24,11,11);dot('#be884a',x+1,-23,9,9);
          dot(light,x+1,-23,9,2);dot('#805631',x+4,-23,2,10);
          dot('#916335',x+1,-19,9);
        }
        for(const y of [-15,-12,-9]){
          dot(wood,-17,y,25,2);dot(sun,-17,y,25);
        }
        for(const x of [-16,5])dot(dark,x,-16,2,10);
        wheel(-6,-5);
        if(p.snow)dot(light,-16,-24,20,2);
        break;
      }
      case 'banner':
        dot(dark,-4,-17,2,18);dot(sun,-4,-17,1,16);
        for(let i=0;i<13;i++){const y=-16+Math.round(Math.sin(i/3));dot('#642c23',i-2,y,1,9);dot('#aa4830',i-2,y,1,7);dot(sun,i-2,y+1)}
        rock(-4,1,4);break;
      case 'relic':
        line(dark,-11,-1,0,-9,2);line(sun,-11,-1,0,-9);
        line(dark,4,-11,10,-15,2);line(pale,4,-11,10,-15);
        dot(dark,-3,-8,11,8);dot(wood,-2,-7,9,6);dot(sun,2,-7,1,6);dot(pale,1,-5,3,2);break;
    }
    if(large&&!plot)for(let i=0;i<12;i++)seedGrass();
    c.restore();
  }
}
