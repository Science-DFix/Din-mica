# uso: ver.sh <cap> "id:preset[:largura[:termo]]" ... (id terminado em -dia = cena do cotidiano; termo = trecho da equação, a partir de 0) -> c.png (só as cenas), com placa de vídeo
S=/mnt/c/Users/diego/Aula_dinamica/ferramentas/saida; mkdir -p $S; T=/mnt/c/Users/diego/AppData/Local/Temp/aula_shot; mkdir -p $T; D='C:\Users\diego\AppData\Local\Temp\aula_shot'
python3 - "$@" <<'P'
import sys
T='/mnt/c/Users/diego/AppData/Local/Temp/aula_shot/';A='/mnt/c/Users/diego/Aula_dinamica/'
h=open(A+'index.html',encoding='utf8').read().replace('<head>','<head><base href="file:///C:/Users/diego/Aula_dinamica/"><style>.side{display:none}.lab{display:block!important}#r{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start}#r canvas{position:static;width:auto;height:auto}</style>')
import json
L=[(lambda v:v+['','0','620','-1'][len(v):])(q.split(':')) for q in sys.argv[2:]]
js='''<script>onerror=(m,u,l)=>console.log('ERRO '+m+' '+u+' '+l);const IM=[];for(const[i,p,w,tm]of %s){try{const b=i.replace('-dia',''),x0=CAP[%s].exps.find(e=>e.id==b),x=b==i?x0:x0.dia;$('main').style.width=w+'px';$('main').innerHTML=painel(x);monta(x);document.querySelectorAll('.pre')[+p].click();if(+tm>=0){escolhe(+tm);varre=null}T=0;const t0=performance.now();for(let k=0;k<70;k++){T+=.035;pinta()}$('cv').getContext('2d').getImageData(0,0,1,1);const ms=(performance.now()-t0)/70;const c=$('cv'),o=document.createElement('canvas');o.width=c.clientWidth;o.height=c.clientHeight;const q=o.getContext('2d');q.fillStyle='#24509c';q.fillRect(0,0,o.width,o.height);q.drawImage(c,0,0,o.width,o.height);const s=$('say');q.fillStyle='#ffffffee';q.fillRect(16,14,o.width-32,s.offsetHeight);q.fillStyle='#071c2b';q.font='13px Segoe UI';q.fillText(i+' '+p+(+tm>=0?' ['+x.tm[tm].n.replace(/<[^>]*>/g,'')+$('tv').textContent+']':'')+' | '+s.textContent.slice(0,80),22,34);IM.push(o);console.log('OK '+i+' '+ms.toFixed(1)+' ms')}catch(e){console.log('ERRO '+i+' '+e.stack)}}at=null;document.body.innerHTML='<div id=r></div>';IM.forEach(o=>$('r').append(o))</script></body>'''%(json.dumps(L),sys.argv[1])
open(T+'v.html','w',encoding='utf8').write(h.replace('</body>',js))
P
timeout 100 "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --hide-scrollbars --enable-logging=stderr --user-data-dir="$D\\prof2" --timeout=60000 --window-size=1900,${ALT:-1700} --screenshot="$D\\v.png" "file:///C:/Users/diego/AppData/Local/Temp/aula_shot/v.html" 2>&1 | grep -a CONSOLE | grep -aoE '(OK |ERRO |GL_INV|GL_CONTEXT|WebGL:)[^"]*' | sort | uniq -c | head -30
cp $T/v.png $S/c.png
