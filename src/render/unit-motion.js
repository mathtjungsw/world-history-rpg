export function motionFrame(unit, view, place, facing) {
  const frame={ pose:'', dx:0, dy:0, alpha:1 };
  if(!view.animating) return frame;
  const fall=view.falls?.get(unit.id);
  const hurt=view.flashes.get(unit.id);
  if(fall!=null) {
    frame.dx=-facing*.32*fall;
    frame.dy=.15*fall*fall;
    frame.alpha=1-fall;
  } else if(hurt) {
    frame.dy=-.08*Math.sin(hurt*Math.PI);
  } else if(view.victory!=null && unit.side===view.winner) {
    const jump=Math.abs(Math.sin(view.victory*Math.PI*2));
    frame.dy=-.1*jump;
    frame.pose='cheer';
  } else if(place.stride!=null && !unit.afloat) {
    const horse=['cavalry','horsearcher','chariot'].includes(unit.type)
      && !['ahmoseIScout','cuauhtemocScout'].includes(unit.officer);
    frame.pose=Math.floor(place.stride)%2?'right':'left';
    frame.dy=-(horse?.075:.04)*Math.abs(Math.sin(place.stride*Math.PI));
    if(horse) frame.dust=place.stride;
  } else if(place.kind) {
    const release=place.kind==='arrows'?.2:place.impact*.75;
    if(place.t<.8) frame.pose=place.t<release?'wind':'strike';
    if(place.t<release) frame.dy=-.045*Math.sin(Math.PI*place.t/release);
  } else {
    frame.dy=-.012*(1+Math.sin(view.weatherTime*.003+unit.x*2+unit.y));
  }
  return frame;
}

export function posedName(name,pose) {
  if(!pose || !name.startsWith('unit:')) return name;
  const fields=name.split(':');
  fields[8]=pose;
  return fields.join(':');
}

export function hoofDust(ctx,x,y,tile,facing,stride) {
  for(let i=0;i<6;i++) {
    const t=(stride*.75+i/6)%1;
    const size=Math.ceil(tile*(.065-.035*t));
    ctx.fillStyle=t<.5?'#ffedbcaa':'#e7cca366';
    ctx.fillRect(Math.round(x-facing*tile*(.24+.55*t)),Math.round(y-tile*t*(.1+.07*(i%3))),size,size);
  }
}
