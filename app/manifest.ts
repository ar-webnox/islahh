import {SITE} from '../lib/site'
export const dynamic='force-static'
export default function m(){return {name:SITE.name,short_name:SITE.name,description:SITE.description,start_url:'/',display:'standalone' as const,background_color:'#f3f1ea',theme_color:SITE.color,icons:[...[192,512].map(s=>({src:`/icon-${s}.png`,sizes:`${s}x${s}`,type:'image/png'})),{src:'/maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable' as const}]}}
