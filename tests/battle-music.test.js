import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createBattleMusic } from '../src/battle-music.js';
import { scores } from '../src/battle-score.js';

const ok = { ok:true, arrayBuffer:async () => new ArrayBuffer(12) };
function player(load = async () => ok, saved = null, defaultOn = true) {
  const sources = [], requests = [], settings = new Map([['world-history-music', saved]]);
  const audio = {
    currentTime:0, state:'running',
    decodeAudioData:async () => ({duration:42}),
    createGain:() => ({connect(){}, disconnect(){}, gain:{ setTargetAtTime(v){ this.target=v; } }}),
    createBufferSource:() => ({
      connect(node){ this.level=node.gain; },
      start(time,position){ this.position=position; sources.push(this); },
      stop(time){ this.end=time; },
    }),
  };
  const storage = { getItem:key=>settings.get(key), setItem:(k,v)=>settings.set(k,v) };
  const music = createBattleMusic(storage, defaultOn, () => audio, (url,opts) => {
    requests.push(url);
    return load(url,opts);
  });
  return { audio, sources, requests, settings, music };
}

test('등록된 모든 전투 음악은 실제 MP3이며 한 곡은 1MB 이내다', () => {
  for (const key of Object.keys(scores)) {
    const data = readFileSync(new URL('../audio/battle/'+key+'.mp3', import.meta.url));
    assert.ok(data.length>100000 && data.length<1000000, key);
    assert.ok(data.toString('ascii',0,3)==='ID3' || (data.readUInt16BE()&0xffe0)===0xffe0, key);
  }
});

test('구형 음소거 유지와 설정 저장, 음량이 0일 때는 다운로드하지 않는다', async () => {
  const {music, settings, requests} = player(undefined, '{', false);
  await music.start('han');
  assert.equal(music.status, 'off');
  assert.equal(music.volume, 50);
  await music.setVolume(0);
  await music.setEnabled(true);
  assert.deepEqual(requests, []);
  await music.setVolume(45);
  music.saveVolume();
  const resumed = player(undefined, settings.get('world-history-music'), false).music;
  assert.equal(resumed.enabled, true);
  assert.equal(resumed.volume, 45);
  assert.deepEqual(requests, ['./audio/battle/han.mp3']);
});

test('대화 감쇠와 복원, 화면 복귀 시 한 곡만 이어 재생하고 다음 전투는 처음부터', async () => {
  const {music, audio, sources, requests} = player();
  await music.start('nile');
  const first = sources[0], initial = first.level.target;
  assert.ok(first.loop);
  music.duck(true);
  assert.equal(first.level.target, initial*.24);
  audio.currentTime = 47;
  await music.setHidden(true);
  assert.ok(first.end);
  assert.equal(music.status, 'paused');
  audio.currentTime = 65;
  await music.setHidden(false);
  await music.setHidden(false);
  await music.retry();
  assert.equal(sources.length, 2);
  assert.equal(sources[1].position, 5);
  assert.equal(sources[1].level.target, initial*.24);
  music.duck(false);
  assert.equal(sources[1].level.target, initial);
  music.stop();
  assert.equal(music.status, 'idle');
  await music.start('nile');
  assert.equal(sources[2].position, 0);
  assert.equal(requests.length, 1);
});

test('이전 전장의 다운로드와 디코딩이 늦게 끝나도 다른 곡에 섞이지 않는다', async () => {
  const wait = Promise.withResolvers(), decoding = Promise.withResolvers(), started = Promise.withResolvers();
  const {music, audio, sources} = player((url,{signal}) => {
    if (url.endsWith('tide.mp3')) {
      signal.addEventListener('abort',()=>wait.resolve(ok));
      return wait.promise;
    }
    return ok;
  });
  const previous = music.start('tide');
  audio.decodeAudioData = () => { started.resolve(); return decoding.promise; };
  const late = music.start('korea');
  await started.promise;
  music.stop();
  audio.decodeAudioData = async () => ({duration:40});
  await music.start('sun');
  decoding.resolve({duration:42});
  await Promise.all([previous,late]);
  assert.equal(music.track, 'sun');
  assert.equal(sources.length, 1);
  assert.equal(sources[0].buffer.duration, 40);
});

test('음원이 없거나 깨져도 재시도할 수 있고, 음소거와 전투 종료 후에는 재시도하지 않는다', async () => {
  let online = false;
  const {music, audio, requests} = player(async () => online ? ok : {ok:false});
  await music.start('keep');
  assert.equal(music.status, 'failed');
  online = true;
  const decode = audio.decodeAudioData;
  audio.decodeAudioData = async () => { throw Error('bad data'); };
  await music.retry();
  assert.equal(music.status, 'failed');
  audio.decodeAudioData = decode;
  await music.retry();
  assert.equal(music.status, 'playing');
  await music.setEnabled(false);
  await music.retry();
  assert.equal(music.status, 'off');
  music.stop();
  await music.retry();
  assert.equal(requests.length, 3);
});
