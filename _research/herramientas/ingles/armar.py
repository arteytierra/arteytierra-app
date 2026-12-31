"""Reescribe el cuerpo de en.ts con pares.json, en el orden y las secciones de pt.ts."""
import re,io,json,sys,ast
P=json.load(io.open(sys.argv[1]+'/pares.json',encoding='utf-8'))
L=io.open('lib/textos/pt.ts',encoding='utf-8').read().split('\n')
e=lambda x:"'"+x.replace('\\','\\\\').replace("'","\\'").replace('\n','\\n')+"'"
out=[];sec=None;vistas=set()
for l in L:
    if re.match(r'\s*// ?[─]{2,}',l): sec=re.sub('[─]+','',l).strip(' /')
    m=re.match(r"  ('(?:[^'\\]|\\.)*')\s*:",l)
    if not m: continue
    k=ast.literal_eval(m[1])
    if k not in P: continue
    vistas.add(k)
    if sec:
        out.append(('\n' if out else '')+f'  // ── {sec} '+'─'*max(3,72-len(sec))); sec=None
    a,b=e(k),e(P[k]); una=f'  {a}: {b},'
    out.append(una if len(una)<=100 else f'  {a}:\n    {b},')
assert vistas==set(P), set(P)-vistas
s=io.open('lib/textos/en.ts',encoding='utf-8',newline='').read()
i=s.index('export const en: Catalogo = {\n')+len('export const en: Catalogo = {\n')
io.open('lib/textos/en.ts','w',encoding='utf-8',newline='').write(s[:i]+'\n'.join(out)+'\n};\n')
print(len(vistas))
