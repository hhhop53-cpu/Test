'use strict';

const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('apps-script/artyom/Code.js', 'utf8');
const begin = source.indexOf('function q_(type, prompt,');
const finish = source.indexOf('\n// Pin the extra vocabulary question', begin);
if (begin < 0 || finish < 0) {
  throw new Error('Could not isolate the authored test bank.');
}

const bank = source.slice(begin, finish);
const testCode = bank + '\n({sets: TEST_SETS, makeFresh: buildNewAdverbQuestions_});';
const testData = vm.runInNewContext(testCode, {}, { timeout: 5000 });
const sets = testData.sets;
if (!Array.isArray(sets) || sets.length !== 35) {
  throw new Error('Expected exactly 35 base sets.');
}

for (let index = 0; index < sets.length; index++) {
  const setNumber = index + 1;
  const set = sets[index];
  if (!set || typeof set.title !== 'string' ||
      !Array.isArray(set.questions) || set.questions.length !== (setNumber<=35?15:0)) {
    throw new Error('Set ' + setNumber + ': expected 15 questions.');
  }
  const prompts = new Set();
  let active = 0;
  let passive = 0;
  for (const [questionIndex, q] of set.questions.entries()) {
    if (!q || typeof q.type !== 'string' || !q.prompt || prompts.has(q.prompt)) {
      throw new Error('Set ' + setNumber + ': duplicate/empty prompt at question ' + (questionIndex + 1));
    }
    prompts.add(q.prompt);
    if (!Array.isArray(q.options) || q.options.length !== 4 ||
        q.options.some(option => typeof option !== 'string' || !option.trim()) ||
        !Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3 ||
        typeof q.explanation !== 'string' || !q.explanation.trim()) {
      throw new Error('Set ' + setNumber + ': invalid structure at question ' + (questionIndex + 1));
    }
    if (q.type.includes('Active') && !q.type.includes('Passive')) active++;
    if (q.type.includes('Passive')) passive++;
  }
  if (setNumber <= 5 && (active !== 8 || passive !== 7)) {
    throw new Error('Set ' + setNumber + ': expected 8 Active and 7 Passive questions.');
  }
}

if (!source.includes("q_('Vocabulary · barely'")) {
  throw new Error('The extra barely question is missing.');
}
for (let setNumber = 16; setNumber<=35; setNumber++) {
  let prior = null;
  const seenFullVariants = new Set();
  for (let round = 0; round < 16; round++) {
    const questions = testData.makeFresh(setNumber, round);
    if (questions.length !== 15 || new Set(questions.map(q => q.prompt)).size !== 15) {
      throw new Error('Set ' + setNumber + ', round ' + round + ': malformed or duplicate questions.');
    }
    questions.forEach((q, index) => {
      if (!q.prompt || !q.type || !q.explanation || q.options.length !== 4 ||
          !Number.isInteger(q.correctIndex) ||
          q.correctIndex < 0 || q.correctIndex > 3 ||
          q.options.some(x => typeof x !== 'string' || !x.trim()) ||
          new Set(q.options).size !== 4) {
        throw new Error('Set ' + setNumber + ', round ' + round +
                        ': invalid question at position ' + (index + 1));
      }
    });
    const prompts = questions.map(q => q.prompt + ' :: ' + JSON.stringify(q.options));
    if (prior && prompts.some((p, i) => p === prior[i])) {
      throw new Error('Set ' + setNumber + ', round ' + round +
                      ': the next retry repeated an identical prompt and option set at the same slot.');
    }
    const signature = prompts.join(' :: ');
    if (seenFullVariants.has(signature)) {
      throw new Error('Set ' + setNumber + ', round ' + round + ': full test variant repeated.');
    }
    seenFullVariants.add(signature);
    prior = prompts;
  }
}
console.log('PASS: 35 sets, with 16 successive distinct retry variants for every adverb set 16–30.');


