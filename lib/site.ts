export const SITE={name:'ISLAHH',tagline:'Read, reflect, return',description:'Read the Holy Quran in Uthmani script with a calm, focused reader.',color:'#123c34'}
export const TR=process.env.NEXT_PUBLIC_TRANSLATIONS==='1'
export const AUDIO=process.env.NEXT_PUBLIC_AUDIO==='1'
export const load=(k:string,d:any)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}}
export const save=(k:string,v:any)=>{try{localStorage[k]=JSON.stringify(v)}catch{}}
export const toggleTheme=()=>{const d=document.documentElement.classList.toggle('dark');try{localStorage.theme=d?'dark':'light'}catch{}}
