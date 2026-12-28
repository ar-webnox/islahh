import fs from 'fs'
import d from '../../../data/index.json'
import Reader from './Reader'
type P={params:Promise<{n:string}>}
export const generateStaticParams=()=>d.s.map(c=>({n:String(c.n)}))
export async function generateMetadata({params}:P){const c=d.s[+(await params).n-1];return {title:`Surah ${c.name}`,description:`Surah ${c.name}, ${c.count} ayahs, Uthmani script.`}}
export default async function S({params}:P){const n=+(await params).n;return <Reader c={d.s[n-1]} ayahs={JSON.parse(fs.readFileSync(`data/${n}.json`,'utf8'))}/>}
