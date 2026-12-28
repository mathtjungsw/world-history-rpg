import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { aftermath } from '../data/history/aftermath.js';
import { afterBattle } from '../src/aftermath.js';
import { people } from '../data/people.js';
import { PORTRAITS } from '../src/art/portraits.js';
import { voiceModes, voiceLabel } from '../src/ui/voice.js';

const book = id => chronicles.find(b => b.id === id);
const step = (id, key) => book(id).steps.find(s => s.id === key);
const lines = (id, key) => step(id,key).lines;
const after = (id, key) => afterBattle(book(id),step(id,key),{turns:3}).lines;
function* withChoices(lines) {
  if (!Array.isArray(lines)) return;
  for (const line of lines) {
    yield line;
    for (const choice of line.choices ?? []) yield* withChoices(choice.reply);
  }
}

test('맥락과 자료 성격을 따로 보존한다. 선택 답변과 전투 뒤까지 등록한 화자와 배경 근거를 점검한다', () => {
  const annotated = new Set(), chapters = new Set(), types = new Set(), sources = new Set();
  for (const b of chronicles) for (const s of b.steps) {
    const key = b.id+'/'+s.id;
    const rows = s.battle ? afterBattle(b,s,{turns:1})?.lines : s.lines;
    for (const line of withChoices(rows)) {
      if (!line.voice) continue;
      const [mode,label,explanation,[title,url]] = line.voice;
      assert.ok(Object.hasOwn(voiceModes,mode),key);
      assert.ok(label.trim() && label.length<=16,key+' '+label);
      assert.equal(voiceLabel(line.voice),mode+' · '+label);
      assert.ok(explanation.trim() && title.trim() && new URL(url).protocol==='https:',key);
      assert.ok(!line.by || (people[line.by] && PORTRAITS.includes(line.by)),key);
      assert.ok(line.from.length && !Object.hasOwn(voiceModes,line.from[0]),key);
      if (s.battle) {
        assert.deepEqual(line.from,['각색']);
        annotated.add(b.id);
      }
      types.add(mode);
      chapters.add(b.id);
      sources.add(line.from[0]);
    }
  }
  assert.deepEqual(types, new Set(Object.keys(voiceModes)));
  assert.ok(sources.has('각색') && sources.has('기록'));
  assert.deepEqual(annotated, new Set(Object.keys(aftermath).map(k=>k.split('/')[0])));
  for (const id of ['gimchunchu','jiangwei','sunjian','sunce','kimsimin','xiahouyuan','lvbu','staufen'])
    assert.ok(chapters.has(id),id);
});

test('떨어져 있는 인물과 사후 회상은 현장 대화로 취급하지 않는다', () => {
  for (const [id,key,by,mode] of [
    ['liubang','jingsuo','xiaohe','전언'], ['liubang','xingyang','jixin','회상'],
    ['liubang','baideng','liujing','회상'], ['hannibal','zama','mago','회상'],
    ['caocao','chibi','caocao','현장']
  ]) assert.equal(after(id,key).find(l=>l.by===by)?.voice?.[0],mode,id+'/'+key);
  for (const [id,key,by,mode] of [
    ['yisunsin','right-arm','jeongun','회상'], ['yisunsin','letter','yisunsin','편지'],
    ['guanyu','beardLetter','zhugeliang','편지'], ['caocao','ruin','yuanshao','회상'],
    ['gimchunchu','ep115x0','gimyusin','회상'], ['gimchunchu','ep115x2','gimyusin','회상'],
    ['kimsimin','farewell','kimsimin','회상'], ['sunjian','farewell','sunce','독백'],
    ['xiahouyuan','farewell','xiahouyuan','회상']
  ]) assert.ok(lines(id,key).some(l=>l.by===by && l.voice?.[0]===mode),id+'/'+key);
  assert.equal(lines('sunjian','farewell').some(l=>l.by==='sunjian'),false);
});

test('이름이 비슷한 장억과 장익의 대화와 출처가 섞이지 않는다', () => {
  const a = lines('jiangwei','ep132x6Story').find(l=>l.by==='zhangyiBoqi');
  const b = lines('jiangwei','ep132x7Story').find(l=>l.by==='zhangyiBogong');
  assert.match(a.voice[1],/장억/);
  assert.match(b.voice[1],/장익/);
  assert.notEqual(a.voice[3][1],b.voice[3][1]);
});
