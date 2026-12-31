import {load,save} from './site'
import {day} from './day'
import {DEFAULTS} from './prefs'
import {items} from './hifz'
export async function remind(){const p={...DEFAULTS,...load('prefs',{})};if(!('Notification' in window)||Notification.permission!=='granted')return
 const now=new Date().toTimeString().slice(0,5),{quietFrom:a,quietTo:b}=p,quiet=a<=b?now>=a&&now<b:now>=a||now<b
 if(quiet||now<p.remAt||load('reminded','')===day())return
 const msg=[p.remRead&&(load('days',{})[day()]?.length||0)<load('plan',{goal:10}).goal&&'Your daily reading target is waiting.',p.remHifz&&Object.values(items()).some(x=>x.due<=day())&&'You have ayahs due for revision.'].filter(Boolean).join(' ')
 if(!msg)return;const o={body:msg,icon:'/icon-192.png'}
 try{const r=await navigator.serviceWorker?.getRegistration();if(r)await r.showNotification('ISLAHH',o);else new Notification('ISLAHH',o);save('reminded',day())}catch{}}
