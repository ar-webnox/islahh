'use client'
import {useEffect,useState} from 'react'
import {load,save} from '../../lib/site'
export default function P(){const [m,setM]=useState<string[]>(),[h,setH]=useState<number[]>([])
 useEffect(()=>{setM(load('marks',[]));setH(load('recent',[]))},[])
 const go=(r:string)=>`/surah/${r.replace(':','#a')}`
 return <div className="grid gap-4"><h1>Saved</h1>{m&&!m.length&&<p className="box">No saved ayahs yet. Press Save under any ayah and it appears here.</p>}
  {m?.map(r=><div className="box row justify-between" key={r}><a className="btn" href={go(r)}>Ayah {r}</a><button onClick={()=>{const n=m.filter(x=>x!==r);setM(n);save('marks',n)}}>Remove</button></div>)}
  {h.length>0&&<><h2>Reading history</h2><div className="row">{h.map(n=><a className="btn" key={n} href={`/surah/${n}`}>Surah {n}</a>)}</div></>}</div>}
