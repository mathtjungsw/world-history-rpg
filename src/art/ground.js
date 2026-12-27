import {scenery,paintScenery} from './scenery.js';
// 지도 좌표에서만 색을 정한다. 이동·확대·저장 복원으로 풀이나 돌의 위치가 바뀌지 않는다.
import {landscape, landscapes, seasons} from './landscape.js';
export const GROUND_SIZE = 64;
const S = GROUND_SIZE;
const clamp = x => Math.max(0,Math.min(1,x));
const mix = (a,b,t) => a+(b-a)*t;
const smooth = t => t*t*(3-2*t);

function randomFor(rows) {
  let seed = 2166136261;
  for (const row of rows) for (let i=0;i<row.length;i++)
    seed = Math.imul(seed ^ row.charCodeAt(i),16777619);
  return () => {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    return seed/4294967296;
  };
}

// 지형을 가로질러 이어지는 큰 색 덩어리부터 손바닥만 한 흙 얼룩까지.
function noise(width,height,period,random) {
  const stride = Math.ceil(width/period)+2;
  const values = Float32Array.from({length:stride*(Math.ceil(height/period)+2)},random);
  return (x,y) => {
    const u=x/period,v=y/period,i=u|0,j=v|0;
    const a=smooth(u-i),b=smooth(v-j),k=j*stride+i;
    return mix(mix(values[k],values[k+1],a),mix(values[k+stride],values[k+stride+1],a),b);
  };
}

// 주변 칸이 바닥에 드리우는 그늘, 자갈밭, 흙, 물가의 습기. 8픽셀 간격으로 계산한다.
function surroundings(rows,dry) {
  const stride = rows[0].length*8+1;
  const maps = Array.from({length:dry?5:4},()=>new Float32Array(stride*(rows.length*8+1)));
  for (let y=0;y<rows.length;y++) for (let x=0;x<rows[y].length;x++) {
    const c=rows[y][x];
    if (c==='.') continue;
    const rock=c==='m', tree=c==='f', fort=c==='c';
    for (let j=Math.max(0,y*8-8);j<=Math.min(rows.length*8,y*8+16);j++) {
      for (let i=Math.max(0,x*8-8);i<=Math.min(stride-1,x*8+16);i++) {
        const k=j*stride+i,dx=i/8-x-.5,dy=j/8-y-.5;
        const r=dx*dx+dy*dy;
        if (tree || rock || fort) {
          const shadow=1-((dx-.18)**2+(dy-.23)**2*1.35)/(rock?1.08:.88);
          maps[0][k]=Math.max(maps[0][k],shadow*(tree ? .95 : rock ? .78 : .6));
        }
        if (tree) continue;
        if(dry && 'rdbBnN'.includes(c)) maps[4][k]=Math.max(maps[4][k],1-r/1.5);
        const channel=rock?1:fort?2:3;
        maps[channel][k]=Math.max(maps[channel][k],1-r/(rock?1.45:fort?1.25:1.1));
      }
    }
  }
  return {maps,stride};
}
function sample(map,k,s,fx,fy) {
  return mix(mix(map[k],map[k+1],fx),mix(map[k+s],map[k+s+1],fx),fy);
}

// 어두운 풀, 볕을 받은 풀, 다져진 땅, 돌가루의 순서다.
const temperate = [[64,86,42],[165,166,82],[173,143,89],[133,122,91]];
const sand = [[151,112,63],[229,201,132],[188,144,85],[141,111,75]];
const snow = [[127,149,156],[238,240,230],[181,178,154],[122,134,138]];

