// 확실한 생애 단계에 맞춰 주인공만 연출한다. 다른 화자와 초빙 장수에게 연령을 옮기지 않는다.
const staging = {
  piye:{opening:['adult','normal','river'],ep173x1:['adult','resolve','siege'],ep173Oath:['adult','normal','village']},
  ahmoseI:{opening:['young','normal','river'],ep174Mother:['young','normal','village'],ep174Foot:['adult','resolve','river'],
    ep174Four:['adult','normal','river'],ep174x1:['adult','resolve','siege'],ep174x3:['adult','resolve','river']},
  samori:{ep175Worokoro:['adult','resolve','siege'],ep175Sikasso:['adult','resolve','siege'],ep175x3:['elder','normal','frontier']},
  menelikII:{ep176Efrata:['young','resolve'],ep176Qedida:['adult','resolve','night'],ep176Haro:['adult','resolve','night'],
    ep176Camp:['adult','resolve','night'],ep176x1:['adult','normal','frontier'],ep176x3:['adult','resolve','cliff']},
  nzinga:{ep177Quina:['adult','resolve','cliff'],ep177x3:['elder','resolve','frontier'],ep177Massangano:['elder','normal','river'],
    ep177Ambaca:['elder','resolve','siege'],ep177Muxima:['elder','resolve','siege']},
  germanicus:{opening:['adult','normal','frontier'],ep158Mazaei:['young','resolve'],ep158x0:['young','resolve','siege'],
    ep158Mutiny:['adult','normal','night'],ep158Graves:['adult','normal','frontier'],ep158Storm:['adult','normal','sea'],ep158Crown:['adult','normal','village']},
  trajan:{opening:['adult','normal','river'],ep159x0:['adult','resolve'],ep159Heights:['adult','resolve','siege'],
    ep159Crown:['elder','normal','village'],ep159Quake:['elder','normal','night'],ep159Gulf:['elder','normal','sea'],ep159x5:['elder','resolve','desert']},
  skanderbeg:{ep160Treaty:['adult','normal','village'],ep160x2:['adult','resolve'],ep160Gaeta:['adult','normal','sea'],
    ep160x5:['adult','resolve'],ep160Rome:['elder','normal','village'],ep160Relief:['elder','resolve']},
  blackPrince:{opening:['young','normal'],ep161x0:['young','resolve'],ep161x1:['young','resolve'],ep161Night:['young','resolve','night'],
    ep161Winchelsea:['young','resolve','sea'],ep161x4:['adult','resolve'],ep161x6:['adult','normal','siege']},
  guesclin:{ep162x0:['young','resolve'],ep162x2:['adult','resolve'],ep162Pay:['adult','normal','night'],
    ep162Sword:['adult','normal','village'],ep162Brest:['adult','resolve','sea'],ep162x7:['elder','normal','siege']},
  honda:{opening:['young','normal','village'],ep153x0:['young','normal'],ep153Kami:['young','resolve'],
    ep153x2:['adult','resolve','cliff'],ep153x3:['adult','normal','night'],ep153x5:['adult','resolve'],ep153Plea:['adult','normal','night'],farewell:['elder','normal']},
  moriM:{opening:['young','normal'],ep154x0:['young','resolve'],ep154x1:['adult','resolve','siege'],
    ep154x3:['adult','resolve','sea'],ep154Loss:['elder','normal','night'],ep154Arrow:['elder','normal','village']},
  yuanKhan:{ep155Guo:['adult','resolve'],ep155Boats:['adult','normal','river'],ep155Letter:['adult','normal','night'],
    ep155Camp:['elder','resolve','frontier'],ep155x3:['elder','resolve'],ep155North:['elder','normal','frontier'],farewell:['elder','normal']},
  antonius:{ep156Jerusalem:['young','normal'],ep156x3:['adult','resolve'],ep156Forum:['adult','resolve'],
    ep156Tarsus:['adult','normal','river'],ep156x8:['adult','resolve','sea'],ep156Last:['adult','normal','night']},
  sulla:{ep157Seal:['adult','normal','village'],ep157Bovanum:['adult','resolve'],ep157x3:['adult','resolve','night'],
    ep157x7:['adult','resolve'],ep157Lists:['adult','normal','night'],ep157Citizen:['elder','normal']},
  limu:{opening:['adult','normal','frontier'],ep148x0:['adult','normal','frontier'],ep148Return:['adult','normal','village'],
    ep148Decoy:['adult','resolve','frontier'],ep148x1:['adult','resolve'],ep148Fangcheng:['adult','resolve','siege'],
    ep148Famine:['elder','normal','village'],ep148x5:['elder','resolve','cliff']},
  xuerengui:{opening:['adult','normal','village'],ep149Rescue:['adult','resolve'],ep149Flood:['adult','normal','river'],
    ep149x2:['adult','resolve','cliff'],ep149Song:['adult','normal','night'],ep149x4:['adult','resolve','siege'],
    ep149x6:['elder','resolve'],ep149Letters:['elder','normal','night'],ep149Gibeol:['elder','resolve','sea'],ep149x7:['elder','resolve']},
  xuda:{opening:['young','normal','village'],ep150Chuzhou:['young','resolve'],ep150Pledge:['young','normal','night'],
    ep150x0:['young','resolve','river'],ep150Changzhou:['young','resolve'],ep150x3:['adult','resolve','river'],
    ep150x4:['adult','resolve','siege'],ep150x7:['adult','normal','siege'],ep150Taiyuan:['adult','resolve','night'],ep150x9:['adult','resolve','frontier']},
  sanadaN:{opening:['young','smile','night'],ep151Matsuida:['young','resolve','cliff'],ep151x0:['adult','normal','river'],
    ep151Jar:['adult','smile','village'],ep151x1:['adult','resolve','siege'],ep151Peace:['adult','normal','siege'],
    ep151x2:['adult','resolve'],ep151x3:['adult','resolve'],ep151Echizen:['adult','resolve']},
  shimazu:{opening:['young','normal'],ep152Iwa:['young','resolve'],ep152x0:['adult','resolve'],ep152x1:['adult','normal','river'],
    ep152Hisayasu:['elder','normal','night'],ep152x3:['elder','resolve','siege'],ep152x4:['elder','resolve','fireSea'],
    ep152x5:['elder','resolve'],ep152Kilns:['elder','normal','village']},
  lvmeng:{opening:['young','normal','river'],ep143Shanyue:['young','resolve'],ep143Cloth:['young','smile','village'],
    ep143Danyang:['young','resolve'],ep143Study:['adult','smile'],ep143Ruxu:['adult','resolve','river'],
    ep143x8:['adult','resolve','night'],ep143Reed:['adult','normal','river']},
  dengai:{opening:['adult','normal','village'],ep144x1:['adult','resolve','river'],ep144Lejia:['adult','resolve','night'],
    ep144x2:['adult','resolve','night'],ep144x4:['adult','normal','river'],ep144x7:['elder','resolve','cliff'],
    ep144x8:['elder','resolve'],ep144Chengdu:['elder','normal','siege']},
  xiahouyuan:{opening:['adult','normal'],ep145Guandu:['adult','resolve'],ep145x4:['adult','normal','cliff'],
    ep145x5:['adult','resolve'],ep145Fuhan:['adult','resolve','siege'],ep145x8:['elder','resolve','cliff']},
  xuhuang:{opening:['young','normal'],ep146x0:['young','resolve','river'],ep146x6:['adult','resolve','river'],
    ep146x8:['elder','resolve','siege'],ep146x9:['elder','normal','river']},
  wangjian:{opening:['adult','normal'],ep147x0:['adult','resolve'],ep147Ji:['adult','resolve','siege'],
    ep147Recall:['elder','normal','village'],ep147x5:['elder','smile'],ep147x6:['elder','resolve'],ep147Chu:['elder','resolve']},
  gwakjaeu:{opening:['adult','normal','village'],ep138x0:['adult','resolve','river'],ep138x1:['adult','resolve','river'],
    ep138Changnyeong:['adult','smile'],ep138Jangmun:['adult','resolve','sea'],ep138x2:['adult','normal','siege'],farewell:['elder','smile','river']},
  giryong:{opening:['adult','normal'],ep139x1:['adult','resolve'],ep139Yonghwa:['adult','normal','cliff'],
    ep139OldFort:['adult','resolve','night'],ep139Seonjin:['adult','resolve','sea']},
  eungha:{opening:['adult','normal','village'],ep140March:['adult','normal','snow'],ep140x0:['adult','resolve'],
    ep140x1:['adult','resolve'],farewell:['adult','normal','village']},
  sunjian:{opening:['young','normal','river'],ep141x0:['young','resolve','river'],ep141x1:['young','resolve'],
    ep141Xihua:['adult','resolve'],ep141x5:['adult','resolve'],ep141Xiangyang:['adult','resolve','night']},
  zhanghe:{opening:['young','normal'],ep142x1:['adult','resolve'],ep142x5:['adult','resolve','cliff'],
    ep142Lushui:['elder','normal','frontier'],ep142Guangshi:['elder','resolve','night'],ep142x8:['elder','resolve'],ep142x9:['elder','resolve','cliff']},
  kimjong:{opening:['adult','normal','river'],ep133x0:['adult','resolve','snow'],
    ep133x1:['adult','normal'],ep133order:['adult','resolve','frontier'],ep133history:['elder','smile','village']},
  ansiLord:{opening:['adult','smile','siege'],ep134night:['adult','resolve','night'],
    ep134x1:['adult','resolve'],farewell:['adult','normal','siege']},
  heukchi:{opening:['young','normal'],ep135x0:['young','resolve','siege'],ep135x1:['adult','resolve','siege'],
    ep135x2:['adult','resolve','night'],ep135x3:['adult','resolve','night'],
    ep135Liangjing:['adult','resolve','night'],ep135x4:['adult','normal']},
  daejo:{ep136x0:['adult','resolve'],ep136x1:['adult','resolve'],farewell:['adult','smile']},
  ismail:{lahijanBread:['young','normal'],bearArrow:['young','resolve'],envoyQambar:['young','resolve']},
  shershah:{farSeat:['young','normal'],milletFist:['young','resolve']},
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
