import fs from 'fs';import vm from 'vm'
export const META_FILE='vendor/tanzil-quran-data.js'
export function meta(){const c={};vm.runInNewContext(fs.readFileSync(META_FILE,'utf8').replace(/^export .*$/gm,'')+';this.Q=QuranData',c);const q=c.Q
 const list=k=>JSON.parse(JSON.stringify(q[k])).filter(x=>x.length&&x[0]<115).map(x=>[x[0],x[1]])
 return {juz:list('Juz'),hizb:list('HizbQaurter'),manzil:list('Manzil'),ruku:list('Ruku'),page:list('Page'),sajdah:list('Sajda')}}
