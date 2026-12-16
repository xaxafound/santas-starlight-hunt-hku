const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
canvas.width=C.width;canvas.height=C.height;ctx.imageSmoothingEnabled=false
async function loadArt(){
 await Promise.all([...houses,...decos,'tree','pocket','santa_gesture2','candy_cane'].map(async id=>{
  const im=art[id]=new Image()
  im.src='art/'+id+(id==='tree'?'.webp':'.png')
  await im.decode()
  if(!houses.includes(id)&&!decos.includes(id))return
  try{
   let c=document.createElement('canvas');c.width=c.height=64
   let b=c.getContext('2d'),k=64/Math.max(im.width,im.height)
   b.drawImage(im,32-im.width*k/2,32-im.height*k/2,im.width*k,im.height*k)
   masks[id]=b.getImageData(0,0,64,64).data
  }catch{} // file URLs can restrict pixel reads
 }))
}
function sprite(id,x,y,s){
 let im=art[id],k=s/Math.max(im.width,im.height)
 ctx.drawImage(im,x-im.width*k/2,y-im.height*k/2,im.width*k,im.height*k)
}
function label(str,x,y,size){
 ctx.font=size+'px Pixel, monospace';ctx.textAlign='center';ctx.lineWidth=6
 ctx.strokeStyle='#260e39';ctx.strokeText(str,x,y);ctx.fillStyle='#ffeb88';ctx.fillText(str,x,y)
}
function draw(){
 const p=g.state==='rise'?(1-Math.cos(Math.PI*g.phase/C.transition))/2:0
 const bg=dy=>ctx.drawImage(art.tree,-180,-309+dy,1320,990)
 bg(130*p)
 if(p){ctx.globalAlpha=p;bg(130*(p-1));ctx.globalAlpha=1}
 for(let o of g.items){
  ctx.shadowColor='#ffe884';ctx.shadowBlur=7
  sprite(o.id,o.x,o.y,o.s);ctx.shadowBlur=0
 }
 sprite('santa_gesture2',514,482,114)
 sprite('pocket',407,498,83+Math.max(0,g.pop-.45)*30)
 ctx.save();ctx.translate(C.x,C.y);ctx.rotate(g.angle*rad)
 const cane=art.candy_cane
 for(let y=0;y<g.len-27;y+=20){
  let h=Math.min(20,g.len-27-y)
  ctx.drawImage(cane,34,201,52,h*4,-5,-y-h,11,h)
 }
 ctx.drawImage(cane,0,0,161,201,-13,-g.len-7,34,43)
 ctx.restore()
 if(g.held){
  let [x,y]=tip(),u=g.state==='bag'?g.phase/C.deposit:0
  sprite(g.held.id,x+(407-x)*u,y+(475-y)*u-32*Math.sin(Math.PI*u),g.held.s*(1-u*u))
 }
 if(g.pop>0)label('+'+g.value,407,421+g.pop*40,18)
 if(g.state==='ready'||g.go>0)label(g.state==='ready'?String(Math.max(1,Math.ceil(C.ready-g.phase))):'GO!',480,280,56)
 hud()
}
