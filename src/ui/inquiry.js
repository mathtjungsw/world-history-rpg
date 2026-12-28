function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

// 별도의 읽기 창에서만 선택을 기억한다. 대사 선택·보상·저장 경로는 호출하지 않는다.
export function createInquiry(root) {
  const open = root.querySelector('#inquiry-open');
  const dialog = document.querySelector('#inquiry');
  const body = dialog.querySelector('#inquiry-body');
  const options = dialog.querySelector('#inquiry-options');
  const feedback = dialog.querySelector('#inquiry-feedback');
  const evidence = dialog.querySelector('#inquiry-evidence');
  let topic = null;

  open.onclick = event => {
    event.stopPropagation();
    if (!topic) return;
    dialog.classList.toggle('large',root.classList.contains('large'));
    dialog.showModal();
    body.scrollTop = 0;
  };

  function choose(index) {
    for (const [i, button] of [...options.children].entries()) {
      button.setAttribute('aria-pressed',String(i === index));
    }
    const supported = index === topic.stronger;
    feedback.dataset.supported = String(supported);
    const label = supported ? '자료와 맞는 해석이에요' : '다른 단서가 있어요';
    feedback.replaceChildren(element('strong',label),element('p',topic.choices[index][1]));
    if (!supported) {
      feedback.append(element('small','자료에 더 가까운 쪽은 '+(topic.stronger+1)+'번이에요. 눌러서 비교해 보세요.'));
    }
    evidence.hidden = false;
    evidence.open = false;
    evidence.querySelector('summary').scrollIntoView({block:'nearest'});
  }

  function set(item) {
    if (topic === item) return;
    if (dialog.open) dialog.close();
    topic = item;
    open.hidden = !topic;
    evidence.hidden = true;
    evidence.open = false;
    const notes = evidence.querySelector('div');
    notes.replaceChildren();
    options.replaceChildren();
    feedback.replaceChildren();
    delete feedback.dataset.supported;
    dialog.querySelector('#inquiry-topic').textContent = item ? '역사 탐구  ·  '+item.title : '';
    dialog.querySelector('#inquiry-question').textContent = item?.question ?? '';
    if (!item) return;

    item.choices.forEach(([text],index) => {
      const button = element('button',text);
      button.type = 'button';
      button.setAttribute('aria-pressed','false');
      button.prepend(element('span',index+1));
      button.onclick = () => choose(index);
      options.append(button);
    });
    feedback.textContent = '하나를 고르면 해설이 열려요. 어느 쪽을 골라도 이야기와 보상은 그대로예요.';
    evidence.querySelector('summary').textContent = item.result ? '역사 속 결과와 근거 자료' : '근거 자료';
    for (const text of item.result ?? []) notes.append(element('p',text));
    for (const [title,url] of item.sources) {
      const link = element('a',title+'\u00a0↗');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      notes.append(link);
    }
  }
  evidence.ontoggle = () => {
    if (dialog.open && evidence.open) evidence.scrollIntoView({block:'nearest'});
  };
  return { set };
}