export function* groundPixels(rows,theme='',style={}) {
  const width=rows[0].length*S,height=rows.length*S;
  const data=new Uint8ClampedArray(width*height*4);
  const random=randomFor(rows);
  const broad=noise(width,height,115,random), patch=noise(width,height,39,random);
  const rough=noise(width,height,13,random), fine=noise(width,height,4,random);
  // 갑판의 돛대와 돛은 육상의 산과 숲과 같은 기호를 쓴다.
  const oceanOnly=theme==='deck' || rows.every(row=>/^[sw]+$/.test(row));
  if(oceanOnly) {
    yield* paintWater(rows,theme,width,data,patch,rough,fine,random,'sw');
    return {width,height,data};
  }
  const {region,season}=style;
  const dry=region==='arid'||region==='nile';
  const {maps,stride}=surroundings(rows,dry);
  const colors=theme==='snow'?snow:theme==='sand'&&!dry?sand:landscapes[region]??temperate;
  const [earth,stone]=colors.slice(2);
  const tintGrass=seasons[season] && !dry && theme!=='snow' && theme!=='sand';
  const [dark,light]=tintGrass?colors.slice(0,2).map((rgb,i)=>rgb.map((v,j)=>mix(v,seasons[season][i][j],.72))):colors;
  const reeds=[66,116,54], meadow=[158,175,68];
  const grass=theme!=='snow' && theme!=='sand';
  function tint(x,y,value) {
    if(x<0||x>=width||y<0||y>=height) return;
    const k=(y*width+x)*4;
    data[k]+=value; data[k+1]+=value; data[k+2]+=value*.77;
  }
  function paintRow(y) {
    const fy=(y%8)/8;
    for (let x=0;x<width;x++) {
      const k=(y>>3)*stride+(x>>3),fx=(x%8)/8;
      const shade=sample(maps[0],k,stride,fx,fy);
      const gravel=sample(maps[1],k,stride,fx,fy);
      const worn=sample(maps[2],k,stride,fx,fy);
      const bank=sample(maps[3],k,stride,fx,fy);
      const wet=dry && theme!=='snow'
        ? smooth(clamp(sample(maps[4],k,stride,fx,fy)*(region==='nile'?1.6:1)-.2)) : 0;
      const a=broad(x,y), b=patch(x,y), c=rough(x,y), d=fine(x,y);
      const grain=random()-.5;
      const uneven=(c-.5)*.37+(d-.5)*.21+grain*.12;
      const brightness=clamp(.12+a*.48+b*.35+uneven-shade*.39-bank*.25);
      const soil=smooth(clamp((a*.55+(1-b)*.45+uneven*.56-.58)*4+worn*1.75+gravel*.63));
      const stones=clamp(gravel*1.2+uneven-.23);
      const detail=(d-.5)*16+grain*17-shade*19;
      const at=(y*width+x)*4;
      for (let z=0;z<3;z++) {
        let base=mix(dark[z],light[z],brightness);
        if(wet>0) {
          base=mix(base,mix(reeds[z],meadow[z],brightness),wet);
        }
        const color=mix(mix(base,earth[z],soil),stone[z],stones)+detail;
        data[at+z]=Math.round(color/4)*4;
      }
      data[at+3]=255;
    }
    // 이미 칠한 위쪽 줄에만 풀잎과 자갈을 얹는다.
    for (let x=2;x<width-4;x++) {
      if(random()>.039) continue;
      const k=(y>>3)*stride+(x>>3);
      const gravel=maps[1][k], worn=maps[2][k];
      const n=patch(x,y), v=random();
      if (v<.055+gravel*.55+worn*.19) {
        const wide=random()<.16+gravel*.30;
        tint(x+1,y,-49); tint(x,y,-30); tint(x,y-1,47);
        if (wide) {
          tint(x+2,y,-30); tint(x+1,y-1,16); tint(x,y-2,36); tint(x-1,y-1,20);
        }
      } else if (grass && v<.12+n*.64 && worn<.58) {
        tint(x,y,-36); tint(x+1,y,-20); tint(x,y-1,26);
        if (random()<.33) {
          tint(x-1,y-2,38); tint(x+1,y-2,-19); tint(x+2,y-3,32);
          tint(x,y-3,20); tint(x+2,y,-15);
        }
      } else if (!grass) {
        tint(x,y,-19); tint(x+1,y,-11); tint(x,y-1,23);
      }
    }
  }
  for (let y=0;y<height;y++) {
    paintRow(y);
    if ((y+1)%32===0) yield;
  }
  if (rows.some(row=>row.includes('m')))
    yield* paintRidges(rows,theme,width,height,data,patch,rough,fine,random);
  if (rows.some(row=>row.includes('f')))
    yield* paintForest(rows,theme,width,data,patch,fine,random,style);
  if (rows.some(row=>/[rdbBnN]/.test(row)))
    yield* paintRiver(rows,theme,width,data,patch,rough,fine,random);
  if (rows.some(row=>/[sw]/.test(row)))
    yield* paintWater(rows,theme,width,data,patch,rough,fine,random,'sw');
  return {width,height,data};
}

