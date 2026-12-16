function layout(n){
 let seed=C.seed^Math.imul(n,2654435761)
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 const [h,d,k]=difficulty(n)
 const names=shuffle([...houses,...shuffle([...houses]).slice(0,h-8),...Array.from({length:d},()=>decos[Math.floor(rand()*3)])])
 const rows=C.rows.map(([y,w,m])=>shuffle(Array.from({length:m},(_,i)=>[480-w+2*w*i/(m-1),y])))
 // Distribute across all five tiers before filling spare positions.
 const slots=[]
 for(let i=0;i<Math.max(...rows.map(r=>r.length));i++)for(const row of rows)if(row[i])slots.push(row[i])
 return names.map((id,i)=>{
  let [a,b]=slots[i],kind=+decos.includes(id),s=C.size[kind]*(kind?1:k)
  let x=a+rand()*20-10,y=b+rand()*16-8
  if(!reachable(x,y)) {x=a;y=b}
  if(!reachable(x,y))throw Error('Invalid spawn zone')
  return {id,x,y,kind,s}
 })
}

