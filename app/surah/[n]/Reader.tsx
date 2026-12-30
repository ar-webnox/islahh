'use client'
import {useEffect,useRef,useState} from 'react'
import {TR,AUDIO as AU,load,save,toggleTheme} from '../../../lib/site'
import {day} from '../../../lib/day'
import Tools from './Tools'
import {DEFAULTS as DEF,RECITERS} from '../../../lib/prefs'
const pad=(n:number)=>String(n).padStart(3,'0')
export default function Reader({c,ayahs,sajdah}:{c:any,ayahs:any[],sajdah:number[]}){
 const [marks,setM]=useState<string[]>([]),[play,setP]=useState(0),[rate,setR]=useState(1),[rep,setRep]=useState(false),au=useRef<HTMLAudioElement>(null)
 const [pf,setPf]=useState(DEF),[who,setWho]=useState(RECITERS[0][0]),[all,setAll]=useState(false),[msg,setMsg]=useState(''),[at,setAt]=useState(0),[hl,setHl]=useState<Record<string,string>>({}),[rg,setRg]=useState({from:1,to:1,times:3}),[sleep,setSleep]=useState(0),loop=useRef(0),ranged=useRef(false)
 useEffect(()=>setHl(load('hl',{})),[])
 useEffect(()=>{if(!sleep)return;const t=setTimeout(()=>{au.current?.pause();setSleep(0)},sleep*6e4);return()=>clearTimeout(t)},[sleep])
 useEffect(()=>{const f=()=>setPf({...DEF,...load('prefs',{})});addEventListener('prefs',f);return()=>removeEventListener('prefs',f)},[])
 const pref=(x:Partial<typeof DEF>)=>{const n={...pf,...x};setPf(n);save('prefs',n);document.documentElement.style.setProperty('--size',n.size+'rem')}
 useEffect(()=>{const x={...DEF,...load('prefs',{})};setPf(x);setR(x.rate);setRg(g=>({...g,times:x.times}));const was=String(load('last',''));if(x.open==='resume'&&!location.hash&&was.startsWith(c.n+':'))document.getElementById('a'+was.split(':')[1])?.scrollIntoView();setM(load('marks',[]));setWho(load('reciter',RECITERS[0][0]))
  save('recent',[c.n,...load('recent',[]).filter((x:number)=>x!==c.n)].slice(0,6))
  const read=new Set(load('read',[]))
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const r=`${c.n}:${e.target.id.slice(1)}`;read.add(r);setAt(+e.target.id.slice(1));save('last',r);save('read',[...read]);const ds=load('days',{}),k=day();ds[k]=[...new Set([...(ds[k]||[]),r])];Object.keys(ds).sort().slice(0,-60).forEach(x=>delete ds[x]);save('days',ds)}}),{rootMargin:'-30% 0px -60% 0px'})
  document.querySelectorAll('article').forEach(a=>o.observe(a));return()=>o.disconnect()},[c.n])
 useEffect(()=>{const a=au.current;if(a&&play){setMsg('Loading audio…');a.src=`https://everyayah.com/data/${who}/${pad(c.n)}${pad(play)}.mp3`;a.playbackRate=rate;a.play().catch((e:Error)=>setMsg(e.name==='NotAllowedError'?'Your browser blocked autoplay. Press play to start.':'Audio failed to load. Check your connection or try another reciter.'));document.getElementById('a'+play)?.scrollIntoView({block:'center'})}},[play,who])
 useEffect(()=>{if(au.current)au.current.playbackRate=rate},[rate])
 const startRange=()=>{const from=Math.min(Math.max(1,rg.from),c.count),to=Math.min(Math.max(from,rg.to),c.count);setRg({...rg,from,to});loop.current=1;ranged.current=true;if(play===from){au.current!.currentTime=0;au.current!.play()}else setP(from)}
 const ended=()=>{if(rep)au.current!.play();else if(ranged.current){if(play<rg.to)setP(play+1);else if(loop.current<rg.times){loop.current++;if(rg.from===play)au.current!.play();else setP(rg.from)}else ranged.current=false}else if(pf.auto||all)setP(play<c.count?play+1:all?1:0)}
 const mark=(r:string)=>{const m=marks.includes(r)?marks.filter(x=>x!==r):[...marks,r];setM(m);localStorage.marks=JSON.stringify(m)}
 const text=(v:any)=>`${v.ar}\n${TR?v.en+' (Pickthall)\n':''}Quran ${c.n}:${v.a} (Tanzil.net)`
 const t=(k:'ar'|'tr'|'tf'|'flow'|'wide'|'hifz',l:string)=><button aria-pressed={pf[k]} onClick={()=>pref({[k]:!pf[k]})}>{l}</button>
 return <div className={`mx-auto grid gap-4 max-w-3xl ${pf.wide?'xl:max-w-none':'xl:max-w-6xl'} xl:grid-cols-[minmax(0,1fr)_20rem] items-start`}>
  <div className="readbar" style={{width:`${at/c.count*100}%`}} aria-hidden="true"/>
  <div className="hero text-center xl:col-span-2"><h1>{c.name}</h1><p lang="ar" className="ar !text-center !text-4xl !leading-[2.2]">{c.ar}</p><p className="opacity-75">Surah {c.n}, {c.count} ayahs</p></div>
  <div className="contents xl:flex xl:flex-col xl:gap-4 xl:col-start-2 xl:sticky xl:top-6 xl:max-h-[calc(100vh-3rem)] xl:overflow-y-auto">
  <div className="box row !p-3" role="toolbar" aria-label="Reading controls">
   <button aria-label="Smaller Arabic text" disabled={pf.size<=1.5} onClick={()=>pref({size:pf.size-.25})}>A−</button><button onClick={()=>pref({size:2})} aria-label="Reset text size">{Math.round(pf.size*50)}%</button><button aria-label="Larger Arabic text" disabled={pf.size>=4} onClick={()=>pref({size:pf.size+.25})}>A+</button>
   {TR&&<>{t('ar','Arabic')}{t('tr','Translation')}{t('tf','Tafseer')}</>}{t('flow','Continuous')}{t('wide','Wide')}{t('hifz','Hifz')}
   <select aria-label="Line spacing" value={pf.gap} onChange={e=>pref({gap:+e.target.value})}><option value={2}>Compact lines</option><option value={2.35}>Normal lines</option><option value={2.8}>Open lines</option></select>
   {TR&&<select aria-label="Translation size" value={pf.trs} onChange={e=>pref({trs:+e.target.value})}>{[.9,1,1.15,1.3].map(x=><option key={x} value={x}>Translation {Math.round(x*100)}%</option>)}</select>}
   {pf.hifz&&<p className="mute w-full">Arabic is blurred. Tap an ayah to reveal it.</p>}{TR&&<select aria-label="Translation language" value={pf.lang} onChange={e=>pref({lang:e.target.value})}><option value="both">Urdu and English</option><option value="ur">Urdu</option><option value="en">English</option></select>}
   <button onClick={()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}>Fullscreen</button><button onClick={toggleTheme}>Theme</button>
   <select aria-label="Go to ayah" value="" onChange={e=>document.getElementById('a'+e.target.value)?.scrollIntoView()}><option value="">Ayah…</option>{ayahs.map(v=><option key={v.a}>{v.a}</option>)}</select></div>
  {AU&&<div className="box row !p-3 sticky bottom-20 lg:bottom-3 xl:static z-10 order-last shadow-xl xl:shadow-none">
   <button className="primary" onClick={()=>{if(!play)setP(1);else au.current!.paused?au.current!.play():au.current!.pause()}}>Play / pause</button>
   <button disabled={play<2} onClick={()=>setP(play-1)}>Previous</button><button disabled={!play||play>=c.count} onClick={()=>setP(play+1)}>Next</button>
   <audio ref={au} controls className={play?'w-full':'hidden xl:block w-full'} onEnded={ended} onPlaying={()=>setMsg('')} onWaiting={()=>setMsg('Loading audio…')} onError={()=>play&&setMsg('Audio failed to load. Check your connection or try another reciter.')}/>
   <details className={play?'w-full':'hidden xl:block w-full'}><summary>Reciter, speed and repeat</summary><div className="row mt-2"><select aria-label="Reciter" value={who} onChange={e=>{setWho(e.target.value);save('reciter',e.target.value)}}>{RECITERS.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>
   <select aria-label="Speed" value={rate} onChange={e=>setR(+e.target.value)}>{[.75,1,1.25,1.5].map(x=><option key={x} value={x}>{x}×</option>)}</select>
   <button aria-pressed={rep} onClick={()=>setRep(!rep)}>Repeat ayah</button><button aria-pressed={all} onClick={()=>setAll(!all)}>Repeat surah</button>
   {(['from','to','times'] as const).map(k=><label className="mute" key={k}>{k} <input className="w-20" type="number" min={1} max={k==='times'?50:c.count} value={rg[k]} onChange={e=>setRg({...rg,[k]:+e.target.value})}/></label>)}<button onClick={startRange}>Play range</button>
   <select aria-label="Sleep timer" value={sleep} onChange={e=>setSleep(+e.target.value)}><option value={0}>No sleep timer</option>{[5,15,30,60].map(m=><option key={m} value={m}>Stop in {m} min</option>)}</select></div></details>
   <span className="mute" role="status">{play?`${c.name} ${c.n}:${play}. `:''}{msg}</span></div>}
  </div>
  <div className={`box min-w-0 xl:col-start-1 xl:row-start-2 ${pf.flow?'flow':''} ${pf.ar?'':'noar'} ${pf.tr?'':'notr'} ${pf.tf?'':'notf'} l-${pf.lang} ${pf.hifz?'hifz':''} ${pf.wide?'wide':''}`} style={{'--gap':pf.gap,'--trs':pf.trs} as React.CSSProperties}>
  {ayahs.map(v=>{const r=`${c.n}:${v.a}`;return <article data-hl={hl[r]} onClick={e=>{if(pf.hifz&&(e.target as Element).matches('.ar'))(e.target as Element).classList.toggle('show')}} id={`a${v.a}`} key={r} className={`verse scroll-mt-6 ${play===v.a?'now':''}`}>
   <p className="ar" dir="rtl" lang="ar">{v.ar}</p>
   {TR&&<><p className="ur tr" dir="rtl" lang="ur">{v.ur}</p><p className="tr en">{v.en}</p><details><summary>Tafseer al-Muyassar (Arabic)</summary><p dir="rtl" lang="ar">{v.tf}</p><small>King Fahd Quran Complex, via Tanzil. Urdu: Jalandhry. English: Pickthall.</small></details></>}
   <div className="flex flex-wrap gap-2 mt-3 text-sm items-center"><span>{r}, Juz {v.j}, page {v.p}</span>{sajdah.includes(v.a)&&<a className="btn" href="/browse#sajdah">۩ Sajdah</a>}
    <button onClick={()=>mark(r)} aria-pressed={marks.includes(r)}>{marks.includes(r)?'Saved':'Save'}</button>
    <button onClick={()=>navigator.clipboard.writeText(text(v))}>Copy</button>
    <button onClick={()=>navigator.share?navigator.share({text:text(v)}):navigator.clipboard.writeText(text(v))}>Share</button>
    {AU&&<button onClick={()=>{ranged.current=false;setP(v.a)}}>Play</button>}<Tools r={r} hl={hl[r]||''} onHl={c=>setHl(h=>({...h,[r]:c}))}/></div></article>})}</div>
  <nav className="flex justify-between gap-2 xl:col-span-2">{c.n>1?<a className="btn" href={`/surah/${c.n-1}`}>Previous surah</a>:<span/>}{c.n<114&&<a className="btn" href={`/surah/${c.n+1}`}>Next surah</a>}</nav></div>}
