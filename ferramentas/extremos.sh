# uso: bash extremos.sh <capitulo>  -> leva todos os controles aos extremos; o certo é "ruins 0"
python3 "$(dirname "$0")/teste.py" $1
D='C:\Users\diego\AppData\Local\Temp\aula_shot'
timeout 260 "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --allow-file-access-from-files --enable-logging=stderr --user-data-dir="$D\\prof2" --timeout=240000 --dump-dom "file:///C:/Users/diego/AppData/Local/Temp/aula_shot/test.html" 2>&1 | grep -a CONSOLE | cut -c1-260 | head
