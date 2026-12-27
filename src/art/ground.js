// 지도 좌표에서만 색을 정한다. 이동·확대·저장 복원으로 풀이나 돌의 위치가 바뀌지 않는다.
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
function surroundings(rows) {
  const stride = rows[0].length*8+1;
  const maps = Array.from({length:4},()=>new Float32Array(stride*(rows.length*8+1)));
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

export function* groundPixels(rows,theme='') {
  const width=rows[0].length*S,height=rows.length*S;
  const data=new Uint8ClampedArray(width*height*4);
  const random=randomFor(rows);
  const broad=noise(width,height,115,random), patch=noise(width,height,39,random);
  const rough=noise(width,height,13,random), fine=noise(width,height,4,random);
  const {maps,stride}=surroundings(rows);
  const [dark,light,earth,stone]=theme==='snow'?snow:theme==='sand'?sand:temperate;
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
      const a=broad(x,y), b=patch(x,y), c=rough(x,y), d=fine(x,y);
      const grain=random()-.5;
      const uneven=(c-.5)*.37+(d-.5)*.21+grain*.12;
      const brightness=clamp(.12+a*.48+b*.35+uneven-shade*.39-bank*.25);
      const soil=smooth(clamp((a*.55+(1-b)*.45+uneven*.56-.58)*4+worn*1.75+gravel*.63));
      const stones=clamp(gravel*1.2+uneven-.23);
      const detail=(d-.5)*16+grain*17-shade*19;
      const at=(y*width+x)*4;
      for (let z=0;z<3;z++) {
        const base=mix(dark[z],light[z],brightness);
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
  return {width,height,data};
}

// 한 전장의 지면만 보관한다. 확대나 카메라 이동에는 재생성하지 않는다.
let current;
export async function prepareGround(state) {
  if (state.theme==='deck' || !state.rows.some(row=>/[.fm]/.test(row))) return;
  if (groundOf(state)) return;
  const key=state.rows.join('/');
  if (current?.key===key && current.theme===state.theme) {
    current.rows=state.rows;
    return;
  }
  const task=groundPixels(state.rows,state.theme);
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
  current={key,rows:state.rows,theme:state.theme,canvas};
}

export function groundOf(state) {
  return current && current.rows===state.rows && current.theme===state.theme ? current.canvas : null;
}
