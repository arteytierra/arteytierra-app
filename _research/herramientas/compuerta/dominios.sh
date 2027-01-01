# uso: dominios.sh <id viejo app> <id viejo web> ; espera hasta 9 min a que cambien y esten Ready
cd /c/Users/Usuario
ver(){ npx vercel@latest inspect "$1" 2>&1; }
for i in $(seq 1 18); do
 A=$(ver https://app.acequia.app); W=$(ver https://arteytierra.org)
 IA=$(echo "$A"|grep -o 'dpl_[A-Za-z0-9]*'|head -1); IW=$(echo "$W"|grep -o 'dpl_[A-Za-z0-9]*'|head -1)
 if [ -n "$IA" ] && [ -n "$IW" ] && [ "$IA" != "$1" ] && [ "$IW" != "$2" ]; then echo "$A"|grep -E "id|status|created"; echo "$W"|grep -E "id|status|created"; exit 0; fi
 sleep 25; done
echo "NO CAMBIO: app=$IA web=$IW"; exit 1
