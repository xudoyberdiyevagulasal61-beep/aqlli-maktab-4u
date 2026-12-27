import {runAI} from './handler.js'
import {createClient} from 'npm:@supabase/supabase-js@2.49.4'

Deno.serve(async req=>{
 const origin=Deno.env.get('SCHOOL_ORIGIN')
 if(!origin||origin!==req.headers.get('Origin'))return new Response(null,{status:403})
 const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store','Vary':'Origin'}
 const send=(status:number,text:string)=>Response.json({text},{headers,status})
 if(req.method==='OPTIONS')return new Response(null,{headers,status:204})
 if(req.method!=='POST')return send(405,'method')
 const key=Deno.env.get('OPENAI_API_KEY')
 if(!key)return send(503,'disabled')
 try{
  const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false,autoRefreshToken:false}})
  const token=req.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1]
  const body=await req.text()
  if(body.length>5000)return send(413,'size')
  const [status,text]=await runAI(JSON.parse(body),token,{
   identify:async(jwt:string)=>(await db.auth.getUser(jwt)).data.user?.id,
   reserve:async(account_id:string,class_number:number,teaching:boolean)=>{
    const {data,error}=await db.rpc('reserve_ai6',{account_id,class_number,teaching})
    return !error&&data===true
   },
   generate:async(request:unknown)=>{
    const response=await fetch('https://api.openai.com/v1/responses',{
     method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
     body:JSON.stringify(request),signal:AbortSignal.timeout(35000)})
    if(!response.ok)throw Error('upstream')
    return response.json()
   }
  })
  return send(Number(status),String(text))
 }catch{return send(503,'unavailable')}
})
