export function node(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text != null) el.textContent = text;
  return el;
}

export function button(label, run, cls) {
  const b = node('button',cls,label);
  b.type = 'button';
  b.onclick = run;
  return b;
}

export function reference([name,url]) {
  const link = node('a','source-link',name+'\u00a0↗');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}
