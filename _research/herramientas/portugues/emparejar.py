"""Une un <tanda>_es.txt numerado con <tanda>_pt.txt (n|texto) y escribe los pares."""
import io,sys,re
S='C:/Users/Usuario/AppData/Local/Temp/claude/a7e4794d3f614197/00496b34-0145-4ad9-bd1b-cd97cb29da28/scratchpad/g70/'
t=sys.argv[1]
es=io.open(S+t+'_es.txt',encoding='utf-8').read().rstrip('\n').split('\n')
usados={}; sal=[]; mal=0
for l in io.open(S+t+'_pt.txt',encoding='utf-8').read().rstrip('\n').split('\n'):
    if not l.strip(): continue
    if l.startswith('# ') or l.startswith('// '): sal.append(l); continue
    n,_,pt=l.partition('|'); n=int(n)
    assert n not in usados, n
    e=es[n-1]; usados[n]=1
    def dif(rx,que):
        global mal
        a=sorted(re.findall(rx,e)); b=sorted(re.findall(rx,pt))
        if a!=b: mal+=1; print('DISTINTO',que,n,a,b)
    dif(r'\{\w+\}','marcas'); dif(r'\*','enfasis'); dif(r'\d+(?:[.,]\d+)*','numeros'); dif('\u00a0','espacio duro')
    sal+=['= '+e,'> '+pt]
faltan=[n for n in range(1,len(es)+1) if n not in usados]
print('pares',len(usados),'de',len(es),'| faltan',faltan[:30],'| distintos',mal)
io.open(S+t+'_pares.txt','w',encoding='utf-8',newline='').write('\n'.join(sal)+'\n')
