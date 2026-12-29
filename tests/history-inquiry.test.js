import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { outcomes } from '../data/history/outcomes.js';
import { aftermath } from '../data/history/aftermath.js';
import { storyInquiries } from '../data/history/inquiry-story.js';
import { battleInquiries, inquiryFor } from '../src/inquiry.js';

function fixture(key, after = true) {
  const [id,sid] = key.split('/');
  const original = chronicles.find(book => book.id === id);
  const step = original.steps.find(s => s.id === sid);
  const progress = { step:sid, battle:null, records:{}, aftermath:after ? sid : null };
  if (after) progress.records[sid] = {turns:3,bonus:[]};
  return [{...original,progress},step];
}

test('전투 뒤 장면별 질문과 이야기 질문의 두 해석·각 해설·자료를 확인한다', () => {
  assert.deepEqual(Object.keys(battleInquiries).sort(), Object.keys(aftermath).sort());
  const questions = new Set();
  for (const group of [battleInquiries, storyInquiries]) {
    const after = group === battleInquiries;
    for (const key of Object.keys(group)) {
      const [book,step] = fixture(key,after);
      const before = structuredClone(book.progress);
      const item = inquiryFor(book,step,after);
      assert.ok(item,key);
      assert.equal(Boolean(step.battle),after,key);
      assert.equal(inquiryFor(book,step,!after),null,key);
      assert.ok(!questions.has(item.question) && item.question.endsWith('?'),key);
      questions.add(item.question);
      assert.ok([0,1].includes(item.stronger),key);
      assert.equal(item.choices.length,2);
      for (const pair of item.choices) {
        assert.equal(pair.length,2,key);
        assert.ok(pair.every(text=>typeof text === 'string' && text.trim()),key);
      }
      for (const i of [0,1]) assert.notEqual(item.choices[0][i],item.choices[1][i],key);
      assert.ok(item.sources.length>0,key);
      for (const [name,url] of item.sources) {
        assert.ok(name && new URL(url).protocol === 'https:',key);
      }
      if (after) {
        assert.deepEqual(item.sources[0], outcomes[key][2],key);
        assert.deepEqual(item.result, outcomes[key].slice(0,2),key);
      } else {
        assert.equal(item.result,null);
        assert.ok(step.lines.length && !step.lines.at(-1).choices,key);
      }
      assert.deepEqual(before,book.progress);
    }
  }
});

test('미승리·전투 중·전투 직전·자유 전투·재현 임무에는 결과가 노출되지 않는다', () => {
  const [book,step] = fixture('liubang/xingyang');
  const ask = change => inquiryFor({...book,progress:{...book.progress,...change}},step,true);
  for (const change of [{records:{}},{records:{xingyang:{turns:0}}},{battle:{turn:2}},{step:'feng'},{aftermath:null}]) {
    assert.equal(ask(change),null);
  }
  assert.equal(inquiryFor(book,step),null);
  assert.equal(inquiryFor({...book,isFree:true},step,true),null);
  assert.equal(inquiryFor({...book,exercises:[step]},step,true),null);
  assert.equal(inquiryFor(book,{...step,battle:{training:true}},true),null);
  assert.equal(inquiryFor(null,null),null);
});

test('같은 사건을 양측의 관점으로 묻고 소설·주석과 본문을 구별한다', () => {
  const get = key => inquiryFor(...fixture(key),true);
  assert.notEqual(get('liubang/pengcheng').question,get('xiangyu/pengcheng').question);
  const huarong=inquiryFor(...fixture('guanyu/huarongBlade',false));
  assert.equal(get('guanyu/huarongBlade'),null);
  assert.match(huarong.sources[0][0],/연의/);
  assert.ok(huarong.sources.some(([source])=>source.includes('삼국지') && !source.includes('연의')));
  assert.equal(get('zhanghe/ep142x1').sources.length,2);
  assert.match(inquiryFor(...fixture('gimchunchu/ep115x0',false)).sources[0][0],/삼국사기/);
});
