import assert from 'node:assert/strict';
import test from 'node:test';
import { TYPES } from '../src/battle/rules.js';
import { corps } from '../src/battle/corps.js';
import { census } from '../tools/balance/census.mjs';

const base = {
  name:'보병', type:'infantry', troops:1000, attack:90, defense:80, intellect:70,
  growth:{troops:40, attack:3, defense:2, intellect:1},
};
const officers = {
  a:base, b:{ ...base, troops:1101 }, soldier:{ ...base, soldier:true },
  bow:{ ...base, type:'archer', corps:'bow' }, gun:{ ...base, type:'musket' },
  guest:{ ...base, type:'cannon' },
};
const ally = (officer,x) => ({ officer, x, y:0, side:'han' });
const foe = (officer,x) => ({ officer, x, y:0, side:'chu', id:'enemy' });
const board = (units, options={}) => ({ battle:{
  rows:['........'], units, sides:['han','chu'],
  win:[{type:'rout',side:'chu'}], lose:[{type:'rout',side:'han'}], ...options,
} });
const row = (list,id) => list.find(r => r.id===id);

test('병종 집계는 전투 수와 부대 수를 구분하고 본편의 고유 장수만 평균에 넣는다', () => {
  const books = [{
    steps:[{id:'talk'}, board([ally('a',0),ally('b',1),ally('soldier',2),foe('a',3)]),
      board([{...ally('a',0),troops:5000},foe('a',7)])],
    exercises:[board([ally('gun',0),foe('a',5)])],
  }];
  const original = structuredClone({books,officers});
  const c = census(books, officers);
  assert.deepEqual({books,officers}, original);
  assert.deepEqual([c.main,c.replay,c.types.length,c.corps.length],[2,1,Object.keys(TYPES).length,Object.keys(corps).length]);
  const infantry = row(c.types,'infantry');
  assert.deepEqual(infantry.main,{ally:2,enemy:2,available:2,required:2,optional:0});
  assert.equal(infantry.opening.units,4);
  assert.equal(infantry.officers,2);
  assert.deepEqual(infantry.stats.map(r=>r.level),[1,10,20,30,40,50]);
  assert.deepEqual(infantry.stats[1],{level:10,troops:1410.5,attack:117,defense:98,intellect:79});
  assert.equal(row(c.types,'musket').replay.ally,1);
  assert.deepEqual(row(c.types,'musket').stats,[]);
});

test('추천과 선택 가능 병종을 구분하고 초빙 후보는 제외한다', () => {
  const step = board([ally('a',0),foe('a',7)], {muster:{
    size:[1,2], spots:[[1,0]], level:1,
    choose:[{officer:'guest',guest:true},{officer:'bow'},{officer:'gun'}],
  }});
  const c = census([{steps:[step]}],officers);
  assert.deepEqual(row(c.types,'cannon').main,{ally:0,enemy:0,available:0,required:0,optional:0});
  assert.deepEqual(row(c.types,'musket').main,{ally:0,enemy:0,available:1,required:0,optional:1});
  assert.equal(row(c.types,'archer').main.optional,1);
  assert.equal(row(c.types,'infantry').main.required,1);
  assert.equal(row(c.types,'musket').officers,1);
  assert.equal(row(c.types,'archer').main.ally,1);
  assert.equal(row(c.corps,'bow').main.ally,1);
});

test('승선한 장수는 함종만 세고 육상 특수 병종과 재현을 분리한다', () => {
  const sea = board([ally('bow',0),foe('a',2)],{sea:true,rows:['ssssssss']});
  const c = census([{steps:[sea],exercises:[board([ally('bow',0),foe('a',2)])]}],officers);
  assert.equal(row(c.types,'panok').officers,1);
  assert.equal(row(c.types,'archer').main.ally,0);
  assert.equal(row(c.corps,'bow').main.available,0);
  assert.equal(row(c.corps,'bow').replay.ally,1);
  assert.equal(row(c.corps,'bow').opening.units,0);
});

test('첫 턴 기회는 기본 자동 전술에서 이동 후 일반 공격과 반격 거리를 대조한다', () => {
  const lead={...ally('bow',0),level:40};
  const c = census([{steps:[
    board([lead,foe('a',6)]), // 4칸 이동 후 2칸에서 적 보병을 공격
    board([lead,foe('a',7)]), // 사거리 밖
    board([lead,foe('gun',3)]), // 특수 전술을 끄면 장궁도 총병의 반격권
    board([lead,foe('a',2)], {turns:[{turn:1,effects:[{type:'confuse',side:'han'}]}]}),
  ]}],officers);
  assert.deepEqual(row(c.types,'archer').opening,{units:4,canAttack:2,safe:1});
  assert.deepEqual(row(c.corps,'bow').opening,row(c.types,'archer').opening);
});
