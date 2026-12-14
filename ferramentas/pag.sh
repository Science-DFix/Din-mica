# pag.sh largura "capN-id" ... -> j.png com a página real
D='C:\Users\diego\AppData\Local\Temp\aula_shot';T=/mnt/c/Users/diego/AppData/Local/Temp/aula_shot;S=/mnt/c/Users/diego/Aula_dinamica/ferramentas/saida; mkdir -p $S;w=$1;shift;a="";n=0
for i in "$@";do timeout 60 "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --hide-scrollbars --user-data-dir="$D\\prof2" --timeout=5000 --window-size=$w,1120 --screenshot="$D\\g.png" "file:///C:/Users/diego/Aula_dinamica/index.html#$i" 2>/dev/null >&2; ffmpeg -v error -y -i $T/g.png -vf "crop=iw*.56:840:0:280,scale=620:-1" $S/g$n.png;a="$a -i $S/g$n.png";n=$((n+1));done
ffmpeg -v error -y $a -filter_complex "xstack=inputs=$n:layout=$(python3 -c "
n=$n
print('|'.join(('+'.join(['w0']*(i%3)) or '0')+'_'+('+'.join(['h0']*(i//3)) or '0') for i in range(n)))"):fill=black" $S/j.png
