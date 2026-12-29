'use client'
import {useEffect,useState} from 'react'
import {load,save} from '../../lib/site'
export default function P(){const [m,setM]=useState<string[]>(),[h,setH]=useState<number[]>([]),[text,setText]=useState<Record<string,string>>({}),[q,setQ]=useState(''),[done,setDone]=useState('')
 useEffect(()=>{setM(load('marks',[]));setH(load('recent',[]))
  fetch('/search.json').then(r=>r.json()).then(a=>setText(Object.fromEntries(a.map((v:any)=>[`${v[0]}:${v[1]}`,v[2]])))).catch(()=>{})},[])
 const go=(r:string)=>`/surah/${r.replace(':','#a')}`
 return <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem] items-start">
  <div className="grid gap-3"><h1>Saved ayahs</h1>
  {m&&!m.length&&<div className="hero text-center py-16"><img src="/mark.svg" alt="" width={72} height={72} className="mx-auto mb-4"/><h2>Keep the ayahs you return to</h2><p className="opacity-80 mb-5">Press Save under any ayah. It is kept on this device.</p><a className="btn primary" href="/surah/1">Start reading</a></div>}
  {!!m?.length&&<input type="search" aria-label="Filter saved ayahs" placeholder="Filter by reference, such as 2:" value={q} onChange={e=>setQ(e.target.value)}/>}
  {m?.filter(r=>r.startsWith(q.trim())).map(r=><article className="box" key={r}>{text[r]&&<p className="ar" dir="rtl" lang="ar">{text[r]}</p>}<div className="row justify-between"><a className="btn" href={go(r)}>Open {r}</a><button disabled={!text[r]} onClick={()=>navigator.clipboard.writeText(`${text[r]}\nQuran ${r} (Tanzil.net)`).then(()=>setDone(r),()=>setDone(''))}>{done===r?'Copied':'Copy'}</button><button onClick={()=>{const n=m.filter(x=>x!==r);setM(n);save('marks',n)}}>Remove</button></div></article>)}</div>
  <aside className="box xl:sticky xl:top-6"><h2>Reading history</h2>{h.length?<div className="row">{h.map(n=><a className="btn" key={n} href={`/surah/${n}`}>Surah {n}</a>)}</div>:<p className="mute">Surahs you open will appear here.</p>}</aside></div>}
