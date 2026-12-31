import assert from 'assert/strict';import {Coordinates,CalculationMethod,PrayerTimes,Madhab,Qibla} from 'adhan'
const at=new Coordinates(33.6844,73.0479),run=m=>{const p=CalculationMethod.Karachi();p.madhab=m;return new PrayerTimes(at,new Date(2026,0,15),p)}
const h=run(Madhab.Hanafi),s=run(Madhab.Shafi),o=['fajr','sunrise','dhuhr','asr','maghrib','isha'].map(k=>+h[k])
assert.deepEqual(o,[...o].sort((a,b)=>a-b));assert.ok(h.asr>s.asr);assert.ok(Math.abs(Qibla(at)-256)<2)
console.log('PASS: prayer order, Asr methods, Islamabad Qibla bearing')
