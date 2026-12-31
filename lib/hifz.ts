import {load,save} from './site'
import {day} from './day'
export type Item={s:'learning'|'memorized'|'weak',due:string,step:number,lapses:number}
const gapList=():number[]=>String(load('prefs',{}).gaps||'1,3,7,14,30,60').split(',').map(Number)
export const items=():Record<string,Item>=>{const raw=load('hifz',{}),h:any=Object.fromEntries(Object.entries(raw||{}).filter(([,x]:any)=>x&&typeof x.due==='string'));const m=load('memo',[]);for(const r of Array.isArray(m)?m:[])if(!h[r])h[r]={s:'memorized',due:day(),step:0,lapses:0};return h}
const commit=(h:Record<string,Item>)=>{save('hifz',h);save('memo',Object.keys(h).filter(r=>h[r].s==='memorized'))}
export const setStatus=(r:string,s:''|Item['s'])=>{const h=items();if(s)h[r]={...(h[r]||{due:day(),step:0,lapses:0}),s};else delete h[r];commit(h);return h}
export const review=(r:string,ok:boolean)=>{const h=items(),x=h[r],GAPS=gapList(),step=ok?Math.min(x.step+1,GAPS.length):0
 h[r]={s:ok?'memorized':'weak',step,lapses:x.lapses+(ok?0:1),due:day(-(ok?GAPS[step-1]:1))}
 const log=load('sessions',{});const k=day();log[k]=(log[k]||0)+1;save('sessions',log);commit(h);return h}
