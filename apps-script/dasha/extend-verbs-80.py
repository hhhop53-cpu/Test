import json,re,sys
from pathlib import Path
p=Path(sys.argv[1])
s=p.read_text(encoding='utf8')
banks=[json.loads(Path(x).read_text(encoding='utf8')) for x in sys.argv[2:]]
assert len(banks)==8
levels=sum((b['levels'] for b in banks),[])
assert len(levels)==80
assert all(len(q)==4 and len(q[1])==3 and len(set(q[1]))==3 and q[2] in (0,1,2) for level in levels for q in level)
assert all(len(level)==(10 if i<30 else 15 if i<70 else 20) for i,level in enumerate(levels))
m=re.search(r'const\s+DASHA_BANK\s*=\s*',s)
assert m
old,end=json.JSONDecoder().raw_decode(s[m.end():])
assert old==levels[:70]
s=s[:m.end()]+json.dumps(levels,ensure_ascii=False,separators=(',',':'))+s[m.end()+end:]
assert s.count('const DASHA_LEVELS = 70;')==1
s=s.replace('const DASHA_LEVELS = 70;','const DASHA_LEVELS = 80;')
marker='  return Math.max(1, Math.min(DASHA_LEVELS, Math.floor(number) || 1));'
assert s.count(marker)==1
s=s.replace(marker,"""  if (number === 70) {
    const sheet = dashaSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow > 1 && sheet.getRange(2,3,lastRow-1,4).getValues().some(function(r) {
      return Number(r[0])===70 && Number(r[2])===15 && Number(r[3])===15;
    })) {
      props.setProperty(DASHA_PROGRESS,'71');
      number=71;
    }
  }
"""+marker)
assert 'const DASHA_REWARD = 60;' in s and 'const DASHA_PENALTY = 30;' in s
def one(old,new):
    global s
    assert s.count(old)==1, 'Unexpected source: '+old
    s=s.replace(old,new,1)
one('expectedTotal=level>=31?15:10','expectedTotal=level>=71?20:level>=31?15:10')
one('^q(?:1[0-5]|[1-9])$', '^q(?:20|1[0-9]|[1-9])$')
one('const pointsPenalty=passed?0:DASHA_PENALTY;', 'const pointsPenalty=passed?0:(level>=71?40:DASHA_PENALTY);')
one('Number(detail.pointsPenalty)===DASHA_PENALTY','(Number(detail.pointsPenalty)===30 || Number(detail.pointsPenalty)===40)')
one('penalties+=DASHA_PENALTY;', 'penalties+=Number(detail.pointsPenalty);')
one("type:'penalty',amount:DASHA_PENALTY","type:'penalty',amount:Number(detail.pointsPenalty)")
variants=banks[-1]['variants']
assert len(variants)==10 and all(len(v)==7 for v in variants)
for v in variants:
    for i,qs in enumerate(v):
        assert len(qs)==20 and len({q[0] for q in qs})==20
        assert all(len(q[1])==3 and len(set(q[1]))==3 for q in qs)
        assert not ({q[0] for q in qs}&{q[0] for q in v[(i+1)%len(v)]})
# Array getters preserve all existing bank access sites, including server grading.
s += '\nconst DASHA_VERB_VARIANTS = '+json.dumps(variants,ensure_ascii=False,separators=(',',':'))+';\n'
s += """ 
function dashaVerbRound_(level) {
 const sh=dashaSheet_(), last=sh.getLastRow();
 if(last<2)return 0;
 return sh.getRange(2,3,last-1,4).getValues().filter(r=>Number(r[0])===level && Number(r[3])===20 && Number(r[2])<20).length;
}
for(let i=70;i<80;i++){
 Object.defineProperty(DASHA_BANK,i,{get:function(){const v=DASHA_VERB_VARIANTS[i-70];return v[dashaVerbRound_(i+1)%v.length];}});
}
"""
# Reject a stale browser's answers rather than grading against a different variant.
one('const a=data.answers;', "if(level>=71 && data.variant!==JSON.stringify(DASHA_BANK[level-1].map(q=>q[0])))throw Error('Вариант изменился. Обнови тест.');const a=data.answers;")
p.write_text(s,encoding='utf8')
