function reachable(x,y){
 const r=Math.hypot(x-C.x,C.y-y)
 return r<C.length&&r>C.rest+C.head&&Math.abs(Math.atan2(x-C.x,C.y-y))<=C.limit*rad&&x>30&&x<C.width-30&&y>=30&&y<C.y-40
}
function tip(){return [C.x+Math.sin(g.angle*rad)*g.len,C.y-Math.cos(g.angle*rad)*g.len]}
function hit(o,x,y){
 let dx=x-o.x,dy=y-o.y
 if(Math.hypot(dx,dy)>o.s*.71+C.head)return false
 const mask=masks[o.id]
 if(!mask)return Math.hypot(dx,dy)<o.s*.44+C.head
 const k=64/o.s,a=32+dx*k,b=32+dy*k,r=C.head*k
 for(let j=Math.max(0,Math.floor(b-r));j<=Math.min(63,b+r);j++)
 for(let i=Math.max(0,Math.floor(a-r));i<=Math.min(63,a+r);i++)
 if((i-a)**2+(j-b)**2<=r*r&&mask[(64*j+i)*4+3]>110)return true
 return false
}
function launch(){
 if(active()&&g.state==='swing'){g.max=maxReach();g.state='out';tone(390,780)}
}
function hook(dt){
 switch(g.state){
 case 'swing':
  g.angle+=dt*g.dir*Math.min(C.maxSpeed,C.speed*difficulty(g.level)[3])
  if(Math.abs(g.angle)>=C.limit){g.angle=g.dir*2*C.limit-g.angle;g.dir*=-1}
  break
 case 'out':{
  g.len=Math.min(g.max,g.len+dt*C.out)
  let [x,y]=tip(),o=g.items.find(t=>hit(t,x,y))
  if(o){g.held=o;g.items.splice(g.items.indexOf(o),1);tone(860,1020)}
  if(o||g.len>=g.max){g.state='back';if(!o)tone(240,110)}
  break}
 case 'back':
  g.len=Math.max(C.rest,g.len-dt*(g.held?C.back[g.held.kind]:C.empty))
  if(g.len===C.rest){g.state=g.held?'bag':'swing';g.phase=0}
  break
 case 'bag':
  g.phase+=dt
  if(g.phase>=C.deposit)collect()
 }
}
function maxReach(){
 const a=g.angle*rad
 return Math.min(C.length,(C.y-16)/Math.cos(a),(C.x-16)/Math.abs(Math.sin(a)))
}
