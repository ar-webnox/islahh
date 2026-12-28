'use client'
import {useEffect,useRef,useState} from 'react'
import {TR} from '../../lib/site'
const strip=(s:string)=>s.normalize('NFD').replace(/[\p{M}\u0640]/gu,'').replace(/ٱ/g,'ا').toLowerCase()
export default function S({d}:{d:any}){
 const [q,setQ]=useState(''),[sur,setSur]=useState(0),[all,setAll]=useState<any[]>(),[err,setErr]=useState(false),box=useRef<HTMLInputElement>(null)
 useEffect(()=>{fetch('/search.json').then(r=>r.json()).then(a=>setAll(a.map((v:any)=>[...v,strip(v.slice(2).join(' '))]))).catch(()=>setErr(true))
  const f=(e:KeyboardEvent)=>{if(e.key==='/'&&document.activeElement!==box.current){e.preventDefault();box.current?.focus()}};addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[])
 const k=strip(q.trim()),ref=/^\d+:\d+$/.test(k)
 const hits=k.length>1&&all?all.filter(v=>(!sur||v[0]===sur)&&(ref?`${v[0]}:${v[1]}`===k:v[5].includes(k))):[]
 return <div className="grid gap-4"><h1>Quran</h1>
  <input ref={box} type="search" aria-label="Search" placeholder={`Surah, 2:255, Arabic${TR?', English or Urdu':''} ( / )`} value={q} onChange={e=>setQ(e.target.value)}/>
  <div className="row"><select aria-label="Limit to surah" value={sur} onChange={e=>setSur(+e.target.value)}><option value={0}>All surahs</option>{d.s.map((c:any)=><option key={c.n} value={c.n}>{c.n}. {c.name}</option>)}</select>
  {([['j','Juz / Para'],['p','Page']] as const).map(([t,l])=><select key={t} aria-label={l} value="" onChange={e=>location.href=e.target.value}><option value="">Go to {l}</option>{Object.entries(d[t]).map(([n,h])=><option key={n} value={h as string}>{n}</option>)}</select>)}</div>
  {k.length>1&&<p className="mute" role="status">{err?'Search could not load. Reload to try again.':!all?'Loading…':`${hits.length} matching ayahs${hits.length>50?', first 50 shown':''}`}</p>}
  {hits.slice(0,50).map(v=><a className="box" key={v[0]+':'+v[1]} href={`/surah/${v[0]}#a${v[1]}`}><p className="ar" dir="rtl" lang="ar">{v[2]}</p>{v[3]&&<p>{v[3]}</p>}<span className="mute">{d.s[v[0]-1].name} {v[0]}:{v[1]}</span></a>)}
  <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">{d.s.filter((c:any)=>!k||strip(`${c.n} ${c.name} ${c.ar}`).includes(k)).map((c:any)=><li key={c.n} className="grid"><a className="box row !flex-nowrap" href={`/surah/${c.n}`}><span className="num">{c.n}</span><span className="flex-1">{c.name}<br/><span className="mute">{c.count} ayahs, Juz {c.j}</span></span><span lang="ar" className="text-xl">{c.ar}</span></a></li>)}</ul></div>}
