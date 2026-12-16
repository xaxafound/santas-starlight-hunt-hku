let g,last=0
function active(){return g&&!g.paused&&!g.confirm&&g.state!=='over'}
function resetLevel(){
 Object.assign(g,{items:layout(g.level),angle:0,len:C.rest,dir:1,state:'swing',held:null,phase:0,pop:0,counts:[...g.start]})
}
function start(name){
 save('name',name)
 g={name,level:1,start:[0,0],left:C.time,go:0}
 resetLevel();g.state='ready';last=performance.now();screenGame()
}
function score(){return g.counts.reduce((s,n,i)=>s+n*C.points[i],0)}
function collect(){
 const k=g.held.kind
 g.counts[k]++;g.value=C.points[k];g.pop=.65;g.held=null;g.state='swing'
 tone(660,990)
 if(!g.items.length){g.state='rise';g.phase=0;tone(880,1175,1568)}
}
function advance(t){
 while(t>0&&active()){
  const dt=Math.min(t,1/480);t-=dt
  g.pop-=dt;g.go-=dt
  if(g.state==='ready'||g.state==='rise'){
   g.phase+=dt
   if(g.state==='ready'&&g.phase+1e-10>=C.ready){g.state='swing';g.go=.44;tone(880)}
   if(g.state==='rise'&&g.phase+1e-10>=C.transition){g.level++;g.start=[...g.counts];resetLevel()}
   continue
  }
  const old=Math.ceil(g.left)
  g.left-=dt
  if(g.left<=1e-9){g.left=0;g.state='over';finish();return}
  if(old!==Math.ceil(g.left)&&g.left<=10)tone(740)
  hook(dt)
 }
}
function frame(now){
 if(active()){advance(Math.max(0,(now-last)/1000));if(active())draw()}
 last=now;requestAnimationFrame(frame)
}
