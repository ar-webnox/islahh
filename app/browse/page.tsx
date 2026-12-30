import d from '../../data/index.json'
import {meta} from '../../lib/meta.mjs'
export const metadata={title:'Browse by division'}
const L={juz:'Juz',hizb:'Hizb quarters',manzil:'Manzil',ruku:'Ruku',page:'Mushaf pages',sajdah:'Sajdah'} as const
export default function B(){const m=meta()
 return <div className="grid gap-4"><h1>Browse</h1><nav className="row" aria-label="Divisions">{Object.entries(L).map(([k,l])=><a className="btn" key={k} href={`#${k}`}>{l}</a>)}</nav>
  {(Object.keys(L) as (keyof typeof L)[]).map(k=><details className="box" id={k} key={k} open={k==='sajdah'||k==='manzil'}><summary className="cursor-pointer font-semibold">{L[k]} ({m[k].length})</summary>
   <div className="cards mt-3">{m[k].map(([s,a]:number[],i:number)=><a className="btn !justify-between gap-2" key={i} href={`/surah/${s}#a${a}`}><b>{k==='hizb'?`Hizb ${Math.floor(i/4)+1}, quarter ${i%4+1}`:k==='sajdah'?'Sajdah':`${L[k].replace('Mushaf pages','Page')} ${i+1}`}</b><span className="mute">{d.s[s-1].name} {s}:{a}</span></a>)}</div></details>)}
  <p className="mute">Division data: Tanzil Quran Metadata (tanzil.net), CC BY 3.0.</p></div>}
