import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource/amiri-quran'
import '@fontsource/noto-nastaliq-urdu'
import './globals.css'
import {SITE} from '../lib/site'
import Theme from './Theme'
export const metadata={title:{default:`${SITE.name}: Read the Quran`,template:`%s | ${SITE.name}`},description:SITE.description,applicationName:SITE.name,icons:{icon:'/icon.svg',apple:'/icon-192.png'}}
export const viewport={width:'device-width',initialScale:1,themeColor:SITE.color}
const boot=`try{if((localStorage.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':''))==='dark')document.documentElement.classList.add('dark');var p=JSON.parse(localStorage.prefs||'{}');if(p.size)document.documentElement.style.setProperty('--size',p.size+'rem')}catch(e){}navigator.serviceWorker&&navigator.serviceWorker.register('/sw.js')`
export default function L({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>
<script dangerouslySetInnerHTML={{__html:boot}}/>
<header className="wrap row justify-between"><a href="/" className="row font-extrabold text-lg"><img src="/icon.svg" alt="" width={36} height={36}/>{SITE.name}</a><nav className="row"><a className="btn" href="/quran">Quran</a><a className="btn" href="/saved">Saved</a><Theme/></nav></header>
<main className="wrap">{children}</main>
<footer className="wrap mute mt-8 border-t" style={{borderColor:'var(--line)'}}>{SITE.name}. {SITE.tagline}. Quran text: <a className="underline" href="https://tanzil.net">Tanzil Project</a> (Uthmani 1.1, CC BY 3.0), unmodified.</footer></body></html>}
