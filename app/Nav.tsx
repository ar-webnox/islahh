'use client'
import {useEffect,useState} from 'react'
import {usePathname} from 'next/navigation'
import {SITE,load} from '../lib/site'
import {remind} from '../lib/remind'
import {applyPrefs} from '../lib/prefs'
const I={Salah:'M12 3v3M5 21V11q7-8 14 0v10zM10 21v-4a2 2 0 014 0v4',More:'M5 12h.01M12 12h.01M19 12h.01',Hifz:'M12 3a9 9 0 109 9M12 8a4 4 0 104 4M12 12l8-8',Home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',Quran:'M3 5q5-2 9 2 4-4 9-2v14q-5-2-9 2-4-4-9-2zM12 7v14',Saved:'M6 3h12v18l-6-5-6 5z',Settings:'M4 7h10m4 0h2M4 17h2m4 0h10M16 5v4M8 15v4',Install:'M12 3v12m-5-5 5 5 5-5M5 21h14'}
const icon=(d:string)=><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d}/></svg>
export default function Nav(){const at=usePathname(),[ev,setEv]=useState<any>(),[off,setOff]=useState(false)
 useEffect(()=>{const i=(e:Event)=>{e.preventDefault();setEv(e)},n=()=>setOff(!navigator.onLine);n();applyPrefs(load('prefs',{}));remind();const t=setInterval(remind,30000)
  let g=0;const key=(e:KeyboardEvent)=>{if(load('prefs',{}).keys===false||e.ctrlKey||e.metaKey||e.altKey||(e.target as Element).closest('input,textarea,select'))return
   if(e.key==='g'){g=Date.now();return}const to=({h:'/',q:'/quran',m:'/hifz',s:'/saved',b:'/browse'} as any)[e.key];if(to&&Date.now()-g<1500)location.href=to}
  addEventListener('keydown',key);addEventListener('beforeinstallprompt',i);addEventListener('online',n);addEventListener('offline',n)
  return()=>{clearInterval(t);removeEventListener('keydown',key);removeEventListener('beforeinstallprompt',i);removeEventListener('online',n);removeEventListener('offline',n)}},[])
 const on=(h:string)=>(h==='/'?at==='/':at.startsWith(h)||(h==='/quran'&&(at.startsWith('/surah')||at==='/browse')))?'page' as const:undefined
 return <><header className="top"><a className="brand" href="/" aria-label={`${SITE.name} home`}><img src="/icon.svg" alt="" width={42} height={42}/><span className="word">{SITE.name}</span></a><a className="btn lg:!hidden" href="/settings" aria-label="Settings">{icon(I.Settings)}</a></header>
  <nav className="side" aria-label="Main">{([['Home','/'],['Quran','/quran'],['Salah','/salah'],['Hifz','/hifz'],['More','/tools']] as const).map(([l,h])=><a key={h} href={h} aria-current={on(h)}>{icon(I[l])}{l}</a>)}
   <a className="!hidden lg:!flex" href="/saved" aria-current={on('/saved')}>{icon(I.Saved)}Saved</a><a className="!hidden lg:!flex" href="/settings" aria-current={on('/settings')}>{icon(I.Settings)}Settings</a>{ev&&<button onClick={()=>{ev.prompt();setEv(null)}}>{icon(I.Install)}Install</button>}</nav>
  {off&&<p className="box mx-4 lg:ml-64 text-center" role="status">You are offline. Pages you have already opened may still be available.</p>}</>}
