const key='santas-starlight-hunt.'
let warning='',memory={}
function read(k,f){
 try{return JSON.parse(localStorage.getItem(key+k)??'null')??f}
 catch{warning='Local data unavailable. Scores may only last this session.';return memory[k]??f}
}
function save(k,v){
 memory[k]=v
 try{localStorage.setItem(key+k,JSON.stringify(v))}
 catch{warning='Could not save locally. Records may only last this session.'}
}
let records=read('scores',[])
if(!Array.isArray(records)||!records.every(r=>r&&typeof r.name==='string'&&Number.isSafeInteger(r.score)&&r.score>=0)){
 records=[];warning='Local scores could not be read.'
}
function record(name,score){
 let old=records.find(r=>r.name.trim().toLowerCase()===name.trim().toLowerCase())
 let improved=!!old&&score>old.score
 if(!old||improved){
  if(old)Object.assign(old,{name,score});else records.push({name,score})
  records.sort((a,b)=>b.score-a.score);save('scores',records)
 }
 return {best:Math.max(old?.score||0,score),improved}
}
