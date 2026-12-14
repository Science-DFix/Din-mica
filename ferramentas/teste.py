# uso: teste.py <capitulo>  -> gera test.html (extremos) e all.html (capturas)
import sys,re
c=sys.argv[1];A='/mnt/c/Users/diego/Aula_dinamica/';T='/mnt/c/Users/diego/AppData/Local/Temp/aula_shot/'
import os; os.makedirs(T,exist_ok=True)
ids=re.findall(r"^\{id:'([a-z]+)'",open(f'{A}modulos/cap{int(c):02d}.js',encoding='utf8').read(),re.M)
h=open(A+'index.html',encoding='utf8').read().replace('<head>','<head><script>onerror=(m,u,l)=>console.log(m,u,l)</script><base href="file:///C:/Users/diego/Aula_dinamica/">')
t='''<script>onerror=(m,u,l)=>console.log('ERRO '+m+' '+u+' '+l);let nn=0,bad=0;const ov=[];const chk=(x,r)=>{pinta(.02);nn++;const t=$('num').textContent+$('say').textContent+($('termo')?.textContent||'');if(/NaN|undefined|Infinity|∞/.test(t)){bad++;console.log('RUIM '+x.id+' '+r+' '+t)}};
for(const x of CAP[%s].exps.filter(x=>!x.frame).flatMap(x=>x.dia?[x,x.dia]:[x])){$('main').innerHTML=painel(x);monta(x);x.pre.forEach((p,i)=>{document.querySelectorAll('.pre')[i].click();chk(x,p[0])});
const s0=JSON.stringify(x.s);(x.tm||[]).forEach((t,i)=>{if(t.k&&!x.ctl.find(c=>c.k==t.k)){bad++;console.log('RUIM controle inexistente '+x.id+' '+t.n+' '+t.k)}if(!document.querySelector('[data-t="'+i+'"]')){bad++;console.log('RUIM termo fora da equação '+x.id+' '+t.n)}escolhe(i);if($('termo').textContent.length<20){bad++;console.log('RUIM cartão vazio '+x.id+i)}for(let k=0;k<12&&varre;k++){passo(.6);chk(x,'termo '+i)}escolhe(i)});if(tsel>=0||FO.c||JSON.stringify(x.s)!=s0){bad++;console.log('RUIM termo não devolveu o valor '+x.id)}for(const c of x.ctl)for(const v of(c.st==2?[c.a,c.b]:[c.a,c.a+Math.round((c.b-c.a)/2/c.st)*c.st,c.b])){const o=x.s[c.k];$('i-'+c.k).oninput({target:{value:v}});chk(x,c.k+v);for(const e of x.ctl)for(const w of[e.a,e.b]){const q=x.s[e.k];x.s[e.k]=w;ui();chk(x,c.k+v+e.k+w);x.s[e.k]=q}x.s[c.k]=o;ui()}}console.log('TESTES '+nn+' ruins '+bad)</script></body>'''%c
open(T+'test.html','w',encoding='utf8').write(h.replace('</body>',t))
u='file:///C:/Users/diego/Aula_dinamica/index.html'
F=lambda i,w:f'<iframe src="{u}#cap{c}-{i}" style="border:0;width:{w}px;height:980px;color-scheme:light"></iframe>'
open(T+'all.html','w').write('<body style="margin:0;display:flex;flex-wrap:wrap;gap:8px;background:#000">'+''.join(F(i,1000) for i in ids)+F(ids[0],375)+F(ids[4],375))