// 한 전장의 지면만 보관한다. 확대나 카메라 이동에는 재생성하지 않는다.
let current;
export async function prepareGround(state,dataSpec=state) {
  const needed=state.theme==='deck'?/[sw]/:/[.fmrdbBnNsw]/;
  if (!state.rows.some(row=>needed.test(row))) return;
  const style=landscape(dataSpec);
  const props=scenery(state,dataSpec,style);
  const key=style.region+':'+style.season+':'+state.rows.join('/')+JSON.stringify(props);
  if (current?.key===key && current.theme===state.theme) {
    current.rows=state.rows;
    return;
  }
  const task=groundPixels(state.rows,state.theme,style);
  let start=performance.now(),step=task.next();
  while (!step.done) {
    if (performance.now()-start>12) {
      await new Promise(resolve=>setTimeout(resolve,0));
      start=performance.now();
    }
    step=task.next();
  }
  const {width,height,data}=step.value;
  const canvas=document.createElement('canvas');
  canvas.width=width; canvas.height=height;
  const context=canvas.getContext('2d');
  if (!context) return; // 메모리가 부족할 때 기존 타일로 그린다.
  context.putImageData(new ImageData(data,width,height),0,0);
  if(props.length)paintScenery(context,props,S);
  current={key,rows:state.rows,theme:state.theme,canvas};
}

export function groundOf(state) {
  return current && current.rows===state.rows && current.theme===state.theme ? current.canvas : null;
}

// 산악 칸 안쪽에서만 높이를 투영한다. 인접한 산 사이에는 경계를 두지 않는다.
export function* paintRidges(rows,theme,width,height,data,patch,rough,fine,random) {
  const snow=theme==='snow', sand=theme==='sand';
  const scale=noise(width+height,height,24,random);
  const split=noise(width+height,height,8,random);
  const ridge=v=>1-Math.abs(v*2-1);
  const heights=new Float32Array(width*height);
  for (let j=0;j<rows.length;j++) {
    for (let i=0;i<rows[j].length;i++) {
      if (rows[j][i]!=='m') continue;
      const edges=[];
      for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++) {
        const mark=rows[j+dy]?.[i+dx];
        if(mark && mark!=='m') edges.push([dx,dy]);
      }
      for(let y=j*S;y<(j+1)*S;y++) for(let x=i*S;x<(i+1)*S;x++) {
        const u=x%S+.5,v=y%S+.5;
        let dist=40;
        for(const [dx,dy] of edges) {
          const a=dx<0?u:dx>0?S-u:0,b=dy<0?v:dy>0?S-v:0;
          dist=Math.min(dist,Math.sqrt(a*a+b*b));
        }
        const r=rough(x,y),f=fine(x,y);
        const edge=dist+13*(r-.5)+5*(f-.5)-7;
        if(edge<=0) continue;
        const t=x+y*.18+r*6+patch(x,y)*19;
        const mass=patch(x,y)*26+ridge(scale(t,y*.88))*22;
        heights[y*width+x]=Math.min(edge*1.27,5+mass*.81)
          +ridge(split(t,y*.8))*2.6+f*1.4+r*3;
      }
    }
    yield;
  }
  // 위쪽 줄부터 암벽을 쌓아 앞쪽 사면이 뒤쪽을 가리게 한다.
  const top=new Int32Array(width).fill(-1);
  for(let y=0;y<height;y++) {
    for(let x=0;x<width;x++) {
      const k=y*width+x,h=heights[k];
      if(!h) { top[x]=-1; continue; }
      let py=Math.max(0,y-Math.floor(h*.75));
      if(y>=S && rows[Math.floor(y/S)-1][Math.floor(x/S)]!=='m')
        py=Math.max(py,y-y%S+Math.floor(rough(x,y-y%S)*9));
      py=Math.min(py,y);
      const dx=(x+1<width && heights[k+1]||h)-(x && heights[k-1]||h);
      const dy=(heights[k+width]||h)-(heights[k-width]||h);
      const light=(dx*.82+dy*.46+1.1)/Math.sqrt(4+dx*dx+dy*dy);
      const seam=x && x+1<width ? Math.max(0,heights[k+1]+heights[k-1]-2*h) : 0;
      const tone=46+h*1.5+light*72-seam*16+38*(rough(x,y)-.5);
      const cap=snow && h+9*light>23;
      const moss=!snow && !sand && h<17 && rough(x,y)+fine(x,y)*.5>.81;
      const start=top[x]<0?py:Math.min(py,top[x]+1);
      top[x]=py;
      for(let row=start;row<=py;row++) {
        const at=(row*width+x)*4;
        const shade=4*Math.round((tone+(random()-.5)*33-(py-row)*10)/4);
        const v=cap?shade*.59+105:moss?shade*.73:snow?shade*.75+29:shade;
        data[at]=v+(snow?-9:sand?30:7);
        data[at+1]=v+(moss?20:sand?8:0);
        data[at+2]=v+(snow?8:moss?-29:sand?-20:-14);
      }
    }
    if(y%32===0) yield;
  }
}

