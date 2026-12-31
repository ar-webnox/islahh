'use client'
import {useEffect,useState} from 'react'
import {load,save} from '../lib/site'
import {day} from '../lib/day'
export default function Progress(){const [d,setD]=useState<any>()
 useEffect(()=>setD({days:load('days',{}),plan:load('plan',{goal:10,target:''}),read:load('read',[]).length}),[])
 if(!d)return null
 const n=(i:number)=>d.days[day(i)]?.length||0,set=(x:any)=>{const plan={...d.plan,...x};save('plan',plan);setD({...d,plan})}
 let streak=0;for(let i=n(0)?0:1;n(i);i++)streak++
 const week=[6,5,4,3,2,1,0].map(n),max=Math.max(...week,d.plan.goal,1),left=d.plan.target?Math.round((+new Date(d.plan.target)-+new Date(day()))/864e5)+1:0
 return <section className="xl:col-span-12 grid gap-4 md:grid-cols-3" aria-label="Goals and activity">
  <div className="box"><h2>Today</h2><p><b className="text-3xl">{n(0)}</b> of {d.plan.goal} ayahs</p><progress className="w-full" max={d.plan.goal} value={n(0)}/><label className="mute row mt-2">Daily goal <input className="w-24" type="number" min={1} max={6236} value={d.plan.goal} onChange={e=>set({goal:Math.max(1,+e.target.value||1)})}/></label></div>
  <div className="box"><h2>{streak} day streak</h2><div className="flex items-end gap-2 h-24" role="img" aria-label={`Ayahs viewed in the last 7 days: ${week.join(', ')}`}>{week.map((v,i)=><div key={i} className="flex-1 rounded-t-md" style={{height:`${Math.max(4,v/max*100)}%`,background:'var(--brand)'}} title={`${v} ayahs`}/>)}</div></div>
  <div className="box md:col-span-3 md:order-last"><h2>Last 35 days</h2><div className="grid grid-cols-7 gap-1 max-w-sm">{Array.from({length:35},(_,i)=>34-i).map(i=><span key={i} title={`${day(i)}: ${n(i)} ayahs`} aria-label={`${day(i)}: ${n(i)} ayahs`} role="img" className="h-7 rounded-md grid place-items-center text-xs" style={{background:n(i)?'var(--brand)':'var(--soft)',color:n(i)?'var(--on)':'var(--mute)'}}>{+day(i).slice(8)}</span>)}</div></div>
  <div className="box"><h2>Khatm plan</h2><label className="mute block">Finish by<input className="w-full" type="date" min={day()} value={d.plan.target} onChange={e=>set({target:e.target.value})}/></label><p className="mt-2">{left>0?`${Math.ceil((6236-d.read)/left)} ayahs a day for ${left} days`:d.plan.target?'That date has passed. Choose a new one.':'Choose a date to get a daily amount.'}</p></div></section>}