// Complete published tests now contain 16 retained adverb/foundation items
// (including a barely review) plus exactly four phrasal-verb items.
const phrasalContext = {
  PropertiesService: {
    getScriptProperties: () => ({
      getProperty: k => k==='ARTYOM_BARELY_EXTRA_SET_NUMBER'?'14':
        k==='ARTYOM_CURRENT_TEST_INDEX'?'20':
        /^ARTYOM_ADVERB_RETRY_SET_/.test(k) ? '0' : null,
      setProperty: ()=>{}
    })
  }
};
vm.createContext(phrasalContext);
vm.runInContext(source,phrasalContext,{timeout:5000});
if(vm.runInContext('TEST_SETS.length===165 && TOTAL_SETS===165',phrasalContext)!==true)throw Error('Expected 165 complete sets');
const phraseCoverage = new Set();
const expectedWords = [
  'wake up','get up','turn on','look for','put on',
  'pick up','run into','come over','find out','look up',
  'turn down','figure out','give up','carry on','turn off'
];
const actualWords=vm.runInContext('PHRASAL_CHALLENGE_BANK_.map(x=>x[0])',phrasalContext);
if (JSON.stringify(actualWords)!==JSON.stringify(expectedWords))
  throw new Error('Phrasal verbs must exactly match the 15 bold phrases in the image.');
for (let setNumber=1;setNumber<=35;setNumber++){
  const rounds=setNumber>=16?16:1;
  let previous=null;
  for (let round=0;round<rounds;round++){
    phrasalContext.PropertiesService.getScriptProperties=()=>({
      getProperty: k => k==='ARTYOM_BARELY_EXTRA_SET_NUMBER'?'14':
        k==='ARTYOM_CURRENT_TEST_INDEX'?'20':
        k==='ARTYOM_ADVERB_RETRY_SET_'+setNumber ? String(round):null,
      setProperty:()=>{}
    });
    const questions=vm.runInContext('buildSetQuestions_('+setNumber+')',phrasalContext,{timeout:3000});
    if (questions.length!==25||new Set(questions.map(q=>q.id)).size!==25 ||
        new Set(questions.map(q=>q.prompt)).size!==25)
      throw new Error('Set '+setNumber+', round '+round+': should have exactly 25 distinct questions.');
    if (!questions.some(q=>q.type==='Vocabulary · barely'))
      throw new Error('Set '+setNumber+': missing the retained barely review question.');
    const extras=questions.slice(16,20);
    if (extras.length!==4||extras.some(q=>!q.type.startsWith('Phrasal verbs')))
      throw new Error('Set '+setNumber+': missing four phrasal-verb questions at the end.');
    const morphemes=questions.slice(20);
    if(morphemes.length!==5||morphemes.some(q=>!q.type.startsWith('Word formation · ')))
      throw new Error('Set '+setNumber+': missing five word-formation questions.');
    const testedMorphemes=morphemes.map(q=>q.type.slice('Word formation · '.length));
    if(new Set(testedMorphemes).size!==5)
      throw new Error('Set '+setNumber+': repeated word formation affix');
    const expectedMorphemes=['-ful','-less','-ly','-ness','-er','-able','re-','un-','mis-','over-'];
    const correctSet=new Set(expectedMorphemes);
    if(testedMorphemes.some(x=>!correctSet.has(x)))
      throw new Error('Set '+setNumber+': unknown word formation affix');
    questions.forEach((q,i)=>{
      if(q.options.length!==4||new Set(q.options).size!==4||
         !Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>3||
         !q.explanation||!q.prompt)
        throw new Error('Set '+setNumber+', round '+round+': invalid answer at '+i);
    });
    if (setNumber>=26&&setNumber<=35){
      extras.forEach((q,i)=>{
        const index=((setNumber-1)*4+i)%15;
        phraseCoverage.add(expectedWords[index]);
      });
    }
    if (previous&&extras.some((q,i)=>
        q.prompt===previous[i].prompt&&JSON.stringify(q.options)===JSON.stringify(previous[i].options)))
      throw new Error('Identical phrasal question repeated in the next retry, set '+setNumber);
    previous=extras;
  }
}
if (phraseCoverage.size!==15)
  throw new Error('The new tests 26–30 do not cover all 15 phrasal verbs.');
console.log('PASS: each of 35 sets has 25 questions (20 old + 5 word-formation); all 15 source phrasal verbs in 26–30; retries change.');


