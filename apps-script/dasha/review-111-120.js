function dashaReview_(level,round) {
  const block=(level-111+2*round)%10;
  const old=dashaPhraseQuestions_(level-10,round);
  const review=[];
  function grammar(group,slot,toEnglish) {
    const [base,yes,no]=DASHA_REVIEW_[group*5+slot];
    const [subject,be,...rest]=base.split(' ');
    const who=subject==='I'?'I':subject.toLowerCase();
    const forms=[base+'.',subject+' '+be+' not '+rest.join(' ')+'.',
      be[0].toUpperCase()+be.slice(1)+' '+who+' '+rest.join(' ')+'?'];
    const russian=[yes+'.',no+'.',yes+'?'];
    const mode=[1,2,2,1,0][slot];
    const target=toEnglish?forms:russian;
    const prompt=toEnglish?'Переведи на английский: '+russian[mode]:'Переведи на русский: '+forms[mode];
    const wrong=target.filter((_,i)=>i!==mode);
    if(toEnglish){
      const other=be==='is'?'are':'is';
      const error=forms[mode].replace(/\b(am|is|are)\b/i,mode===2?'Are'===forms[mode].slice(0,3)?'Is':'Are':other);
      if(mode!==0)wrong[1]=error;
      else wrong[0]=error;
    }else{
      const alternate={Он:'Она',Она:'Он',Мы:'Они',Они:'Мы',Я:'Ты',Ты:'Я'};
      if(['We','They','I','You'].includes(subject)&&!base.includes('my friend')&&!base.includes(' a ') ||
         (subject==='He'||subject==='She')&&base.includes(' at ')){
        wrong[mode===2?1:0]=target[mode].replace(/^[^ ]+/,word=>alternate[word]);
      }else if(mode===2){
        wrong[1]=no+'?';
      }
    }
    const index=(group+slot*2+round+Number(toEnglish))%3;
    wrong.splice(index,0,target[mode]);
    return [prompt,wrong,index,forms[mode]+' — '+russian[mode]];
  }
  for(let i=0;i<5;i++){
    const offset=(i*2+(block>=5?1:0))*2;
    const slot=(i+block)%5;
    review.push(old[offset],grammar((block+5)%10,slot,false),
                grammar(block,(slot+2)%5,true),old[offset+1]);
  }
  return review;
}
for(let i=110;i<120;i++){
  Object.defineProperty(DASHA_BANK,i,{get:function(){
    return dashaReview_(i+1,dashaVerbRound_(i+1));
  }});
}
