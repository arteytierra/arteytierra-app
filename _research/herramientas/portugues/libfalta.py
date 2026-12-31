"""Prosa de lib/ que no esta en el catalogo, por archivo. Con -v archivo la lista."""
import io,os,re,sys
R='C:/Arte y Tierra/0. Claude/.claude/worktrees/arranque-acequia-bb4563/apps/terreno/'
sys.argv=[sys.argv[0]]+sys.argv[1:]
src=io.open(os.path.dirname(os.path.abspath(__file__))+'/literales.py',encoding='utf-8').read()
src=src[:src.index('pedidos=sys.argv')]
argv=sys.argv; sys.argv=['x',R]; exec(src); sys.argv=argv
cat=io.open(R+'lib/textos/pt.ts',encoding='utf-8').read()
claves=set(m.replace("\\'","'").replace('\\n','\n').replace('\\\\','\\') for m in re.findall(r"^ {2}'((?:[^'\\]|\\.)*)'\s*:",cat,re.M))
ver=[a for a in argv[1:] if not a.startswith('-')]
def lits(p):
    s=io.open(p,encoding='utf-8',errors='replace').read()
    s=LINEA.sub(lambda m:' '*len(m.group(0)),BLOQUE.sub(lambda m:re.sub(r'[^\n]',' ',m.group(0)),s))
    for m in LIT.finditer(s):
        t=m.group(1) or m.group(2) or m.group(3) or ''
        t2=t.replace("\\'","'")
        if prosa(t) and t2 not in claves: yield s.count('\n',0,m.start())+1,t2.replace('\n',' ')
if ver:
    for v in ver:
        print('=====',v)
        for l,t in lits(R+v): print('  %4d %s'%(l,t[:int(os.environ.get('ANCHO','400'))]))
else:
    tot=[]
    for b,d,fs in os.walk(R+'lib'):
        for f in fs:
            if f.endswith(('.ts','.tsx')):
                p=os.path.join(b,f).replace('\\','/'); rel=p[len(R):]
                if rel.startswith('lib/textos'): continue
                x=list(lits(p)); n=sum(palabras(t) for _,t in x)
                if n: tot.append((n,len(x),rel))
    tot.sort(reverse=True)
    print(sum(t[0] for t in tot),'palabras en',len(tot))
    for n,k,r in tot: print('%6d %5d %s'%(n,k,r))
