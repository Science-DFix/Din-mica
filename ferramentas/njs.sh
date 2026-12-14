# roda um .js no Chrome e imprime o console
T=/mnt/c/Users/diego/AppData/Local/Temp/aula_shot; mkdir -p $T; D='C:\Users\diego\AppData\Local\Temp\aula_shot'
(echo '<script>onerror=(m,u,l)=>console.log("ERRO",m,l);const LG=[];{const c=console.log;console.log=(...a)=>LG.push(a.map(x=>typeof x=="string"?x:JSON.stringify(x)).join(" "))}</script><script>';cat $1;echo '</script><script>document.title="";document.body.innerHTML="<pre>@@\n"+LG.join("\n")+"\n@@</pre>"</script>')>$T/j.html
sed -i 's/^<script>onerror/<body><script>onerror/' $T/j.html
timeout 60 "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --user-data-dir="$D\\prof3" --timeout=20000 --dump-dom "file:///C:/Users/diego/AppData/Local/Temp/aula_shot/j.html" 2>/dev/null | sed -n '/<pre>@@/,/^@@/p'
