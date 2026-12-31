"""busca.py [-n N] palabra...  Como quedo traducida cada palabra en pt.ts."""
import re,io,sys
s=io.open('C:/Arte y Tierra/0. Claude/.claude/worktrees/arranque-acequia-bb4563/apps/terreno/lib/textos/pt.ts',encoding='utf-8').read()
pares=[(m[1],m[2]) for m in re.finditer(r"^ {2}'((?:[^'\\]|\\.)*)'\s*:\s*\n?\s*'((?:[^'\\]|\\.)*)'",s,re.M)]
a=sys.argv[1:]; N=2
if a and a[0]=='-n': N=int(a[1]); a=a[2:]
for q in a:
    h=sorted([p for p in pares if q.lower() in p[0].lower()],key=lambda p:len(p[0]))
    print('##',q,len(h))
    for x,y in h[:N]:
        i=x.lower().find(q.lower()); 
        print('   ',x[max(0,i-60):i+70].replace('\n',' '),'=>',y[max(0,i-70):i+90] if len(y)>160 else y)
