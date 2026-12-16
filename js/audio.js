let sound=read('sound',true)!==false,ac
const music=new Audio('art/background_music.m4a')
music.loop=true;music.volume=.38
function audio(){
 if(!sound){music.pause();ac?.suspend();return}
 if(music.paused)music.play().catch(()=>{})
 try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume()}catch{}
}
function tone(...notes){
 if(!sound||!ac)return
 notes.forEach((hz,i)=>{
  const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*.085
  o.type='square';o.frequency.value=hz;v.gain.setValueAtTime(.0523,t);v.gain.exponentialRampToValueAtTime(.000201,t+.12)
  o.connect(v).connect(ac.destination);o.start(t);o.stop(t+.13)
 })
}
document.addEventListener('pointerdown',audio)
document.addEventListener('keydown',audio)
