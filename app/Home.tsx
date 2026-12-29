'use client'
import {useEffect,useState} from 'react'
import {SITE,load} from '../lib/site'
import Progress from './Progress'
export default function Home({s,juz}:{s:any[],juz:Record<string,string>}){
 const [u,setU]=useState<any>({read:[],marks:[],recent:[]}),[day,setDay]=useState<any>()
 useEffect(()=>{setU({last:load('last',null),read:load('read',[]),marks:load('marks',[]),recent:load('recent',[])})
  fetch('/search.json').then(r=>r.json()).then(a=>setDay(a[Math.floor(Date.now()/864e5)%a.length])).catch(()=>setDay(null))},[])
 const card=(n:number)=>{const c=s[n-1];return <a key={n} className="box row !flex-nowrap" href={`/surah/${n}`}><span className="num">{n}</span><span className="flex-1">{c.name}<br/><span className="mute">{c.count} ayahs</span></span><span lang="ar" className="text-xl">{c.ar}</span></a>}
 const last=u.last?.split(':')
 const pct=u.read.length/62.36,head=(t:string,h?:string)=><div className="row justify-between"><h2>{t}</h2>{h&&<a className="mute underline mb-3" href={h}>View all</a>}</div>
 return <div className="grid gap-4 xl:grid-cols-12">
  <section className="hero xl:col-span-8 flex flex-col justify-end min-h-72"><p className="eyebrow">{SITE.tagline}</p><h1 className="my-3 max-w-xl">{last?'Your place is waiting.':'A quiet place to read the Quran.'}</h1><p className="opacity-80 max-w-md mb-5">{SITE.description}</p>
   {last&&<div className="max-w-md mb-4"><div className="bar"><i style={{width:`${+last[1]/s[last[0]-1].count*100}%`}}/></div><p className="text-sm opacity-75 mt-1">Ayah {last[1]} of {s[last[0]-1].count} in {s[last[0]-1].name}</p></div>}
   <div className="row relative z-10"><a className="btn primary" href={last?`/surah/${last[0]}#a${last[1]}`:'/surah/1'}>{last?`Continue at ${s[last[0]-1].name} ${u.last}`:'Start with Al-Fatihah'}</a><a className="btn" href="/quran">Browse and search</a></div></section>
  <section className="box xl:col-span-4 flex flex-col justify-center items-center text-center gap-3"><h2>Reading progress</h2>
   <div className="grid place-items-center size-40 rounded-full" style={{background:`conic-gradient(var(--accent) ${pct}%,var(--soft) 0)`}} role="img" aria-label={`${pct.toFixed(1)} percent viewed`}><div className="grid place-items-center size-32 rounded-full" style={{background:'var(--card)'}}><b className="text-3xl">{pct.toFixed(1)}%</b></div></div>
   <p className="mute">{u.read.length} of 6236 ayahs viewed, {u.marks.length} saved</p></section>
  <section className="box xl:col-span-8 flex flex-col"><p className="eyebrow">Ayah of the day</p>{day?<><p className="ar my-auto py-4" dir="rtl" lang="ar">{day[2]}</p>{day[3]&&<p className="max-w-3xl">{day[3]} <span className="mute">(Pickthall)</span></p>}<a className="btn mt-4 self-start" href={`/surah/${day[0]}#a${day[1]}`}>{s[day[0]-1].name} {day[0]}:{day[1]}</a></>:<p className="mute py-8">{day===null?'Could not load. Check your connection and reload.':'Loading…'}</p>}</section>
  <section className="box xl:col-span-4"><h2>Jump to a Juz</h2><div className="grid grid-cols-5 sm:grid-cols-10 xl:grid-cols-5 gap-2">{Object.entries(juz).map(([n,h])=><a className="btn !px-0" key={n} href={h} aria-label={`Juz ${n}`}>{n}</a>)}</div></section>
  <Progress/>
  {u.recent.length>0&&<section className="xl:col-span-12 mt-4">{head('Recently read','/saved')}<div className="cards">{u.recent.map(card)}</div></section>}
  <section className="xl:col-span-12 mt-4">{head('Often recited','/quran')}<div className="cards">{[1,18,36,55,56,67,78,112].map(card)}</div></section></div>}
