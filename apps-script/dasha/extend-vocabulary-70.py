import json,re,sys
from pathlib import Path
p=Path(sys.argv[1])
s=p.read_text(encoding='utf8')
banks=[json.loads(Path(x).read_text(encoding='utf8')) for x in sys.argv[2:]]
assert len(banks)==7
levels=sum((b['levels'] for b in banks),[])
assert len(levels)==70
assert all(len(q)==4 and len(q[1])==3 and len(set(q[1]))==3 and q[2] in (0,1,2) for level in levels for q in level)
assert all(len(level)==(10 if i<30 else 15) for i,level in enumerate(levels))
m=re.search(r'const\s+DASHA_BANK\s*=\s*',s)
assert m
old,end=json.JSONDecoder().raw_decode(s[m.end():])
assert old==levels[:60]
s=s[:m.end()]+json.dumps(levels,ensure_ascii=False,separators=(',',':'))+s[m.end()+end:]
assert s.count('const DASHA_LEVELS = 60;')==1
s=s.replace('const DASHA_LEVELS = 60;','const DASHA_LEVELS = 70;')
marker='  return Math.max(1, Math.min(DASHA_LEVELS, Math.floor(number) || 1));'
assert s.count(marker)==1
s=s.replace(marker,"""  if (number === 60) {
    const sheet = dashaSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow > 1 && sheet.getRange(2,3,lastRow-1,4).getValues().some(function(r) {
      return Number(r[0])===60 && Number(r[2])===15 && Number(r[3])===15;
    })) {
      props.setProperty(DASHA_PROGRESS,'61');
      number=61;
    }
  }
"""+marker)
assert 'const DASHA_REWARD = 60;' in s and 'const DASHA_PENALTY = 30;' in s
p.write_text(s,encoding='utf8')
