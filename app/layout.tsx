import '@fontsource-variable/geist'
import '@fontsource-variable/fraunces'
import '@fontsource/amiri-quran'
import '@fontsource/noto-nastaliq-urdu'
import './globals.css'
import {SITE} from '../lib/site'
import Nav from './Nav'
export const metadata={title:{default:`${SITE.name}: Read the Quran`,template:`%s | ${SITE.name}`},description:SITE.description,applicationName:SITE.name,icons:{icon:[{url:'/favicon.ico',sizes:'48x48'},{url:'/icon.svg',type:'image/svg+xml'}],apple:'/apple-touch-icon.png'}}
export const viewport={width:'device-width',initialScale:1,themeColor:SITE.color}
const boot=`addEventListener('pageshow',function(e){e.persisted&&location.reload()});try{if((localStorage.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':''))==='dark')document.documentElement.classList.add('dark');var p=JSON.parse(localStorage.prefs||'{}');['compact','calm','contrast','focus','focusRing'].forEach(function(k){p[k]&&document.documentElement.classList.add(k)});if(p.size)document.documentElement.style.setProperty('--size',p.size+'rem')}catch(e){}navigator.serviceWorker&&navigator.serviceWorker.register('/sw.js')`
export default function L({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>
<script dangerouslySetInnerHTML={{__html:boot}}/>
<div className="shell"><Nav/>
<main>{children}</main>
<footer className="mute px-4 lg:px-10 py-6">{SITE.name}. {SITE.tagline}. Quran text: <a className="underline" href="https://tanzil.net">Tanzil Project</a> (Uthmani 1.1, CC BY 3.0), unmodified.</footer></div></body></html>}
