'use client'
import {useEffect,useState} from 'react'
import {load,save} from '../../lib/site'
import {day} from '../../lib/day'
const BASE=['SubhanAllah','Alhamdulillah','Allahu Akbar','Astaghfirullah','Salawat']
export default function T(){const [s,setS]=useState<any>(),[name,setName]=useState(''),[sure,setSure]=useState(false)
 useEffect(()=>setS({current:BASE[0],target:33,count:0,custom:[],days:{},...load('tasbeeh',{})}),[])
 if(!s)return <p className="box">Preparing counter…</p>
 const set=(x:any)=>{const n={...s,...x};setS(n);save('tasbeeh',n);setSure(false)},today=s.days[day()]||{}
 const tap=()=>{const c=s.count+1;navigator.vibrate?.(c===s.target?[80,50,80]:15);set({count:c,days:{...s.days,[day()]:{...today,[s.current]:(today[s.current]||0)+1}}})}
 return <div className="grid gap-4 max-w-xl mx-auto text-center"><h1>Tasbeeh</h1>
  <div className="row justify-center"><select aria-label="Dhikr" value={s.current} onChange={e=>set({current:e.target.value,count:0})}>{[...BASE,...s.custom].map((x:string)=><option key={x}>{x}</option>)}</select><label>Target <input className="w-24" type="number" min={1} value={s.target} onChange={e=>set({target:Math.max(1,+e.target.value||1)})}/></label></div>
  <button className="primary tap" onClick={tap} aria-label={`Count ${s.current}`}><b>{s.count}</b><span>{s.count>=s.target?'Target reached':`of ${s.target}`}</span></button>
  <button onClick={()=>sure?set({count:0}):setSure(true)}>{sure?'Press again to reset':'Reset counter'}</button>
  <div className="row justify-center"><input aria-label="New Dhikr name" placeholder="Add your own" value={name} onChange={e=>setName(e.target.value)}/><button onClick={()=>{const v=name.trim();if(v&&![...BASE,...s.custom].includes(v)){set({custom:[...s.custom,v],current:v,count:0});setName('')}}}>Add</button></div>
  <section className="box text-left"><h2>Today</h2>{Object.entries(today).map(([k,v])=><p className="row justify-between" key={k}>{k}<b>{v as number}</b></p>)}{!Object.keys(today).length&&<p className="mute">Nothing counted yet.</p>}</section></div>}
