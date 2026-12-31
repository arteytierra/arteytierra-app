"""Suma entradas a lib/textos/pt.ts. Recibe un archivo con pares es/pt.

Formato del archivo: lineas «= castellano» y debajo «> portugues»; una linea
«# titulo» abre una seccion con su comentario; «// texto» agrega un comentario.
"""
import io,sys,re
RAIZ='C:/Arte y Tierra/0. Claude/.claude/worktrees/arranque-acequia-bb4563/apps/terreno/'
p=RAIZ+'lib/textos/pt.ts'
s=io.open(p,encoding='utf-8',newline='').read()
def esc(x): return "'"+x.replace('\\','\\\\').replace("'","\\'")+"'"
claves=set(re.findall(r"^ {2}('(?:[^'\\]|\\.)*')\s*:",s,re.M))
out=[]; nuevas=0; ya=[]; dentro=set()
es=None
for l in io.open(sys.argv[1],encoding='utf-8').read().split('\n'):
    if l.startswith('# '):
        t=l[2:].strip(); out.append('\n  // ─── %s %s'%(t,'─'*max(3,70-len(t))))
    elif l.startswith('// '): out.append('  '+l)
    elif l.startswith('= '): es=l[2:]
    elif l.startswith('> '):
        assert es is not None, l
        k=esc(es); v=esc(l[2:])
        if k in claves or k in dentro: ya.append(es)
        else:
            dentro.add(k); nuevas+=1
            una='  %s: %s,'%(k,v)
            out.append(una if len(una)<=100 else '  %s:\n    %s,'%(k,v))
        es=None
    elif l.strip(): raise SystemExit('linea rara: '+l)
fin=s.rstrip()
assert fin.endswith('};')
cuerpo=fin[:-2].rstrip()
s=cuerpo+'\n'+'\n'.join(out)+'\n};\n'
io.open(p,'w',encoding='utf-8',newline='').write(s)
print('sumadas',nuevas,'| ya estaban',len(ya)); 
for x in ya: print('   ya:',x[:90])
