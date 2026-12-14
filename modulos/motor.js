// Motor comum: cada capítulo registra experimentos em CAP[n].exps (ver cap01.js)
const CAP={
1:{t:'Introdução',s:'Satyamurty, cap. 1'},
2:{t:'Leis básicas de conservação',s:'Satyamurty, cap. 2',plan:['Derivada total: termômetro parado e balão à deriva','Equação do movimento e número de Rossby','Aproximação geostrófica e hidrostática','Continuidade: convergência em baixos níveis faz o ar subir','Temperatura potencial e a parcela que sobe','Estabilidade estática e oscilação da parcela']},
3:{t:'Aplicações elementares',s:'Satyamurty, cap. 3',plan:['Vento geostrófico','Escoamento inercial e ciclostrófico','Vento gradiente em altas e baixas','Trajetória e linha de corrente','Vento térmico e o jato','Advecção de temperatura','Tendência da pressão em superfície']},
4:{t:'Circulação e vorticidade',s:'Satyamurty, cap. 4',plan:['Teorema da circulação e brisa marítima','Vorticidade de cisalhamento e de curvatura','Escoamento sobre os Andes','Inclinação de vórtices','Termo solenoidal']},
5:{t:'Camada limite planetária',s:'Satyamurty, cap. 5',plan:['Média de Reynolds','Camada de mistura','Espiral de Ekman','Bombeamento de Ekman e decaimento do vórtice']},
6:{t:'Análise quase-geostrófica',s:'Satyamurty, cap. 6',plan:['Advecção de vorticidade em cavados e cristas','Tendência do geopotencial','Equação ômega','Vetor Q']},
7:{t:'Oscilações e ondas',s:'Satyamurty, cap. 7',plan:['Série de Fourier','Dispersão e velocidade de grupo','Ondas sonoras','Ondas de gravidade em água rasa','Ondas internas','Ajuste geostrófico','Ondas de Rossby']},
8:{t:'Instabilidade baroclínica',s:'só em Holton',plan:['Modelo de duas camadas','Curva de estabilidade','Energia da onda baroclínica']},
9:{t:'Circulações de mesoescala',s:'Frentes: Satyamurty, cap. 8',plan:['Frente como descontinuidade','Frontogênese','Ondas de montanha','Convecção e tempestades','Furacões']},
10:{t:'Circulação geral',s:'só em Holton',plan:['Célula de Hadley','Balanço de momento angular','Ciclo de energia de Lorenz']},
11:{t:'Dinâmica tropical',s:'só em Holton',plan:['Ondas equatoriais','Aquecimento e resposta do tipo Gill']},
12:{t:'Atmosfera média',s:'só em Holton',plan:['Ondas planetárias que se propagam na vertical','Aquecimento súbito estratosférico','Oscilação quase bienal']},
13:{t:'Modelagem numérica',s:'só em Holton',plan:['Diferenças finitas e condição CFL','Equação da vorticidade barotrópica','Previsibilidade e caos']}};
const $=i=>document.getElementById(i),fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,c_=(k,x)=>`<span class="${k}">${x}</span>`,eq=x=>`<div class="eq">${x}</div>`;
const nf=(x,d=1)=>(Math.abs(x)<.5*10**-d?0:x).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d}).replace('-','−');
const sup=e=>String(e).replace('-','⁻').replace(/\d/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
const sci=(x,d=1)=>{if(!x||Math.abs(x)<1e-30)return'0';let e=Math.floor(Math.log10(Math.abs(x)));if(+(Math.abs(x)/10**e).toFixed(d)>=10)e++;return e>=-1&&e<=3?nf(x,Math.max(0,d+1-e)):nf(x/10**e,d)+'×10'+sup(e)};
const dist=m=>{const a=Math.abs(m);return a<1e-3?nf(m*1e3,3)+' mm':a<.01?nf(m*1e3,1)+' mm':a<1?nf(m*100,1)+' cm':a<1e3?nf(m,a<10?1:0)+' m':nf(m/1e3,a<1e4?1:0)+' km'};
const tempo=s=>s<1?nf(s,2)+' s':s<120?nf(s,1)+' s':s<7200?nf(s/60,0)+' min':s<172800?nf(s/3600,1)+' h':s<3.2e7?nf(s/86400,0)+' dias':nf(s/3.156e7,s<3e8?1:0)+' anos';
const lat=v=>Math.abs(v)+'°'+(v<0?'S':v>0?'N':''),rad=x=>x*Math.PI/180,OM=7.292e-5;
// desenho
// K: cores sobre fundo escuro; KD: as mesmas, escuras, sobre o relevo claro
const K={ink:'#f2f8ff',z:'#ff7d69',f:'#74b8ff',d:'#54e6bd',h:'#ffc05a'},KD={ink:'#0d2233',z:'#c21f12',f:'#1450b4',d:'#005f51',h:'#7a4200'};
const calmo=matchMedia('(prefers-reduced-motion:reduce)');
const escura=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return v[0]*.3+v[1]*.59+v[2]*.11<125};
// foco: termo da equação em destaque. Na cena, só a cor dele fica viva. Se a cor não aparece na cena, nada escurece.
const FO={c:null,vivo:true,n:0,dentro:0},CLA={};for(const k of'zfdh')CLA[K[k]]=CLA[KD[k]]=k;
const foca=c=>CLA[String(c).slice(0,7)]===FO.c,pul=()=>calmo.matches?1.4:1.45+.35*Math.sin(T*5);
const D=g=>{const o=D0(g);if(FO.c)for(const[m,i]of[['line',1],['poly',1],['disc',3],['arrow',4],['tag',3]]){const f=o[m];o[m]=(...a)=>{if(FO.dentro)return f.apply(o,a);const on=foca(a[i]??K.ink),q=g.globalAlpha;if(on){FO.n++;if(m=='line')a[2]=(a[2]??2)*pul();if(m=='arrow')a[5]=(a[5]??4)*pul()}else if(FO.vivo)g.globalAlpha=q*(m=='tag'?.6:.3);FO.dentro=1;f.apply(o,a);FO.dentro=0;g.globalAlpha=q}}return o};
const D0=g=>({
 line(p,c=K.ink,w=2,dash=[]){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash);g.lineJoin='round';g.stroke();g.setLineDash([])},
 poly(p,c){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=c;g.fill()},
 disc(x,y,r,c){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()},
 arrow(x,y,a,b,c,w=4){const L=Math.hypot(a-x,b-y);if(L<2)return;const t=Math.atan2(b-y,a-x),s=Math.min(6+w*2.2,L);this.line([[x,y],[a-s*.7*Math.cos(t),b-s*.7*Math.sin(t)]],c,w);this.poly([[a,b],[a-s*Math.cos(t-.45),b-s*Math.sin(t-.45)],[a-s*Math.cos(t+.45),b-s*Math.sin(t+.45)]],c)},
 tag(s,x,y,c=K.ink,al='left',px=15){g.font=`600 ${px}px "Segoe UI",system-ui,sans-serif`;const w=g.measureText(s).width,W=g.canvas.clientWidth;let l=al=='left'?x:al=='right'?x-w:x-w/2;l=Math.max(6,Math.min(W-w-6,l));g.textAlign='left';g.lineJoin='round';g.lineWidth=4;g.strokeStyle=escura(c)?'#ffffffe0':'#08123ae0';g.strokeText(s,l,y);g.fillStyle=c;g.fillText(s,l,y)}});
