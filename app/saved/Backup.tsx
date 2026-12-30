'use client'
import {useState} from 'react'
import {load,save} from '../../lib/site'
const LISTS=['marks','memo','read','recent'],MAPS=['notes','hl','folders','days','plan','prefs','hifz','sessions']
export default function Backup({only}:{only?:'data'|'offline'}){const [file,setFile]=useState<File>(),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false)
 const out=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(Object.fromEntries([...LISTS,...MAPS,'last'].map(k=>[k,load(k,null)])))],{type:'application/json'}));a.download='islahh-backup.json';a.click()}
 const inn=async(f?:File)=>{if(!f)return;try{const j=JSON.parse(await f.text()),obj=(v:any)=>v&&typeof v==='object'&&!Array.isArray(v)
   const good=[...LISTS.filter(k=>Array.isArray(j[k])),...MAPS.filter(k=>obj(j[k])),...(typeof j.last==='string'?['last']:[])]
   if(!good.length)throw 0;const ref=(v:any)=>typeof v==='string'&&/^([1-9]|[1-9]\d|10\d|11[0-4]):[1-9]\d{0,2}$/.test(v)
   const clean=(k:string,v:any)=>k==='recent'?v.filter((n:any)=>Number.isInteger(n)&&n>0&&n<115):LISTS.includes(k)?v.filter(ref):['notes','hl','folders'].includes(k)?Object.fromEntries(Object.entries(v).filter(([r,x])=>ref(r)&&typeof x==='string')):k==='days'?Object.fromEntries(Object.entries(v).filter(([,x])=>Array.isArray(x))):k==='hifz'?Object.fromEntries(Object.entries(v).filter(([r,x]:any)=>ref(r)&&x&&['learning','memorized','weak'].includes(x.s)&&typeof x.due==='string'&&Number.isInteger(x.step)&&x.step>=0&&x.step<=6&&Number.isInteger(x.lapses))):k==='sessions'?Object.fromEntries(Object.entries(v).filter(([,x])=>typeof x==='number')):k==='plan'?{goal:Number(v.goal)>0?Number(v.goal):10,target:typeof v.target==='string'?v.target:'',memo:Number(v.memo)>0?Number(v.memo):5}:k==='prefs'?Object.fromEntries(Object.entries(v).filter(([,x])=>['number','boolean','string'].includes(typeof x))):v
   good.filter(k=>k!=='last'||ref(j.last)).forEach(k=>save(k,clean(k,j[k])));location.reload()}catch{setMsg('That file is not an ISLAHH backup. Nothing was changed.')}}
 const offline=async()=>{if(!('caches' in window))return setMsg('This browser cannot store pages offline.');setBusy(true)
  try{const c=await caches.open('islahh-v5'),assets=new Set<string>(['/search.json','/','/browse','/settings','/quran','/hifz','/saved','/offline'])
   for(let n=1;n<=114;n++){setMsg(`Saving surah ${n} of 114…`);const r=await fetch(`/surah/${n}`);if(!r.ok)throw 0;const h=await r.clone().text();await c.put(`/surah/${n}`,r);h.match(/\/_next\/static\/[^"'\\ )]+/g)?.forEach(u=>assets.add(u))}
   for(const u of [...assets]){const r=await fetch(u);if(!r.ok)continue;if(u.endsWith('.css'))(await r.clone().text()).match(/\/_next\/static\/media\/[^"')]+/g)?.forEach(x=>assets.add(x));await c.put(u,r)}
   const e=await navigator.storage?.estimate?.();setMsg(`Quran text saved for offline reading.${e?.usage?` Storage used: ${(e.usage/1e6).toFixed(0)} MB.`:''}`)}catch{setMsg('Download stopped. Check your connection and storage, then try again.')}setBusy(false)}
 return <div className={only?'grid gap-2':'box grid gap-2'}>{!only&&<h2>Backup and offline</h2>}
  {only!=='offline'&&<><button onClick={out}>Export my data</button><label className="btn cursor-pointer">Import backup<input type="file" accept="application/json" className="sr-only" onChange={e=>{setFile(e.target.files?.[0]);e.target.value=''}}/></label>
  {file&&<div className="row" role="alertdialog" aria-label="Confirm import"><span>Replace current data with {file.name}?</span><button className="primary" onClick={()=>{inn(file);setFile(undefined)}}>Replace</button><button onClick={()=>setFile(undefined)}>Cancel</button></div>}</>}
  {only!=='data'&&<><button disabled={busy} onClick={offline}>Save Quran for offline</button><button disabled={busy} onClick={()=>caches.delete('islahh-v5').then(()=>setMsg('Offline pages removed.'))}>Remove offline pages</button></>}<p className="mute" role="status">{msg}</p></div>}
