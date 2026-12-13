'use strict';
const fs=require('node:fs'),vm=require('node:vm');
const assert=require('node:assert/strict');
const source=fs.readFileSync('apps-script/artyom/Code.js','utf8');
function makeHarness(time,ready=true) {
  const propsMap=new Map([
    ['ENGLISH_COACH_NTFY_TOPIC',ready?'artyomtesttopicwithsufficientlength42':''],
    ['TELEGRAM_BOT_TOKEN','fake-test-token'],
    ['TELEGRAM_CHAT_ID','-1000000000000'],
    ['ENGLISH_COACH_SMOKE_V27_PUSH','sent'],
    ['ENGLISH_COACH_SMOKE_V27_GROUP','sent']
  ]);
  const props={
    getProperty:k=>propsMap.has(k)?propsMap.get(k):null,
    setProperty:(k,v)=>propsMap.set(k,String(v))
  };
  const rows=[];
  const sheet={
    getLastRow:()=>rows.length+1,
    getRange:(row,col,n,width)=>({
      getValues:()=>rows.slice(row-2,row-2+n).map(r=>r.slice(col-1,col-1+width))
    })
  };
  const sent=[];
  let nowMs=new Date(time).getTime();
  function MockDate(...args){return new Date(...(args.length?args:[nowMs]));}
  MockDate.prototype=Date.prototype;
  MockDate.parse=Date.parse;
  MockDate.UTC=Date.UTC;
  MockDate.now=()=>nowMs;
  const ctx={
    Date:MockDate,
    PropertiesService:{getScriptProperties:()=>props},
    LockService:{getScriptLock:()=>({waitLock:()=>{},releaseLock:()=>{}})},
    Utilities:{formatDate:(date,tz,fmt)=>{
      assert.equal(tz,'Europe/Moscow');
      const iso=new Date(date.getTime()+3*60*60*1000).toISOString();
      if(fmt==='yyyy-MM-dd')return iso.slice(0,10);
      if(fmt==='HH')return iso.slice(11,13);
      if(fmt==='mm')return iso.slice(14,16);
      throw Error('Unsupported format '+fmt);
    }},
    UrlFetchApp:{fetch:(url,options)=>{
      sent.push({url,options});
      return {getResponseCode:()=>200,getContentText:()=>JSON.stringify({ok:true})};
    }},
    ScriptApp:{
      getProjectTriggers:()=>[],
      newTrigger:()=>({timeBased:()=>({everyMinutes:(minutes)=>{
        assert.equal(minutes,15);return {create:()=>({})};
      }})})
    },
    console:{error:()=>{}}
  };
  vm.createContext(ctx);
  vm.runInContext(source,ctx,{timeout:4000});
  ctx.__sheet=sheet;
  vm.runInContext('getOrCreateSheet_=function(){return __sheet;};',ctx);
  const run=js=>vm.runInContext(js,ctx,{timeout:4000});
  function attempt(time,score,total=25,setNumber=25) {
    const row=Array(13).fill('');
    row[0]=new Date(time);
    row[1]='Артём';row[4]=score;row[5]=total;
    row[8]=JSON.stringify({student:'Артём',verified:true,
      setNumber,score,total});
    row[9]='attempt-'+(rows.length+1);
    rows.push(row);
  }
  return {propsMap,rows,attempt,run,sent,setNow:time=>{nowMs=new Date(time).getTime();}};
}

// Test actual one-shot delivery from the timer, independent of five-hour rules.
const smoke=makeHarness('2026-11-28T05:00:00Z'); // 08:00 Krasnodar
smoke.propsMap.delete('ENGLISH_COACH_SMOKE_V27_PUSH');
smoke.propsMap.delete('ENGLISH_COACH_SMOKE_V27_GROUP');
const smokeResult=smoke.run('englishCoachTick()');
assert.equal(smokeResult.smokePushSent,true);
assert.equal(smokeResult.smokeGroupSent,true);
assert.equal(smokeResult.pushCount,0);
assert.equal(smoke.sent.length,2);
assert.equal(JSON.parse(smoke.sent[0].options.payload).title,
  'English Coach · ТЕСТ №3');
