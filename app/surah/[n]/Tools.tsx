'use client'
import {useState} from 'react'
import {load,save} from '../../../lib/site'
export default function Tools({r,hl,onHl}:{r:string,hl:string,onHl:(c:string)=>void}){
 const [open,setOpen]=useState(false),[x,setX]=useState({note:'',folder:'',memo:false}),[ok,setOk]=useState('')
 const put=(k:string,v:string)=>{const m=load(k,{});if(v)m[r]=v;else delete m[r];save(k,m)}
 const memo=()=>{const m:string[]=load('memo',[]);save('memo',x.memo?m.filter(i=>i!==r):[...m,r]);setX({...x,memo:!x.memo})}
 return <details className="w-full" onToggle={e=>{const o=e.currentTarget.open;setOpen(o);if(o)setX({note:load('notes',{})[r]||'',folder:load('folders',{})[r]||'',memo:load('memo',[]).includes(r)})}}><summary className="mute cursor-pointer">Note, highlight, memorize</summary>
  {open&&<div className="grid gap-2 mt-2"><textarea className="box !p-3 w-full" rows={3} aria-label={`Note for ${r}`} placeholder="Your note" value={x.note} onChange={e=>{setX({...x,note:e.target.value});put('notes',e.target.value)}}/>
   <div className="row"><select aria-label="Highlight color" value={hl} onChange={e=>{put('hl',e.target.value);onHl(e.target.value)}}><option value="">No highlight</option>{['amber','green','blue','rose'].map(c=><option key={c}>{c}</option>)}</select>
   <input aria-label="Collection" placeholder="Collection name" value={x.folder} onChange={e=>{setX({...x,folder:e.target.value});put('folders',e.target.value)}}/>
   <button aria-pressed={x.memo} onClick={memo}>{x.memo?'Memorized':'Mark memorized'}</button>
   <button onClick={()=>navigator.clipboard.writeText(`${location.origin}${location.pathname}#a${r.split(':')[1]}`).then(()=>setOk('Link copied'),()=>setOk('Could not copy'))}>Copy link</button><span className="mute" role="status">{ok}</span></div></div>}</details>}
