export const DEFAULTS={size:2,gap:2.35,trs:1,ar:true,tr:true,tf:true,flow:false,wide:false,hifz:false,lang:'both',compact:false,calm:false,contrast:false,keys:true,open:'start',rate:1,auto:true,times:3,gaps:'1,3,7,14,30,60'}
export const RECITERS=[['Alafasy_128kbps','Mishary Alafasy'],['Husary_128kbps','Mahmoud Al-Husary'],['Abdurrahmaan_As-Sudais_192kbps','Abdurrahman As-Sudais']]
export const applyPrefs=(p:any)=>{const e=document.documentElement;e.style.setProperty('--size',(p.size||2)+'rem');for(const k of ['compact','calm','contrast'])e.classList.toggle(k,!!p[k])}
