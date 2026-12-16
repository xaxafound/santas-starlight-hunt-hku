const $=s=>document.querySelector(s),menu=$('#menu'),play=$('#play'),cover=$('#cover')
const intro=$('#tips').innerHTML=`<p>With Christmas just around the corner, we wanted to create a fun little game with a touch of HKU spirit. Inspired by the eight Houses of HKU Business School, we've turned their mascots into Christmas ornaments. Wishing you all a magical Christmas!</p>
<ul><li>Click or press Space to launch the candy cane hook.</li><li>House ornaments are worth 100 points.</li><li>Other Christmas decorations are worth 20 points and take longer to collect.</li><li>Clear all items to reach the next level.</li><li>Collect as many points as possible in 120 seconds.</li><li>Press P to pause or resume the game.</li></ul>`
const btn=(title,action)=>'<button data-act="'+action+'">'+title+'</button>'
const pic=n=>'<img class="santa" alt="" src="art/'+(n===2?'santa_wave':'santa_gesture'+n)+'.png">'
function panel(html,n=1,cls=''){
 play.hidden=true;menu.hidden=false;menu.className=cls
 menu.innerHTML='<article>'+html+'</article>'+pic(n)
}
function home(){
 g=null
 panel(`<img class="crest" src="art/hku.png" alt="The University of Hong Kong"><h1>Santa's<br><strong>Starlight<br>Hunt</strong></h1>
 <p>Christmas is coming!<br>The magic tree is lighting up star by star.<br>Snow is falling, the night is glowing,<br>and Santa needs a little helper.</p>
 ${btn('Start Game','name')}<div class="pair">${btn('How to Play','help')+btn('Leaderboard','board')}</div>`,1,'home')
}
function nickname(){
 panel('<h2>Little Helper</h2><label for="nick">Player Name</label><input id="nick" maxlength="18" autocomplete="off" placeholder="Enter a nickname"><small></small>'+btn('Start Game','begin')+btn('Back','home'),4)
 const v=read('name','');$('#nick').value=typeof v==='string'?v:'';$('#nick').select()
}
function board(){
 panel('<h2>Leaderboard</h2><p>Scores are stored locally in this browser.</p><small>'+warning+'</small><div class="table"><table><thead><tr><th>Rank<th>Player Name<th>Best Score</thead><tbody></tbody></table>'+(records.length?'':'<p>No scores yet. Be the first to set a record!</p>')+'</div>'+btn('Back','back'),2)
 let rank=0
 records.forEach((r,i)=>{
  if(r.score!==records[i-1]?.score)rank=i+1
  let row=$('tbody').insertRow()
  for(let x of [rank,r.name,r.score])row.insertCell().textContent=x
 })
}
function finish(){
 tone(784,659,523,392);g.result=record(g.name,score());ending()
}
function ending(){
 panel(`<h2>Final Score &nbsp; ${score()}</h2>
 <p>Hooray! Santa's sack is full of gifts.<br>He's flying off to give them away.<br>Merry Christmas, little helper —<br>and may next year be even more magical!</p>
 ${['House Ornaments Collected','Christmas Decorations Collected','Total Items Collected','Level Reached','Personal Best'].map((s,i)=>'<div class="stat">'+s+'<b>'+[...g.counts,g.counts[0]+g.counts[1],g.level,g.result.best][i]+'</b></div>').join('')}
 <small>${g.result.improved?'New Personal Best! ':''}${warning}</small>
 ${btn('Play Again','again')}<div class="pair">${btn('View Leaderboard','board')+btn('Back to Home','home')}</div>`,3)
}
function hud(){
 let t=Math.ceil(g.left),b=document.querySelectorAll('header b')
 const vals=[g.level,score().toLocaleString('en-US'),[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')]
 b.forEach((e,i)=>{if(e.textContent!==String(vals[i]))e.textContent=vals[i]})
 b[2].classList.toggle('urgent',t<=10)
 $('#restart').disabled=['ready','rise'].includes(g.state)||!!g.confirm
 $('#fresh').disabled=g.state==='rise'||!!g.confirm
 $('#pause').disabled=!!g.confirm
}
function screenGame(){
 menu.hidden=true;play.hidden=false;cover.hidden=active()
 cover.innerHTML=g.confirm?'<h2>Start a new game?</h2><p>Your current run will be lost.</p>'+btn('New Game','again')+btn('Cancel','cancel'):g.paused?'<h2>Paused</h2>'+btn('Resume','pause'):''
 $('#pause').textContent=g.paused?'Resume':'Pause'
 $('#sound').textContent=sound?'ON':'OFF'
 last=performance.now();draw()
}
function pause(){
 if(!g||g.confirm||g.state==='over')return
 g.paused=!g.paused;screenGame()
}
const actions={home,name:nickname,board,pause,back:()=>g?ending():home(),
 help:()=>panel('<h2>How to Play</h2><div class="rules">'+intro+'The hook swings automatically. Time your launch and climb through endless levels.</div>'+btn('Back','home'),2),
 begin:()=>{let n=$('#nick').value.trim();if(!n||n.length>18){$('small').textContent='Use 1 to 18 characters.';return}start(n)},
 again:()=>start(g.name),restart:()=>{resetLevel();screenGame()},fresh:()=>{g.confirm=true;screenGame()},cancel:()=>{g.confirm=false;screenGame()},
 sound:()=>{sound=!sound;save('sound',sound);audio();$('#sound').textContent=sound?'ON':'OFF'}}
document.addEventListener('click',e=>{
 let b=e.target.closest('button')
 if(b){b.blur();tone(520);actions[b.dataset.act||b.id]()}
})
canvas.onclick=launch
document.addEventListener('keydown',e=>{
 if(e.repeat)return
 if(e.target.tagName==='INPUT'){if(e.key==='Enter')actions.begin();return}
 if(play.hidden)return
 if(e.code==='KeyP')pause()
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();launch()}
})
function autoPause(){if(g&&g.state!=='over'){g.paused=true;screenGame()}}
window.onblur=autoPause;document.onvisibilitychange=()=>{if(document.hidden)autoPause()}
menu.textContent='Loading…'
loadArt().then(()=>{home();requestAnimationFrame(frame)}).catch(()=>menu.textContent='Unable to load artwork. Please reload.')

