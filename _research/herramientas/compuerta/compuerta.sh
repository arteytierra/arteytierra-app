#!/usr/bin/env bash
# La compuerta entera, en las tandas que aguantan cuatro nucleos.
R="/c/Arte y Tierra/0. Claude/.claude/worktrees/arranque-acequia-bb4563"; L="$1"; mkdir -p "$L"
cd "$R" && (npx turbo run typecheck --force > "$L/tc.log" 2>&1; echo "salida $?" >> "$L/tc.log") & 
(cd "$R" && npx turbo run lint --force > "$L/li.log" 2>&1; echo "salida $?" >> "$L/li.log") &
wait
(cd "$R/apps/terreno" && ./node_modules/.bin/vitest run --shard=1/2 --maxWorkers=2 --minWorkers=1 > "$L/t1.log" 2>&1; echo "salida $?" >> "$L/t1.log") &
(cd "$R/apps/terreno" && ./node_modules/.bin/vitest run --shard=2/2 --maxWorkers=2 --minWorkers=1 > "$L/t2.log" 2>&1; echo "salida $?" >> "$L/t2.log") &
wait
# La web va sola: una de sus pruebas lee todo el codigo y se corta a los 5 s si compite por el disco.
(cd "$R/apps/web" && ./node_modules/.bin/vitest run > "$L/tw.log" 2>&1; echo "salida $?" >> "$L/tw.log")
(cd "$R/apps/terreno" && ./node_modules/.bin/next build > "$L/bt.log" 2>&1; echo "salida $?" >> "$L/bt.log") &
(cd "$R/apps/web" && ./node_modules/.bin/next build > "$L/bw.log" 2>&1; echo "salida $?" >> "$L/bw.log") &
wait
grep -h "successful, " "$L/tc.log" "$L/li.log"
for f in t1 t2 tw; do grep -h "Test Files\|     Tests" "$L/$f.log" | sed 's/\x1b\[[0-9;]*m//g'; done
for f in tc li t1 t2 tw bt bw; do echo "$f: $(tail -c 40 "$L/$f.log" | tail -n 1)"; done
