const KIDS={artyom:{name:'Артём',api:'https://script.google.com/macros/s/AKfycby7h-mc--QERnZ_N62qBu2FbjmvOHRYYzFAMH0ziH3w1w3uVgPUM2_EVX2EEw4zzc7VPw/exec'},dasha:{name:'Даша',api:'https://script.google.com/macros/s/AKfycbzjiijPpMKBoR4FAU4rny_niASspsCXHqIN4bygEcLHNDopmyyr_aH6QPZkLEPWpHTmDw/exec'}};
function doGet(e){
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
 const url='https://api.github.com/repos/hhhop53-cpu/Test/contents/rewards/'+d.child+'-transactions.json',headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json'};
 const file=JSON.parse(UrlFetchApp.fetch(url,{headers}).getContentText()),j=JSON.parse(Utilities.newBlob(Utilities.base64Decode(file.content.replace(/\s/g,''))).getDataAsString());
 if(j.student!==k.name||j.schemaVersion!==1||!Array.isArray(j.transactions))throw Error('Неверный журнал');
 const existing=j.transactions.find(t=>t.id===id);if(existing){if(existing.amount!==n||existing.type!==type)throw Error('Конфликт операции');return {ok:true,duplicate:true};}
 if(type==='spend'){
 const raw=UrlFetchApp.fetch(k.api+'?action=getRewards&callback=familyCheck').getContentText();
 const m=raw.match(/^\s*familyCheck\((.*)\);?\s*$/s);if(!m)throw Error('Баланс недоступен');
 const b=JSON.parse(m[1]);if(!b.ok||!Number.isFinite(b.pointsBalance)||(d.child==='dasha'&&b.pointsBalance<n))throw Error('Недостаточно баллов или баланс недоступен');
 }
 j.transactions.push({id,type,amount:n,date:new Date().toISOString(),reason:(String(d.reason||'').trim()||(type==='spend'?'Списание родителем':'Начисление родителем')).slice(0,200)});
 const res=UrlFetchApp.fetch(url,{method:'put',headers,contentType:'application/json',payload:JSON.stringify({message:'Family cabinet: '+type+' points',sha:file.sha,content:Utilities.base64Encode(JSON.stringify(j,null,2)+'\n',Utilities.Charset.UTF_8),branch:'main'}),muteHttpExceptions:true});
 if(res.getResponseCode()!==200)throw Error('Запись не подтверждена; повторите ту же операцию');
 return {ok:true};
 }finally{lock.releaseLock();}
}