// Verify all ten photo-derived affixes are covered over every two sets.
// All sixteen retry variants must differ from the immediately preceding one.
const morphologicalBank=vm.runInContext('WORD_FORMATION_BANK_',phrasalContext);
const wanted=['-ful','-less','-ly','-ness','-er','-able','re-','un-','mis-','over-'];
if(morphologicalBank.length!==10 ||
   JSON.stringify(Array.from(morphologicalBank, x=>x[0]))!==JSON.stringify(wanted) ||
   morphologicalBank.some(item=>item[2].length!==4))
  throw new Error('Word-formation bank must match all ten pictured affixes and have four variants.');
for(let setNumber=1;setNumber<35;setNumber+=2){
  const observed=new Set();
  for(const n of [setNumber,setNumber+1]){
    const qs=vm.runInContext('buildWordFormationQuestions_('+n+',0)',phrasalContext);
    qs.forEach(q=>observed.add(q.type.slice('Word formation · '.length)));
  }
  if(observed.size!==10)throw new Error('Sets '+setNumber+'-'+(setNumber+1)+' did not cover all ten affixes.');
}
for (let setNumber=16;setNumber<=35;setNumber++){
  let previous=null;
  const seen=new Set();
  for(let round=0;round<16;round++){
    const qs=vm.runInContext('buildWordFormationQuestions_('+setNumber+','+round+')',phrasalContext);
    if(qs.length!==5 || new Set(qs.map(q=>q.prompt)).size!==5 ||
       qs.some(q=>q.options.length!==4||new Set(q.options).size!==4))
      throw new Error('Invalid morphology questions in '+setNumber+' round '+round);
    const signature=qs.map(q=>q.prompt+'::'+q.options.join('/')).join(' // ');
    if(seen.has(signature)||signature===previous)
      throw new Error('Morphology full-variant repetition in '+setNumber+' round '+round);
    seen.add(signature);
    previous=signature;
  }
}
console.log('PASS: all ten prefixes/suffixes covered per two sets; sixteen distinct retry variants each.');

for(let n=36;n<=40;n++)for(let r=0;r<16;r++){const qs=vm.runInContext('buildSuffixQuestions_('+n+','+r+')',phrasalContext);if(qs.length!==25||new Set(qs.map(q=>q.prompt)).size!==25||qs.some(q=>!q.type.startsWith('Suffixes · ')||new Set(q.options).size!==4))throw Error('Invalid suffix bank '+n+' round '+r);}

for(let n=41;n<=45;n++)for(let r=0;r<24;r++){const qs=vm.runInContext('buildMixedAffixQuestions_('+n+','+r+')',phrasalContext);if(qs.length!==25||new Set(qs.map(q=>q.prompt)).size!==25||qs.filter(q=>q.type.startsWith('Prefixes · ')).length!==15||qs.some(q=>new Set(q.options).size!==4))throw Error('Invalid mixed affix bank '+n+' round '+r);}

for(let n=46;n<=55;n++)for(let r=0;r<21;r++){const qs=vm.runInContext('buildPV21Questions_('+n+','+r+')',phrasalContext);if(qs.length!==25||new Set(qs.map(q=>q.prompt)).size!==25||qs.some(q=>!q.type.startsWith('Phrasal verbs · ')||new Set(q.options).size!==4||q.options.some(x=>typeof x!=='string')))throw Error('Invalid phrasal bank '+n+' round '+r);}

for(let n=56;n<=65;n++)for(let r=0;r<17;r++){const qs=vm.runInContext('buildPV17Questions_('+n+','+r+')',phrasalContext);if(qs.length!==25||new Set(qs.map(q=>q.prompt)).size!==25||qs.some(q=>!q.type.startsWith('Phrasal verbs · ')||new Set(q.options).size!==4||q.options.length!==4))throw Error('Invalid new phrasal bank '+n+' round '+r);}

