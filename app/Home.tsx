'use client'
import {useEffect,useState} from 'react'
import {SITE,load} from '../lib/site'
export default function Home({s,juz}:{s:any[],juz:Record<string,string>}){
 const [u,setU]=useState<any>({read:[],marks:[],recent:[]}),[day,setDay]=useState<any>()
 useEffect(()=>{setU({last:load('last',null),read:load('read',[]),marks:load('marks',[]),recent:load('recent',[])})
  fetch('/search.json').then(r=>r.json()).then(a=>setDay(a[Math.floor(Date.now()/864e5)%a.length])).catch(()=>setDay(null))},[])
 const card=(n:number)=>{const c=s[n-1];return <a key={n} className="box row !flex-nowrap" href={`/surah/${n}`}><span className="num">{n}</span><span className="flex-1">{c.name}<br/><span className="mute">{c.count} ayahs</span></span><span lang="ar" className="text-xl">{c.ar}</span></a>}
 const last=u.last?.split(':')
 return <div className="grid gap-8">
  <section className="hero"><h1>{SITE.tagline}</h1><p className="my-3 max-w-lg">{SITE.description}</p>
   <div className="row"><a className="btn primary" href={last?`/surah/${last[0]}#a${last[1]}`:'/surah/1'}>{last?`Continue at ${u.last}`:'Start with Al-Fatihah'}</a><a className="btn" href="/quran">Search the Quran</a></div>
   {!last&&<p className="mute mt-3">New here? Open any surah. Your place is remembered on this device.</p>}</section>
  <section className="box"><h2>Ayah of the day</h2>{day?<><p className="ar" dir="rtl" lang="ar">{day[2]}</p>{day[3]&&<p>{day[3]} <span className="mute">(Pickthall)</span></p>}<a className="btn mt-2" href={`/surah/${day[0]}#a${day[1]}`}>Read {day[0]}:{day[1]}</a></>:<p className="mute">{day===null?'Could not load. Check your connection and reload.':'Loading…'}</p>}</section>
  <section className="grid grid-cols-3 gap-3">{[[u.read.length,'ayahs viewed'],[(u.read.length/62.36).toFixed(1)+'%','of the Quran'],[u.marks.length,'saved ayahs']].map(([v,l])=><div className="box" key={l}><b className="text-2xl">{v}</b><div className="mute">{l}</div></div>)}</section>
  {u.recent.length>0&&<section><h2>Recently read</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{u.recent.map(card)}</div></section>}
  <section><h2>Often recited surahs</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{[1,18,36,55,67,112].map(card)}</div></section>
  <section><h2>Juz (Para)</h2><div className="row">{Object.entries(juz).map(([n,h])=><a className="btn" key={n} href={h}>{n}</a>)}</div></section></div>}
