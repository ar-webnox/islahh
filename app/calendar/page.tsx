'use client'
import {useEffect,useState} from 'react'
import {hijri,MONTHS} from '../../lib/prayer'
import {load,save} from '../../lib/site'
const EVENTS:[number,number,string][]=[[1,10,'Ashura'],[9,1,'Ramadan begins'],[10,1,'Eid al-Fitr'],[12,9,'Day of Arafah'],[12,10,'Eid al-Adha']]
const iso=(d:Date)=>d.toLocaleDateString('en-CA'),plus=(d:Date,n:number)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x}
export default function Cal(){const [adj,setAdj]=useState<number>(),[month,setMonth]=useState(0),[fast,setFast]=useState<any>({}),[sel,setSel]=useState('')
 useEffect(()=>{setAdj(Number(load('prayer',{}).hijri)||0);setFast(load('fasts',{}));setSel(iso(new Date()))},[])
 if(adj===undefined)return <p className="box">Preparing calendar…</p>
 const now=new Date();now.setHours(12,0,0,0);const first=new Date(now.getFullYear(),now.getMonth()+month,1,12),len=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),h=hijri(now,adj)
 const ahead=Array.from({length:385},(_,i)=>plus(now,i)),upcoming=EVENTS.map(([m,d,l])=>({l,i:ahead.findIndex(x=>{const v=hijri(x,adj);return v.m===m&&v.d===d})})).filter(x=>x.i>=0).sort((a,b)=>a.i-b.i)
 const mark=(v:string)=>{const x={...fast,[sel]:v};setFast(x);save('fasts',x)}
 return <div className="grid gap-4 max-w-6xl xl:grid-cols-[minmax(0,1fr)_20rem] items-start"><div className="grid gap-4 min-w-0"><h1>{h.d} {MONTHS[h.m-1]} {h.y}</h1>
  <section className="box"><div className="row justify-between"><button onClick={()=>setMonth(month-1)} aria-label="Previous month">‹</button><h2>{first.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</h2><button onClick={()=>setMonth(month+1)} aria-label="Next month">›</button></div>
   <div className="grid grid-cols-7 gap-1 text-center">{['Su','Mo','Tu','We','Th','Fr','Sa'].map(x=><b className="mute" key={x}>{x}</b>)}{Array.from({length:first.getDay()},(_,i)=><span key={'e'+i}/>)}{Array.from({length:len},(_,i)=>{const d=plus(first,i),v=hijri(d,adj),k=iso(d),ev=EVENTS.find(e=>e[0]===v.m&&e[1]===v.d);return <button className="!px-0 !flex flex-col items-center" key={k} aria-pressed={sel===k} title={ev?.[2]} onClick={()=>setSel(k)}>{i+1}<small>{v.d}{ev?' •':''}{fast[k]==='fasted'?' ✓':''}</small></button>})}</div></section>
  <section className="box"><h2>Fasting record for {sel}</h2><div className="row">{[['fasted','Fasted'],['missed','Missed'],['madeup','Made up'],['','Clear']].map(([v,l])=><button key={l} aria-pressed={!!v&&fast[sel]===v} onClick={()=>mark(v)}>{l}</button>)}</div><p className="mute mt-2">Recorded: {['fasted','missed','madeup'].map(v=>`${Object.values(fast).filter(x=>x===v).length} ${v==='madeup'?'made up':v}`).join(', ')}. For questions about your own fasts, ask a qualified scholar.</p></section></div>
  <aside className="grid gap-4"><div className="box"><h2>Coming up</h2>{upcoming.map(x=><p className="row justify-between" key={x.l}><span>{x.l}</span><span className="mute">{x.i?`in ${x.i} days`:'today'}</span></p>)}</div>
   <div className="box"><label className="row justify-between">Moon sighting adjustment<select value={adj} onChange={e=>{const v=+e.target.value;setAdj(v);save('prayer',{...load('prayer',{}),hijri:v})}}>{[-2,-1,0,1,2].map(v=><option key={v} value={v}>{v>0?'+':''}{v} days</option>)}</select></label><p className="mute">Dates are calculated (Umm al-Qura). Your local moon sighting authority may differ.</p></div></aside></div>}
