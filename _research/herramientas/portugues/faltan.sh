#!/bin/bash
# Corre el guardia de textos y deja en faltan.json lo que falta, sin cortar.
cd "/c/Arte y Tierra/0. Claude/.claude/worktrees/arranque-acequia-bb4563/apps/terreno" || exit 1
S="/c/Users/Usuario/AppData/Local/Temp/claude/a7e4794d3f614197/00496b34-0145-4ad9-bd1b-cd97cb29da28/scratchpad/g70"
./node_modules/.bin/vitest run tests/unit/estetica/textos.test.ts tests/unit/estetica/marcasConValor.test.ts --reporter=json --outputFile="$S/textos.json" >/dev/null 2>&1
python -I -X utf8 - "$(cygpath -m "$S")" <<'PY'
import json,sys,io,re
S=sys.argv[1]
d=json.load(io.open(S+'/textos.json',encoding='utf-8'))
sin=[]
for f in d['testResults']:
    for a in f['assertionResults']:
        if a['status']=='passed': continue
        m='\n'.join(a['failureMessages'])
        cuerpo=m.split(': expected ')[0]
        cab,_,resto=cuerpo.partition('\n')
        print('##',a['title'],'|',cab[:200])
        lineas=[l for l in resto.split('\n') if l.strip()]
        if 'sin traducir' in cab: sin+=lineas
        else:
            for l in lineas: print('   ',l)
sin=list(dict.fromkeys(sin))
io.open(S+'/faltan.txt','w',encoding='utf-8',newline='').write('\n'.join(sin)+'\n')
print('SIN TRADUCIR',len(sin),'oraciones,',sum(len(re.findall(r'\w+',l)) for l in sin),'palabras')
PY
