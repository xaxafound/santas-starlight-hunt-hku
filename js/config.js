const C={width:960,height:540,time:120,ready:3,transition:1,deposit:.22,
 x:480,y:446,rest:62,limit:75,speed:75,maxSpeed:112.5,out:750,empty:850,back:[650,260],length:550,head:13,
 points:[100,20],size:[52,46],seed:1225,
 // houses, decorations, scale, angular speed multiplier
 levels:[[8,0,1,1],[9,1,.95,1.1],[10,2,.9,1.2],[11,3,.85,1.3],[12,4,.8,1.4],[13,5,.75,1.5],[13,6,.75,1.5],[13,7,.75,1.5]],
 rows:[[50,122,3],[130,174,4],[209,218,5],[287,258,5],[361,302,6]]}
const houses='unicorn tiger phoenix centaur loong griffin lion qilin'.split(' '),decos=[1,2,3].map(n=>'decoration_0'+n)
const rad=Math.PI/180,art={},masks={}
function difficulty(n){return C.levels[Math.min(n,C.levels.length)-1]}
