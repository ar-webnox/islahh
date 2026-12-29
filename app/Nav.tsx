'use client'
import {usePathname} from 'next/navigation'
import {SITE,toggleTheme} from '../lib/site'
const I={Home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',Quran:'M3 5q5-2 9 2 4-4 9-2v14q-5-2-9 2-4-4-9-2zM12 7v14',Saved:'M6 3h12v18l-6-5-6 5z',Theme:'M20 14A8 8 0 1110 4a7 7 0 0010 10z'}
const icon=(d:string)=><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>
export default function Nav(){const at=usePathname()
 return <nav className="side" aria-label="Main"><a className="logo" href="/" aria-label={`${SITE.name} home`}><img src="/icon.svg" alt="" width={46} height={46}/></a>
  {([['Home','/'],['Quran','/quran'],['Saved','/saved']] as const).map(([l,h])=><a key={h} href={h} aria-current={(h==='/'?at==='/':at.startsWith(h)||(h==='/quran'&&at.startsWith('/surah')))?'page':undefined}>{icon(I[l])}{l}</a>)}
  <button onClick={toggleTheme}>{icon(I.Theme)}Theme</button></nav>}
