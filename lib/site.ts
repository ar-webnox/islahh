export const SITE={name:'ISLAHH',tagline:'Read, reflect, return',description:'Read the Holy Quran in Uthmani script with a calm, focused reader.',color:'#0b3128'}
export const TR=process.env.NEXT_PUBLIC_TRANSLATIONS==='1'
export const AUDIO=process.env.NEXT_PUBLIC_AUDIO==='1'
export const load=(k:string,d:any)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}}
export const save=(k:string,v:any)=>{try{localStorage[k]=JSON.stringify(v)}catch{}}
export const setTheme=(t:string)=>{try{if(t==='system')localStorage.removeItem('theme');else localStorage.theme=t}catch{}document.documentElement.classList.toggle('dark',t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))}
export const toggleTheme=()=>{const d=document.documentElement.classList.toggle('dark');try{localStorage.theme=d?'dark':'light'}catch{}}
