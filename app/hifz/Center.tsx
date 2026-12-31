'use client'
import {useEffect,useState} from 'react'
import {items,review,setStatus,Item} from '../../lib/hifz'
import {load} from '../../lib/site'
import {day} from '../../lib/day'
export default function C({s}:{s:any[]}){
 const [h,setH]=useState<Record<string,Item>>(),[text,setText]=useState<Record<string,string>>(),[err,setErr]=useState(false),[hide,setHide]=useState('all'),[shown,setShown]=useState<number[]|true>([]),[log,setLog]=useState<Record<string,number>>({})
 const fetchText=()=>{setErr(false);fetch('/search.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(a=>setText(Object.fromEntries(a.map((v:any)=>[`${v[0]}:${v[1]}`,v[2]])))).catch(()=>setErr(true))}
 useEffect(()=>{setH(items());setLog(load('sessions',{}));fetchText()},[])
 if(!h)return <div className="box"><h1>Hifz center</h1><p>Opening your saved progress…</p><p className="mute">If this stays here, the app’s script has not run. <a className="underline" href="/hifz">Reload the page</a>.</p></div>
 const all=Object.keys(h),due=all.filter(r=>h[r].due<=day()).sort((a,b)=>h[a].due.localeCompare(h[b].due)),r=due[0]
 const weak=all.filter(x=>h[x].s==='weak'||h[x].lapses>1),words=r&&text?.[r]?text[r].split(' '):[]
 const answer=(ok:boolean)=>{setH(review(r,ok));setLog(load('sessions',{}));setShown([])}
 const link=(x:string)=><a className="btn" key={x} href={`/surah/${x.replace(':','#a')}`}>{x}</a>
 const surahs=[...new Set(all.map(x=>+x.split(':')[0]))].sort((a,b)=>a-b)
 return <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_22rem] items-start"><div className="grid gap-4 min-w-0"><h1>Hifz center</h1>
  <div className="row">{[['learning','Learning'],['memorized','Memorized'],['weak','Needs revision']].map(([k,l])=><span className="box !py-2" key={k}><b>{all.filter(x=>h[x].s===k).length}</b> {l}</span>)}<span className="box !py-2"><b>{log[day()]||0}</b> of {load('plan',{}).memo||5} reviewed today</span></div>
  <section className="box grid gap-3"><div className="row justify-between"><h2>Revision due: {due.length}</h2><select aria-label="What to hide" value={hide} onChange={e=>{setHide(e.target.value);setShown([])}}><option value="all">Hide whole ayah</option><option value="alt">Hide every other word</option></select></div>
   {!all.length?<p>Open an ayah, choose “Note, highlight, memorize” and set its status to start a revision queue. <a className="underline" href="/surah/1">Open the Quran</a></p>:!r?<p>Nothing is due today.</p>:<>
    <p className="mute">{s[+r.split(':')[0]-1].name} {r}. Recite from memory, then reveal. Tap a hidden word to check it.</p>
    {err?<p role="alert">The text could not load. <button onClick={fetchText}>Retry</button></p>:!text?<p>Loading ayah…</p>:<p className="ar" dir="rtl" lang="ar">{words.map((w,i)=>{const hidden=shown!==true&&!shown.includes(i)&&(hide==='all'||i%2===1);return <span key={r+i}>{hidden?<span className="veil" role="button" tabIndex={0} aria-label="Reveal word" onClick={()=>setShown([...(shown as number[]),i])} onKeyDown={e=>e.key==='Enter'&&setShown([...(shown as number[]),i])}>{w}</span>:w} </span>})}</p>}
    <div className="row"><button onClick={()=>setShown(true)}>Reveal all</button><button className="primary" disabled={!text} onClick={()=>answer(true)}>I remembered</button><button disabled={!text} onClick={()=>answer(false)}>Needs practice</button>{link(r)}</div></>}</section>
  {all.length>0&&<section className="box"><h2>All tracked ayahs</h2>{[...all].sort((a,b)=>h[a].due.localeCompare(h[b].due)).map(x=><div className="row justify-between py-1" key={x}>{link(x)}<span className="mute">{h[x].s}, due {h[x].due}</span><button onClick={()=>{setH(setStatus(x,''));setShown([])}}>Remove</button></div>)}</section>}</div>
  <aside className="grid gap-4"><div className="box"><h2>By surah</h2>{surahs.length?surahs.map(n=>{const m=all.filter(x=>+x.split(':')[0]===n&&h[x].s==='memorized').length;return <label className="block mb-2" key={n}><a href={`/surah/${n}`}>{s[n-1].name}</a> <span className="mute">{m} of {s[n-1].count}</span><progress className="w-full" max={s[n-1].count} value={m}/></label>}):<p className="mute">No progress yet.</p>}</div>
   <div className="box"><h2>Weak ayahs</h2>{weak.length?<div className="row">{weak.map(link)}</div>:<p className="mute">None.</p>}</div></aside></div>}
