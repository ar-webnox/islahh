import {Coordinates,CalculationMethod,PrayerTimes,Madhab,HighLatitudeRule,Qibla} from 'adhan'
import {load} from './site'
export const PRAYERS=['fajr','dhuhr','asr','maghrib','isha'] as const
export const CITIES:[string,number,number,string][]=[['Islamabad',33.6844,73.0479,'Asia/Karachi'],['Karachi',24.8607,67.0011,'Asia/Karachi'],['Lahore',31.5204,74.3587,'Asia/Karachi'],['Peshawar',34.0151,71.5249,'Asia/Karachi'],['Quetta',30.1798,66.975,'Asia/Karachi'],['Multan',30.1575,71.5249,'Asia/Karachi'],['Faisalabad',31.4504,73.135,'Asia/Karachi'],['Makkah',21.4225,39.8262,'Asia/Riyadh'],['Madinah',24.4686,39.6142,'Asia/Riyadh'],['Dubai',25.2048,55.2708,'Asia/Dubai'],['London',51.5074,-0.1278,'Europe/London'],['New York',40.7128,-74.006,'America/New_York'],['Toronto',43.6532,-79.3832,'America/Toronto']]
export const METHODS=Object.keys(CalculationMethod).filter(k=>k!=='Other')
export const config=()=>({city:null as null|{name:string,lat:number,lng:number,tz:string},method:'Karachi',asr:'Hanafi',lat:'auto',offset:{} as any,fixed:{} as any,...load('prayer',{})})
export function times(c:ReturnType<typeof config>,when=new Date()){if(!c.city)return null
 const {lat,lng,tz}=c.city,[y,m,d]=when.toLocaleDateString('en-CA',{timeZone:tz}).split('-').map(Number),at=new Coordinates(lat,lng)
 const p=((CalculationMethod as any)[c.method]||CalculationMethod.Karachi)();p.madhab=c.asr==='Hanafi'?Madhab.Hanafi:Madhab.Shafi
 p.highLatitudeRule=c.lat==='auto'?HighLatitudeRule.recommended(at):c.lat
 for(const k of PRAYERS)p.adjustments[k]=Number(c.offset[k])||0
 const t=new PrayerTimes(at,new Date(y,m-1,d),p),fmt=(x:Date)=>x.toLocaleTimeString('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit'})
 return PRAYERS.map(k=>{const calc=t[k],f=c.fixed[k];let time=calc
  if(/^\d\d:\d\d$/.test(f||'')){const [h,mi]=f.split(':').map(Number),[ch,cm]=fmt(calc).split(':').map(Number);let diff=(h-ch)*60+mi-cm;if(diff>720)diff-=1440;if(diff< -720)diff+=1440;time=new Date(+calc+diff*6e4)}
  return {k,time,label:fmt(time),fixed:time!==calc}})}
export function next(c:ReturnType<typeof config>,now=new Date()){for(const add of [0,1]){const n=times(c,new Date(+now+add*864e5))?.find(x=>+x.time>+now);if(n)return n}return null}
export const qibla=(lat:number,lng:number)=>{const r=Math.PI/180,a=Math.sin((21.4225-lat)*r/2)**2+Math.cos(lat*r)*Math.cos(21.4225*r)*Math.sin((39.8262-lng)*r/2)**2;return {deg:Qibla(new Coordinates(lat,lng)),km:12742*Math.asin(Math.sqrt(a))}}
export const hijri=(d=new Date(),adj=Number(load('prayer',{}).hijri)||0)=>{const x=new Date(+d+adj*864e5),p=new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(x),g=(t:string)=>parseInt(p.find(i=>i.type===t)!.value)
 return {d:g('day'),m:g('month'),y:g('year')}}
export const MONTHS=['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Awwal','Jumada al-Thani','Rajab','Shaban','Ramadan','Shawwal','Dhul Qadah','Dhul Hijjah']
