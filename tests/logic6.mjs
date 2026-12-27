import {readFileSync} from 'node:fs'
const read=path=>readFileSync(path,'utf8')
const js=read('school6.js')
const logic=js.slice(js.indexOf('function plan6('),js.indexOf('const account=window.schoolAccount6'))
const handler=read('supabase/functions/school-ai/handler.js').replaceAll('export ','')
const execute=new Function('return (async()=>{'+logic+'\n'+handler+`\nlet checks=0
function assert(v){checks++;if(!v)throw Error('check '+checks)}
for(let grade=1;grade<=4;grade++){
 const history=[]
 for(let i=0;i<100;i++){
  const q=plan6(history,grade,()=>i/100)
  const n=result6(q)
  assert(Number.isInteger(n)&&n>=0&&n<=[0,20,100,500,1000][grade])
  assert(grade!==1||q.skill!=='*')
  history.unshift({...q,correct:i%3!==0})
 }
 for(const locale of ['ru','uz','en']){
  for(const mode of ['lesson','test','exam','dictation','check','tutor','explain']){
   const teaching=!['tutor','explain'].includes(mode)
   const task=prepare({mode,locale,grade,topic:'addition',history:[true],exercise:{a:3,b:2,skill:'+',answer:2},student:'PRIVATE'})
   assert(task.teaching===teaching&&!task.request.store&&!task.request.input.includes('PRIVATE'))
  }
 }
}
assert(physics6(100,200,1).state===2)
assert(physics6(200,200,1).state===1)
assert(physics6(300,200,1).state===0)
const data={mode:'lesson',topic:'Plants',grade:2,locale:'en'}
let calls=0
const deps={identify:async t=>t==='valid'?'account':null,reserve:async()=>false,generate:async()=>{calls++;return {status:'completed',output:[{content:[{type:'output_text',text:'TEST'}]}]}}}
assert((await runAI(data,null,deps))[0]===401)
assert((await runAI(data,'invalid',deps))[0]===401)
assert((await runAI(data,'valid',deps))[0]===403)
assert((await runAI({...data,grade:5},'valid',deps))[0]===400)
assert((await runAI({...data,topic:'mail@example.com'},'valid',deps))[0]===400)
assert(calls===0)
deps.reserve=async()=>true
assert((await runAI(data,'valid',deps))[1]==='TEST'&&calls===1)
return checks\n})()` )
console.log(await execute())
