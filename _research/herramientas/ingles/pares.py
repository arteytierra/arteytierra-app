"""numero|ingles (indice de claves.json) o clave|ingles -> pares.json, acumulando."""
import json,io,sys,os
d=sys.argv[1]; K=[x[2] for x in json.load(io.open(d+'/claves.json',encoding='utf-8'))]
P=json.load(io.open(d+'/pares.json',encoding='utf-8')) if os.path.exists(d+'/pares.json') else {}
for f in sys.argv[2:]:
    for l in io.open(f,encoding='utf-8').read().split('\n'):
        if not l.strip(): continue
        a,_,b=l.partition('|'); k=K[int(a)] if a.isdigit() else a
        assert b.strip(),l
        b=b.replace('\\n','\n')
        if k in P and P[k]!=b: print('PISA',k,P[k],b)
        P[k]=b
json.dump(P,io.open(d+'/pares.json','w',encoding='utf-8'),ensure_ascii=False); print(len(P))
