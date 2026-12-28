// 발화 맥락과 사료의 성격은 독립적이다. 회상에도 실제 기록과 창작 대사가 모두 있다.
export const voiceModes = {
  '회상': '지난 일을 떠올리는 장면이에요. 연표는 지금 이야기가 진행되는 시점을 가리켜요.',
  '편지': '글로 전한 말이에요. 보낸 이와 받는 이가 한자리에 있는 장면은 아니에요.',
  '전언': '다른 사람을 통해 건너온 소식이나 말이에요.',
  '독백': '마음속으로 떠올리거나 혼자 하는 말이에요.',
  '현장': '이 장면에서 직접 주고받는 말이나 행동이에요.',
};

export function voiceLabel([mode, role]) {
  return mode + ' · ' + role;
}

// 맥락을 작성한 줄에만 보인다. 플레이 중에는 외부 자료에 접속하지 않는다.
export function voiceNote([mode, role, context, [title, url]], kind) {
  const item = document.createElement('article');
  item.className = 'voice-note';
  const label = document.createElement('strong');
  label.textContent = role;
  const info = document.createElement('p');
  info.textContent = context;
  const tip = document.createElement('p');
  tip.className = 'voice-tip';
  tip.textContent = voiceModes[mode] + (kind === '각색' ? ' 이 대사와 지문은 게임을 위해 썼어요.' : '');
  const link = document.createElement('a');
  link.className = 'source-link';
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = '배경 자료 · ' + title + ' ↗';
  item.append(label,info,tip,link);
  return item;
}
