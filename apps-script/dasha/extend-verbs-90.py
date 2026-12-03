import json,re,sys
from pathlib import Path
p=Path(sys.argv[1])
s=p.read_text(encoding='utf8')
oldbank=json.loads(Path(sys.argv[2]).read_text(encoding='utf8'))
b=json.loads(Path(sys.argv[3]).read_text(encoding='utf8'))
assert b['words']==oldbank['words']
m=re.search(r'const\s+DASHA_BANK\s*=\s*',s)
assert m
old,end=json.JSONDecoder().raw_decode(s[m.end():])
assert len(old)==80 and old[70:]==oldbank['levels']
assert len(b['levels'])==10 and len(b['variants'])==10
for v in b['variants']:
    assert len(v)==8
    for i,qs in enumerate(v):
        assert len(qs)==20 and len({q[3] for q in qs})==20
        assert all(len(q[1])==3 and len(set(q[1]))==3 and q[2] in (0,1,2) for q in qs)
        assert not ({q[3] for q in qs}&{q[3] for q in v[(i+1)%8]})
        assert sum(q[0].startswith('Переведи ') for q in qs)==10
        targets={q[3] for q in qs}
        for q in qs:
            for j,opt in enumerate(q[1]):
                if j!=q[2]:
                    assert not any(opt==w['russian'] or opt==w['english']+' ['+w['pronunciation_ru']+']' for w in b['words'] if w['english']+' — '+w['russian'] in targets)
s=s[:m.end()]+json.dumps(old+b['levels'],ensure_ascii=False,separators=(',',':'))+s[m.end()+end:]
assert s.count('const DASHA_LEVELS = 80;')==1
s=s.replace('const DASHA_LEVELS = 80;','const DASHA_LEVELS = 90;')
marker='  return Math.max(1, Math.min(DASHA_LEVELS, Math.floor(number) || 1));'
assert s.count(marker)==1
s=s.replace(marker,"""  if (number === 80) {
    const sheet = dashaSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow > 1 && sheet.getRange(2,3,lastRow-1,4).getValues().some(r=>Number(r[0])===80 && Number(r[2])===20 && Number(r[3])===20)) {
      props.setProperty(DASHA_PROGRESS,'81');
      number=81;
    }
  }
"""+marker)
assert 'function dashaVerbRound_' in s
s+='\nconst DASHA_REVISION_VARIANTS = '+json.dumps(b['variants'],ensure_ascii=False,separators=(',',':'))+';\n'
s+="""
for(let i=80;i<90;i++){
 Object.defineProperty(DASHA_BANK,i,{get:function(){const v=DASHA_REVISION_VARIANTS[i-80];return v[dashaVerbRound_(i+1)%v.length];}});
}
"""
p.write_text(s,encoding='utf8')
