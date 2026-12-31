import test from 'node:test';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { nameLines, edges, levelBadge, levelLayout } from '../src/render/readability.js';
import { drawRank } from '../src/battle/promotion.js';
import { battleRatio } from '../src/render/stage.js';
import { Camera } from '../src/render/camera.js';

test('모든 장수 이름의 글자가 빠짐없이 최대 세 줄에 남는다',()=>{
  for(const {name} of Object.values(officers)) {
    const lines=nameLines(name);
    assert.ok(lines.length<=3 && lines.every(Boolean),name);
    assert.equal(lines.join('').replaceAll(' ',''),name.replaceAll(' ',''),name);
  }
  assert.deepEqual(nameLines('백인대장 마르쿠스 페트로니우스'),['백인대장','마르쿠스','페트로니우스']);
});

test('이동 가능 칸은 맞닿은 선을 숨기고 공격 대상과 대각선은 분리한다',()=>{
  const marks=[{x:1,y:1,kind:'move'},{x:2,y:1,kind:'move'},{x:2,y:2,kind:'move'},{x:1,y:2,kind:'attack'}];
  assert.deepEqual(edges(marks,'move').map(c=>c.mask),[13,3,14]);
  assert.deepEqual(edges(marks,null).map(c=>c.mask),[9,3,6,12]);
  assert.deepEqual(edges([marks[0],marks[2]],null).map(c=>c.mask),[15,15]);
});

test('고밀도 전장 배율 상한과 확대 단계별 터치 좌표 일치',()=>{
  assert.equal(battleRatio(3),2);
  assert.equal(battleRatio(1.5),1.5);
  for(const dpr of [1,1.5,2,3,4]) {
    const ratio=battleRatio(dpr);
    const cam=new Camera(15,12);
    cam.resize(360*ratio,552*ratio,ratio);
    for(const zoom of [0,1,2,1]) {
      cam.setZoom(zoom);
      cam.moveTo(7.5,6);
      assert.equal(cam.tile/ratio,24*2**zoom);
      assert.deepEqual(cam.cellAt(180*ratio,281*ratio),{x:7,y:6});
    }
  }
});

test('25·50·100%에서 레벨, 병력 막대, 긴 이름, 승급 계급장이 서로 침범하지 않는다',()=>{
  const unit={general:true,officer:'liubang',type:'infantry',level:100};
  for(const ratio of [1,1.1,1.25,1.5,1.75,2]) for(const zoom of [1,2,4]){
    const tile=Math.round(24*ratio)*zoom;
    const layout=levelLayout(tile,ratio);
    assert.ok(layout.top>0 && layout.top+layout.height<tile);
    const gap=layout.barStart-layout.barBorder-(layout.edge+layout.width);
    assert.ok(gap/ratio >= (zoom===4 ? 3 : 2), '막대의 바깥 테두리 앞에 빈 공간이 남아야 한다');
    assert.ok(layout.width<=Math.ceil(tile*(zoom===1 ? .40 : .31)));
    assert.ok(layout.height<=Math.ceil(tile*(zoom===1 ? .38 : zoom===2 ? .23 : .17)));
    assert.ok(layout.barWidth>=tile*.32 && layout.barStart+layout.barWidth<tile);
    const height=zoom===1 ? 0 : (Math.round(Math.min(tile*.167,15*ratio))+1)*3+Math.max(1,Math.round(tile/48));
    for(const nameHeight of [0,height]){
      let count=0;
      drawRank({fillRect(x,y,w,h){
        count++;
        assert.ok(y>=nameHeight);
        assert.ok(y+h<=layout.top || x>=layout.barStart);
        assert.ok(y+h<=tile-Math.max(3,Math.round(tile/13))-Math.max(1,Math.round(tile/48)));
      }},0,0,tile,unit,layout,nameHeight);
      assert.ok(count);
    }
  }
});

test('아군과 적군의 실제 레벨을 그리며 같은 부대가 성장하거나 배율이 바뀌면 다시 그린다', t=>{
  const original=globalThis.document;
  t.after(()=>{if(original===undefined) delete globalThis.document; else globalThis.document=original;});
  const texts=[];
  globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},fillText(text){texts.push(text);}})})};
  const general={level:9,general:true};
  const enemy={level:31,general:false};
  const layout=levelLayout(48,1);
  const first=levelBadge(general,layout,true);
  assert.equal(levelBadge(general,levelLayout(48,1),true),first);
  assert.notEqual(levelBadge(enemy,layout,false),first);
  general.level=10;
  assert.notEqual(levelBadge(general,layout,true),first);
  levelBadge(general,levelLayout(96,1),true);
  levelBadge({level:123},levelLayout(48,2),false);
  assert.deepEqual(texts,['9','31','10','Lv.10','123']);
});
