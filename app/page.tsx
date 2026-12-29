import fs from 'fs'
import d from '../data/index.json'
import Home from './Home'
import {TR} from '../lib/site'
export default function P(){const all=d.s.flatMap(c=>JSON.parse(fs.readFileSync(`data/${c.n}.json`,'utf8')).map((v:any)=>[c.n,v.a,v.ar,TR?v.en:'']))
 return <Home s={d.s} juz={d.j} pool={all.filter((_:any,i:number)=>i%104===0)}/>}
