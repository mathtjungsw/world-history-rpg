import { lives } from '../../data/history/lives.js';
import { fillArt, portraitName } from '../art/index.js';
import { assumptionLabel, lifeLabel } from '../history-time.js';

const el=(tag,text)=>{
  const item=document.createElement(tag);
  if(text)item.textContent=text;
  return item;
};

// 열전과 도감에서 모두 영입 여부를 확인한다. 다른 편에서 만났다는 사실만으로는 열리지 않는다.
export function lifeRecord(book,owned,connections) {
  const data=owned && book && Object.hasOwn(lives,book.id) && lives[book.id];
  if(!data)return null;
  return {label:'완독 해설',detail:['생애 연표 · 인물 관계 · 평가와 근거'],run:()=>openRecord(book,data,connections)};
}

function openRecord(book,data,connections) {
  const dialog=el('dialog');
  dialog.className='life-record';
  dialog.setAttribute('aria-labelledby','life-title');
  const face=el('canvas');
  face.setAttribute('aria-hidden','true');
  fillArt(face,portraitName({officer:book.id,side:book.side}),80);
  const heading=el('header'), label=el('div'), name=el('h2',book.name), close=el('button','닫기');
  name.id='life-title';
  label.append(el('small','완독 해설'),name,el('span',lifeLabel(book)));
  close.onclick=()=>dialog.close();
  heading.append(face,label,close);
  const tabs=el('nav'), body=el('section');
  tabs.setAttribute('aria-label','완독 해설 주제');
  body.tabIndex=0;
  const titles=['생애 연표','인물 관계','평가와 근거'];
  let ties;
  function show(i) {
    for (const [j,tab] of [...tabs.children].entries()) tab.setAttribute('aria-pressed',String(j===i));
    body.setAttribute('aria-label',titles[i]);
    body.replaceChildren(el('h3',[data.title,'곁에 있던 사람들',data.question][i]));
    if(i===2){
      body.append(el('p',data.reading),el('h4','남긴 영향'),el('p',data.impact),el('h4','자료 읽기'));
      for (const [text,url] of data.sources) {
        const a=el('a',text+' ↗');
        a.href=url;
        a.target='_blank';
        a.rel='noopener noreferrer';
        body.append(a);
      }
    }else{
      if(!i && assumptionLabel(book))body.append(el('small',assumptionLabel(book)));
      if(i===1 && connections) ties ??= connections.ties(book);
      const list=el('ol');
      for(const [title,text,scene] of i?data.ties:data.years){
        const item=el('li');
        item.append(el('strong',title),el('p',text));
        if(scene){
          const chapter=book.steps.find(s=>s.id===scene);
          const read=i===1 && ties?.get(scene);
          if(read){
            const button=el('button','장면 읽기 · '+chapter.name+' ›');
            button.className='view-link';
            button.dataset.step=scene;
            button.onclick=read;
            item.append(button);
          } else if(chapter)item.append(el('small','관련 장면 · '+chapter.name.replace(/ · 배경$/,'')));
        }
        list.append(item);
      }
      body.append(list);
    }
    body.scrollTop=0;
  }
  titles.forEach((title,i)=>{
    const tab=el('button',title);
    tab.onclick=()=>show(i);
    tabs.append(tab);
  });
  dialog.append(heading,tabs,body);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  document.body.append(dialog);
  show(0);
  dialog.showModal();
}
