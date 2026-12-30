import fs from 'fs';import crypto from 'crypto';import assert from 'assert/strict'
const PIN=JSON.parse(fs.readFileSync('verification.json')).tanzilSha256
const read=f=>fs.readFileSync(f,'utf8').split(/\r?\n/).filter(l=>/^\d+\|\d+\|/.test(l)).map(l=>{const [s,a,...t]=l.split('|');return [+s,+a,t.join('|')]})
assert.equal(crypto.createHash('sha256').update(fs.readFileSync('vendor/tanzil-uthmani-1.1.txt')).digest('hex'),PIN,'source file changed')
const src=read('vendor/tanzil-uthmani-1.1.txt'),idx=JSON.parse(fs.readFileSync('data/index.json'))
const data=idx.s.flatMap((c,i)=>{assert.equal(c.n,i+1);const v=JSON.parse(fs.readFileSync(`data/${c.n}.json`));assert.equal(v.length,c.count);v.forEach((x,j)=>{assert.equal(x.a,j+1);for(const k of ['ar','en','ur','tf'])assert.ok(x[k]?.trim(),`${c.n}:${x.a} ${k}`)});return v.map(x=>[c.n,x.a,x.ar])})
assert.equal(idx.s.length,114);assert.equal(data.length,6236);assert.deepEqual(data,src)
assert.equal(Object.keys(idx.j).length,30);assert.equal(Object.keys(idx.p).length,604)
if(process.argv[2]){assert.deepEqual(read(process.argv[2]),src);console.log('Matches supplied reference file')}
const {meta,META_FILE}=await import('../lib/meta.mjs')
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(META_FILE)).digest('hex'),'b178abb2b0c012bb87ec8ac975534ed09513d1b577591a3da55649b307eb0f25','metadata file changed')
const m=meta();assert.deepEqual(Object.values(m).map(x=>x.length),[30,240,7,556,604,15])
for(const [k,f] of [['juz','j'],['page','p']])m[k].forEach(([s,a],i)=>assert.equal(JSON.parse(fs.readFileSync(`data/${s}.json`))[a-1][f],i+1,`${k} ${i+1}`))
console.log('PASS: 114 surahs, 6236 ayahs identical to vendor source; fields present; 30 juz; 604 pages')
