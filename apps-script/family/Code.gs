const KIDS={artyom:{name:'Артём',api:'https://script.google.com/macros/s/AKfycby7h-mc--QERnZ_N62qBu2FbjmvOHRYYzFAMH0ziH3w1w3uVgPUM2_EVX2EEw4zzc7VPw/exec'},dasha:{name:'Даша',api:'https://script.google.com/macros/s/AKfycbzjiijPpMKBoR4FAU4rny_niASspsCXHqIN4bygEcLHNDopmyyr_aH6QPZkLEPWpHTmDw/exec'}};
function doGet(e){
 if(e&&e.parameter&&e.parameter.action==='snapshot')return snapshot_(e.parameter);
 const page=HtmlService.createTemplateFromFile('Index');
 page.credit=!!(e && e.parameter && e.parameter.mode==='credit');
 return page.evaluate().setTitle('Семейный кабинет');
}
function spend(d){return recordPoints_(d,'spend');}
function credit(d){return recordPoints_(d,'adjustment');}
function recordPoints_(d,type){
 const p=PropertiesService.getScriptProperties(), lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
 const password=p.getProperty('PARENT_PASSWORD'),token=p.getProperty('GITHUB_TOKEN');
 if(!password||!token)throw Error('Сервер не настроен');
 const cache=CacheService.getScriptCache();let fails=Number(cache.get('fails')||0);
 if(fails>=10)throw Error('Повторите через 10 минут');
 if(d.password!==password){cache.put('fails',String(fails+1),600);throw Error('Неверный пароль');}
 cache.remove('fails');
 const k=Object.prototype.hasOwnProperty.call(KIDS,d.child)?KIDS[d.child]:null,n=Number(d.amount),id=String(d.id||'');
 if(!k||typeof d.child!=='string'||Object.prototype.hasOwnProperty.call(Object.prototype,id)||!Number.isSafeInteger(n)||n<1||n>100000||!/^[a-zA-Z0-9_-]{8,80}$/.test(id))throw Error('Некорректная операция');
 const url=journalUrl_(d.child),headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json'};
 const {file,j}=readJournal_(UrlFetchApp.fetch(url+'?ref=main&v='+Date.now(),{headers}),k);
 const existing=j.transactions.find(t=>t.id===id);if(existing){if(existing.amount!==n||existing.type!==type)throw Error('Конфликт операции');return {ok:true,duplicate:true};}
 let current=null;
 try{
   current=reconcile_(parseRewards_(UrlFetchApp.fetch(rewardsUrl_(k))),j);
 }catch(e){if(type==='spend')throw Error('Баланс недоступен. Повтори попытку.');}
 if(type==='spend'&&d.child==='dasha'&&current.pointsBalance<n)throw Error('Недостаточно баллов');
 j.transactions.push({id,type,amount:n,date:new Date().toISOString(),reason:(String(d.reason||'').trim()||(type==='spend'?'Списание родителем':'Начисление родителем')).slice(0,200)});
 const res=UrlFetchApp.fetch(url,{method:'put',headers,contentType:'application/json',payload:JSON.stringify({message:'Family cabinet: '+type+' points',sha:file.sha,content:Utilities.base64Encode(JSON.stringify(j,null,2)+'\n',Utilities.Charset.UTF_8),branch:'main'}),muteHttpExceptions:true});
 if(res.getResponseCode()!==200)throw Error('Запись не подтверждена; повторите ту же операцию');
 return {ok:true,balance:current?current.pointsBalance+(type==='spend'?-n:n):null};
 }finally{lock.releaseLock();}
}
// The quizzes include a cached copy of the manual journal. Replace that
// part once, retaining historical deductions and all test penalties.
function reconcile_(b,j) {
 if(!b.ok || !Array.isArray(b.history) || !Number.isSafeInteger(b.earned) ||
    !Number.isSafeInteger(b.spent)) throw Error('Баланс недоступен');
 const sum=(rows,type)=>rows.reduce((n,t)=>n+(t.type===type?t.amount:0),0);
 const oldSpent=sum(b.history,'spend');
 const oldEarned=b.earned+sum(b.history,'adjustment');
 const oldBalance=oldEarned-b.spent;
 if(b.pointsBalance!==oldBalance && !(j.student==='Даша' && oldBalance<0 && b.pointsBalance===0))
   throw Error('Итоги не совпадают с историей');
 const manual=j.transactions;
 const ids=new Set(manual.map(t=>t.id));
 if(ids.size!==manual.length || manual.some(t=>!['spend','adjustment'].includes(t.type)||!Number.isSafeInteger(t.amount)||t.amount<=0)
   || b.history.some(t=>['spend','adjustment'].includes(t.type)&&t.id&&!ids.has(t.id)))
   throw Error('Журнал обновляется');
 const earned=b.earned+sum(manual,'adjustment');
 const spent=b.spent-oldSpent+sum(manual,'spend');
 const history=b.history.filter(t=>t.type!=='spend'&&t.type!=='adjustment').concat(manual)
   .sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 return {ok:true,earned,spent,pointsBalance:earned-spent,history};
}
function journalUrl_(child){
 if(child!=='artyom'&&child!=='dasha')throw Error('Некорректная операция');
 return 'https://api.github.com/repos/hhhop53-cpu/Test/contents/rewards/'+child+'-transactions.json';
}
function readJournal_(response,k){
 const file=JSON.parse(response.getContentText());
 const j=JSON.parse(Utilities.newBlob(Utilities.base64Decode(file.content.replace(/\s/g,''))).getDataAsString());
 if(j.student!==k.name||j.schemaVersion!==1||!Array.isArray(j.transactions))throw Error('Неверный журнал');
 return {file,j};
}
function rewardsUrl_(k){
 return k.api+'?action=getRewards&callback=familyCheck&v='+Date.now();
}
function parseRewards_(response){
 const m=response.getContentText().match(/^\s*familyCheck\((.*)\);?\s*$/s);
 if(!m)throw Error('Баланс недоступен');
 return JSON.parse(m[1]);
}
function snapshot_(q){
 const cb=String(q.callback||'');
 if(!/^familyCb\d+_\d+$/.test(cb))throw Error('Некорректный запрос');
 let out={ok:false,error:'Не удалось сверить баланс с журналом. Обнови данные ещё раз.'};
 try{
   const url=journalUrl_(q.child),k=KIDS[q.child];
   const token=PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');
   const pair=UrlFetchApp.fetchAll([
     {url:url+'?ref=main&v='+Date.now(),headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','Cache-Control':'no-cache'}},
     {url:rewardsUrl_(k)}
   ]);
   const journal=readJournal_(pair[0],k).j;
   const result=reconcile_(parseRewards_(pair[1]),journal);
   if(q.receipt&&!journal.transactions.some(t=>t.id===q.receipt))throw Error('Журнал обновляется');
   result.history=result.history.slice(0,40);
   out=result;
 }catch(err){console.warn('Family snapshot unavailable');}
 return ContentService.createTextOutput(cb+'('+JSON.stringify(out)+');').setMimeType(ContentService.MimeType.JAVASCRIPT);
}