for(let n=66;n<=75;n++)for(let r=0;r<30;r++){const qs=vm.runInContext('buildMixed75Questions_('+n+','+r+')',phrasalContext);if(qs.length!==25||new Set(qs.map(q=>q.prompt)).size!==25||qs.some(q=>q.options.length!==4||new Set(q.options).size!==4)||qs.filter(q=>q.type.startsWith('Used to')).length!==10||qs.filter(q=>q.type.startsWith('Phrasal verbs')).length!==5||qs.filter(q=>q.type.startsWith('Voice')).length!==5||qs.filter(q=>q.type.startsWith('Tenses')).length!==5)throw Error('Invalid mixed bank '+n+' round '+r);}

for(let n=76;n<=85;n++)for(let r=0;r<30;r++){const qs=vm.runInContext('buildMixed85Questions_('+n+','+r+')',phrasalContext);if(qs.length!==25||new Set(qs.map(q=>q.prompt)).size!==25||qs.some(q=>q.options.length!==4||new Set(q.options).size!==4)||qs.filter(q=>q.type.startsWith('Used to')).length!==10)throw Error('Invalid revision bank '+n+' round '+r);}

for(let n=86;n<=95;n++)for(let r=0;r<30;r++){const qs=vm.runInContext('buildMixed95Questions_('+n+','+r+')',phrasalContext);if(qs.length!==25||new Set(qs.map(q=>q.prompt)).size!==25||qs.some(q=>q.options.length!==4||new Set(q.options).size!==4)||qs.filter(q=>q.type.startsWith('Used to')).length!==10)throw Error('Invalid revision bank '+n+' round '+r);}

for(let n=96;n<=105;n++)for(let r=0;r<30;r++){const qs=vm.runInContext('buildMixed105Questions_('+n+','+r+')',phrasalContext);if(qs.length!==25||new Set(qs.map(q=>q.prompt)).size!==25||qs.some(q=>q.options.length!==4||new Set(q.options).size!==4)||qs.filter(q=>q.type.startsWith('Used to')).length!==10||qs.filter(q=>q.type.startsWith('Phrasal verbs')).length!==5||qs.filter(q=>q.type.startsWith('Voice')).length!==5||qs.filter(q=>q.type.startsWith('Tenses')).length!==5)throw Error('Invalid revision bank '+n+' round '+r);}

const firstRoundSignatures = new Set();
for (let n=106;n<=115;n++) {
 const variants = new Set();
 for (let r=0;r<30;r++) {
  const qs=vm.runInContext('buildMixed115Questions_('+n+','+r+')',phrasalContext);
  const counts=[['Used to',10],['Phrasal verbs',5],['Voice',5],['Tenses',5]];
  if(qs.length!==25 || new Set(qs.map(q=>q.prompt)).size!==25 ||
     qs.some(q=>q.options.length!==4 || new Set(q.options).size!==4 || !q.options[q.correctIndex]) ||
     counts.some(([type,count])=>qs.filter(q=>q.type.startsWith(type)).length!==count))
    throw Error('Invalid 106–115 bank '+n+' round '+r);
  const signature=JSON.stringify(qs.map(q=>[q.prompt,q.options]));
  if(variants.has(signature))throw Error('Repeated retry variant in set '+n);
  variants.add(signature);
  if(r===0)firstRoundSignatures.add(signature);
 }
}
if(firstRoundSignatures.size!==10)throw Error('Expected ten distinct new tests');

const skillsFirstRounds=new Set();
for(let n=116;n<=125;n++){
 const variants=new Set();
 for(let r=0;r<30;r++){
  const qs=vm.runInContext('buildSkills125Questions_('+n+','+r+')',phrasalContext);
  const counts=[['Irregular verbs',6],['Perfect',6],['Reading B1',8],['Comparison',5]];
  if(qs.length!==25 || new Set(qs.map(q=>q.prompt)).size!==25 ||
     qs.some(q=>q.options.length!==4 || new Set(q.options).size!==4 || !q.options[q.correctIndex]) ||
     counts.some(([type,count])=>qs.filter(q=>q.type.startsWith(type)).length!==count))
    throw Error('Invalid 116–125 bank '+n+' round '+r);
  const signature=JSON.stringify(qs.map(q=>[q.prompt,q.options]));
  if(variants.has(signature))throw Error('Repeated retry variant in set '+n);
  variants.add(signature);
  if(r===0)skillsFirstRounds.add(signature);
 }
}
if(skillsFirstRounds.size!==10)throw Error('Expected ten distinct skills tests');

