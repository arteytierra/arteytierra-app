import json,io,sys
d=json.load(io.open(sys.argv[1]+'/claves.json',encoding='utf-8'))
T1=set(x for x in range(27,1002))|{1675,8780,8823,8876,8892,8921,9181,9404,9537,9643,9657,9934,10339,10379,10387,10393,11660,11929}
a,b=int(sys.argv[2]),int(sys.argv[3]); s=None;n=0
for i,(l,t,k) in enumerate(d):
    if l not in T1: continue
    n+=1
    if not a<=n<=b: continue
    if t!=s: print('#',t); s=t
    print(f'{i}|{k}' .replace('\n','\\n'))
print('total',n)
