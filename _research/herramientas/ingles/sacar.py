"""Numera las entradas de pt.ts por seccion y guarda claves.json."""
import re,io,json,sys,ast
L=io.open('lib/textos/pt.ts',encoding='utf-8').read().split('\n')
sec=None;out=[]
i=0
for n,l in enumerate(L,1):
    if re.match(r'\s*// ?[─]{2,}',l): sec=(n,re.sub('[─]+','',l).strip(' /'))
    m=re.match(r"  ('(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\"|[A-Za-zÀ-ÿ_]\w*)\s*:",l)
    if m and sec:
        k=m[1]; k=ast.literal_eval(k) if k[0] in '\'"' else k
        out.append((sec[0],sec[1],k))
json.dump(out,io.open(sys.argv[1]+'/claves.json','w',encoding='utf-8'),ensure_ascii=False)
print(len(out))