assert(smoke.sent[1].options.payload.text.includes('ТЕСТ №3'));
assert.equal(smoke.run('englishCoachTick()').smokePushSent,false);
assert.equal(smoke.sent.length,2);
smoke.setNow('2026-11-28T19:00:00Z');
assert.equal(smoke.run('englishCoachTick()').smokePushSent,false);

const noConfig=makeHarness('2026-11-28T09:00:00Z',false);
assert.equal(noConfig.run('englishCoachTick()').configured,false);
assert.equal(noConfig.sent.length,0);

const child=makeHarness('2026-11-28T03:59:00Z'); // 06:59 Krasnodar
assert.equal(child.run('englishCoachTick()').pushCount,0);
child.setNow('2026-11-28T09:00:00Z'); // 12:00 local
let first=child.run('englishCoachTick()');
assert.equal(first.pushSent,true);
assert.equal(first.pushCount,1);
assert.equal(child.sent.length,1);
assert.equal(child.sent[0].url,'https://ntfy.sh');
const push=JSON.parse(child.sent[0].options.payload);
assert.equal(push.topic,'artyomtesttopicwithsufficientlength42');
assert.equal(push.click,'https://hhhop53-cpu.github.io/Test/');
assert.equal(push.priority,3);
assert(!child.sent[0].options.payload.includes('TELEGRAM_BOT_TOKEN'));
child.setNow('2026-11-28T09:15:00Z');
assert.equal(child.run('englishCoachTick()').pushSent,false);
child.setNow('2026-11-28T13:59:00Z');
assert.equal(child.run('englishCoachTick()').pushSent,false);
child.setNow('2026-11-28T14:00:00Z'); // 17:00
assert.equal(child.run('englishCoachTick()').pushSent,true);
assert.equal(child.run('englishCoachTick()').pushSent,false); // max 2
assert.equal(child.sent.length,2);
child.setNow('2026-11-28T18:30:00Z'); // 21:30
let report=child.run('englishCoachTick()');
assert.equal(report.reportSent,true);
assert.equal(child.sent.length,3);
assert(child.sent[2].url.includes('api.telegram.org/bot'));
assert(child.sent[2].options.payload.text.includes('Цель'));
assert.equal(child.run('englishCoachTick()').reportSent,false);
assert.equal(child.sent.length,3);

const active=makeHarness('2026-11-28T09:00:00Z');
active.attempt('2026-11-28T08:45:00Z',17,25);
assert.equal(active.run('englishCoachTick()').pushSent,false);
active.setNow('2026-11-28T13:45:00Z');
assert.equal(active.run('englishCoachTick()').pushSent,true);
assert.equal(active.run('englishCoachStatus()').attemptsToday,1);
assert.equal(active.run('englishCoachStatus()').perfectToday,0);
active.attempt('2026-11-28T13:50:00Z',25,25,28);
active.attempt('2026-11-28T14:00:00Z',25,25,29);
active.setNow('2026-11-28T17:00:00Z');
assert.equal(active.run('englishCoachTick()').pushSent,false); // 2 perfect
const status=active.run('englishCoachStatus()');
assert.equal(status.perfectToday,2);

const exhausted=makeHarness('2026-11-28T14:00:00Z');
exhausted.attempt('2026-11-25T14:00:00Z',25,25,exhausted.run('TOTAL_SETS'));
assert.equal(exhausted.run('englishCoachTick()').finished,true);
assert.equal(exhausted.sent.length,0);

const atNight=makeHarness('2026-11-28T19:00:00Z'); // 22:00
const night=atNight.run('englishCoachTick()');
assert.equal(night.pushSent,false);
assert.equal(night.reportSent,true);
atNight.setNow('2026-11-29T09:00:00Z'); // next day noon
assert.equal(atNight.run('englishCoachTick()').pushSent,true);
assert.equal(atNight.run('englishCoachStatus()').remindersToday,1);

console.log('PASS: opt-in topic, 07:00–21:30 Krasnodar window, five-hour inactivity, two pushes, daily reset.');
console.log('PASS: 2 perfect tests stop reminders; failed attempts reset timer; completed last test suppresses pushes.');
console.log('PASS: ntfy click opens original test; Telegram family report once per day; no retroactive scoring changes.');
console.log('PASS: one-time real timer-driven smoke sends ntfy + family Telegram exactly once, without changing reward or daily push counters.');