let ULT=null,at=null,ult=0,T=0,play=false;
function painel(x){return`<section><h2>${x.t}</h2><p>${x.lead}</p><p class="ref">${x.ref}</p></section>
<div class="lab"><div class="sky"><canvas id="cv" role="img" aria-label="${x.alt}"></canvas><p class="say" id="say" aria-live="polite"></p></div><div class="side">${eq(x.eq)}${x.tm?'<div class="termo" id="termo" aria-live="polite"></div>':''}<div class="num" id="num"></div>
${x.ctl.map(c=>`<label class="${c.c||''}" id="l-${c.k}" for="i-${c.k}">${c.l}<output id="o-${c.k}"></output><input type="range" id="i-${c.k}" min="${c.a}" max="${c.b}" step="${c.st}"></label>`).join('')}
<div class="row">${x.play?`<button id="play"></button>`:''}${x.pre.map((p,i)=>`<button class="pre" data-i="${i}">${p[0]}</button>`).join('')}</div></div></div>
${x.igual?`<section class="band two"><div><h3>O que é igual na atmosfera</h3><p>${x.igual}</p></div><div><h3>Onde a comparação falha</h3><p>${x.falha}</p></div></section>${x.casa?`<section><h3>Para fazer de verdade</h3><p>${x.casa}</p></section>`:''}`:`<section class="band"><h3>Preveja antes de mexer</h3>${x.ask.map(a=>`<details><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join('')}</section>
<section class="two"><div><h3>De onde vem a equação</h3>${x.math}</div><div><h3>O que este modelo simplifica</h3>${x.lim}</div></section>`}`}
function pinta(dt=0){const x=at,cv=$('cv');if(!x||!cv)return;const g=cv.getContext('2d'),W=cv.clientWidth,H=cv.clientHeight,r=Math.min(devicePixelRatio||1,2);if(!W)return;
 if(cv.width!=Math.round(W*r)||cv.height!=Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,W,H);
 const y0=$('say').offsetHeight+26;FO.vivo=FO.n>0||FO.novo;FO.novo=false;FO.n=0;x.draw(D(g),W,H,x.s,T,y0,g);const t=x.tm?.[tsel];if(t?.dois&&ULT)t.dois(D0(g),ULT,x.s,W,H,y0,g,x)}
function ui(){const x=at,s=x.s;for(const c of x.ctl){$('i-'+c.k).value=s[c.k];$('o-'+c.k).textContent=c.f(s[c.k])}
 $('num').innerHTML=x.num(s).map(r=>`<span class="${r[2]||''}">${r[0]}</span><b class="${r[2]||''}">${r[1]}</b>`).join('');$('say').textContent=x.say(s);
 if(x.play)$('play').textContent=play?'Pausar':x.play.l;cartao();
 document.querySelectorAll('.pre').forEach((b,i)=>b.setAttribute('aria-pressed',Object.entries(x.pre[i][1]).every(([k,v])=>x.play?.k==k||Math.abs(s[k]-v)<1e-6)));pinta()}
// tela cheia: botão no canto da cena. Onde o navegador recusa a tela cheia de verdade, o experimento ocupa a janela
function telaCheia(){const l=document.querySelector('.lab'),k=l.querySelector('.sky'),c=k.querySelector('canvas');
 k.insertAdjacentHTML('beforeend','<button class="esc" aria-pressed="false" title="Esconder ou mostrar os controles" aria-label="Esconder os controles"><svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg></button><button class="max" title="Tela cheia" aria-label="Tela cheia"><svg viewBox="0 0 24 24"><path class="a" d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/><path class="b" d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/></svg></button>');
 const m=k.querySelector('.max'),e=k.querySelector('.esc'),v=x=>{l.classList.toggle('cheia',x);m.title=x?'Sair da tela cheia':'Tela cheia';m.setAttribute('aria-label',m.title);if(!x){l.classList.remove('so');e.setAttribute('aria-pressed',false)}};
 m.onclick=()=>{const x=!l.classList.contains('cheia');v(x);if(x)l.requestFullscreen?.().catch(()=>{});else if(document.fullscreenElement)document.exitFullscreen()};
 e.onclick=()=>e.setAttribute('aria-pressed',l.classList.toggle('so'));
 l.onfullscreenchange=()=>{if(!document.fullscreenElement)v(false)};document.onkeydown=q=>{if(q.key=='Escape'&&l.classList.contains('cheia')&&!document.fullscreenElement)v(false)};
 new ResizeObserver(()=>{const W=c.clientWidth,H=c.clientHeight;for(const[n,x]of[['gx',W/2],['gy',H*.55],['gr',Math.max(W,H)*.75]])k.style.setProperty('--'+n,x+'px')}).observe(c)}
// termos clicáveis: x.tm=[{n:nome,c:cor,k:controle,t:texto,v:s=>valor,dois,tres}], ligados aos <span data-t> da equação
let tsel=-1,varre=null;
function cartao(){const x=at,c=$('termo');if(!c)return;const t=x.tm[tsel];if(!t){if(c.dataset.i!='-1'){c.dataset.i=-1;c.innerHTML='<p>Clique em um trecho da equação para vê-lo na cena.</p>'}return}
 if(c.dataset.i!=tsel){c.dataset.i=tsel;c.innerHTML=`<p><b class="${t.c||''}">${t.n}<span id="tv"></span></b></p><p>${t.t}</p>${t.k&&!calmo.matches?'<button id="tr">Variar de novo</button>':''}`;if($('tr'))$('tr').onclick=varia}
 const q=x.ctl.find(e=>e.k==t.k),v=t.v?t.v(x.s):q?q.f(x.s[q.k]):'';$('tv').textContent=v?' = '+v:''}
function para(volta=true){if(varre&&volta)at.s[varre.k]=varre.v;varre=null}
function varia(){const x=at,t=x.tm[tsel];para();if(!t?.k||calmo.matches)return;const c=x.ctl.find(e=>e.k==t.k);if(!c||c.st==2)return;if(x.play?.k==c.k)play=false;const v=x.s[c.k],am=(c.b-c.a)*(t.am||.18);varre={k:c.k,v,c,t:0,m:Math.max(c.a+am,Math.min(c.b-am,v)),am}}
function escolhe(i){para();tsel=i==tsel?-1:i;const t=at.tm?.[tsel];FO.c=t?.c||null;FO.campo=!!t?.campo;FO.novo=true;
 document.querySelectorAll('[data-t]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.t==tsel));for(const c of at.ctl)$('l-'+c.k).classList.toggle('vivo',t?.k==c.k);varia();ui()}
function monta(x){at=x;play=false;tsel=-1;varre=null;FO.c=null;ULT=null;
 document.querySelectorAll('[data-t]').forEach(e=>{e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-pressed',false);e.title=x.tm[e.dataset.t].n.replace(/<[^>]*>/g,'');e.onclick=()=>escolhe(+e.dataset.t);e.onkeydown=v=>{if(v.key=='Enter'||v.key==' '){v.preventDefault();e.onclick()}}});x.s??={...x.pre[0][1]};T=0;
 for(const c of x.ctl)$('i-'+c.k).oninput=e=>{para();x.s[c.k]=+e.target.value;if(x.play?.k==c.k)play=false;ui()};
 document.querySelectorAll('.pre').forEach((b,i)=>b.onclick=()=>{para();Object.assign(x.s,x.pre[i][1]);play=false;T=0;ui()});
 if(x.play)$('play').onclick=()=>{const p=x.play;if(!play&&x.s[p.k]>=p.b-1e-9)x.s[p.k]=p.a;play=!play;ui()};
 telaCheia();ro.disconnect();ro.observe($('cv'));ui()}
const ro=new ResizeObserver(()=>pinta());
function passo(dt){const q=varre,c=q.c;q.t+=dt/6;if(q.t>=1){para();ui();return}const a=Math.min(1,q.t*8,(1-q.t)*8),z=q.m+q.am*Math.sin(2*Math.PI*q.t),v=q.v+(z-q.v)*a;at.s[q.k]=+(Math.round((v-c.a)/c.st)*c.st+c.a).toFixed(6);ui()}
function laco(now){const dt=Math.min(.05,(now-ult)/1e3||0);ult=now;if(at){if(varre)passo(dt);if(play){const p=at.play;at.s[p.k]=Math.min(p.b,at.s[p.k]+(p.b-p.a)*dt/p.d);if(at.s[p.k]>=p.b)play=false;ui()}if(!calmo.matches){T+=dt;pinta()}}requestAnimationFrame(laco)}
function rota(){const m=/^#cap(\d+)(?:-([a-z]+))?(-dia)?$/.exec(location.hash)||[0,'1'],n=CAP[m[1]]?m[1]:'1',c=CAP[n];at=null;
 $('caps').innerHTML=Object.entries(CAP).map(([k,v])=>`<a href="#cap${k}" class="${v.exps?'':'plan'}" ${k==n?'aria-current="page"':''}>Capítulo ${k}</a>`).join('');
 let h='';const x0=c.exps&&(c.exps.find(e=>e.id==m[2])||c.exps[0]),x=m[3]&&x0?.dia||x0;
 if(x)h=`<nav class="tabs sub" aria-label="Experimentos">${c.exps.map(e=>`<a href="#cap${n}-${e.id}" ${e==x0?'aria-current="page"':''}>${e.n}</a>`).join('')}</nav>`+(x0.dia?`<nav class="modo" aria-label="Versão do experimento"><a href="#cap${n}-${x0.id}" ${x==x0?'aria-current="true"':''}>Na atmosfera</a><a href="#cap${n}-${x0.id}-dia" ${x!=x0?'aria-current="true"':''}>No dia a dia</a></nav>`:'')+(x.frame?`<iframe src="${x.frame}" title="${x.n}" allow="fullscreen"></iframe>`:painel(x));
 else{h=`<section><h2>${c.t}</h2><p class="ref">Holton, cap. ${n}. ${c.s}.</p></section>`;h+=`<section><h3>Experimentos previstos</h3><ul>${c.plan.map(p=>`<li>${p}</li>`).join('')}</ul></section>`}
 $('main').innerHTML=h;if(x&&!x.frame)monta(x);for(const a of document.querySelectorAll('[aria-current]')){const p=a.parentElement;p.scrollLeft=a.offsetLeft-p.offsetLeft-p.clientWidth/2+a.offsetWidth/2}}
function iniciar(){addEventListener('hashchange',rota);rota();requestAnimationFrame(laco)}
