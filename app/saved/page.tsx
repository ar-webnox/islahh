'use client'
import {useEffect,useState} from 'react'
import {load,save} from '../../lib/site'
import Backup from './Backup'
import {setStatus} from '../../lib/hifz'
const TABS=['Bookmarks','Notes','Highlights','Memorized']
export default function P(){const [d,setD]=useState<any>(),[tab,setTab]=useState(0),[q,setQ]=useState(''),[folder,setF]=useState(''),[text,setText]=useState<Record<string,string>>({}),[done,setDone]=useState('')
 useEffect(()=>{setD(Object.fromEntries([['marks',[]],['memo',[]],['recent',[]],['notes',{}],['hl',{}],['folders',{}]].map(([k,v])=>[k,load(k as string,v)])))
  fetch('/search.json').then(r=>r.json()).then(a=>setText(Object.fromEntries(a.map((v:any)=>[`${v[0]}:${v[1]}`,v[2]])))).catch(()=>{})},[])
 const go=(r:string)=>`/surah/${r.replace(':','#a')}`
 const refs:string[]=d?[d.marks,Object.keys(d.notes),Object.keys(d.hl),d.memo][tab]:[]
 const shown=refs.filter(r=>(!folder||d.folders[r]===folder)&&`${r} ${d.notes[r]||''} ${text[r]||''}`.toLowerCase().includes(q.toLowerCase()))
 const remove=(r:string)=>{const k=['marks','notes','hl','memo'][tab],v=Array.isArray(d[k])?d[k].filter((x:string)=>x!==r):Object.fromEntries(Object.entries(d[k]).filter(([x])=>x!==r));if(tab===3)setStatus(r,'');else save(k,v);setD({...d,[k]:v})}
 return <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem] items-start">
  <div className="grid gap-3 min-w-0"><h1>My library</h1>
   <div className="row">{TABS.map((t,i)=><button key={t} aria-pressed={tab===i} onClick={()=>setTab(i)}>{t}</button>)}</div>
   <div className="row"><input type="search" aria-label="Search saved ayahs and notes" placeholder="Search reference, note or Arabic" value={q} onChange={e=>setQ(e.target.value)}/>
    {d&&<select aria-label="Collection" value={folder} onChange={e=>setF(e.target.value)}><option value="">All collections</option>{[...new Set<string>(Object.values(d.folders))].map(f=><option key={f}>{f}</option>)}</select>}</div>
   {d&&!shown.length&&<div className="hero text-center py-12"><img src="/mark.svg" alt="" width={64} height={64} className="mx-auto mb-3"/><p className="mb-4">{refs.length?'Nothing matches your search.':`No ${TABS[tab].toLowerCase()} yet. Add them from any ayah.`}</p><a className="btn primary" href="/surah/1">Open the Quran</a></div>}
   {shown.map(r=><article className="box" data-hl={d.hl[r]} key={r}>{text[r]&&<p className="ar" dir="rtl" lang="ar">{text[r]}</p>}{d.notes[r]&&<p className="whitespace-pre-wrap my-2">{d.notes[r]}</p>}
    <div className="row justify-between"><a className="btn" href={go(r)}>Open {r}</a><button disabled={!text[r]} onClick={()=>navigator.clipboard.writeText(`${text[r]}\nQuran ${r} (Tanzil.net)`).then(()=>setDone(r),()=>setDone(''))}>{done===r?'Copied':'Copy'}</button><button onClick={()=>remove(r)}>Remove</button></div></article>)}</div>
  <aside className="grid gap-4"><div className="box"><h2>Reading history</h2>{d?.recent.length?<div className="row">{d.recent.map((n:number)=><a className="btn" key={n} href={`/surah/${n}`}>Surah {n}</a>)}</div>:<p className="mute">Surahs you open will appear here.</p>}</div><Backup/></aside></div>}
