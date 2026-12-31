import json,io,sys
W=sys.argv[1]
d=json.load(io.open(W+'/claves.json',encoding='utf-8')); P=json.load(io.open(W+'/pares.json',encoding='utf-8'))
T2={1004,1170,1307,1398,1475,1532,1559,2023,2458,2798,3339,3457,3523,3607,3740,3982,4114,5085,5670,5761,5821,8339,8389,8460,8475,8487,8519,8539,8573,8650,8956,9024,9195,9276,9293,9325,9354,9383,9902,9959,9991,10045,10088,10109,10142,10295,10702,11001,11135,11290,11320,11334,11346,11374,11390,11407,11441,11470,11492,11502,11558,11575,11593,11626,11916,11940,12006,12040,12067,12072,12076,12083,12098,12113,12121,12165,12174}
assert T2<={x[0] for x in d}
out=[];s=None
for i,(l,t,k) in enumerate(d):
    if l not in T2 or k in P: continue
    if t!=s: out.append('# '+t); s=t
    out.append(f'{i}|{k}'.replace('\n','\\n'))
# paginas de 27 KB
pag=[[]];n=0
for o in out:
    b=len(o.encode())+1
    if n+b>28500: pag.append([]);n=0
    pag[-1].append(o);n+=b
for j,p in enumerate(pag,1): io.open(f'{W}/p{j}.txt','w',encoding='utf-8',newline='').write('\n'.join(p)+'\n')
print(len([o for o in out if o[0]!='#']),len(pag))
json.dump([k for l,t,k in d if l in T2],io.open(W+'/t2.json','w',encoding='utf-8'),ensure_ascii=False)
