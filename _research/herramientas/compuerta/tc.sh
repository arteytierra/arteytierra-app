# tipos de terreno, incremental: la segunda corrida tarda pocos segundos
S="C:/Users/Usuario/AppData/Local/Temp/claude/a7e4794d3f614197/00496b34-0145-4ad9-bd1b-cd97cb29da28/scratchpad"
./node_modules/.bin/tsc --noEmit -p . --incremental --tsBuildInfoFile "$S/tsinfo/terreno.tsbuildinfo" | cut -c1-${ANCHO:-220} | head -${1:-60}