// 숲 전체에 묘목과 큰 나무를 섞고 뒤쪽부터 겹친다. 이웃 숲으로만 가지가 넘어간다.
export function* paintForest(rows,theme,width,data,patch,fine,random,{region,season}={}) {
  const palms=['arid','nile','india','tropical'].includes(region);
  const bamboo=region==='east'||region==='tropical';
  const snow=theme==='snow', sand=theme==='sand', trees=[];
  function pixel(x,y) {
    return x>=0 && x<width && y>=0 && rows[Math.floor(y/S)]?.[Math.floor(x/S)]==='f'
      ? (y*width+x)*4 : -1;
  }
  for(let j=0;j<rows.length;j++) for(let i=0;i<rows[j].length;i++) {
    if(rows[j][i]!=='f') continue;
    const ox=i*S,oy=j*S;
    for(let v=0;v<3;v++) for(let u=0;u<3;u++) {
      let x=ox+Math.round(11+21*u+(random()-.5)*13);
      let y=oy+Math.round(11+20*v+(random()-.5)*12);
      const density=patch(x,y);
      const pine=random()<(snow ? .8 : palms ? 0 : sand ? .04 : region==='europe' ? .53 : .1+density*.35);
      const small=(u!==1 || v!==1) && random()<.24;
      let r=Math.round((small?5:10)+random()*5+density*2);
      const left=u===0 && rows[j][i-1]!=='f', right=u===2 && rows[j][i+1]!=='f';
      const top=v===0 && rows[j-1]?.[i]!=='f', bottom=v===2 && rows[j+1]?.[i]!=='f';
      if(left || right || top || bottom) {
        r=Math.min(r,8+Math.floor(random()*5));
        if(left) x=Math.max(x,ox+r+1);
        if(right) x=Math.min(x,ox+S-r-2);
        if(top) y=Math.max(y,oy+Math.ceil(r*(pine?1.54:1))+1);
        if(bottom) y=Math.min(y,oy+S-Math.ceil(r*1.18)-1);
      }
      if(u===0 && !left) x-=2;
      if(u===2 && !right) x+=2;
      if(!snow && ['savanna','steppe','highland'].includes(region)) r=Math.round(r*.77);
      if(!snow && region==='tropical') r+=2;
      const base=y+Math.floor(r*(pine?1.18:1));
      trees.push({x,y,r,pine,base,warm:random()*26+density*18});
      for(let b=-6;b<=6;b++) for(let a=-r;a<=r;a++) {
        if(a*a/(r*r)+b*b/36>1) continue;
        const k=pixel(x+a+4,base+b);
        if(k>=0) for(let c=0;c<3;c++) data[k+c]*=.57;
      }
    }
  }
  trees.sort((a,b)=>a.base-b.base);
  let count=0;
  for(const {x,y,r,pine,base,warm} of trees) {
    for(let py=y;py<=base;py++) for(let dx=-1;dx<=1;dx++) {
      const k=pixel(x+dx,py);
      if(k>=0) {
        data[k]=dx?48:107; data[k+1]=dx?37:76; data[k+2]=dx?22:43;
      }
    }
    // 각 잎 무리의 왼쪽 위에 햇빛을 주고 아래쪽에는 짙은 그림자를 둔다.
    function leaves(cx,cy,rx,ry,light) {
      for(let py=Math.floor(cy-ry);py<=cy+ry;py++) for(let px=Math.floor(cx-rx);px<=cx+rx;px++) {
        const k=pixel(px,py);
        if(k<0) continue;
        const a=(px-cx)/rx,b=(py-cy)/ry;
        const grain=random()-.5, n=fine(px,py)-.5;
        const d=a*a+b*b-n*.48-grain*.29;
        if(d>1) continue;
        const l=light-a*.25-b*.41-d*.33+n*.54+grain*.32;
        const t=Math.round(clamp(l)*8)/8;
        const frost=snow && l>.4;
        data[k]=frost?119+t*123:18+t*(65+warm)+(sand?38:0);
        data[k+1]=frost?144+t*109:42+t*(100+warm*.55)+(sand?14:0);
        data[k+2]=frost?163+t*91:25+t*(40-warm*.46)+(pine?9:0);
        if(!snow && !pine) {
          if(season==='autumn') {
            data[k]=66+t*164; data[k+1]=29+t*(53+warm*2); data[k+2]=20+t*18;
          } else if(season==='spring') {
            data[k]+=40*t; data[k+1]+=35*t;
            if(warm>28 && t>.6) {data[k]=218;data[k+1]=132+t*57;data[k+2]=116+t*72;}
          } else if(season==='winter') {
            data[k]=43+t*79; data[k+1]=42+t*61; data[k+2]=36+t*49;
          } else if(region==='tropical'||season==='summer') {
            data[k]*=.72; data[k+2]+=15;
          }
        }
      }
    }
    if(!snow && palms && (warm>19 || region==='nile')) {
      // 각 잎을 아래로 휘게 그리고 그늘에서 볕이 드는 순으로 겹친다.
      for(let j=0;j<9;j++) {
        const angle=j*2.4+warm;
        for(let i=0;i<r+2;i++) {
          const u=i/r;
          const px=Math.round(x+Math.cos(angle)*i);
          const py=Math.round(y+Math.sin(angle)*i*.8-r*.44+u*u*r*.52);
          for(let d=-1;d<=2;d++) {
            const k=pixel(px,py+d);
            if(k<0) continue;
            const l=(d===-1?1:d===0 ? .72 : .22)*(.7+.3*Math.cos(angle));
            data[k]=27+105*l;data[k+1]=62+105*l;data[k+2]=31+24*l;
          }
        }
      }
    } else if(!snow && bamboo && warm<15 && !pine && !season) {
      for(let i=-2;i<=2;i++) {
        const xx=x+i*3, tip=y-r+(i*i);
        for(let yy=tip;yy<base;yy++) {
          const k=pixel(xx,yy);
          if(k>=0){data[k]=99;data[k+1]=122;data[k+2]=46;}
        }
        leaves(xx,tip+4,4,7,.69);
        leaves(xx+2,y+2,4,6,.55);
      }
    } else if(pine) {
      for(let i=0;i<4;i++) {
        const w=r*(.84-i*.16);
        leaves(x,y+r*(.41-i*.48),w,r*.48,.42+i*.07);
      }
    } else {
      leaves(x,y,r,r*.83,.32);
      for(let i=0;i<7;i++) {
        const angle=i*2.4, size=r*(.34+random()*.26);
        const dy=Math.sin(angle)*.5;
        leaves(x+Math.cos(angle)*r*.53,y+dy*r,size,size*.88,.51-dy*.29);
      }
      leaves(x-r*.13,y-r*.33,r*.49,r*.43,.77);
    }
    if(++count%40===0) yield;
  }
}