const conditionalFirstRounds = new Set();
const conditionalTopics = ['Future in the Past','Zero Conditional','First Conditional','Second Conditional','Third Conditional'];
for (let set=126;set<=135;set++) {
  for (let round=0;round<30;round++) {
    const qs=vm.runInContext('buildConditionals135Questions_('+set+','+round+')',phrasalContext);
    if(qs.length!==25 || new Set(qs.map(q=>q.prompt)).size!==25 ||
       qs.some(q=>q.options.length!==4 || new Set(q.options).size!==4 || !q.options[q.correctIndex]) ||
       conditionalTopics.some(topic=>qs.filter(q=>q.type===topic).length!==5)) {
      throw Error('Invalid conditional test '+set+' round '+round);
    }
    const signature=JSON.stringify(qs.map(q=>[q.prompt,q.options]));
    if(round===0)conditionalFirstRounds.add(signature);
    const next=vm.runInContext('buildConditionals135Questions_('+set+','+(round+1)+')',phrasalContext);
    if(signature===JSON.stringify(next.map(q=>[q.prompt,q.options])))throw Error('Retry repeated test '+set);
  }
}
if(conditionalFirstRounds.size!==10)throw Error('Expected ten distinct conditional tests');

const fullReviewSignatures = new Set();
const fullReviewTopics = vm.runInContext('FULL_REVIEW_TOPICS_',phrasalContext);
for(let set=136;set<=155;set++) {
  const topicWithExtra = fullReviewTopics[(set-136)%fullReviewTopics.length];
  const retrySignatures = new Set();
  for(let round=0;round<30;round++) {
    const questions=vm.runInContext('buildFullReviewQuestions_('+set+','+round+')',phrasalContext);
    if(questions.length!==25 || new Set(questions.map(q=>q.prompt)).size!==25 ||
      questions.some(q=>q.options.length!==4 || new Set(q.options).size!==4 || !q.options[q.correctIndex]) ||
      fullReviewTopics.some(topic=>questions.filter(q=>q.type.startsWith(topic+' · ')).length!==(topic===topicWithExtra?3:2))) {
      throw Error('Invalid full review set '+set+', retry '+round);
    }
    const signature=JSON.stringify(questions.map(q=>[q.prompt,q.options]));
    if(retrySignatures.has(signature))throw Error('Repeated retry in full review set '+set);
    retrySignatures.add(signature);
    if(round===0)fullReviewSignatures.add(signature);
  }
}
if(fullReviewSignatures.size!==20)throw Error('Expected twenty distinct full review sets');

const totals165=[0,0,0],fresh165=new Set();
for(let set=156;set<=165;set++){
 const variants=new Set();
 for(let round=0;round<30;round++){
  const qs=vm.runInContext('buildReview165_('+set+','+round+')',phrasalContext);
  const a=qs.filter(q=>q.type==='Глаголы движения').length,b=qs.filter(q=>q.type.startsWith('Dot · ')).length;
  if(qs.length!==25||new Set(qs.map(q=>q.prompt)).size!==25||qs.some(q=>new Set(q.options).size!==4||!q.options[q.correctIndex]||!q.explanation)
    ||fullReviewTopics.some(topic=>!qs.some(q=>q.type.startsWith(topic+' · ')))||a<3||a>4||b<8||b>9)throw Error('Bad mix '+set+' '+round);
  variants.add(JSON.stringify(qs.map(q=>q.prompt)));
  if(!round){totals165[0]+=25-a-b;totals165[1]+=a;totals165[2]+=b;qs.slice().filter(q=>q.type==='Глаголы движения'||q.type.startsWith('Dot · ')).forEach(q=>fresh165.add(q.prompt));}
 }
 if(variants.size!==30)throw Error('Retry repeated');
}
if(totals165.join()!=='125,38,87'||fresh165.size!==125)throw Error(totals165+' unique '+fresh165.size);
console.log('Verified 125 review, 38 movement and 87 Dot questions.');
