// 이야기의 근거는 장면에, 전투의 첫 근거는 결과에 연결한다.
export function notes(book){
  const events={},outcomes={},aftermath={},inquiries={},story={};
  function question(id,q,yes,reason,no,contrast){
    const a=[yes,reason],b=[no,contrast];
    return (id.length+q.length)%2?[q,b,a,1]:[q,a,b,0];
  }
  function scene(id,time,role,source,...qa){
    events[id]=[...time,role,source];
    story[book+'/'+id]=[...question(id,...qa),source,...qa.slice(5)];
  }
  function battle(id,time,role,source,result,impact,lines,...qa){
    const k=book+'/'+id;
    events[id]=[...time,role,source];
    outcomes[k]=[result,impact,source];
    aftermath[k]=lines;
    inquiries[k]=[...question(id,...qa),...qa.slice(5)];
  }
  return {events,outcomes,aftermath,inquiries,story,scene,battle};
}
