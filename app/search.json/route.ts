import fs from 'fs'
export const dynamic='force-static'
export function GET(){const tr=process.env.NEXT_PUBLIC_TRANSLATIONS==='1'
 return Response.json(Array.from({length:114},(_,i)=>JSON.parse(fs.readFileSync(`data/${i+1}.json`,'utf8')).map((v:any)=>[i+1,v.a,v.ar,tr?v.en:'',tr?v.ur:''])).flat())}
