'use client'
import {useEffect,useRef,useState} from 'react'
import {TR,load,save} from '../../lib/site'
const strip=(s:string)=>s.normalize('NFD').replace(/[\p{M}\u0640]/gu,'').replace(/ٱ/g,'ا').toLowerCase()
export default function S({d}:{d:any}){
 const [q,setQ]=useState(''),[sur,setSur]=useState(0),[all,setAll]=useState<any[]>(),[err,setErr]=useState(false),[len,setLen]=useState(''),[rev,setRev]=useState(false),[past,setPast]=useState<string[]>([]),box=useRef<HTMLInputElement>(null)
 useEffect(()=>{fetch('/search.json').then(r=>r.json()).then(a=>setAll(a.map((v:any)=>[...v,strip(v.slice(2).join(' '))]))).catch(()=>setErr(true))
  const f=(e:KeyboardEvent)=>{if(e.key==='/'&&document.activeElement!==box.current){e.preventDefault();box.current?.focus()}};addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[])
 useEffect(()=>setPast(load('searches',[])),[])
 const keep=()=>{const t=q.trim();if(t.length<2)return;const n=[t,...past.filter(x=>x!==t)].slice(0,6);setPast(n);save('searches',n)}
 const mark=(t:string)=>{const i=t.toLowerCase().indexOf(q.trim().toLowerCase());return i<0||k.length<2?t:<>{t.slice(0,i)}<mark>{t.slice(i,i+q.trim().length)}</mark>{t.slice(i+q.trim().length)}</>}
 const k=strip(q.trim()),ref=/^\d+:\d+$/.test(k)
 const hits=k.length>1&&all?all.filter(v=>(!sur||v[0]===sur)&&(ref?`${v[0]}:${v[1]}`===k:v[5].includes(k))):[]
 const list=d.s.filter((c:any)=>(!k||strip(`${c.n} ${c.name} ${c.ar}`).includes(k))&&(!sur||c.n===sur)&&(!len||(c.count<50?'s':c.count<=100?'m':'l')===len))
 if(rev)list.reverse()
 return <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] items-start">
  <aside className="box grid gap-3 lg:sticky lg:top-6"><h1 className="!text-3xl">Quran</h1><a className="btn" href="/browse">Sajdah, Hizb, Manzil, Ruku, pages</a>
  <input ref={box} type="search" aria-label="Search" placeholder={`Surah, 2:255, Arabic${TR?', English or Urdu':''} ( / )`} value={q} onChange={e=>setQ(e.target.value)} onBlur={keep} onKeyDown={e=>e.key==='Enter'&&keep()}/>
  {past.length>0&&<div className="row" aria-label="Recent searches">{past.map(x=><button key={x} onClick={()=>setQ(x)}>{x}</button>)}<button onClick={()=>{setPast([]);save('searches',[])}}>Clear history</button></div>}
  <div className="grid gap-2"><select aria-label="Limit to surah" value={sur} onChange={e=>setSur(+e.target.value)}><option value={0}>All surahs</option>{d.s.map((c:any)=><option key={c.n} value={c.n}>{c.n}. {c.name}</option>)}</select>
  {([['j','Juz / Para'],['p','Page']] as const).map(([t,l])=><select key={t} aria-label={l} value="" onChange={e=>location.href=e.target.value}><option value="">Go to {l}</option>{Object.entries(d[t]).map(([n,h])=><option key={n} value={h as string}>{n}</option>)}</select>)}</div>
  <div className="row" role="group" aria-label="Surah length">{[['','All'],['s','Short'],['m','Medium'],['l','Long']].map(([v,l])=><button key={v} aria-pressed={len===v} onClick={()=>setLen(v)}>{l}</button>)}</div>
  <p className="mute">Short: under 50 ayahs. Long: over 100.</p><button aria-pressed={rev} onClick={()=>setRev(!rev)}>Reverse order</button></aside>
  <div className="grid gap-3 min-w-0">
  {k.length>1&&<p className="mute" role="status">{err?'Search could not load. Reload to try again.':!all?'Loading…':`${hits.length} matching ayahs${hits.length>50?', first 50 shown':''}`}</p>}
  {hits.slice(0,50).map(v=><a className="box" key={v[0]+':'+v[1]} href={`/surah/${v[0]}#a${v[1]}`}><p className="ar" dir="rtl" lang="ar">{v[2]}</p>{v[3]&&<p>{mark(v[3])}</p>}<span className="mute">{d.s[v[0]-1].name} {v[0]}:{v[1]}</span></a>)}
  {!list.length&&!hits.length&&<p className="box">Nothing matches. Clear the search or filters and try again.</p>}
  <ul className="cards">{list.map((c:any)=><li key={c.n} className="grid"><a className="box row !flex-nowrap" href={`/surah/${c.n}`}><span className="num">{c.n}</span><span className="flex-1 min-w-0"><b>{c.name}</b><br/><span className="mute">{c.count} ayahs, Juz {c.j}</span></span><span lang="ar" className="text-xl">{c.ar}</span></a></li>)}</ul></div></div>}
