import fs from 'fs'
import d from '../../../data/index.json'
import Reader from './Reader'
import {meta} from '../../../lib/meta.mjs'
type P={params:Promise<{n:string}>}
export const generateStaticParams=()=>d.s.map(c=>({n:String(c.n)}))
export async function generateMetadata({params}:P){const c=d.s[+(await params).n-1];return {title:`Surah ${c.name}`,description:`Surah ${c.name}, ${c.count} ayahs, Uthmani script.`}}
export default async function S({params}:P){const n=+(await params).n;return <Reader sajdah={meta().sajdah.filter((x:number[])=>x[0]===n).map((x:number[])=>x[1])} c={d.s[n-1]} ayahs={JSON.parse(fs.readFileSync(`data/${n}.json`,'utf8'))}/>}