// 강둑은 육지와 맞닿은 쪽에서만 안으로 깎는다. 도하로는 물 위에 따로 그린다.
export function* paintRiver(rows,theme,width,data,patch,rough,fine,random) {
  yield* paintWater(rows,theme,width,data,patch,rough,fine,random,'rdbBnN');
}

// 강과 바다는 같은 해안선을 사용한다. 바다는 지도 전체 좌표로 긴 파도와 포말을 잇는다.
function* paintWater(rows,theme,width,data,patch,rough,fine,random,marks) {
  const wet='rdbBnNsw';
  const bank=theme==='snow'?[182,192,181]:theme==='sand'?[204,166,107]:[154,132,86];
  const wave=noise(width,rows.length*S*4+40,11,random);
  for(let j=0;j<rows.length;j++) {
    for(let i=0;i<rows[j].length;i++) {
      const mark=rows[j][i];
      if(!marks.includes(mark)) continue;
      const ford=mark==='r';
      const land=(dx,dy)=>{
        const c=rows[j+dy]?.[i+dx];
        return c!==undefined && !wet.includes(c);
      };
      const l=land(-1,0),r=land(1,0),t=land(0,-1),b=land(0,1);
      const corners=[land(-1,-1),land(1,-1),land(-1,1),land(1,1)];
      for(let v=0;v<S;v++) for(let u=0;u<S;u++) {
        const x=i*S+u,y=j*S+v,k=(y*width+x)*4;
        const left=u<S/2,up=v<S/2;
        const a=left?u+.5:S-u-.5,h=up?v+.5:S-v-.5;
        const side=left?l:r,end=up?t:b;
        let gap=Math.min(l?u+.5:64,r?S-u-.5:64,t?v+.5:64,b?S-v-.5:64);
        if(side && end && a<25 && h<25) gap=25-Math.hypot(25-a,25-h);
        else if(!side && !end && corners[(up?0:2)+(left?0:1)]) gap=Math.min(gap,Math.hypot(a,h));
        const c=rough(x,y),f=fine(x,y),p=patch(x,y);
        const sea=mark==='s'||mark==='w';
        const hull=theme==='deck';
        const depth=hull ? gap-6 : gap-8+(c-.5)*8+(f-.5)*3+(p-.5)*6;
        if(sea) data[k+3]=255;
        if(hull && depth<0) {
          const rim=gap<1||gap>5?-44:gap<2?58:0;
          data[k]=119+rim; data[k+1]=72+rim; data[k+2]=41+rim;
          continue;
        }
        if(depth < -5) {
          if(depth>-10 && c>.58 && f>.52 && theme!=='snow' && theme!=='sand') {
            const blade=random()*46;
            data[k]=47+blade; data[k+1]=68+blade; data[k+2]=30+blade*.4;
          }
          continue;
        }
        const grain=random()-.5;
        if(depth<0) {
          const shade=grain*47+(f-.5)*38+(f>.64 && c>.5 ? (grain>.1?41:-41) : 0)+(depth>-1.5?-46:depth>-3?20:0);
          const blend=clamp((depth+5)/2.5);
          for(let z=0;z<3;z++) data[k+z]=mix(data[k+z],bank[z]+shade,blend);
          continue;
        }
        const line=y*4+c*9+p*13;
        const ripple=wave(x,line);
        const surf=clamp(1-depth/12);
        const glint=clamp((ripple-.73)*6);
        let tone=(ripple-.5)*31+(c-.5)*16+(p-.5)*23+grain*10;
        if(depth<1.4 && !sea) tone+=50+f*45;
        if(sea) {
          const rapid=mark==='w';
          const shallow=clamp(1-depth/26);
          const swell=Math.sin(x*.084+p*5+y*.023)*3+Math.sin(x*.23+y*.08)*1.2;
          const phase=(y+12+swell+5*c+9*p)%(rapid?12:21);
          const foam=depth<1+f*1.6 || (depth<6 && ripple>.76);
          let shine=tone+glint*42+shallow*12;
          if(rapid) {
            shine+=phase<2.5 && ripple>.36 ? 58+f*41+ripple*20 : phase<5 ? -20 : 0;
          } else if(phase<1.5 && ripple>.53) shine+=26;
          if(foam) shine+=41+grain*38;
          data[k]=(rapid?28:13)+shine+shallow*21;
          data[k+1]=(rapid?74:96)+shine+shallow*41+p*14;
          data[k+2]=(rapid?111:142)+shine+shallow*14;
        } else if(ford) {
          const pebble=f>.77 && c>.54;
          tone+=glint*49;
          data[k]=55+tone+surf*47+(pebble?52:0);
          data[k+1]=148+tone+surf*24+(pebble?13:0);
          data[k+2]=159+tone+surf*6-(pebble?17:0);
        } else {
          const crest=(y+Math.sin(x*.29+c)*1.75+4*p+2*c)%11;
          if(crest<1.6 && ripple>.43) tone+=67+glint*35;
          else if(crest<3) tone-=14;
          tone+=glint*42;
          data[k]=26+tone+surf*30;
          data[k+1]=76+tone+surf*48;
          data[k+2]=106+tone+surf*31;
        }
      }
    }
    yield;
  }
}
