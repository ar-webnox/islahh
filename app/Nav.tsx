'use client'
import {useEffect,useRef,useState} from 'react'
import {usePathname} from 'next/navigation'
import {SITE,load,save,setTheme} from '../lib/site'
const I={Hifz:'M12 3a9 9 0 109 9M12 8a4 4 0 104 4M12 12l8-8',Home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',Quran:'M3 5q5-2 9 2 4-4 9-2v14q-5-2-9 2-4-4-9-2zM12 7v14',Saved:'M6 3h12v18l-6-5-6 5z',Settings:'M4 7h10m4 0h2M4 17h2m4 0h10M16 5v4M8 15v4',Install:'M12 3v12m-5-5 5 5 5-5M5 21h14'}
const icon=(d:string)=><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={d}/></svg>
export default function Nav(){const at=usePathname(),dlg=useRef<HTMLDialogElement>(null),[ev,setEv]=useState<any>(),[pf,setPf]=useState<any>({}),[th,setTh]=useState('system'),[sure,setSure]=useState(false),[off,setOff]=useState(false)
 useEffect(()=>{const i=(e:Event)=>{e.preventDefault();setEv(e)},n=()=>setOff(!navigator.onLine);n()
  addEventListener('beforeinstallprompt',i);addEventListener('online',n);addEventListener('offline',n)
  return()=>{removeEventListener('beforeinstallprompt',i);removeEventListener('online',n);removeEventListener('offline',n)}},[])
 const open=()=>{setPf(load('prefs',{}));setTh(localStorage.getItem('theme')||'system');setSure(false);dlg.current?.showModal()}
 const size=(x:number)=>{const p={...load('prefs',{}),size:x};save('prefs',p);setPf(p);document.documentElement.style.setProperty('--size',x+'rem');dispatchEvent(new Event('prefs'))}
 return <><header className="top"><a className="brand" href="/" aria-label={`${SITE.name} home`}><img src="/icon.svg" alt="" width={42} height={42}/><span className="word">{SITE.name}</span></a><button onClick={open} aria-label="Settings">{icon(I.Settings)}</button></header>
  <nav className="side" aria-label="Main">{([['Home','/'],['Quran','/quran'],['Hifz','/hifz'],['Saved','/saved']] as const).map(([l,h])=><a key={h} href={h} aria-current={(h==='/'?at==='/':at.startsWith(h)||(h==='/quran'&&at.startsWith('/surah')))?'page':undefined}>{icon(I[l])}{l}</a>)}
   <button className="!hidden lg:!flex" onClick={open}>{icon(I.Settings)}Settings</button>{ev&&<button onClick={()=>{ev.prompt();setEv(null)}}>{icon(I.Install)}Install</button>}</nav>
  {off&&<p className="box mx-4 lg:ml-64 text-center" role="status">You are offline. Pages you have already opened may still be available.</p>}
  <dialog ref={dlg} aria-label="Settings"><h2>Settings</h2>
   <p className="mute mb-2">Theme</p><div className="row mb-4">{['light','dark','system'].map(t=><button key={t} className="capitalize" aria-pressed={th===t} onClick={()=>{setTheme(t);setTh(t)}}>{t}</button>)}</div>
   <label className="mute block mb-4">Arabic text size<input className="w-full" type="range" min="1.5" max="4" step=".25" value={pf.size??2} onChange={e=>size(+e.target.value)}/></label>
   <div className="row justify-between"><button onClick={()=>{if(!sure)return setSure(true);['marks','read','recent','last','notes','hl','folders','memo','days','plan','hifz','sessions','searches'].forEach(k=>localStorage.removeItem(k));location.reload()}}>{sure?'Press again to erase':'Erase all my data'}</button><button className="primary" onClick={()=>dlg.current?.close()}>Done</button></div></dialog></>}
