
;(()=>{
document.title='AQLLI MAKTAB 4U 6.0 · Kelajak maktabi'
const audio6=['02_Ибн Сино.mp3','05_Alisher_Navoi.mp3','06_Al_Khorazmi.mp3','08_Abdulla_Qodiriy_Farruh.mp3','09_Abdurauf_Fitrat.mp3']
const titles=()=>[people4[2][lang],people4[0][lang],people4[3][lang],T('Abdulla Qodiriy','Абдулла Кадыри','Abdulla Qodiriy'),T('Abdurauf Fitrat','Абдурауф Фитрат','Abdurauf Fitrat')]
const six=document.createElement('div')
six.id='six'
document.querySelector('main').prepend(six)
const stop=()=>document.querySelectorAll('audio').forEach(a=>a.pause())
function addAudio(container,i){
 const a=document.createElement('audio')
 a.controls=true;a.preload='none';a.src=audio6[i]
 a.setAttribute('aria-label',titles()[i])
 a.onplay=()=>document.querySelectorAll('audio').forEach(b=>{if(b!==a)b.pause()})
 container.append(a)
}
const original=person4
person4=i=>{original(i);const j=[2,0,3].indexOf(i);if(j>=0)addAudio($('person4'),j)}
function page(name){
 silence6();stop()
 panel52()
 $('panel').innerHTML='<button onclick="home52()">← '+T('Bosh sahifa','Главная','Home')+'</button><h2>'+name+'</h2>'
}
const historyTitle=()=>T('Tarix ovozlari','Голоса истории','Voices of history')
function listen(){
 page(historyTitle())
 $('panel').insertAdjacentHTML('beforeend','<p>'+T('Badiiy audioyozuvlar','Художественные записи проекта','Dramatized recordings')+'</p>')
 titles().forEach((title,i)=>{
  const el=document.createElement('article');el.className='record6';el.textContent=title
  addAudio(el,i);$('panel').append(el)
 })
}
function plan6(rows,grade,random=Math.random){
 const skills=grade===1?['+','-']:['+','-','*']
 const stats=skills.map(skill=>{
  const sample=rows.filter(r=>r.skill===skill).slice(0,10)
  return {skill,n:sample.length,rate:(sample.filter(r=>r.correct).length+1)/(sample.length+2)}
 })
 const focus=stats.find(x=>!x.n)||stats.sort((a,b)=>a.rate-b.rate||a.n-b.n)[0]
 const limit=[0,20,100,500,1000][grade]
 const max=focus.skill==='*'?(grade===2?5:10):Math.max(5,Math.floor(limit*(focus.rate<.4?.25:focus.rate<.75?.5:1)))
 const pick=n=>1+Math.floor(random()*n)
 let a=pick(max-1),b=pick(focus.skill==='+'?max-a:max)
 if(focus.skill==='-'&&a<b)[a,b]=[b,a]
 return {a,b,skill:focus.skill}
}
function result6({a,b,skill}){return skill==='+'?a+b:skill==='-'?a-b:a*b}
function physics6(mass,volume,liquid){
 const density=mass/volume
 return {density,submerged:Math.min(1,density/liquid),state:density>liquid?0:density===liquid?1:2}
}
const account=window.schoolAccount6
const node=(tag,text)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;return el}
const button=(label,action)=>{const b=node('button',label);if(label==='🔊')b.setAttribute('aria-label',T('Tinglash','Слушать','Listen'));b.type='button';b.onclick=action;return b}
function choose(options,label){
 const list=node('select');list.setAttribute('aria-label',label)
 options.forEach(([v,t])=>list.add(new Option(t,v)))
 return list
}
let mic,utterance
function silence6(){mic?.abort();mic=null;window.speechSynthesis?.cancel()}
function notice6(msg){
 let n=$('notice6')
 if(!n){n=node('div');n.id='notice6';n.setAttribute('role','status');document.body.append(n)}
 n.textContent=msg
 setTimeout(()=>{if(n.textContent===msg)n.remove()},6500)
}
const locale6=()=>['uz-UZ','ru-RU','en-US'][lang]
speak=speak4=function(text,n=lang){
 silence6()
 const engine=window.speechSynthesis
 const fail=()=>notice6(T('Bu tilda ovoz yo‘q','Озвучивание на этом языке недоступно','Speech unavailable for this language'))
 if(!engine||!window.SpeechSynthesisUtterance)return fail()
 const code=['uz-UZ','ru-RU','en-US'][n]||locale6()
 const u=utterance=new SpeechSynthesisUtterance(String(text))
 u.lang=code;u.rate=document.body.classList.contains('easy6')?.7:.9
 const voices=engine.getVoices()
 const v=voices.find(x=>x.lang===code)||voices.find(x=>x.lang.toLowerCase().startsWith(code.slice(0,2)))
 if(voices.length&&!v)return fail()
 if(v)u.voice=v
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fail()}
 try{engine.resume();engine.speak(u)}catch{fail()}
}
function voice6(){
 const Rec=window.SpeechRecognition||window.webkitSpeechRecognition
 const commands=[
  [T('kutubxona','библиотека','library'),()=>show(0)],
  [T('laboratoriya','лаборатория','laboratory'),lab6],
  [T('tarix','история','history'),jadid6],
  [T('matematika','математика','math'),()=>desk6('student')],
  [T('audio','аудио','audio'),listen]]
 const help=commands.map(c=>c[0]).join(', ')
 page(T('Ovozli yordamchi','Голосовой помощник','Voice assistant'))
 const info=node('p',help);info.setAttribute('role','status')
 $('panel').append(info,button('🔊',()=>speak(help)),node('p',T('Brauzer ovozni tashqi xizmatga yuborishi mumkin.','Браузер может передать голос службе распознавания.','Your browser may send audio to a speech service.')))
 if(Rec)$('panel').append(button(T('Gapirish','Произнести команду','Speak command'),()=>{
  silence6()
  const r=mic=new Rec();r.lang=locale6()
  r.onresult=e=>{
   if(r!==mic)return
   const phrase=e.results[0][0].transcript.toLowerCase()
   const match=commands.find(c=>phrase.includes(c[0]))
   if(match)match[1]();else info.textContent=phrase+' · '+help
  }
  r.onerror=()=>info.textContent=T('Tugmani tanlang','Выберите кнопку','Choose a button')
  try{r.start()}catch{r.onerror()}
 }))
 commands.forEach(([t,f])=>$('panel').append(button(t,f)))
}
function launcher6(root){
 const row=node('div');row.className='hub6'
 const options=[
 [T('O‘qituvchi','Учитель','Teacher'),()=>desk6('teacher')],
 [T('O‘quvchi','Ученик','Student'),()=>desk6('student')],
 [T('Ota-ona','Родитель','Parent'),()=>desk6('parent')],
 [T('Onlayn sinf','Онлайн-класс','Classroom'),()=>ocOpen54()],
 [T('Laboratoriya','Лаборатория','Lab'),lab6],
 [T('Jadidlar akademiyasi','Академия джадидов','Jadid academy'),jadid6],
 [T('QR kutubxona','QR-библиотека','QR library'),()=>show(0)],
 [T('Ovoz','Голос','Voice'),voice6],
 [T('Inklyuziv ta’lim','Инклюзивные уроки','Inclusive lessons'),()=>show(12)],
 [T('Qulay o‘qish','Удобное чтение','Easy reading'),e=>{
   const on=document.body.classList.toggle('easy6')
   e.currentTarget.setAttribute('aria-pressed',String(on))
 }]]
 for(const [t,f] of options)row.append(button(t,f))
 row.lastChild.setAttribute('aria-pressed',String(document.body.classList.contains('easy6')))
 if(account?.account())row.append(button(T('Chiqish','Выйти','Sign out'),leave6))
 root.querySelector('.short6').after(row)
}
function lab6(){
 page(T('Suvda suzish','Что удерживает тело на плаву?','What makes objects float?'))
 const box=node('div');box.className='lab6'
 const tank=node('div');tank.className='tank6';const block=node('div');tank.append(block)
 const status=node('p');status.setAttribute('role','status')
 const fields=[['m (g)',50,400,100],['V (cm³)',50,400,200],['ρ (g/cm³)',.8,1.2,1]]
 const sliders=fields.map(([title,min,max,value],i)=>{
  const label=node('label'),out=node('span'),input=node('input')
  Object.assign(input,{type:'range',min,max,step:i===2?.05:10,value})
  label.append(out,input);box.append(label)
  input.oninput=()=>{out.textContent=title+' = '+input.value;update()}
  return input
 })
 function update(){
  const [m,v,r]=sliders.map(x=>Number(x.value))
  const p=physics6(m,v,r)
  block.style.top=(p.state===0?152:p.state===1?96:60-48*(1-p.submerged))+'px'
  status.textContent='ρ = '+m+' / '+v+' ≈ '+p.density.toFixed(2)+' g/cm³ · '+[T('Cho‘kadi','Тонет','Sinks'),T('Muvozanat','Равновесие','Suspended'),T('Suzadi','Плавает','Floats')][p.state]
 }
 box.append(tank,status,node('p',T('Massa va hajmni tenglang.','При плотности воды 1 г/см³ установите одинаковые числа для массы и объёма. Затем увеличьте массу.','At water density 1 g/cm³ set mass and volume to equal numbers. Then increase mass.')),button('🔊',()=>speak(status.textContent)),button(T('Tajribalar','Другие опыты','More experiments'),()=>show(16)))
 $('panel').append(box);sliders.forEach(x=>x.oninput())
}
function jadid6(){
 page(T('Jadidlar akademiyasi','Академия джадидов','Jadid academy'))
 const stories=[
 T('Abdulla Qodiriy «O‘tkan kunlar» romanini yozgan.','Абдулла Кадыри написал роман «Минувшие дни».','Abdulla Qodiriy wrote the novel Bygone Days.'),
 T('Abdurauf Fitrat ta’lim islohotlarini qo‘llab-quvvatlagan.','Абдурауф Фитрат выступал за реформу образования.','Abdurauf Fitrat supported education reform.')]
 $('panel').append(node('p',T('Badiiy yozuvlar','Художественные записи проекта','Dramatized recordings')))
 stories.forEach((s,i)=>{
  const box=node('article');box.className='record6';box.append(node('h3',titles()[i+3]),node('p',s),button('🔊',()=>speak(s)))
  addAudio(box,i+3);$('panel').append(box)
 })
 const feedback=node('p');feedback.setAttribute('role','status')
 $('panel').append(node('h3',T('«O‘tkan kunlar» muallifi kim?','Кто написал «Минувшие дни»?','Who wrote Bygone Days?')))
 titles().slice(3).forEach((name,i)=>$('panel').append(button(name,()=>feedback.textContent=(i?'↻ ':'✓ ')+stories[0])))
 $('panel').append(feedback,button(historyTitle(),listen))
}
let guestRows=[]
function leave6(){
 guestRows=[];account.exit();home52();$('panel').replaceChildren()
}
const offline6=()=>T('Xizmat mavjud emas. Kirish va ruxsatni tekshiring.','Сервис недоступен. Проверьте вход, разрешение и лимит.','Service unavailable. Check login, permission and quota.')
function ai6(parent,title,get){
 const answer=node('p');answer.className='answer6';answer.setAttribute('role','status')
 const read=button('🔊',()=>speak(answer.textContent));read.hidden=true
 const submit=button(title,async()=>{
  const id=account.account()
  if(!id){answer.textContent=T('Avval kiring','Сначала войдите в кабинет','Sign in first');return}
  const data=get()
  if(!data)return
  submit.disabled=true;read.hidden=true;answer.textContent='…'
  try{
   const res=await account.ai({...data,locale:['uz','ru','en'][lang]})
   if(id!==account.account()||!answer.isConnected)return
   answer.textContent=res.text;read.hidden=false
  }catch{answer.textContent=offline6()}finally{submit.disabled=false}
 })
 parent.append(submit,answer,read)
}
function desk6(role){
 const teacher=role==='teacher', student=role==='student'
 const name=teacher?T('O‘qituvchi','Учитель','Teacher'):student?T('O‘quvchi','Ученик','Student'):T('Ota-ona','Родитель','Parent')
 page(name)
 const box=node('div');box.className='desk6';$('panel').append(box)
 const signed=account.account()
 const roles=account.roles().filter(r=>r.member_role===role)
 if(signed){
  box.append(button(T('Chiqish','Выйти','Sign out'),leave6))
  if(!roles.length){box.append(node('p',T('Boshqa rol','Войдите под нужной ролью','Sign in with the correct role')));return}
 }
 const grade=choose([1,2,3,4].map(n=>[n,n+' '+T('sinf','класс','grade')]),'Grade')
 if(signed&&student)grade.value=roles[0].class_code[0]
 if(role!=='parent')box.append(grade)
 if(!signed){
  const email=node('input');email.type='email';email.placeholder=student?'Email · '+T('ixtiyoriy','необязательно','optional'):'Email'
  const pass=node('input');pass.type='password';pass.placeholder=student?T('Kod yoki parol','Личный код или пароль','Code or password'):T('Parol','Пароль','Password')
  const msg=node('p');msg.setAttribute('role','status')
  const enter=button(T('Kirish','Войти','Sign in'),async()=>{
   enter.disabled=true
   try{
    await account.enter(role,email.value.trim(),pass.value,grade.value)
    guestRows=[]
    if(box.isConnected)desk6(role);else home52()
   }catch(e){msg.textContent=e.message}finally{pass.value='';enter.disabled=false}
  })
  box.append(email,pass,enter,msg)
  if(!student)return
  box.append(node('p',T('Mehmon mashqi','Гостевая тренировка без ИИ · до закрытия страницы','Guest practice without AI · this session only')))
 }
 const work=node('section');box.append(work)
 async function render(){
  const g=Number(grade.value)
  const area=node('div');work.replaceChildren(area)
  let rows=guestRows
  if(signed){
   try{rows=await account.recent()}catch{rows=[];area.append(node('p',offline6()))}
   if(!area.isConnected||signed!==account.account())return
  }
  if(!student){
   const groups=new Map()
   rows.forEach(r=>{
    const id=r.classroom+' · '+r.student
    if(!groups.has(id))groups.set(id,[])
    groups.get(id).push(r)
   })
   area.append(node('h3',T('Mashqlar · 300','Тренировки · до 300 последних попыток','Practice · last 300 attempts')))
   if(!groups.size)area.append(node('p',T('Hali natija yo‘q','Результатов пока нет','No results yet')))
   for(const [key,list] of groups)area.append(node('p',key.split(' · ')[0]+' · '+key.split(' · ')[1].slice(0,8)+' · '+summary(list,Number(list[0].classroom[0])||1)))
   if(!teacher)return
   const mode=choose([['lesson',T('Dars','Урок','Lesson')],['test',T('Test','Тест','Test')],['dictation',T('Diktant','Диктант','Dictation')],['exam',T('Nazorat ishi','Контрольная работа','Assessment')],['check',T('Javobni tekshirish','Проверка ответа','Review answer')]],'Mode')
   const topic=node('textarea');topic.maxLength=800;topic.required=true
   topic.placeholder=T('Mavzu yoki savol va javob. Ismsiz.','Тема или задание и ответ. Без имён и личных данных.','Topic or exercise and answer. No personal data.')
   area.append(node('h3',T('AI yordamchi','ИИ-помощник','AI assistant')),mode,topic,node('p',T('Natijani tekshiring','Проверьте черновик перед использованием.','Review drafts before use.')))
   ai6(area,T('Yaratish','Отправить ИИ','Ask AI'),()=>topic.reportValidity()?{mode:mode.value,grade:g,topic:topic.value}:null)
   return
  }
  const classroom=roles.find(r=>r.class_code.startsWith(String(g)))?.class_code
  if(signed&&!classroom){area.append(node('p',T('Sinfga ruxsat yo‘q','Нет доступа к классу','Class not assigned')));return}
  const list=rows.filter(x=>x.classroom===(classroom||String(g))&&(!signed||x.student===signed))
  const math=node('div');area.append(math)
  function ask(){
   const q=plan6(list,g), expected=result6(q)
   const expression=q.a+' '+(q.skill==='*'?'×':q.skill)+' '+q.b
   const input=node('input');input.type='number';input.inputMode='numeric';input.required=true;input.min=0;input.max=1000000
   input.setAttribute('aria-label',expression)
   const note=node('p');note.setAttribute('role','status')
   const check=button(T('Tekshirish','Проверить','Check'),async()=>{
    if(input.disabled||!input.reportValidity())return
    check.disabled=true;input.disabled=true
    const answer=input.valueAsNumber,correct=answer===expected
    const record={...q,answer,classroom:classroom||String(g)}
    const row={...record,correct}
    list.unshift(row)
    if(!signed){guestRows.unshift(row);guestRows.length=Math.min(guestRows.length,300)}
    note.textContent=(correct?'✓ ':'↻ ')+expression+' = '+expected
    if(!correct)note.textContent+=' · '+(q.skill==='*'?Array(q.b).fill(q.a).join(' + ')+' = '+expected:q.skill==='-'?expected+' + '+q.b+' = '+q.a:expected+' − '+q.b+' = '+q.a)
    if(signed){
     try{await account.practice(record)}catch{math.append(node('p',T('Saqlanmadi','Результат не сохранён','Result not saved')))}
     if(!correct)ai6(math,T('AI izohi','Объяснение ИИ','Explain with AI'),()=>({grade:g,mode:'explain',topic:skillTopic(q.skill),exercise:{...q,answer},history:list.slice(0,10).map(x=>x.correct)}))
    }
    math.append(button(T('Keyingi','Дальше','Next'),ask))
   })
   input.onkeydown=e=>{if(e.key==='Enter')check.click()}
   math.replaceChildren(node('p',summary(list,g)),node('h2',expression+' = ?'),input,check,note)
  }
  ask()
  if(signed){
   const topic=choose([['addition','＋'],['subtraction','−'],['multiplication','×'],['reading',T('O‘qish','Чтение','Reading')],['nature',T('Tabiat','Природа','Nature')],['geometry',T('Geometriya','Геометрия','Geometry')]],'Topic')
   area.append(node('h3',T('AI ustoz','ИИ-репетитор','AI tutor')),topic)
   ai6(area,T('Tushuntirish','Объяснить тему','Teach me'),()=>({grade:g,mode:'tutor',topic:topic.value,history:list.filter(x=>skillTopic(x.skill)===topic.value).slice(0,10).map(x=>x.correct)}))
  }
 }
 grade.onchange=render;render()
}
function skillTopic(s){return ({'+':'addition','-':'subtraction','*':'multiplication'})[s]}
function summary(list,g){
 return list.filter(x=>x.correct).length+' / '+list.length+' · '+T('Mashq','Повторить','Practice')+' '+plan6(list,Math.min(4,Math.max(1,g))).skill.replace('*','×')
}
function draw(){
 const search=T('Akademiya yoki fan','Поиск по академиям и предметам','Search academies and subjects')
 six.innerHTML='<div class="space6"><svg viewBox="0 0 380 260" aria-hidden="true"><defs><linearGradient id="orb6" x2=".4" y2="1"><stop stop-color="#fff7b0"/><stop offset=".5" stop-color="#ffac70"/><stop offset="1" stop-color="#ed4895"/></linearGradient></defs><g transform="rotate(-22 190 130)"><ellipse cx="190" cy="130" rx="182" ry="78" fill="none" stroke="#b7a8ff"/><circle cx="190" cy="130" r="90" fill="url(#orb6)"/><path d="M104 106Q15 106 30 139C55 191 341 193 353 135Q355 111 276 105" fill="none" stroke="#87f6ed" stroke-width="13"/><circle cx="62" cy="75" r="12" fill="#baff99"/></g><path fill="#fff" d="M69 27l5 16 16 5-16 5-5 16-5-16-16-5 16-5zM304 178l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/><circle cx="278" cy="24" r="4" fill="white"/></svg><b>KELAJAK MAKTABI</b><h1>'+T('Ulug‘bek rasadxonasi','Обсерватория Улугбека','Ulugh Beg’s Observatory')+'</h1><button>'+T('Sayohatni boshlash','Начать миссию','Start mission')+' →</button></div>'+
 '<div class="short6"><button>▶ '+historyTitle()+'<small>'+T('5 ta audio','5 аудиозаписей','5 recordings')+'</small></button><button>＋ AQLLI USTOZ<small>'+T('1–4 sinflar','Тренажёр · 1–4 классы','Practice · Grades 1–4')+'</small></button><button>★ '+progress52()+' / 36<small>'+T('Yulduzlarim','Мои звёзды','My stars')+'</small></button></div>'+
 '<div class="tabs6"><button>'+T('Akademiyalar','Академии','Academies')+'</button><button>'+T('Sayohatlar','Путешествия','Journeys')+'</button></div><input type="search" aria-label="'+search+'" placeholder="'+search+'"><div class="count6" role="status"></div><div class="catalog6"></div>'
 const buttons=six.querySelectorAll('button'), input=six.querySelector('input'), grid=six.querySelector('.catalog6')
 let trips=false
 function filter(){
  const values=read52('progress',{})
  grid.replaceChildren()
  const items=trips?missions51:academy5
  items.forEach((item,i)=>{
   const name=trips?item[[1,0,2][lang]]:item[0][lang]
   const desc=trips?'':item[1].map(j=>names[j][lang+1]).join(' · ')
   if(!(name+' '+desc).toLowerCase().includes(input.value.trim().toLowerCase()))return
   const card=document.createElement('button')
   card.innerHTML='<img alt="" src="'+art5[trips?[3,2,0,6][i]:i]+'"><span>'+name+'</span>'+(trips?'':'<small>'+desc+'</small><em>★ '+(values[i]||0)+' / 3</em>')
   card.onclick=()=>trips?mission51(i):openAcademy5(i)
   grid.append(card)
  })
  six.querySelector('.count6').textContent=grid.children.length?T('Jami','Найдено','Found')+' · '+grid.children.length:T('Topilmadi','Ничего не найдено','No matches')
 }
 function tab(value){
  trips=value;input.value='';input.hidden=value
  buttons[4].setAttribute('aria-pressed',String(!value));buttons[5].setAttribute('aria-pressed',String(value));filter()
 }
 buttons[0].onclick=()=>mission51(1)
 buttons[1].onclick=listen
 buttons[2].onclick=()=>desk6("student")
 buttons[3].onclick=()=>{tab(false);grid.scrollIntoView()}
 buttons[4].onclick=()=>tab(false)
 buttons[5].onclick=()=>tab(true)
 input.oninput=filter
 tab(false)
 launcher6(six)
}
const launchPanel=panel52
panel52=()=>{stop();silence6();launchPanel()}
const home=home52
home52=()=>{stop();silence6();home();$("panel").replaceChildren();draw()}
draw()
})()
