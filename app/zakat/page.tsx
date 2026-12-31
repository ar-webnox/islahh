'use client'
import {useState} from 'react'
const A=['Cash','Bank savings','Gold value','Silver value','Business inventory','Investments','Money owed to you']
export default function Z(){const [v,setV]=useState<Record<string,number>>({}),[basis,setB]=useState(612.36),[price,setP]=useState(0),[cur,setC]=useState('PKR')
 const total=A.reduce((a,k)=>a+(v[k]||0),0),net=Math.max(0,total-(v.Debts||0)),nisab=basis*price,f=(n:number)=>`${cur} ${n.toLocaleString('en',{maximumFractionDigits:2})}`
 return <div className="grid gap-4 max-w-4xl lg:grid-cols-2 items-start"><h1 className="lg:col-span-2">Zakat calculator</h1>
  <section className="box grid gap-2">{[...A,'Debts'].map(k=><label className="row justify-between" key={k}>{k==='Debts'?'Debts due (deducted)':k}<input type="number" min={0} value={v[k]||''} onChange={e=>setV({...v,[k]:Math.max(0,+e.target.value)})}/></label>)}</section>
  <section className="box grid gap-3"><label className="row justify-between">Currency<input className="w-24" value={cur} maxLength={4} onChange={e=>setC(e.target.value)}/></label><label className="row justify-between">Nisab basis<select value={basis} onChange={e=>{setB(+e.target.value);setP(0)}}><option value={612.36}>Silver, 612.36 g</option><option value={87.48}>Gold, 87.48 g</option></select></label><label className="row justify-between">Today’s price per gram<input type="number" min={0} value={price||''} onChange={e=>setP(+e.target.value)}/></label>
   <p>Total assets: {f(total)}<br/>Net after debts: {f(net)}<br/>Nisab: {price?f(nisab):'enter a price'}</p><p className="text-2xl font-bold" role="status">{!price?'Enter the metal price to calculate.':net>=nisab?`Zakat (2.5%): ${f(net*.025)}`:'Below Nisab'}</p>
   <p className="mute">An estimate, not a fatwa. Nisab weights, which assets and debts count and the one-year condition can differ. Please confirm your case with a qualified scholar.</p></section></div>}
