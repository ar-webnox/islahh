'use client'
import {useEffect,useState} from 'react'
import {config,next,hijri,MONTHS} from '../lib/prayer'
import {load} from '../lib/site'
import {day} from '../lib/day'
export default function Today(){const [d,setD]=useState<any>()
 useEffect(()=>{const c=config(),h=hijri();setD({h:`${h.d} ${MONTHS[h.m-1]} ${h.y}`,n:next(c),city:c.city?.name,done:Object.values(load('salah',{})[day()]||{}).filter(x=>x&&x!=='missed').length})},[])
 if(!d)return null
 return <a className="box row justify-between xl:col-span-12" href="/salah"><span><b>Assalamu Alaikum</b><br/><span className="mute">{d.h}, {new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</span></span><span className="capitalize">{d.n?`Next: ${d.n.k} ${d.n.label}, ${d.city}`:'Set your location for prayer times'}</span><span>{d.done} of 5 prayers recorded</span></a>}
