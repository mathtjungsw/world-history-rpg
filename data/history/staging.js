// 확실한 생애 단계에 맞춰 주인공만 연출한다. 다른 화자와 초빙 장수에게 연령을 옮기지 않는다.
const staging = {
  kimjong:{opening:['adult','normal','river'],ep133x0:['adult','resolve','snow'],
    ep133x1:['adult','normal'],ep133order:['adult','resolve','frontier'],ep133history:['elder','smile','village']},
  ansiLord:{opening:['adult','smile','siege'],ep134night:['adult','resolve','night'],
    ep134x1:['adult','resolve'],farewell:['adult','normal','siege']},
  heukchi:{opening:['young','normal'],ep135x0:['young','resolve','siege'],ep135x1:['adult','resolve','siege'],
    ep135x2:['adult','resolve','night'],ep135x3:['adult','resolve','night'],
    ep135Liangjing:['adult','resolve','night'],ep135x4:['adult','normal']},
  daejo:{ep136x0:['adult','resolve'],ep136x1:['adult','resolve'],farewell:['adult','smile']},
  ismail:{lahijanBread:['young','normal'],bearArrow:['young','resolve'],envoyQambar:['young','resolve']},
  sinrip:{ep137gw:['adult','resolve'],ep137x0:['adult','resolve'],ep137js:['adult','smile'],ep137x2:['adult','resolve']},
};

export function stageLines(hero,step,lines) {
  const row=staging[hero]?.[step.replace(/Story$/,'')];
  if(!row || !Array.isArray(lines))return;
  const [portraitAge,expression,scene]=row;
  if(scene && lines[0])lines[0].scene=scene;
  const stage=line=>{
    if(line.by===hero) {
      line.portraitAge=portraitAge;
      line.expression ??= /[!！]$/.test(line.text)?'resolve':expression;
    }
    for(const choice of line.choices??[])choice.reply.forEach(stage);
  };
  lines.forEach(stage);
}
