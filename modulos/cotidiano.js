// Versão "No dia a dia" dos experimentos. C = cenas; L(cap, id, cena, o que é igual, onde falha) liga a cena ao experimento.
{
const G=9.80665,PI=Math.PI,n0=x=>nf(x,0),n1=x=>nf(x,1),n2=x=>nf(x,2),lim=(x,a,b)=>Math.max(a,Math.min(b,x)),pot=v=>10**v,hexa=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const AG='#4aa3e0',VI='#dff1ff',MA='#9a6a3c',CI='#8794b5',VE='#4f9d5d',cam=(az,el,d,z)=>({cam:{az,el,d,z}}),seq=(n,f)=>[...Array(n+1)].map((_,i)=>f(i/n));
const gente=(o,x,y,z,h,c=K.h)=>{o.cano([x,y,z],[x,y,z+h*.78],h*.16,h*.12,c,1,20);o.bola([x,y,z+h*.86],h*.14,'#f2c9a0',.2)};
const tubo=(o,a,b,y,z,q,c,al=1)=>o.folha(18,2,(u,v)=>[a+(b-a)*v,y+q*Math.cos(u*2*PI),z+q*Math.sin(u*2*PI)],c,al);
// fase acumulada: permite mudar a rotação sem salto
const fase=(x,T,w)=>{x.fa=(x.fa||0)+w*Math.max(0,Math.min(.05,T-(x.Ta??T)));x.Ta=T;return x.fa};
const C={
ralo:{t:'A pia gira por causa da Terra?',alt:'Pia que esvazia em espiral, com um arco que mostra quanto a Terra girou',
 lead:'Dizem que a água da pia gira para um lado no Brasil e para o outro na Europa. Veja quanto o chão gira enquanto a pia esvazia.',
 eq:m=>`ângulo = Ω |sen ${m('lat','f','φ')}| ${m('t','h','t')}`,
 ctl:[{k:'t',l:'Tempo para esvaziar',c:'h',a:1,b:5,st:.05,f:v=>tempo(pot(v))},{k:'lat',l:'Latitude',c:'f',a:-90,b:90,st:1,f:lat}],
 pre:[['Pia, 30 segundos',{t:1.5,lat:-23}],['Banheira, 10 minutos',{t:2.8,lat:-23}],['Tanque, 24 horas',{t:4.95,lat:-42}]],
 ang:s=>pot(s.t)/86164*360*Math.abs(Math.sin(rad(s.lat))),
 num(s){const a=this.ang(s);return[['Giro do chão nesse tempo',nf(a,a<1?2:a<10?1:0)+'°','h'],['Sentido desse giro, visto de cima',s.lat?s.lat<0?'horário':'anti-horário':'nenhum']]},
 say(s){const a=this.ang(s);return a<1?'O chão quase não girou. Quem decide o sentido é o jeito como a água já se mexia e o formato da pia.':a<20?'O giro da Terra já existe, mas qualquer agitação da água ainda é maior.':'Com tempo de sobra e água bem parada, o giro da Terra consegue aparecer.'},
 draw(d,W,H,s,T,y0,g){const a=rad(this.ang(s)),q=s.lat<0?-1:1,fu=r=>.5-.42*Math.exp(-r*r*14)-.04*(1-r*r);
  const R=cena3(g,W,H,T,y0,{...cam(.3,.75,6.2,.1),cena:o=>{o.cano([0,0,0],[0,0,.62],.9,1.5,'#eef3f8',1,56,2);o.cano([0,0,.62],[0,0,.62],1.5,1.64,'#ffffff',1,56);o.folha(48,20,(u,v)=>{const t=u*2*PI,r=1.36*v+.02;return[r*Math.cos(t),r*Math.sin(t),fu(r/1.36)]},AG,.9);
   for(let j=0;j<5;j++){const p=seq(40,u=>{const r=1.25*(1-u)+.08,t=j*2*PI/5-T*.9-5*(1-r);return[r*Math.cos(t),r*Math.sin(t),fu(r/1.36)+.03]});o.linha(p,'#ffffff',.016,.75)}
   const n=Math.max(2,Math.ceil(Math.min(a,2*PI)*12));o.folha(n,1,(u,v)=>{const t=PI/2+q*Math.min(a,2*PI)*u,r=1.72+.2*v;return[r*Math.cos(t),r*Math.sin(t),.62]},K.h);o.linha(o.anel([0,0,.62],1.92),'#dcf0ff',.008,.7)}});if(!R)return;
  rot3(d,R,'giro da Terra enquanto esvazia',[0,-1.9,.62],K.h,'center',0,26,15)},
 casa:'Esvazie a mesma pia várias vezes, mexendo antes a água para um lado e para o outro. O redemoinho obedece à mão, não ao hemisfério. Em 1962, Ascher Shapiro só viu o efeito da Terra num tanque de quase 2 metros, depois de 24 horas de repouso.'},

canudo:{t:'O canudo não puxa: a pressão empurra',alt:'Copo com canudo e coluna de líquido que sobe',
 lead:'Ao sugar, você só diminui a pressão dentro do canudo. Quem levanta o suco é o ar da sala, que aperta mais do lado de fora.',
 eq:m=>`h = ${fr(m('p','z','δp'),`${m('r','h','ρ')} g`)}`,
 ctl:[{k:'p',l:'Queda de pressão na boca δp',c:'z',a:0,b:4,st:.05,f:v=>n2(v)+' kPa'},{k:'r',l:'Densidade do líquido ρ',c:'h',a:700,b:1400,st:10,f:v=>n0(v)+' kg/m³'}],
 pre:[['Água',{p:1.5,r:1000}],['Calda de açúcar',{p:1.5,r:1300}],['Sucção forte',{p:3,r:1000}]],
 num:s=>[['O líquido sobe',n0(s.p*1e3/s.r/G*100)+' cm','d'],['Queda em relação ao ar da sala',n1(s.p/101.3*100)+'%']],
 say:s=>s.p<.02?'Pressão igual dentro e fora: o líquido fica no nível do copo.':`Tirando ${n1(s.p/101.3*100)}% da pressão do ar, o líquido sobe ${n0(s.p*1e3/s.r/G*100)} cm.`,
 draw(d,W,H,s,T,y0,g){const h=s.p*1e3/s.r/G,z=.55+h*4.1;
  const R=cena3(g,W,H,T,y0,{...cam(.3,.22,5.9,1.2),cena:o=>{o.cano([0,0,0],[0,0,.55],.62,.66,'#ef8b3c',1,40);o.cano([0,0,.55],[0,0,.55],.001,.66,'#ffab5e',1,40);o.cano([0,0,0],[0,0,.8],.68,.74,VI,.22,40);if(h>0){o.cano([0,0,.55],[0,0,Math.min(z,2.45)],.1,.1,'#ef8b3c',1,20)}o.cano([0,0,.1],[0,0,2.5],.125,.125,VI,.3,20)},
   frente:o=>{for(const x of[-.42,.42])o.seta([x,-.2,1.5],[x,-.2,.6],K.z,.05);if(h>0)o.seta([0,0,z-.12],[0,0,z+.28],K.d,.05)}});if(!R)return;
  rot3(d,R,'o ar da sala empurra',[-.5,0,1.5],K.z,'right',0,-8);rot3(d,R,'pressão menor',[.15,0,2.45],K.f,'left',10,0);rot3(d,R,n0(h*100)+' cm',[.15,0,(z+.55)/2],K.d,'left',14,4,17)},
 casa:'Faça um furo no canudo acima do nível do suco e tente beber. O ar entra pelo furo, a diferença de pressão some e nada sobe.'},

mel:{t:'Mel e azeite escorrendo',alt:'Camada de líquido escorrendo numa tábua inclinada, com perfil de velocidade',
 lead:'Incline a tábua. A camada junto da madeira fica parada, e cada camada de cima escorrega sobre a de baixo.',
 eq:m=>`u = ${fr(`g sen ${m('a','f','α')} ${m('h','d','h')}²`,`2${m('v','z','ν')}`)}`,
 ctl:[{k:'v',l:'Viscosidade ν',c:'z',a:-4.1,b:-2,st:.02,f:v=>sci(pot(v))+' m²/s'},{k:'h',l:'Espessura da camada h',c:'d',a:.5,b:3,st:.1,f:v=>n1(v)+' mm'},{k:'a',l:'Inclinação α',c:'f',a:2,b:45,st:1,f:v=>v+'°'}],
 pre:[['Mel',{v:-2.3,h:3,a:30}],['Azeite',{v:-4.1,h:1,a:30}],['Mel em camada fina',{v:-2.3,h:1,a:30}]],
 u:s=>G*Math.sin(rad(s.a))*(s.h/1e3)**2/2/pot(s.v),
 num(s){const u=this.u(s);return[['Velocidade na superfície',u<.01?nf(u*1e3,2)+' mm/s':n1(u*100)+' cm/s','z'],['Tempo para descer 20 cm',tempo(.2/u)]]},
 say(s){return`A superfície leva ${tempo(.2/this.u(s))} para descer 20 cm. Junto da tábua, o líquido não sai do lugar.`},
 draw(d,W,H,s,T,y0,g){const A=rad(s.a),c=Math.cos(A),S=Math.sin(A),P=(x,y,n)=>[x*c+n*S,y,1.1-x*S+n*c],h=.18+s.h*.17,u=this.u(s),vis=.25+.22*lim(Math.log10(u*1e4)+1,0,5.5),cor=s.v<-3.4?'#b8c23a':'#e09a1c';
  const R=cena3(g,W,H,T,y0,{...cam(.35,.24,7,.75),cena:o=>{o.folha(1,1,(i,j)=>P(-2+4*i,-.9+1.8*j,0),MA);o.folha(1,2,(i,j)=>P(-2+4*i,-.9,-.16*j),'#6f4a27');o.folha(30,10,(i,j)=>P(-2+4*i,-.8+1.6*j,h),cor,.8);o.folha(30,4,(i,j)=>P(-2+4*i,-.8,h*j),cor,.85);const m=(T*vis*.5)%1;for(let i=0;i<5;i++){const x=-1.8+((i/5+m)%1)*3.5;o.bola(P(x,.2,h),.05,'#ffffff')}},
   frente:o=>{const x0=-.7;o.linha([P(x0,-.8,0),P(x0,-.8,h)],'#ffffff',.014);o.neon(seq(20,t=>P(x0+vis*(2*t-t*t),-.8,h*t)),K.z,.018);for(const t of[.25,.5,.75,1])o.seta(P(x0,-.8,h*t),P(x0+vis*(2*t-t*t),-.8,h*t),K.z,.022)}});if(!R)return;
  rot3(d,R,'parado na tábua',P(-.7,-.8,0),K.ink,'center',0,26,14);rot3(d,R,'mais rápido em cima',P(-.4,-.8,h),K.z,'left',0,-22,14)},
 casa:'Ponha uma gota de mel e uma de azeite numa tábua inclinada e cronometre. Repita com uma camada mais fina de mel: ela quase não anda.'},

carro:{t:'O carro na curva',alt:'Carro numa curva com as forças lateral do pneu e centrífuga aparente',
 lead:'Dentro do carro, algo parece jogar você para fora. Visto da calçada, é o pneu que empurra o carro para dentro da curva.',
 eq:m=>`aceleração = ${fr(`${m('V','z','V')}²`,m('R','f','R'))}`,
 ctl:[{k:'V',l:'Velocidade V',c:'z',a:10,b:130,st:2,f:v=>v+' km/h'},{k:'R',l:'Raio da curva R',c:'f',a:15,b:300,st:5,f:v=>v+' m'}],
 pre:[['Rotatória a 30 km/h',{V:30,R:25}],['Alça de acesso a 60 km/h',{V:60,R:80}],['A mesma alça a 100 km/h',{V:100,R:80}]],
 ac:s=>(s.V/3.6)**2/s.R,
 num(s){const a=this.ac(s);return[['Aceleração lateral',n1(a)+' m/s²','z'],['Comparada à gravidade',n0(a/G*100)+'%']]},
 say(s){const q=this.ac(s)/G;return q>.8?'O pneu no asfalto seco segura perto de 80% do peso. Aqui ele não dá conta: o carro escapa para fora.':q>.4?'Curva desconfortável. No asfalto molhado o carro já poderia escapar.':'O pneu segura o carro com folga.'},
 draw(d,W,H,s,T,y0,g){const q=this.ac(s)/G,r=.9+.9*(s.R-15)/285,a=fase(this,T,lim(s.V/60,.2,2)*.7/r),es=q>.8?.25+.2*((T*.6)%1):0,r2=r+es,C1=Math.cos(a),S1=Math.sin(a),p=[r2*C1,r2*S1,.14],L=.25+Math.min(1.1,q*.9),B=(x,y,z)=>[p[0]-1.5*y*S1+1.5*x*C1,p[1]+1.5*y*C1+1.5*x*S1,1.5*z];
  const R=cena3(g,W,H,T,y0,{...cam(0,.72,6.6,0),cena:o=>{o.terreno(()=>-.02,[.26,.47,.3],{n:2,b:-.2});o.folha(72,1,(u,v)=>{const t=u*2*PI,e=r-.2+.4*v;return[e*Math.cos(t),e*Math.sin(t),.005]},'#3d4450');o.linha(o.anel([0,0,.012],r),'#ffffff',.012,1,2);
   const cx=(a1,b1,c1,d1,z,h,c)=>{const v=[[a1,c1],[b1,c1],[b1,d1],[a1,d1]];for(let i=0;i<4;i++){const e=v[i],f=v[(i+1)%4];o.folha(1,1,(u,w)=>B(e[0]+(f[0]-e[0])*u,e[1]+(f[1]-e[1])*u,z+h*w),c)}o.folha(1,1,(u,w)=>B(a1+(b1-a1)*u,c1+(d1-c1)*w,z+h),c)};cx(-.13,.13,-.28,.28,.05,.14,'#f4f7fb');cx(-.11,.11,-.16,.12,.19,.1,'#2b3a55')},
   frente:o=>{o.seta(B(0,0,.32),B(-L,0,.32),K.z,.05);o.seta(B(0,0,.32),B(L,0,.32),K.f,.05)}});if(!R)return;
  d.tag('força do pneu',14,H-34,K.z);d.tag('centrífuga, só para quem está no carro',14,H-12,K.f)},
 casa:'Pendure um chaveiro no teto do carro, como passageiro. Na curva, o ângulo dele com a vertical mostra a aceleração: 45° seria igual à gravidade.'},

balde:{t:'Água num balde que gira',alt:'Balde girando com a superfície da água em forma de tigela',
 lead:'Gire um balde com água. A superfície vira uma tigela, porque a água se acomoda de frente para a soma da gravidade com a centrífuga.',
 eq:m=>`z = ${fr(`${m('n','z','ω')}² ${m('r','f','r')}²`,'2g')}`,
 ctl:[{k:'n',l:'Rotação ω',c:'z',a:0,b:110,st:1,f:v=>v+' voltas/min'},{k:'r',l:'Raio do balde r',c:'f',a:8,b:18,st:1,f:v=>v+' cm'}],
 pre:[['Giro moderado',{n:70,r:14}],['Parado',{n:0,r:14}],['Giro rápido',{n:110,r:14}]],
 h:s=>(s.n*PI/30)**2*(s.r/100)**2/2/G,
 num(s){return[['Borda mais alta que o centro',n1(this.h(s)*100)+' cm','d'],['Inclinação da água na borda',n0(Math.atan((s.n*PI/30)**2*s.r/100/G)*180/PI)+'°','h']]},
 say(s){return s.n?`A água da borda fica ${n1(this.h(s)*100)} cm acima do centro. Um prumo preso ao balde ficaria de frente para essa rampa.`:'Sem giro, a superfície é plana e o prumo aponta para baixo.'},
 draw(d,W,H,s,T,y0,g){const e=7.2,q=s.r/100*e,A=this.h(s)*e,z=r=>1.05+A*((r/q)**2-.5),a=fase(this,T,s.n*PI/30*.35),gi=(r,t)=>[r*Math.cos(t+a),r*Math.sin(t+a)];
  const R=cena3(g,W,H,T,y0,{...cam(.2,.36,6.6,.95),cena:o=>{o.folha(56,16,(u,v)=>[...gi(q*v+.001,u*2*PI),z(q*v)],AG,.92);o.cano([0,0,0],[0,0,0],.001,q,'#2d5f96',1,48);o.folha(48,10,(u,v)=>{const t=u*2*PI;return[q*Math.cos(t),q*Math.sin(t),z(q)*v]},AG,.45);o.cano([0,0,0],[0,0,2],q*1.02,q*1.06,VI,.16,48);o.linha(o.anel([0,0,2],q*1.06),'#ffffff',.018);o.linha(o.anel([0,0,0],q*1.02),'#ffffff',.018);for(let k=0;k<6;k++)o.linha([[...gi(q*1.03,k*PI/3),0],[...gi(q*1.06,k*PI/3),2]],'#ffffff',k?.008:.03,.7)},
   frente:o=>{o.neon(seq(30,u=>{const x=q*(2*u-1);return[x,0,z(Math.abs(x))]}),K.d,.018);const x=q*.8,w=(s.n*PI/30)**2*(s.r/100)*.8/G,p=[x,0,z(x)],k=.55;o.seta(p,[x,0,p[2]-k],K.f,.035);if(w>.03)o.seta(p,[x+k*w,0,p[2]],K.z,.035);o.seta(p,[x+k*w,0,p[2]-k],K.h,.045)}});if(!R)return;
  const y=y0+18;d.tag('gravidade',W-12,y,K.f,'right');d.tag('centrífuga',W-12,y+21,K.z,'right');d.tag('soma',W-12,y+42,K.h,'right')},
 casa:'Coloque um copo transparente com água no centro de uma mesa giratória de cozinha e gire com firmeza. Um pouco de corante ajuda a ver a tigela.'},

carrossel:{t:'Jogar bola num carrossel',alt:'A mesma bola vista do chão e vista de cima do carrossel',
 lead:'Você está no centro do carrossel e joga a bola para um amigo na borda. Para quem está no chão ela vai reta. Para vocês dois, ela faz uma curva.',
 eq:m=>`desvio = ${m('n','z','ω')} ${m('v','f','v')} ${m('t','h','t')}²`,
 ctl:[{k:'t',l:'Andamento do lance t',c:'h',a:0,b:1,st:.01,f:v=>n0(v*100)+'% do caminho'},{k:'n',l:'Giro visto de cima',c:'z',a:-15,b:15,st:1,f:v=>v?Math.abs(v)+' voltas/min, '+(v<0?'horário':'anti-horário'):'parado'},{k:'v',l:'Velocidade da bola v',c:'f',a:3,b:15,st:.5,f:v=>n1(v)+' m/s'}],play:{k:'t',a:0,b:1,d:4,l:'Jogar a bola'},
 pre:[['Giro horário, como no Hemisfério Sul',{t:1,n:-8,v:5}],['Giro anti-horário, como no Norte',{t:1,n:8,v:5}],['Bola rápida',{t:1,n:-8,v:15}]],
 dv:s=>Math.abs(s.n)*PI/30*9/s.v*s.t*s.t,
 num(s){return[['Tempo até a borda, a 3 m',n2(3/s.v)+' s'],['Desvio lateral agora',dist(this.dv(s)),'z']]},
 say(s){return s.n?`Sobre o carrossel, a bola se desvia para a ${s.n<0?'esquerda':'direita'}. Ninguém a empurrou: foi o chão que girou.`:'Com o carrossel parado, os dois veem a mesma reta.'},
 draw(d,W,H,s,T,y0,g){const q=1.12,w=s.n*PI/30,t=u=>u*3/s.v;
  const R=cena3(g,W,H,T,y0,{cam:{az:0,el:.9,d:5.9,z:0,bal:.4},cena:o=>{for(const[cx,m]of[[-1.28,0],[1.28,1]]){const a=m?0:w*t(s.t),z=m?w:0;o.cano([cx,0,-.2],[cx,0,0],q*.96,q,'#8a3f6b',1,64);o.folha(64,1,(u,v)=>{const e=u*2*PI;return[cx+q*v*Math.cos(e),q*v*Math.sin(e),0]},(u)=>Math.floor(u*16)%2?[.96,.85,.62]:[.86,.5,.5]);for(let i=0;i<8;i++){const e=i*PI/4+a+PI/2;o.cano([cx+q*.9*Math.cos(e),q*.9*Math.sin(e),0],[cx+q*.9*Math.cos(e),q*.9*Math.sin(e),.3],.015,.015,'#ffffff',1,8)}
    gente(o,cx,-.06,0,.3,'#3567b8');gente(o,cx+q*.82*Math.cos(PI/2+a),q*.82*Math.sin(PI/2+a),0,.3,VE);const P=seq(40,u=>{const r=q*s.t*u*.96,e=PI/2-z*t(s.t*u);return[cx+r*Math.cos(e),r*Math.sin(e),.1]});if(s.t>0)o.neon(P,KD.z,.024);o.ponto(P[40],.07,K.h)}}});if(!R)return;
  rot3(d,R,'visto do chão',[-1.28,q,0],K.ink,'center',0,-26);rot3(d,R,'visto do carrossel',[1.28,q,0],K.ink,'center',0,-26)},
 casa:'Prenda um disco de papel numa mesa giratória. Enquanto alguém gira, risque uma reta do centro para a borda, com a mão firme. No papel sai uma curva.'},

piscina:{t:'O ouvido dói no fundo da piscina',alt:'Mergulhador numa piscina, com setas de pressão que crescem com a profundidade',
 lead:'A cada metro que você desce, há mais água em cima. É o mesmo peso que faz a pressão do ar cair quando se sobe uma serra.',
 eq:m=>`p = p<sub>0</sub> + ${m('r','h','ρ')} g ${m('h','f','h')}`,
 ctl:[{k:'h',l:'Profundidade h',c:'f',a:0,b:20,st:.1,f:v=>n1(v)+' m'},{k:'r',l:'Densidade da água ρ',c:'h',a:1000,b:1240,st:5,f:v=>n0(v)+' kg/m³'}],
 pre:[['Piscina funda',{h:3,r:1000}],['Mergulho no mar, 10 m',{h:10,r:1025}],['Mar Morto, 10 m',{h:10,r:1240}]],
 p:s=>1013+s.r*G*s.h/100,
 num(s){return[['Pressão total',n0(this.p(s))+' hPa','z'],['Só da água',n0(this.p(s)-1013)+' hPa','h'],['Em pressões do ar ao nível do mar',n2(this.p(s)/1013)]]},
 say(s){return s.h<.05?'Na superfície, só o ar pesa sobre você.':`A ${n1(s.h)} m, a pressão é ${n2(this.p(s)/1013)} vezes a do ar lá em cima.`},
 draw(d,W,H,s,T,y0,g){const z=2.2-s.h*.1,L=.16+.2*this.p(s)/1013,b=[0,0,z];
  const R=cena3(g,W,H,T,y0,{...cam(.35,.2,7.2,1.15),cena:o=>{o.bola(b,.12,'#ffd08a');o.folha(30,14,(u,v)=>[-1.5+3*u,-.9+1.8*v,2.2+.03*Math.sin(u*14+T*1.6+v*6)],AG,.6);o.folha(1,16,(u,v)=>[-1.5+3*u,.9,2.2*v],(u,v)=>mix([.04,.14,.4],hexa(AG),v));o.folha(1,16,(u,v)=>[-1.5,-.9+1.8*u,2.2*v],(u,v)=>mix([.03,.1,.32],[.2,.5,.75],v));o.caixa(0,0,-.1,1.55,.95,.1,'#c8d6e6');for(let i=0;i<=4;i++)o.linha([[-1.5,.89,2.2-i*.5],[1.5,.89,2.2-i*.5]],'#ffffff',.008,.5)},
   frente:o=>{for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])o.seta([x*(.15+L),0,z+y*(.15+L)],[x*.14,0,z+y*.14],K.z,.045)}});if(!R)return;
  for(let i=0;i<=4;i++)rot3(d,R,i*5+' m',[1.5,.89,2.2-i*.5],K.f,'left',8,5,14);rot3(d,R,n0(this.p(s))+' hPa',[-.2-L,0,z],K.z,'right',-4,5)},
 casa:'Fure uma garrafa PET em três alturas e encha de água. O furo mais baixo lança o jato com mais força, porque há mais água em cima dele.'},

balao:{t:'Balão na geladeira',alt:'Dois balões, um à temperatura da sala e outro que encolhe ou cresce',
 lead:'Encha um balão, amarre e guarde no congelador. O ar é o mesmo, mas ocupa menos espaço.',
 eq:m=>`${fr('V','V<sub>0</sub>')} = ${fr(m('T','z','T'),'T<sub>0</sub>')}`,
 ctl:[{k:'T',l:'Temperatura T',c:'z',a:-190,b:80,st:1,f:v=>v+' °C'}],
 pre:[['Congelador, −18 °C',{T:-18}],['Carro ao sol, 60 °C',{T:60}],['Nitrogênio líquido',{T:-190}]],
 num:s=>[['Volume, em relação ao da sala',n0((s.T+273.15)/298.15*100)+'%','z'],['Diâmetro',n0(((s.T+273.15)/298.15)**(1/3)*100)+'%']],
 say:s=>{const v=(s.T+273.15)/298.15*100-100;return Math.abs(v)<.5?'Mesma temperatura, mesmo tamanho.':`O volume ${v<0?'diminui':'aumenta'} ${n0(Math.abs(v))}%. A quantidade de ar não mudou.`},
 draw(d,W,H,s,T,y0,g){const r=((s.T+273.15)/298.15)**(1/3),B=(o,x,q,c)=>{o.bola([x,0,1.25+.04*Math.sin(T+x)],.72*q,c,.6);const z=1.25-.72*q+.04*Math.sin(T+x);o.cano([x,0,z-.07],[x,0,z+.02],.06,.02,c,1,12);o.linha(seq(12,u=>[x+.05*Math.sin(u*7+T),0,z-.07-u*.6]),'#ffffff',.01)};
  const R=cena3(g,W,H,T,y0,{...cam(.1,.15,6.2,.95),cena:o=>{B(o,-1,1,'#f2a65a');B(o,1,r,hex(tons(lim(s.T/80,-1,1))));o.caixa(0,0,-.25,2.2,.8,.1,CI)},frente:o=>{const z=1.25+.04*Math.sin(T+1);o.linha(seq(48,u=>[1+.72*Math.cos(u*2*PI),0,z+.72*Math.sin(u*2*PI)]),'#ffffff',.012,.9,1)}});if(!R)return;
  rot3(d,R,'na sala, 25 °C',[-1,0,2.05],K.ink,'center',0,-6);rot3(d,R,s.T+' °C',[1,0,2.05],K.z,'center',0,-6,17)},
 casa:'Meça com um barbante a volta de um balão cheio. Deixe uma hora no congelador e meça de novo assim que tirar: o esperado é perto de 5% a menos.'},

corredor:{t:'Andar do quarto até a cozinha',alt:'Pessoa com termômetro andando num corredor de piso frio a quente',
 lead:'Seu termômetro sobe por dois motivos: porque a casa esquenta ou porque você anda para o lado quente.',
 eq:m=>`${fr('DT','Dt')} = ${m('q','h',fr('∂T','∂t'))} + ${m('v','z','v')} ${m('g','f',fr('∂T','∂x'))}`,
 ctl:[{k:'v',l:'Velocidade ao andar v',c:'z',a:-1.5,b:1.5,st:.1,f:v=>v?n1(Math.abs(v))+' m/s '+(v>0?'para a cozinha':'para o quarto'):'parado'},{k:'g',l:'Diferença de temperatura no caminho',c:'f',a:0,b:2,st:.1,f:v=>n1(v)+' °C por metro'},{k:'q',l:'A casa toda esquentando',c:'h',a:-2,b:2,st:.1,f:v=>(v>0?'+':'')+n1(v)+' °C/min'}],
 pre:[['Andando para a cozinha',{v:.5,g:1,q:0}],['Parado, forno aceso',{v:0,g:1,q:1}],['Voltando para o quarto',{v:-.5,g:1,q:0}]],
 num:s=>[['Por andar',n1(s.v*s.g*60)+' °C/min','z'],['Por a casa mudar',n1(s.q)+' °C/min','h'],['O termômetro muda',n1(s.v*s.g*60+s.q)+' °C/min']],
 say:s=>{const a=s.v*s.g*60;return Math.abs(a)<.01?s.q?'Parado, você só sente a casa mudar.':'Nada muda: nem você anda, nem a casa esquenta.':Math.abs(a)>Math.abs(s.q)?'Quase toda a mudança vem do seu caminho, não da casa.':'A casa muda mais depressa do que você troca de lugar.'},
 draw(d,W,H,s,T,y0,g){const u=lim(s.v*.45,-1,1),x=calmo.matches||!s.v?0:((T*u+1.7)%3.4+3.4)%3.4-1.7,t=x=>lim(x/2*s.g/2+s.q*.15,-1,1);
  const R=cena3(g,W,H,T,y0,{...cam(.15,.34,6.4,.45),cena:o=>{o.terreno(()=>0,(a)=>tons(t(a)),{n:40,m:2,Y:.9,b:-.15});o.caixa(0,.95,0,2.2,.04,1.1,'#dfe6f2',.35);o.caixa(1.75,.5,0,.25,.25,.5,'#e9edf4');o.cano([1.75,.5,.5],[1.75,.5,.52],.12,.14,'#ff5a3c');o.caixa(-1.6,.45,0,.45,.3,.22,'#7fa4df');gente(o,x,-.2,0,.85,'#3567b8')},
   frente:o=>{o.linha([[x+.28,-.3,.35],[x+.28,-.3,.95]],'#ffffff',.045);o.linha([[x+.28,-.3,.35],[x+.28,-.3,.6+.3*t(x)]],K.z,.03);o.ponto([x+.28,-.3,.35],.065,K.z);if(s.v)o.seta([x,-.2,1.05],[x+u*.8,-.2,1.05],K.z,.04)}});if(!R)return;
  rot3(d,R,'quarto',[-1.7,-.9,0],K.f,'center',0,24);rot3(d,R,'cozinha',[1.6,-.9,0],K.z,'center',0,24)},
 casa:'Ande pela casa com um termômetro digital, bem devagar, e depois fique parado num cômodo por dez minutos. São as duas partes da conta, uma de cada vez.'},

elevador:{t:'Balança dentro do elevador',alt:'Pessoa sobre balança num elevador, com setas do peso e do apoio',
 lead:'Suba numa balança dentro do elevador. Só na partida e na chegada o número muda. No resto da viagem, as forças se equilibram, mesmo em movimento.',
 eq:m=>`N = ${m('m','h','m')} (g + ${m('a','d','a')})`,
 ctl:[{k:'a',l:'Aceleração para cima a',c:'d',a:-9.8,b:5,st:.1,f:v=>n1(v)+' m/s²'},{k:'m',l:'Massa m',c:'h',a:20,b:120,st:1,f:v=>v+' kg'}],
 pre:[['Velocidade constante',{a:0,m:70}],['Partindo para cima',{a:1.2,m:70}],['Partindo para baixo',{a:-1.2,m:70}],['Cabo solto',{a:-9.8,m:70}]],
 num:s=>[['A balança marca',n0(s.m*Math.max(0,G+s.a)/G)+' kg','z'],['Diferença',(s.a>0?'+':'')+n0(s.a/G*100)+'%','d']],
 say:s=>s.a<-9.7?'Em queda livre a balança marca quase zero: ela cai junto com você.':Math.abs(s.a)<.05?'Parado ou em velocidade constante, o apoio é igual ao peso.':`O apoio e o peso não empatam. A sobra acelera você para ${s.a>0?'cima':'baixo'}.`,
 draw(d,W,H,s,T,y0,g){const N=Math.max(0,G+s.a)/G,b=calmo.matches?0:s.a*.02*Math.sin(T*2),z=.35+b;
  const R=cena3(g,W,H,T,y0,{...cam(.35,.16,6.6,1.15),cena:o=>{o.caixa(0,0,z-.1,.95,.8,.1,CI);o.caixa(0,0,z+1.75,.95,.8,.08,CI);o.caixa(0,0,z,.3,.25,.07,'#22304d');gente(o,0,0,z+.07,1.15,'#3567b8');o.caixa(0,0,z,.95,.8,1.75,VI,.13);for(const x of[-.95,.95])for(const y of[-.8,.8])o.linha([[x,y,z],[x,y,z+1.75]],'#ffffff',.012,.8);if(s.a>-9.7)o.linha([[0,0,z+1.83],[0,0,3]],'#ffffff',.03)},
   frente:o=>{o.seta([-.4,-.3,z+.85],[-.4,-.3,z+.85-.62],K.f,.05);if(N>.04)o.seta([.4,-.3,z+.15],[.4,-.3,z+.15+.62*N],K.z,.05);if(Math.abs(s.a)>.1)o.seta([1.3,0,z+.8],[1.3,0,z+.8+Math.sign(s.a)*(.2+Math.abs(s.a)*.07)],K.d,.06)}});if(!R)return;
  rot3(d,R,'peso',[-1,0,z+.5],K.f,'right',-8,0);rot3(d,R,'apoio',[1,0,z+.2],K.z,'left',10,0);if(Math.abs(s.a)>.1)rot3(d,R,'aceleração',[1.3,0,z+.8],K.d,'left',16,0)},
 casa:'Leve uma balança de banheiro, de preferência de ponteiro, para dentro de um elevador. O celular também serve: aplicativos de acelerômetro mostram o mesmo salto.'},

mangueira:{t:'O dedo na ponta da mangueira',alt:'Mangueira que se estreita na ponta, com gotas que aceleram',
 lead:'A água não se espreme. Se a saída é mais estreita, ela precisa sair mais depressa para passar toda.',
 eq:m=>`${m('v','z','v<sub>1</sub>')} A<sub>1</sub> = v<sub>2</sub> ${m('q','f','A<sub>2</sub>')}`,
 ctl:[{k:'v',l:'Velocidade dentro v₁',c:'z',a:.2,b:3,st:.1,f:v=>n1(v)+' m/s'},{k:'q',l:'Abertura livre A₂',c:'f',a:15,b:100,st:1,f:v=>v+'% da mangueira'}],
 pre:[['Sem o dedo',{v:1.5,q:100}],['Meia saída',{v:1.5,q:50}],['Quase tapada',{v:1.5,q:20}]],
 num:s=>[['Velocidade na saída',n1(s.v*100/s.q)+' m/s','d'],['Ganho',n1(100/s.q)+' vezes']],
 say:s=>s.q>97?'Mesma largura, mesma velocidade.':`A saída tem ${s.q}% da área. A água sai ${n1(100/s.q)} vezes mais rápida.`,
 draw(d,W,H,s,T,y0,g){const r2=.5*Math.sqrt(s.q/100),r=x=>x<.1?.5:x>.9?r2:.5+(r2-.5)*(1-Math.cos(PI*(x-.1)/.8))/2,v2=.25/(r2*r2);
  // posição de cada gota pela integral do volume: gotas igualmente espaçadas em volume
  const N=200,X=seq(N,u=>-2.1+4.2*u),V=[0];for(let i=1;i<=N;i++)V.push(V[i-1]+r((X[i]+X[i-1])/2)**2*(4.2/N));const inv=q=>{let i=1;while(i<N&&V[i]<q)i++;return X[i-1]+(X[i]-X[i-1])*lim((q-V[i-1])/(V[i]-V[i-1]),0,1)},f=fase(this,T,s.v*.12);
  const R=cena3(g,W,H,T,y0,{...cam(.2,.3,6.2,.1),cena:o=>{o.folha(40,50,(u,v)=>{const x=-2.1+3.2*v,t=u*2*PI;return[x,(r(x)+.03)*Math.cos(t),(r(x)+.03)*Math.sin(t)]},'#7fd08c',.2);for(const x of[-2.1,1.1])o.linha(seq(40,u=>[x,(r(x)+.03)*Math.cos(u*2*PI),(r(x)+.03)*Math.sin(u*2*PI)]),'#ffffff',.016);const n=70;for(let i=0;i<n;i++){const x=inv(((i/n+f)%1)*V[N]),a=i*2.4,e=.82*r(x)*Math.sqrt((i*.618)%1);o.bola([x,e*Math.cos(a),e*Math.sin(a)],.045,'#8fd0ff')}},
   frente:o=>{o.seta([-1.9,0,.75],[-1.9+.35*s.v**.6,0,.75],K.z,.05);o.seta([1,0,.75],[1+.35*(s.v*v2)**.6,0,.75],K.d,.05)}});if(!R)return;
  rot3(d,R,n1(s.v)+' m/s',[-1.9,0,.75],K.z,'left',0,-16);rot3(d,R,n1(s.v*v2)+' m/s',[1,0,.75],K.d,'left',0,-16)},
 casa:'Encha um balde com a mangueira livre e depois com a mangueira de bico ajustável meio fechada, medindo o tempo. Se o tempo for quase igual, a vazão foi a mesma e só a velocidade mudou. Se aumentar muito, a torneira não sustentou a vazão.'},

bomba:{t:'A bomba de bicicleta esquenta',alt:'Cilindro com pistão comprimindo o ar, que muda de cor ao esquentar',
 lead:'Tampe a saída da bomba e aperte rápido. O ar esquenta sem fogo nenhum: foi o trabalho do seu braço.',
 eq:m=>`T = ${m('T','z','T<sub>0</sub>')} (${fr(m('p','f','p'),'p<sub>0</sub>')})<sup>0,286</sup>`,
 ctl:[{k:'p',l:'Pressão dentro p',c:'f',a:.2,b:8,st:.1,f:v=>n1(v)+' atm'},{k:'T',l:'Temperatura no início T₀',c:'z',a:0,b:40,st:1,f:v=>v+' °C'}],
 pre:[['Apertar até 3 atm',{p:3,T:25}],['Pneu de corrida, 8 atm',{p:8,T:25}],['Soltar: o ar se expande',{p:.5,T:25}]],
 t:s=>(s.T+273.15)*s.p**.286-273.15,
 num(s){return[['Temperatura do ar',n0(this.t(s))+' °C','z'],['Volume',n0(100*s.p**(-1/1.4))+'% do inicial'],['θ, que não muda',n0(s.T+273.15)+' K','h']]},
 say(s){return Math.abs(s.p-1)<.05?'Pressão do início, temperatura do início.':`O ar foi ${s.p>1?'comprimido e esquentou':'expandido e esfriou'}: de ${s.T} para ${n0(this.t(s))} °C, sem trocar calor.`},
 draw(d,W,H,s,T,y0,g){const h=lim(.72*s.p**(-1/1.4),.1,2.3),t=this.t(s),c=tons(lim(t/150,-1,1)),n=46;
  const R=cena3(g,W,H,T,y0,{...cam(.3,.24,7,1.2),cena:o=>{o.caixa(0,0,-.14,.9,.7,.14,CI);for(let i=0;i<n;i++){const a=i*2.4+T*(.4+.002*t),r=.5*Math.sqrt((i*.618)%1);o.bola([r*Math.cos(a),r*Math.sin(a),.05+(h-.1)*(((i*.377+.06*Math.sin(T*2+i))%1+1)%1)],.045,hex(c))}o.cano([0,0,h],[0,0,h+.1],.6,.6,'#e9edf4',1,36);o.cano([0,0,h+.1],[0,0,h+.1],.001,.6,'#e9edf4',1,36);o.cano([0,0,h+.1],[0,0,h+1],.06,.06,'#e9edf4',1,16);o.caixa(0,0,h+1,.45,.08,.09,'#22304d');o.cano([0,0,0],[0,0,h],.59,.59,c,.35,36);o.cano([0,0,0],[0,0,2.4],.64,.64,VI,.15,36);o.linha(o.anel([0,0,2.4],.64),'#ffffff',.014)},
   frente:o=>{if(Math.abs(s.p-1)>.05){const q=s.p>1?-1:1,x=.85;o.seta([x,0,h+.5-q*.3],[x,0,h+.5+q*.3],K.f,.06)}}});if(!R)return;
  rot3(d,R,n0(t)+' °C',[-.7,0,h/2],K.z,'right',-6,0,19);rot3(d,R,n1(s.p)+' atm',[.95,0,h+.5],K.f,'left',12,0,17)},
 casa:'Encha o pneu da bicicleta com força e encoste a mão na base da bomba: ela esquenta, e não é só atrito. Ao soltar o ar pela válvula, o jato sai frio.'},

rolha:{t:'A rolha que volta para cima',alt:'Bloco flutuando que sobe e desce na água',
 lead:'Empurre um objeto que boia e solte. Ele sobe, passa do ponto, desce e repete. Quanto mais raso ele boia, mais rápido balança.',
 eq:m=>`ω = √(${fr('g',`${m('q','f','s')} ${m('h','z','H')}`)})`,
 ctl:[{k:'h',l:'Altura do objeto H',c:'z',a:4,b:60,st:1,f:v=>v+' cm'},{k:'q',l:'Densidade em relação à água s',c:'f',a:.1,b:.95,st:.01,f:v=>n2(v)}],
 pre:[['Bloco de madeira',{h:20,q:.6}],['Rolha de vinho',{h:4,q:.24}],['Tora em pé',{h:60,q:.7}]],
 num:s=>{const d=s.q*s.h/100,w=Math.sqrt(G/d);return[['Parte embaixo da água',n1(d*100)+' cm','f'],['Vai e volta em',n2(2*PI/w)+' s','d']]},
 say:s=>`Empurrado para baixo, desloca mais água e é empurrado de volta. Uma oscilação leva ${n2(2*PI/Math.sqrt(G/(s.q*s.h/100)))} s.`,
 draw(d,W,H,s,T,y0,g){const h=.45+1.1*s.h/60,w=Math.sqrt(G/(s.q*s.h/100)),f=fase(this,T,w),y=.13*Math.cos(f),b=1.2-s.q*h+y,a=.38,ond=(x,v)=>1.2+.025*Math.cos(7*Math.hypot(x,v)-f)*Math.exp(-.5*Math.hypot(x,v));
  const R=cena3(g,W,H,T,y0,{...cam(.35,.24,6.4,.95),cena:o=>{o.caixa(0,0,b,a,a,h,'#c98f55');o.folha(40,30,(u,v)=>{const x=-2+4*u,q=-1.1+2.2*v;return[x,q,ond(x,q)]},AG,.5);o.caixa(0,0,0,2,1.1,1.17,AG,.2);o.caixa(0,0,-.1,2.05,1.15,.1,'#2d5f96')},
   frente:o=>{const z=b+h/2,q=-y/.13;if(Math.abs(q)>.12)o.seta([.75,0,z],[.75,0,z+.55*q],K.d,.055);o.linha([[-.9,-.5,1.2],[-.4,-.5,1.2]],'#ffffff',.014)}});if(!R)return;
  rot3(d,R,'força de volta',[.8,0,1.2],K.d,'left',14,0)},
 casa:'Ponha um pouco de areia num tubo de ensaio fechado, ou numa garrafinha, até ele boiar em pé. Empurre de leve e conte dez oscilações. Com mais areia, elas ficam mais lentas.'},

quarto:{t:'A conta de calor do quarto',alt:'Quarto com janela e aquecedor, com setas de troca de calor',
 lead:'O quarto está a 22 °C. A janela traz ar de fora, o aquecedor ou a geladeira mudam o ar de dentro. A temperatura segue a soma.',
 eq:m=>`${fr('∂T','∂t')} = ${m('n','f','n')} (${m('F','z','T<sub>fora</sub>')} − T) + ${m('J','h','J')}`,
 ctl:[{k:'n',l:'Trocas de ar por hora n',c:'f',a:0,b:8,st:.1,f:v=>n1(v)},{k:'F',l:'Temperatura lá fora',c:'z',a:0,b:40,st:1,f:v=>v+' °C'},{k:'J',l:'Aquecedor (+) ou ar-condicionado (−)',c:'h',a:-20,b:20,st:.5,f:v=>(v>0?'+':'')+n1(v)+' °C/h'}],
 pre:[['Janela aberta no inverno',{n:3,F:10,J:0}],['Com aquecedor',{n:1,F:10,J:12}],['Tarde quente, ar ligado',{n:1,F:35,J:-13}]],
 num:s=>{const a=s.n*(s.F-22);return[['Trazido pela janela',n1(a)+' °C/h','z'],['Feito dentro do quarto',n1(s.J)+' °C/h','h'],['O quarto muda',n1(a+s.J)+' °C/h']]},
 say:s=>{const t=s.n*(s.F-22)+s.J;return Math.abs(t)<.5?'As duas partes se anulam: a temperatura não muda, mesmo com calor entrando e saindo.':`O quarto ${t>0?'esquenta':'esfria'} ${n1(Math.abs(t))} °C por hora neste momento.`},
 draw(d,W,H,s,T,y0,g){const a=s.n*(s.F-22),L=x=>Math.sign(x)*Math.min(1.1,.2+Math.sqrt(Math.abs(x))*.14),c=s.F>22?K.z:K.f;
  const R=cena3(g,W,H,T,y0,{...cam(.45,.35,6.8,.6),cena:o=>{o.caixa(0,0,-.1,1.5,1.1,.1,MA);o.caixa(0,1.1,0,1.5,.05,1.6,'#e8dfcf');for(const[y,z,b,h]of[[-.75,0,.35,1.6],[.75,0,.35,1.6],[0,0,.4,.6],[0,1.3,.4,.3]])o.caixa(-1.5,y,z,.05,b,h,'#d9cdb8');o.caixa(1.1,.75,0,.28,.2,.45,s.J<0?'#8fc4f2':'#ff8a5c');o.caixa(.2,.6,0,.5,.4,.25,'#6c8fd0');for(let i=0;i<14;i++){if(!s.n)break;const u=(i/14+T*.05*(1+s.n))%1;o.bola([-2.3+3.2*u,.25*Math.sin(i*2.4)*(1+2*u),.95+.4*Math.sin(i*1.7)*(u*.9+.2)],.045,c)}},
   frente:o=>{if(s.n)o.seta([-2.3,0,.95],[-2.3+.4+Math.abs(L(a)),0,.95],c,.06);if(s.J)o.seta([1.1,.5,.6],[1.1,.5,.6+Math.abs(L(s.J))],K.h,.06)}});if(!R)return;
  rot3(d,R,'fora: '+s.F+' °C',[-2.1,0,1.35],c,'center',0,-6);rot3(d,R,s.J<0?'ar-condicionado':'aquecedor',[1.1,.5,-.1],K.h,'center',0,20)},
 casa:'Anote a temperatura de um cômodo a cada dez minutos, primeiro fechado, depois com a janela aberta. A diferença entre os dois ritmos é a parte trazida de fora.'},

trilha:{t:'Curvas de nível na trilha',alt:'Morro com curvas de nível e seta ladeira abaixo',
 lead:'No mapa da trilha, linhas juntas avisam que a subida é puxada. Na carta de altitude, linhas juntas avisam que o vento é forte.',
 eq:m=>`inclinação = ${fr('δZ',m('n','z','δn'))}`,
 ctl:[{k:'n',l:'Distância entre curvas de 20 m δn',c:'z',a:25,b:400,st:5,f:v=>v+' m'}],
 pre:[['Subida moderada',{n:120}],['Subida puxada',{n:50}],['Quase plano',{n:400}]],
 num:s=>[['Inclinação',n0(2000/s.n)+'%','z'],['Subida em 1 km',n0(2e4/s.n)+' m']],
 say:s=>{const q=2000/s.n;return`A cada 100 m andados, você sobe ${n0(q)} m. `+(q>30?'Linhas juntas: puxado.':q>10?'Dá para sentir nas pernas.':'Linhas separadas: passeio.')},
 draw(d,W,H,s,T,y0,g){const h=.12+.95*Math.min(1,50/s.n)**.75,A=(x,y)=>h*(1.15*Math.exp(-((x-.5)**2+(y-.1)**2)/1.3)+.5*Math.exp(-((x+1.2)**2+(y+.4)**2)/.6));
  const R=cena3(g,W,H,T,y0,{...cam(.3,.55,6.6,.1),iso:.085,cena:o=>{o.terreno(A,(x,y,z)=>mix([.3,.55,.33],[.75,.62,.42],lim(z/1.1,0,1)),{n:70,f:A,b:-.35})},
   frente:o=>{const p=(x)=>[x,-1.1+.6*x*.4,A(x,-1.1+.6*x*.4)+.05],P=seq(40,u=>{const x=-.3+.8*u,y=-1.9+2*u;return[x,y,A(x,y)+.04]});o.linha(P,'#ffffff',.022,1,2);const k=(T*.12)%1,x=-.3+.8*k,y=-1.9+2*k;o.ponto([x,y,A(x,y)+.12],.08,K.h);const q=[.95,-.55],e=[1.35,-1.25];o.seta([...q,A(...q)+.08],[...e,A(...e)+.08],K.z,.05)}});if(!R)return;
  rot3(d,R,'topo',[.5,.1,h*1.2],K.ink,'center',0,-12);rot3(d,R,'ladeira abaixo',[1.35,-1.25,A(1.35,-1.25)],K.z,'center',10,26)},
 casa:'Abra o mapa topográfico de um lugar que você conhece e procure onde as curvas se apertam. Depois abra uma carta de 500 hPa e procure a mesma coisa.'},

jato:{t:'Balançar a mangueira do jardim',alt:'Jato de água ondulado formado por gotas que seguem em linha reta',
 lead:'Balance a mangueira de um lado para o outro. O jato fica ondulado, mas nenhuma gota faz curva para os lados.',
 eq:m=>`onda do jato = ${fr(m('V','d','V'),m('f','z','frequência'))}`,
 ctl:[{k:'V',l:'Velocidade da água V',c:'d',a:2,b:10,st:.5,f:v=>n1(v)+' m/s'},{k:'f',l:'Balanços por segundo',c:'z',a:0,b:2,st:.1,f:v=>n1(v)},{k:'a',l:'Ângulo do balanço',c:'f',a:0,b:25,st:1,f:v=>v+'°'}],
 pre:[['Balanço normal',{V:5,f:1,a:15}],['Balanço rápido',{V:5,f:2,a:15}],['Mangueira parada',{V:5,f:0,a:15}]],
 num:s=>[['Distância entre ondas do jato',s.f?n1(s.V/s.f)+' m':'sem onda','d'],['Caminho de cada gota','reto, visto de cima','h']],
 say:s=>s.f&&s.a?'O desenho do jato ondula. A gota amarela segue reta: forma do jato e caminho da gota são coisas diferentes.':'Sem balanço, o jato e o caminho das gotas coincidem.',
 draw(d,W,H,s,T,y0,g){const L=8,e=4.1/L,A=rad(s.a),an=t=>A*Math.sin(2*PI*s.f*t),P=(a)=>{const t=T*.5-a,b=an(t),r=s.V*a*e;return[-2+r*Math.cos(b),r*Math.sin(b),.12]},am=L/s.V,t1=(T*.5)%(am*1.15),p1=P(t1),b1=an(T*.5-t1);
  const R=cena3(g,W,H,T,y0,{...cam(.1,.9,6,0),cena:o=>{o.terreno(()=>0,(x,y)=>mix([.25,.5,.28],[.35,.6,.34],.5+.5*Math.sin(x*7)*Math.cos(y*6)),{n:30,Y:1.6,b:-.2});o.linha([[-2.2,0,.1],[-2,0,.12],[-2+.35*Math.cos(an(T*.5)),.35*Math.sin(an(T*.5)),.12]],'#1f6b3a',.07)},
   frente:o=>{o.linha(seq(90,u=>P(am*u)),'#bfe4ff',.03,.6);for(let i=0;i<46;i++){const p=P(am*((i/46+T*.5/am)%1));if(Math.abs(p[1])<1.6)o.ponto(p,.04,'#8fd0ff')}o.linha(seq(50,u=>[-2+4.1*u*Math.cos(b1),4.1*u*Math.sin(b1),.14]),K.h,.018,1,1);if(t1<am)o.ponto(p1,.09,K.h)}});if(!R)return;
  rot3(d,R,'o jato agora',[0,-1.6,0],K.f,'center',0,-14);rot3(d,R,'caminho de uma gota',[-2+3.2*Math.cos(b1),3.2*Math.sin(b1),.14],K.h,'center',0,-18)},
 casa:'Filme de cima alguém balançando a mangueira e passe quadro a quadro, seguindo uma gota.'},

caixa:{t:'Descobrir um vazamento pela caixa d’água',alt:'Caixa d’água com entrada e saída medidas e o nível calculado',
 lead:'Entram 20 litros por minuto e saem 19. Com medidores um pouco errados, tente descobrir se a caixa enche ou esvazia.',
 eq:m=>`${fr('∂V','∂t')} = ${m('e','z','entra')} − ${m('s','f','sai')}`,
 ctl:[{k:'e',l:'Erro do medidor de entrada',c:'z',a:-10,b:10,st:.5,f:v=>(v>0?'+':'')+n1(v)+'%'},{k:'s',l:'Erro do medidor de saída',c:'f',a:-10,b:10,st:.5,f:v=>(v>0?'+':'')+n1(v)+'%'}],
 pre:[['Medidores perfeitos',{e:0,s:0}],['8% a menos na entrada',{e:-8,s:0}],['Erros opostos',{e:5,s:-5}]],
 c:s=>20*(1+s.e/100)-19*(1+s.s/100),
 num(s){return[['Na verdade, a caixa ganha','1,0 L/min','d'],['Pela conta, ganha',n1(this.c(s))+' L/min','h']]},
 say(s){const c=this.c(s);return Math.abs(c-1)<.05?'Conta certa: a caixa enche devagar.':c<0?'A conta diz que a caixa esvazia. Ela está enchendo! Um erro pequeno trocou o sinal.':`A conta dá ${n1(c)} em vez de 1,0 litro por minuto.`},
 draw(d,W,H,s,T,y0,g){const c=this.c(s),u=calmo.matches?1:(T*.08)%1,z=1+.1*u,zc=lim(1+.2*c*u,.1,1.75),cai=(o,x,z0,z1,c1,n)=>{for(let i=0;i<n;i++)o.bola([x,0,z0+(z1-z0)*((i/n+T*.9)%1)],.045,c1)};
  const R=cena3(g,W,H,T,y0,{...cam(.25,.2,6.8,.9),cena:o=>{o.cano([0,0,0],[0,0,z],.95,1.05,AG,1,44);o.cano([0,0,z],[0,0,z],.001,1.05,'#7cc4f2',1,44);o.cano([0,0,0],[0,0,1.8],1,1.14,VI,.18,44);o.linha(o.anel([0,0,1.8],1.14),'#ffffff',.016);tubo(o,-2,-.35,0,2.15,.08,CI);cai(o,-.4,2.1,z,'#8fd0ff',7);tubo(o,.9,1.65,0,.15,.08,CI);cai(o,1.62,.1,-.7,'#8fd0ff',7)},
   frente:o=>{o.linha(o.anel([0,0,zc],1.13),K.h,.02,1,2);o.seta([-1.9,0,2.4],[-1.9+.9*(1+s.e/50),0,2.4],K.z,.05);o.seta([1.2,0,.45],[1.2+.85*(1+s.s/50),0,.45],K.f,.05)}});if(!R)return;
  rot3(d,R,'entra: lido '+n1(20*(1+s.e/100)),[-1.5,0,2.4],K.z,'center',0,-14);rot3(d,R,'sai: lido '+n1(19*(1+s.s/100)),[1.6,0,.45],K.f,'center',4,-14);rot3(d,R,'nível pela conta',[-1.15,0,zc],K.h,'right',-6,4)},
 casa:'Pese-se, beba um copo de água e pese-se de novo. A balança de banheiro quase não vê a diferença: é pequena demais entre dois números grandes.'},

chamine:{t:'Por que a chaminé puxa',alt:'Casa com lareira e chaminé, com ar quente subindo',
 lead:'O ar quente da chaminé pesa menos que o ar de fora. A pressão embaixo fica menor, e o ar da sala entra.',
 eq:m=>`δp = ρ g ${m('h','f','h')} ${fr(m('T','z','δT'),'T')}`,
 ctl:[{k:'h',l:'Altura da chaminé h',c:'f',a:2,b:20,st:.5,f:v=>n1(v)+' m'},{k:'T',l:'Ar da chaminé mais quente que fora δT',c:'z',a:0,b:250,st:5,f:v=>v+' °C'}],
 pre:[['Lareira acesa',{h:6,T:120}],['Fogo recém-aceso',{h:6,T:20}],['Chaminé alta',{h:15,T:120}]],
 p:s=>1.22*G*s.h*s.T/(288+s.T),
 num(s){return[['Queda de pressão embaixo',n1(this.p(s))+' Pa','z'],['Em hPa',n2(this.p(s)/100)+' hPa'],['Subida, sem atrito',n1(Math.sqrt(2*G*s.h*s.T/288))+' m/s','d']]},
 say(s){return s.T?`A pressão embaixo cai só ${n2(this.p(s)/100)} hPa, e isso já basta para puxar a fumaça.`:'Sem diferença de temperatura, nada sobe.'},
 draw(d,W,H,s,T,y0,g){const h=.7+1.5*s.h/20,z0=.75,v=Math.sqrt(s.h*s.T)/70,c=hex(tons(lim(s.T/250,0,1)));
  const R=cena3(g,W,H,T,y0,{...cam(.3,.2,7.4,1.15),cena:o=>{o.terreno(()=>-.02,[.3,.5,.32],{n:2,Y:1.3,b:-.2});o.caixa(-.3,.3,0,1.2,.7,1,'#e8dfcf',.35);o.folha(1,1,(u,q)=>[-1.6+2.6*u,-.5+.8*q,1+.45*q],'#a5452f');o.folha(1,1,(u,q)=>[-1.6+2.6*u,1.1-.8*q,1+.45*q],'#a5452f');o.caixa(1.15,.3,0,.3,.3,.7,'#7b4a3a',.6);o.cano([1.15,.3,.7],[1.15,.3,z0+h],.19,.17,'#b5674f',.4,24);o.linha(o.anel([1.15,.3,z0+h],.17),'#ffffff',.014);o.bola([1.15,.3,.14],.13,'#ff9a3c',.1);if(s.T)for(let i=0;i<26;i++){const u=(i/26+T*v*.5)%1,z=.3+(h+1)*u,e=z>z0+h?(z-z0-h)*.45:0;o.bola([1.15+.09*Math.sin(i*2.4)*(1+e*6)+e*.5,.3+.09*Math.cos(i*2.4)*(1+e*6),z],.05+e*.06,z>z0+h?'#c9ced8':c)}},
   frente:o=>{if(s.T){const k=lim(v*1.3,.1,.8);o.seta([.1-k/2,.2,.25],[.1+k,.2,.25],K.f,.045);o.seta([1.15,0,z0+h*.35],[1.15,0,z0+h*.35+k],K.d,.045)}}});if(!R)return;
  rot3(d,R,'ar da sala',[-.1,.2,.25],K.f,'center',0,24);rot3(d,R,'pressão menor',[1.5,.3,.3],K.z,'left',4,0,14)},
 casa:'Com cuidado, segure um fio de linha leve no alto e depois na base de uma porta entreaberta para um ambiente mais frio. Em cima ele vai para o lado frio; embaixo, para o lado quente.'},

porta:{t:'Porta aberta entre o frio e o quente',alt:'Dois cômodos com uma porta: ar frio passa por baixo e quente por cima',
 lead:'Abra a porta entre um cômodo frio e um quente. O ar frio escorre por baixo e o quente volta por cima. É uma brisa dentro de casa.',
 eq:m=>`v ≈ ½ √(g ${m('H','f','H')} ${fr(m('T','z','δT'),'T')})`,
 ctl:[{k:'T',l:'Cômodo da direita menos o da esquerda δT',c:'z',a:-20,b:20,st:1,f:v=>(v>0?'+':'')+v+' °C'},{k:'H',l:'Altura da porta H',c:'f',a:1,b:3,st:.1,f:v=>n1(v)+' m'}],
 pre:[['Direita mais quente',{T:10,H:2.1}],['Diferença pequena',{T:2,H:2.1}],['Direita mais fria',{T:-10,H:2.1}]],
 v:s=>.5*Math.sqrt(G*s.H*Math.abs(s.T)/295),
 num(s){return[['Velocidade em cada camada',n2(this.v(s))+' m/s','d'],['Por baixo, o ar vai para a',s.T?s.T>0?'direita':'esquerda':'nenhum lado']]},
 say(s){return s.T?`O ar frio passa por baixo a uns ${n0(this.v(s)*100)} cm/s e o quente volta por cima.`:'Mesma temperatura dos dois lados: ninguém se mexe.'},
 draw(d,W,H,s,T,y0,g){const h=.55*s.H,q=Math.sign(s.T),v=this.v(s),c=x=>tons(lim(x/14,-1,1)),f=fase(this,T,v*.45);
  const R=cena3(g,W,H,T,y0,{...cam(.15,.24,6.6,.75),cena:o=>{o.caixa(-1.1,0,-.1,1.1,.75,.1,hex(c(-s.T)));o.caixa(1.1,0,-.1,1.1,.75,.1,hex(c(s.T)));for(const y of[-.6,.6])o.caixa(0,y,0,.06,.15,h,'#e8dfcf',.8);o.caixa(0,0,h,.06,.75,1.95-h,'#e8dfcf',.5);o.caixa(0,.8,0,2.2,.03,1.95,'#dfe6f2',.25);
    if(q)for(let i=0;i<44;i++){const b=i%2,u=((i*.618+f)%1),dir=b?q:-q,x=dir*(-2.1+4.2*u),z=b?.08+h*.36*((i*.377)%1):h*.62+h*.34*((i*.377)%1);o.bola([x,-.4+.8*((i*.271)%1),z],.05,b?'#74b8ff':'#ff8a5c')}},
   frente:o=>{if(q){const l=.35+v*.9;o.seta([-q*l,-.45,h*.2],[q*l,-.45,h*.2],K.f,.055);o.seta([q*l,-.45,h*.82],[-q*l,-.45,h*.82],K.z,.055)}}});if(!R)return;
  rot3(d,R,s.T>0?'frio':s.T<0?'quente':'igual',[-1.6,0,1.95],s.T>0?K.f:K.z,'center',0,-6);rot3(d,R,s.T>0?'quente':s.T<0?'frio':'igual',[1.6,0,1.95],s.T>0?K.z:K.f,'center',0,-6)},
 casa:'Com o ar-condicionado ligado, entreabra a porta e segure uma tirinha de papel leve embaixo e depois em cima. Ela aponta para lados opostos.'},

rio:{t:'Uma rodinha solta no rio',alt:'Rio com correnteza forte no meio e uma roda de pás que gira',
 lead:'Solte uma rodinha de pás no rio. A água corre mais no meio que na margem. Mesmo num rio reto, a rodinha gira.',
 eq:m=>`ζ = −${fr('∂V','∂n')} = ${fr(`2 ${m('V','d','V')} ${m('y','z','y')}`,`${m('L','f','L')}²`)}`,
 ctl:[{k:'V',l:'Correnteza no meio V',c:'d',a:0,b:3,st:.1,f:v=>n1(v)+' m/s'},{k:'y',l:'Posição da rodinha, a partir do meio y',c:'z',a:-90,b:90,st:5,f:v=>v?Math.abs(v)+'% para a '+(v>0?'margem esquerda':'margem direita'):'no meio'},{k:'L',l:'Meia-largura do rio L',c:'f',a:2,b:20,st:1,f:v=>v+' m'}],
 pre:[['Perto da margem direita',{V:1,y:-60,L:5}],['No meio',{V:1,y:0,L:5}],['Perto da margem esquerda',{V:1,y:60,L:5}]],
 z:s=>2*s.V*s.y/100/s.L,
 num(s){const z=this.z(s);return[['Vorticidade',nf(z,2)+' s⁻¹','z'],['A roda dá uma volta em',Math.abs(z)>.004?tempo(4*PI/Math.abs(z)):'não gira']]},
 say(s){const z=this.z(s);return Math.abs(z)<.004?'A água passa igual dos dois lados da rodinha: ela desce o rio sem girar.':`De um lado a água é mais rápida. A rodinha gira no sentido ${z>0?'anti-horário':'horário'}.`},
 draw(d,W,H,s,T,y0,g){const Y=1.25,y=s.y/100*Y,u=v=>s.V*(1-(v/Y)**2),a=fase(this,T,this.z(s)/2*2);
  const R=cena3(g,W,H,T,y0,{...cam(.15,.75,6.2,0),cena:o=>{o.terreno((x,v)=>Math.abs(v)>Y?.12*lim((Math.abs(v)-Y)*8,0,1):-.02,(x,v)=>Math.abs(v)>Y?[.32,.54,.32]:mix([.12,.36,.66],[.3,.62,.88],1-(v/Y)**2),{n:30,m:60,Y:1.6,b:-.35});for(let i=0;i<60;i++){const v=-Y*.95+1.9*Y*((i*.618)%1),x=((i*.377*4.4+T*u(v)*.5)%4.4+4.4)%4.4-2.2,l=.05+.14*u(v);o.linha([[Math.max(-2.2,x-l),v,.01],[x,v,.01]],'#ffffff',.012,.7)}o.roda([-.4,y,.06],.3,a,K.z,.16)},
   frente:o=>{for(const v of[-1,-.5,0,.5,1]){const l=.5*u(v*Y)*.9;if(l>.04)o.seta([1,v*Y,.06],[1+l,v*Y,.06],K.d,.035)}}});if(!R)return;
  rot3(d,R,'margem',[-1.7,-1.5,.12],K.ink,'center',0,16,14);rot3(d,R,'correnteza',[1.5,0,.1],K.d,'center',0,-24,14)},
 casa:'Jogue duas folhas no rio ou na calha, uma no meio e outra perto da beirada, e veja qual chega antes. Depois jogue um graveto atravessado: ele vai girando.'},

patins:{t:'A patinadora que fecha os braços',alt:'Patinadora girando com pesos nas mãos, com braços que abrem e fecham',
 lead:'De braços abertos ela gira devagar. Ao fechar os braços, gira mais depressa, sem ninguém empurrar.',
 eq:m=>`ω = ω<sub>0</sub> ${fr('I(braços abertos)',`I<sub>corpo</sub> + 2 ${m('m','h','m')} ${m('r','d','r')}²`)}`,
 ctl:[{k:'r',l:'Distância das mãos ao eixo r',c:'d',a:.15,b:.85,st:.01,f:v=>n0(v*100)+' cm'},{k:'m',l:'Massa em cada mão m',c:'h',a:1,b:6,st:.5,f:v=>n1(v)+' kg'},{k:'w',l:'Giro de braços abertos ω₀',c:'z',a:.2,b:1.5,st:.1,f:v=>n1(v)+' volta/s'}],
 pre:[['Braços abertos',{r:.85,m:4,w:.5}],['Braços fechados',{r:.15,m:4,w:.5}],['Fechados, com mais peso',{r:.15,m:6,w:.5}]],
 q:s=>(1.2+2*s.m*.7225)/(1.2+2*s.m*s.r*s.r),
 num(s){return[['Giro agora',n2(s.w*this.q(s))+' voltas/s','z'],['Em relação aos braços abertos',n1(this.q(s))+' vezes']]},
 say(s){const q=this.q(s);return q<1.05?'Braços abertos: giro lento.':`Com as mãos mais perto do eixo, o giro ficou ${n1(q)} vezes mais rápido.`},
 draw(d,W,H,s,T,y0,g){const a=fase(this,T,2*PI*s.w*this.q(s)*.6),L=s.r*1.25,C1=Math.cos(a),S1=Math.sin(a),z=1.35,v=Math.min(2.2,s.w*this.q(s)*1.2);
  const R=cena3(g,W,H,T,y0,{...cam(.2,.32,6.2,.95),cena:o=>{o.cano([0,0,-.1],[0,0,0],1.7,1.7,'#b9dcf2',1,60);o.cano([0,0,0],[0,0,0],.001,1.7,'#e4f3fc',1,60);o.linha(o.anel([0,0,.01],L),K.d,.018);o.cano([.07,0,0],[.07,0,.75],.055,.08,'#2b3a55',1,14);o.cano([-.07,0,0],[-.07,0,.75],.055,.08,'#2b3a55',1,14);o.cano([0,0,.7],[0,0,.85],.36,.17,'#c0487a',1,28);o.cano([0,0,.85],[0,0,1.5],.16,.19,'#c0487a',1,24);o.bola([0,0,1.72],.17,'#f2c9a0',.2);for(const q of[1,-1]){const h=[q*L*C1,q*L*S1,z],b=[q*.17*C1,q*.17*S1,1.42];o.linha([b,h],'#f2c9a0',.05);o.bola(h,.07+.015*s.m,K.h)}},
   frente:o=>{for(const q of[0,PI]){const P=seq(16,u=>[L*Math.cos(a+q-v*(1-u)*.9),L*Math.sin(a+q-v*(1-u)*.9),z]);for(let i=1;i<P.length;i++)o.linha([P[i-1],P[i]],K.z,.03*i/16,i/16)}}});if(!R)return;
  rot3(d,R,'r = '+n0(s.r*100)+' cm',[0,-L,0],K.d,'center',0,24)},
 casa:'Sente numa cadeira de escritório com um livro em cada mão, braços abertos. Peça um empurrão leve e feche os braços. Deixe espaço livre em volta.'},

cafe:{t:'Leite no café: mexer ou esperar?',alt:'Xícara de café com mancha de leite que se espalha',
 lead:'Pingue leite no café. Sem mexer, as moléculas levam horas para misturar. Uma volta da colher faz isso em segundos.',
 eq:m=>`t ≈ ${fr(`${m('L','f','L')}²`,m('K','h','K'))}`,
 ctl:[{k:'K',l:'Mistura K',c:'h',a:-9,b:-4,st:.1,f:v=>sci(pot(v))+' m²/s'},{k:'L',l:'Distância a misturar L',c:'f',a:1,b:10,st:.5,f:v=>n1(v)+' cm'},{k:'t',l:'Tempo decorrido',a:0,b:5,st:.05,f:v=>tempo(pot(v))}],play:{k:'t',a:0,b:5,d:8,l:'Passar o tempo'},
 pre:[['Sem mexer',{K:-9,L:4,t:2}],['Colher lenta',{K:-5,L:4,t:1.5}],['Colher rápida',{K:-4,L:4,t:1.5}]],
 num:s=>[['Tempo para misturar L²/K',tempo((s.L/100)**2/pot(s.K)),'h'],['Só com as moléculas',tempo((s.L/100)**2/1e-9)]],
 say:s=>{const q=pot(s.K+s.t)/(s.L/100)**2;return q<.03?'O leite ainda está quase todo no lugar.':q<.6?'O leite está se espalhando.':'Café com leite por igual.'},
 draw(d,W,H,s,T,y0,g){const q=pot(s.K+s.t)/(s.L/100)**2,g2=.06+1.4*q,mi=lim(q*1.3,0,1),me=lim((s.K+7.5)/3,0,1),f=fase(this,T,me*3),c0=[.28,.15,.07],c1=[.97,.92,.83],me2=.22;
  const R=cena3(g,W,H,T,y0,{...cam(.25,.75,5.6,.25),cena:o=>{o.cano([0,0,-.08],[0,0,0],1.75,1.95,'#f4f7fb',1,56);o.cano([0,0,0],[0,0,.85],.95,1.4,'#ffffff',1,56,2);o.folha(64,26,(u,v)=>{const t=u*2*PI,r=1.3*v+.001;return[r*Math.cos(t),r*Math.sin(t),.72-.06*me*(1-v*v)]},(u,v,p)=>{const r=Math.hypot(p[0],p[1]),t=Math.atan2(p[1],p[0])-f*.3-me*Math.min(4,q*9+.8)*(1.3-r)*2,x=r*Math.cos(t)-.35,y=r*Math.sin(t),c=Math.exp(-(x*x+y*y)/g2);return mix(c0,c1,c*(1-mi)*.95+me2*mi)});if(me>.05){const a=f,h=[.7*Math.cos(a),.7*Math.sin(a),.6];o.linha([h,[h[0]*1.5,h[1]*1.5,1.75]],'#dfe6f2',.05)}}});if(!R)return;
  if(me>.05)d.tag('colher mexendo',W/2,H-14,K.h,'center');else d.tag('só as moléculas',W/2,H-14,K.f,'center')},
 casa:'Pingue corante em dois copos de água parada, um gelado e um quente, e não mexa. Compare depois de uma hora. Então mexa um deles uma única vez.'},

garrafa:{t:'Água, óleo e um empurrão',alt:'Tanque com duas camadas: a interface fica lisa ou se enrola',
 lead:'Incline uma garrafa com água embaixo e um líquido mais leve em cima. As camadas deslizam uma sobre a outra. Se deslizarem depressa, a divisa se enrola.',
 eq:m=>`Ri = ${fr(`g ${m('r','f','δρ/ρ')} d`,`${m('u','z','δU')}²`)}`,
 ctl:[{k:'u',l:'Diferença de velocidade δU',c:'z',a:2,b:60,st:1,f:v=>v+' cm/s'},{k:'r',l:'Diferença de densidade δρ/ρ',c:'f',a:0,b:20,st:.5,f:v=>n1(v)+'%'}],
 pre:[['Deslizando devagar',{u:10,r:8}],['Deslizando depressa',{u:35,r:8}],['Quase a mesma densidade',{u:15,r:.5}]],
 ri:s=>G*s.r/100*.01/(s.u/100)**2,
 num(s){return[['Número de Richardson Ri',n2(this.ri(s))],['Limite para enrolar','0,25'],['Espessura da divisa d','1 cm']]},
 say(s){const r=this.ri(s);return r>.25?'A diferença de peso segura a divisa: ela fica lisa.':'O deslizamento vence o peso. A divisa se enrola em ondas e os líquidos se misturam.'},
 draw(d,W,H,s,T,y0,g){const r=this.ri(s),A=.42*lim((.25-r)/.2,0,1),k=2*PI/1.4,f=T*.5,v=.25+s.u/60*.6;
  const bi=seq(240,u=>{const x=-2.1+4.2*u,t=k*x-f;return[lim(x+Math.min(A,.36)*.75*Math.cos(t),-2.1,2.1),0,.9+A*Math.cos(t)]});
  const R=cena3(g,W,H,T,y0,{...cam(.2,.2,6.4,.85),cena:o=>{o.folha(240,12,(u,v2)=>{const p=bi[Math.round(u*240)];return[p[0],-.5,p[2]*v2]},AG);o.folha(240,1,(u,v2)=>{const p=bi[Math.round(u*240)];return[p[0],-.5+v2,p[2]]},'#8fd0ff');o.caixa(0,0,0,2.12,.52,1.8,'#f5c451',.28);o.linha([[-2.1,-.5,0],[2.1,-.5,0],[2.1,-.5,1.8],[-2.1,-.5,1.8],[-2.1,-.5,0]],'#ffffff',.014);o.linha([[-2.1,.5,1.8],[2.1,.5,1.8]],'#ffffff',.01,.7)},
   frente:o=>{o.linha(bi.map(p=>[p[0],-.51,p[2]]),'#ffffff',.022);o.seta([-v/2,-.55,1.55],[v/2,-.55,1.55],K.z,.055);o.seta([v/2,-.55,.22],[-v/2,-.55,.22],K.z,.055)}});if(!R)return;
  rot3(d,R,'mais leve',[-2,-.5,1.6],K.h,'left',8,0,14);rot3(d,R,'mais denso',[-2,-.5,.2],K.f,'left',8,0,14)},
 casa:'Ponha água com sal e corante no fundo de uma garrafa e complete devagar com água doce. Deite a garrafa com calma e depois a incline de repente: as ondas se enrolam por um instante. Com óleo de cozinha a divisa é mais difícil de enrolar.'},

oleo:{t:'A onda lenta na garrafa de água e óleo',alt:'Garrafa deitada com óleo sobre água e onda lenta na divisa',
 lead:'Encha a garrafa com água e óleo, sem ar, e deite. Balance: a onda da divisa anda em câmera lenta.',
 eq:m=>`c = √(${fr(`g ${m('r','h','δρ')}/ρ`,'1/h<sub>1</sub> + 1/h<sub>2</sub>')})`,
 ctl:[{k:'r',l:'Diferença de densidade δρ/ρ',c:'h',a:1,b:30,st:1,f:v=>v+'%'},{k:'L',l:'Comprimento da garrafa',c:'f',a:15,b:60,st:1,f:v=>v+' cm'}],
 pre:[['Água e óleo',{r:8,L:30}],['Água doce e salgada',{r:2,L:30}],['Contraste forte',{r:30,L:30}]],
 c:s=>Math.sqrt(G*s.r/100*.02),
 num(s){const c=this.c(s),a=Math.sqrt(G*.04);return[['Velocidade da onda na divisa',n0(c*100)+' cm/s','d'],['Vai e volta em',n1(2*s.L/100/c)+' s','z'],['Com água e ar, no mesmo fundo',n0(a*100)+' cm/s']]},
 say(s){return`Com só ${s.r}% de diferença de densidade, a mola é fraca: a onda leva ${n1(2*s.L/100/this.c(s))} s para ir e voltar.`},
 draw(d,W,H,s,T,y0,g){const X=1+1.1*(s.L-15)/45,f=fase(this,T,PI*this.c(s)/(s.L/100)),z=x=>.6+.24*Math.cos(f)*Math.sin(PI*x/2/X),u=-Math.sin(f);
  const R=cena3(g,W,H,T,y0,{...cam(.25,.2,6,.6),cena:o=>{o.folha(40,8,(i,j)=>{const x=-X+2*X*i;return[x,-.5,z(x)*j]},AG);o.folha(40,2,(i,j)=>{const x=-X+2*X*i;return[x,-.5+j,z(x)]},'#8fd0ff');o.caixa(0,0,0,X+.02,.52,1.2,'#f5c451',.28);tubo(o,X,X+.3,0,.6,.17,'#c94f4f');o.linha([[-X,-.5,0],[X,-.5,0],[X,-.5,1.2],[-X,-.5,1.2],[-X,-.5,0]],'#ffffff',.014)},
   frente:o=>{o.neon(seq(40,i=>{const x=-X+2*X*i;return[x,-.51,z(x)]}),K.d,.018);const k=.45*u;if(Math.abs(k)>.06){o.seta([k/2,-.55,.95],[-k/2,-.55,.95],K.h,.045);o.seta([-k/2,-.55,.22],[k/2,-.55,.22],K.f,.045)}}});if(!R)return;
  rot3(d,R,'óleo',[-X,-.5,1.05],K.h,'left',10,0);rot3(d,R,'água',[-X,-.5,.18],K.f,'left',10,0)},
 casa:'Garrafa PET com metade de água com corante e metade de óleo, cheia até a tampa. Deite, incline e solte. Compare com uma garrafa só com água e ar.'},

bici:{t:'Descer a ladeira sem pedalar',alt:'Ciclista numa descida com as forças da ladeira e do ar',
 lead:'Na descida a bicicleta acelera, o ar freia mais, e logo a velocidade para de crescer. Cada lado puxa igual.',
 eq:m=>`m g ${m('s','z','sen α')} = ½ ρ ${m('c','h','C<sub>d</sub>A')} V²`,
 ctl:[{k:'s',l:'Inclinação da ladeira',c:'z',a:1,b:15,st:.5,f:v=>n1(v)+'%'},{k:'c',l:'Arrasto do ciclista C_dA'.replace('C_dA','CdA'),c:'h',a:.2,b:.8,st:.01,f:v=>n2(v)+' m²'}],
 pre:[['Sentado, tronco em pé',{s:5,c:.6}],['Agachado',{s:5,c:.3}],['Ladeira forte, sentado',{s:10,c:.6}]],
 v:s=>Math.sqrt(2*80*G*Math.sin(Math.atan(s.s/100))/(1.2*s.c)),
 num(s){return[['Velocidade final',n0(this.v(s)*3.6)+' km/h','d'],['Força da ladeira',n0(80*G*s.s/100)+' N','z']]},
 say(s){return`Com 80 kg no total, a velocidade para de subir em ${n0(this.v(s)*3.6)} km/h. Aí o ar freia tanto quanto a ladeira puxa.`},
 draw(d,W,H,s,T,y0,g){const A=Math.atan(s.s/100)*2.2,v=this.v(s),c=Math.cos(A),S=Math.sin(A),P=(x,y,n)=>[x*c+n*S,y,.5-x*S+n*c],f=fase(this,T,v*.14),L=.25+s.s*.06,b=s.c>.45?1:.72;
  const R=cena3(g,W,H,T,y0,{...cam(.15,.2,6,.75),cena:o=>{o.folha(1,1,(u,q)=>P(-2.2+4.4*u,-.7+1.4*q,0),'#4a5160');o.folha(1,2,(u,q)=>{const p=P(-2.2+4.4*u,-.7,0);return[p[0],p[1],p[2]+(-.7-p[2])*q]},'#3b6b45');for(let i=0;i<7;i++){const x=2.2-((i/7+f*.35)%1)*4.4;o.linha([P(x,0,.01),P(Math.max(-2.2,x-.3),0,.01)],'#ffffff',.02)}
    for(const x of[-.35,.35]){o.linha(seq(24,u=>P(x+.24*Math.cos(u*2*PI),0,.26+.24*Math.sin(u*2*PI))),'#ffffff',.024);for(let k=0;k<3;k++){const e=-f*4+k*PI/3;o.linha([P(x+.23*Math.cos(e),0,.26+.23*Math.sin(e)),P(x-.23*Math.cos(e),0,.26-.23*Math.sin(e))],'#ffffff',.007)}}o.linha([P(-.35,0,.26),P(-.1,0,.6),P(.28,0,.6),P(.35,0,.26)],'#ff7d69',.028);o.linha([P(-.1,0,.65),P(.12*(2-b),0,.65+.5*b)],'#3567b8',.1);o.linha([P(.1*(2-b),0,.6+.45*b),P(.32,0,.68)],'#f2c9a0',.04);o.bola(P(.16*(2-b),0,.82+.5*b),.12,'#f2c9a0',.2)},
   frente:o=>{o.seta(P(.75,0,.45),P(.75+L,0,.45),K.z,.05);o.seta(P(-.75,0,.75),P(-.75-L,0,.75),K.h,.05)}});if(!R)return;
  rot3(d,R,'a ladeira puxa',P(.75+L/2,0,.45),K.z,'center',0,-22);rot3(d,R,'o ar freia',P(-.75-L/2,0,.75),K.h,'center',0,-18)},
 casa:'Numa descida segura e sem carros, deixe a bicicleta embalar sem pedalar. Compare a velocidade final com o tronco em pé e com o tronco baixo.'},

praia:{t:'Deitar na areia para fugir do vento',alt:'Pessoa na praia com o perfil do vento junto ao chão',
 lead:'Em pé, o vento incomoda. Deitado, quase some. O chão segura o ar, e o vento cresce depressa nos primeiros metros.',
 eq:m=>`u = ${m('U','z','U')} ${fr(`ln(${m('z','f','z')}/${m('r','h','z<sub>0</sub>')})`,'ln(10 m/z<sub>0</sub>)')}`,
 ctl:[{k:'U',l:'Vento a 10 m de altura U',c:'z',a:2,b:20,st:.5,f:v=>n1(v)+' m/s'},{k:'z',l:'Altura do rosto z',c:'f',a:.15,b:1.8,st:.05,f:v=>n2(v)+' m'},{k:'r',l:'Rugosidade do chão z₀',c:'h',a:-4,b:-1.3,st:.1,f:v=>nf(pot(v)*1000,v<-2?1:0)+' mm'}],
 pre:[['Em pé',{U:8,z:1.6,r:-3}],['Sentado',{U:8,z:.8,r:-3}],['Deitado',{U:8,z:.2,r:-3}],['Deitado na grama',{U:8,z:.2,r:-1.7}]],
 u:(s,z=s.z)=>z<=pot(s.r)?0:s.U*Math.log(z/pot(s.r))/Math.log(10/pot(s.r)),
 num(s){const u=this.u(s);return[['Vento no rosto',n1(u)+' m/s','z'],['Em relação a 10 m',n0(u/s.U*100)+'%'],['Força do vento, comparada a estar em pé',n0((u/this.u(s,1.6))**2*100)+'%','d']]},
 say(s){return`A ${n2(s.z)} m do chão, o vento é ${n0(this.u(s)/s.U*100)}% do que sopra a 10 m.`},
 draw(d,W,H,s,T,y0,g){const e=1.05,x0=-.1,k=.17,g1=s.r>-2.4;
  const R=cena3(g,W,H,T,y0,{...cam(.15,.16,6,.95),cena:o=>{o.terreno((x,y)=>.02*Math.sin(x*4)*Math.cos(y*3),g1?[.35,.58,.33]:[.93,.82,.58],{n:30,Y:1,b:-.2});const z=s.z*e,X=-1.1;if(s.z<.45){tubo(o,X-.8,X+.05,0,.12,.11,'#3567b8');o.bola([X+.15,0,Math.max(.13,z)],.12,'#f2c9a0',.2)}else{const h=z/.86;if(s.z<1.15){o.cano([X,0,.1],[X,0,h*.8],.15,.12,'#3567b8',1,20);o.linha([[X,0,.1],[X+.6,0,.1]],'#2b3a55',.1)}else o.cano([X,0,0],[X,0,h*.8],.15,.12,'#3567b8',1,20);o.bola([X,0,z],.13,'#f2c9a0',.2)}},
   frente:o=>{o.linha([[x0,0,0],[x0,0,2]],'#ffffff',.01,.7);o.neon(seq(60,u=>{const z=.005+1.895*u;return[x0+k*this.u(s,z),0,z*e]}),K.z,.02);for(const z of[.1,.3,.6,.9,1.2,1.5,1.8])o.seta([x0,0,z*e],[x0+k*this.u(s,z),0,z*e],K.z,.024);o.linha(seq(24,u=>[-1.1+(x0+k*this.u(s)+1.1)*u,0,s.z*e]),K.f,.016,1,1);o.ponto([x0+k*this.u(s),0,s.z*e],.06,K.f)}});if(!R)return;
  rot3(d,R,n1(this.u(s))+' m/s no rosto',[x0+k*this.u(s),0,s.z*e],K.f,'left',12,5,16)},
 casa:'Num dia de vento, segure uma fita leve no alto da cabeça, na cintura e junto da grama. Veja quanto ela levanta em cada altura.'},

mergulho:{t:'Mergulhar por baixo da onda',alt:'Mar com ondas e órbitas da água que diminuem com a profundidade',
 lead:'Quem mergulha sob a onda escapa do sacolejo. Mas depende da onda: a curta some logo abaixo da superfície, a longa chega ao fundo.',
 eq:m=>`A(z) = A<sub>0</sub> e<sup>−2π${m('z','f','z')}/${m('L','d','λ')}</sup>`,
 ctl:[{k:'L',l:'Comprimento da onda λ',c:'d',a:3,b:120,st:1,f:v=>v+' m'},{k:'z',l:'Profundidade do mergulhador z',c:'f',a:0,b:15,st:.1,f:v=>n1(v)+' m'}],
 pre:[['Marola de 6 m',{L:6,z:3}],['Onda de vento, 30 m',{L:30,z:3}],['Ondulação longa, 120 m',{L:120,z:3}]],
 num:s=>[['Balanço onde você está',n0(Math.exp(-2*PI*s.z/s.L)*100)+'% do da superfície','d'],['Cai para 37% a cada',n1(s.L/2/PI)+' m']],
 say:s=>{const q=Math.exp(-2*PI*s.z/s.L)*100;return`A ${n1(s.z)} m, o balanço é ${n0(q)}% do que há em cima. `+(q<10?'Quase calmaria.':q<50?'Já bem mais fraco.':'Você ainda sente a onda.')},
 draw(d,W,H,s,T,y0,g){const e=2.1/15,k=2*PI/s.L/e,A=.16,kv=Math.max(k,.35),f=T*Math.min(3,1.2*Math.sqrt(kv)),z1=2.1,am=q=>A*Math.exp(-2*PI*q/s.L),p=(x,q)=>[x+am(q)*Math.sin(f-k*x),-.55,z1-q*e+am(q)*Math.cos(f-k*x)];
  const R=cena3(g,W,H,T,y0,{...cam(.15,.14,6.4,1.15),cena:o=>{const n=120;o.folha(n,16,(u,v)=>{const x=-2.1+4.2*u,h=z1+A*Math.cos(f-k*x);return[x,-.6,h*v]},(u,v)=>mix([.03,.1,.32],[.25,.58,.85],v*v));o.folha(n,1,(u,v)=>{const x=-2.1+4.2*u;return[x,-.6+1.2*v,z1+A*Math.cos(f-k*x)]},'#8fd0ff')},
   frente:o=>{for(const q of[.3,2,4,6,8,10,12,14])for(let i=0;i<7;i++){const x=-1.8+i*.6,a=am(q);if(a>.006)o.linha(seq(24,u=>[x+a*Math.cos(u*2*PI),-.62,z1-q*e+a*Math.sin(u*2*PI)]),K.d,.01,.9);o.ponto([p(x,q)[0],-.62,p(x,q)[2]],.028,'#ffffff')}const m=p(.3,s.z);o.ponto([m[0],-.66,m[2]],.1,K.h)}});if(!R)return;
  const m=p(.3,s.z);rot3(d,R,'você',m,K.h,'left',14,5);rot3(d,R,'15 m',[2.1,-.6,0],K.f,'right',-4,-6,14)},
 casa:'Numa piscina com marolas, segure uma linha com pequenas boias presas a alturas diferentes. As de baixo quase não se mexem. No mar, só com supervisão.'},

cama:{t:'A bola na cama elástica',alt:'Cama elástica afundada por uma bola, com bolinhas em volta que sentem a inclinação',
 lead:'Uma bola pesada no meio afunda a cama inteira, até onde ela não encosta. Quem vê a lona pode adivinhar o peso que está ali.',
 eq:m=>`${m('S','h','S')} ∇²z = ${m('m','z','peso por área')}`,
 ctl:[{k:'m',l:'Massa no centro',c:'z',a:0,b:80,st:1,f:v=>v+' kg'},{k:'b',l:'Raio da carga',c:'d',a:10,b:60,st:1,f:v=>v+' cm'},{k:'S',l:'Tensão da lona S',c:'h',a:500,b:2000,st:50,f:v=>n0(v)+' N/m'}],
 pre:[['Criança em pé',{m:25,b:15,S:700}],['Adulto em pé',{m:70,b:15,S:900}],['Adulto deitado',{m:70,b:60,S:900}]],
 z:(s,r)=>{const a=1.8,b=s.b/100,q=s.m*G/2/PI/s.S;return r>=b?-q*Math.log(a/Math.min(r,a)):-q*(Math.log(a/b)+(1-r*r/b/b)/2)},
 num(s){return[['Afunda no centro',n0(-this.z(s,0)*100)+' cm','z'],['Afunda a 1 m do centro',n0(-this.z(s,1)*100)+' cm','f']]},
 say(s){return s.m?`A um metro da carga a lona ainda desce ${n0(-this.z(s,1)*100)} cm. O efeito vai muito além de onde está o peso.`:'Sem peso, a lona fica plana.'},
 draw(d,W,H,s,T,y0,g){const Z=r=>.95+this.z(s,r)*1.05;
  const R=cena3(g,W,H,T,y0,{...cam(.2,.45,6.2,.55),cena:o=>{for(let i=0;i<8;i++){const a=i*PI/4+.2;o.cano([1.85*Math.cos(a),1.85*Math.sin(a),0],[1.85*Math.cos(a),1.85*Math.sin(a),.95],.03,.03,CI,1,10)}o.folha(64,28,(u,v)=>{const t=u*2*PI,r=1.8*v+.001;return[r*Math.cos(t),r*Math.sin(t),Z(r)]},(u,v,p)=>mix([.22,.38,.72],[.06,.1,.3],lim((.95-p[2])/.7,0,1)));for(let i=1;i<=9;i++)o.linha(o.anel([0,0,Z(i*.2)+.008],i*.2),'#ffffff',.008,.6);for(let i=0;i<16;i++)o.linha(seq(20,u=>[1.8*u*Math.cos(i*PI/8),1.8*u*Math.sin(i*PI/8),Z(1.8*u)+.008]),'#ffffff',.006,.5);o.cano([0,0,.95],[0,0,.95],1.8,1.92,'#2f9e6b',1,56);if(s.m)o.bola([0,0,Z(0)+s.b/100*.6],s.b/100*.75+.04,K.z);
     for(let i=0;i<5;i++){const u=s.m?(i/5+T*.06*Math.sqrt(s.m/30))%1:.2,r=1.7-(1.65-s.b/100)*u*u,a=i*1.257+.4;o.bola([r*Math.cos(a),r*Math.sin(a),Z(r)+.05],.05,K.h)}}});if(!R)return;
  rot3(d,R,'bolinhas rolam para o centro',[0,-1.9,.95],K.h,'center',0,26,14)},
 casa:'Estique um pano ou uma meia-calça sobre uma tigela, prenda com elástico e ponha uma bolinha de gude no centro. Solte miçangas na beirada.'},

violao:{t:'O som da corda do violão',alt:'Corda vibrando como soma de harmônicos, com barras das amplitudes',
 lead:'A corda puxada não vibra numa onda só. Ela soma várias, e a mistura é o timbre. Puxar perto da ponta muda a receita.',
 eq:m=>`corda = ${m('n','d','Σ')} a<sub>s</sub>(${m('p','z','ponto')}) sen(sπx/L)`,
 ctl:[{k:'n',l:'Quantos harmônicos somar',c:'d',a:1,b:20,st:1,f:v=>String(v)},{k:'p',l:'Onde puxar a corda',c:'z',a:5,b:50,st:1,f:v=>v==50?'no meio':v+'% do comprimento'}],
 pre:[['Puxar no meio',{n:20,p:50}],['Perto da ponta',{n:20,p:10}],['Só o som fundamental',{n:1,p:50}]],
 a:(s,i)=>2*Math.sin(i*PI*s.p/100)/(i*i*PI*PI*s.p/100*(1-s.p/100)),
 num(s){const a=i=>Math.abs(this.a(s,i)/this.a(s,1));return[['2º harmônico',n0(a(2)*100)+'% do primeiro','f'],['3º harmônico',n0(a(3)*100)+'% do primeiro','f']]},
 say:s=>s.n==1?'Uma onda só: som puro, como o de um diapasão.':s.p>48?'Puxada no meio, os harmônicos pares somem. O som fica mais doce.':s.p<18?'Puxada perto da ponta, os harmônicos altos ficam fortes. O som fica mais metálico.':'A forma da corda é a soma de todas as ondas.',
 draw(d,W,H,s,T,y0,g){const N=90,f=T*1.6,Y=(x,t)=>{let z=0;for(let i=1;i<=s.n;i++)z+=this.a(s,i)*Math.sin(i*PI*x)*Math.cos(i*t);return z},hp=Math.min(150,(H-y0)*.32);
  const R=cena3(g,W,H,T,y0,{desl:[0,.22],...cam(.1,.2,5.8,.3),cena:o=>{o.caixa(0,0,-.5,2.15,.35,.16,'#a8683a');for(const x of[-2,2])o.caixa(x,0,-.34,.05,.3,.36,'#f4e3c0');const p=s.p/100;if(s.n>1)o.linha(seq(60,u=>[-2+4*u,0,.62*(u<p?u/p:(1-u)/(1-p))]),'#ffffff',.012,.7,1)},
   frente:o=>{for(let i=1;i<=Math.min(3,s.n);i++)o.linha(seq(N,u=>[-2+4*u,.3*i,.62*this.a(s,i)*Math.sin(i*PI*u)*Math.cos(i*f)]),K.f,.012,.75);o.neon(seq(N,u=>[-2+4*u,0,.62*Y(u,f)]),K.d,.026);o.ponto([-2+4*s.p/100,0,.62*Y(s.p/100,f)],.06,K.z)}});if(!R)return;
  const y=H-hp-12;vidro(g,12,y,W-24,hp);const w=(W-60)/20;for(let i=1;i<=20;i++){const a=Math.abs(this.a(s,i)/this.a(s,1)),h=Math.max(1,a*(hp-52));if(i<=s.n)barra(d,g,30+(i-1)*w,y+hp-24-h,w*.6,h,K.f);if(i%2||W>520)d.tag(String(i),30+(i-.7)*w,y+hp-7,K.ink,'center',11)}d.tag('força de cada harmônico',W-26,y+18,K.f,'right',13)},
 casa:'Puxe a mesma corda do violão no meio e depois bem perto do cavalete. A nota é a mesma, o timbre muda. Um aplicativo de espectro mostra as barras.'},

lago:{t:'A pedra no lago',alt:'Anéis de onda se abrindo num lago, com marcas da crista e do grupo',
 lead:'Jogue uma pedra e siga uma crista com os olhos. Em água funda ela nasce atrás do anel, atravessa e some na frente. O anel anda mais devagar que as cristas.',
 eq:m=>`c<sub>g</sub> = ${fr('c','2')}(1 + ${fr(`2k${m('h','f','h')}`,`senh 2k${m('h','f','h')}`)})`,
 ctl:[{k:'t',l:'Tempo',a:0,b:14,st:.05,f:v=>n1(v)+' períodos'},{k:'L',l:'Comprimento da onda λ',c:'h',a:.1,b:3,st:.05,f:v=>n2(v)+' m'},{k:'h',l:'Profundidade h',c:'f',a:-2,b:.5,st:.05,f:v=>dist(pot(v))}],play:{k:'t',a:0,b:14,d:14,l:'Jogar a pedra'},
 pre:[['Lago fundo',{t:8,L:.5,h:.3}],['Poça rasa',{t:5,L:.5,h:-2}],['No meio-termo',{t:7,L:.5,h:-1.1}]],
 w:s=>{const k=2*PI/s.L,q=k*pot(s.h),c=Math.sqrt(G/k*Math.tanh(q));return{c,n:.5*(1+(q>20?0:2*q/Math.sinh(2*q)))}},
 num(s){const w=this.w(s);return[['Velocidade da crista',n2(w.c)+' m/s','h'],['Velocidade do grupo',n2(w.c*w.n)+' m/s','d'],['Grupo ÷ crista',n2(w.n)]]},
 say(s){const n=this.w(s).n;return n<.55?'Água funda: a energia anda à metade da velocidade das cristas.':n>.95?'Água rasa: cristas e energia andam juntas, e o desenho se mantém.':'A energia anda mais devagar que as cristas.'},
 draw(d,W,H,s,T,y0,g){const n=this.w(s).n,M=8.5,e=2.2/M,rg=n*s.t,rc=8*n+(s.t-8),E=r=>Math.exp(-(((r-rg)/1.5)**2))*Math.min(1,s.t*2)/Math.sqrt(1+r*.35),A=(x,y)=>{const r=Math.hypot(x,y)/e;return .15*E(r)*Math.cos(2*PI*(r-s.t))*Math.min(1,r+.6)};
  const R=cena3(g,W,H,T,y0,{...cam(.3,.6,7.1,-.05),cena:o=>{o.terreno(A,(x,y,z)=>mix([.08,.3,.56],[.72,.9,1],lim(.4+z*4,0,1)),{n:150,b:-.35});o.linha(o.anel([0,0,.03],rg*e).filter(p=>Math.max(Math.abs(p[0]),Math.abs(p[1]))<2.2),K.d,.02);if(s.t<.5)o.bola([0,0,.5-s.t],.1,CI)},
   frente:o=>{const a=-.9,p=(r,z)=>[r*e*Math.cos(a),r*e*Math.sin(a),z];if(rg<M*1.2){o.linha([p(rg,.05),p(rg,.6)],K.d,.018);o.ponto(p(rg,.6),.055,K.d)}if(rc>0&&rc<M*1.2){o.linha([p(rc,.05),p(rc,.36)],K.h,.018);o.ponto(p(rc,.36),.055,K.h)}}});if(!R)return;
  const a=-.9;if(rg<M*1.2)rot3(d,R,'grupo',[rg*e*Math.cos(a),rg*e*Math.sin(a),.6],K.d,'center',0,-12);if(rc>0&&rc<M*1.2)rot3(d,R,'uma crista',[rc*e*Math.cos(a),rc*e*Math.sin(a),.36],K.h,'left',10,4)},
 casa:'Jogue uma pedra num lago calmo e filme. Escolha uma crista no meio do anel e siga: ela chega à frente e desaparece.'},

trovao:{t:'Contar os segundos do trovão',alt:'Raio numa nuvem e frente de som chegando até uma casa',
 lead:'A luz do raio chega na hora. O som vem depois, perto de 3 segundos para cada quilômetro.',
 eq:m=>`t = ${fr(m('d','f','d'),'c')},  c = √(γR${m('T','z','T')})`,
 ctl:[{k:'t',l:'Segundos depois do clarão',a:0,b:30,st:.1,f:v=>n1(v)+' s'},{k:'d',l:'Distância do raio d',c:'f',a:.3,b:8,st:.1,f:v=>n1(v)+' km'},{k:'T',l:'Temperatura do ar T',c:'z',a:-10,b:40,st:1,f:v=>v+' °C'}],play:{k:'t',a:0,b:30,d:12,l:'Cair o raio'},
 pre:[['Raio a 3 km',{t:5,d:3,T:25}],['Raio a 1 km',{t:2,d:1,T:25}],['Dia frio',{t:5,d:3,T:0}]],
 c:s=>Math.sqrt(1.4*287*(s.T+273.15)),
 num(s){const c=this.c(s);return[['Velocidade do som',n0(c)+' m/s','z'],['O trovão chega em',n1(s.d*1e3/c)+' s','h'],['O som já andou',n1(Math.min(s.t*c/1e3,99))+' km','d']]},
 say(s){const a=s.d*1e3/this.c(s);return s.t<a?`Ainda em silêncio. O trovão chega daqui a ${n1(a-s.t)} s.`:`Trovão! Foram ${n1(a)} s para ${n1(s.d)} km.`},
 draw(d,W,H,s,T,y0,g){const e=3.4/8.4,x0=-1.75,r=s.t*this.c(s)/1e3*e,X=x0+s.d*e,P=seq(9,u=>[x0+(u&&u<1?.1*Math.sin(u*40):0),0,1.55*(1-u)]),lu=s.t<.8||(T*1.3)%3<.15;
  const R=cena3(g,W,H,T,y0,{...cam(.1,.3,6.4,.6),cena:o=>{o.terreno(()=>0,[.22,.42,.3],{n:2,Y:1.1,b:-.2});for(const[a,b,c,q]of[[-.35,0,0,.3],[.3,.1,.02,.32],[0,-.1,.12,.36],[.55,0,-.02,.24]])o.bola([x0+a,b,1.75+c],q,lu?'#ffffff':'#a9b4cc',.2);o.caixa(X,0,0,.11,.11,.16,'#f4e3c0');o.folha(1,1,(u,v)=>[X-.14+.28*u,-.14+.14*v,.16+.12*v],'#a5452f');o.folha(1,1,(u,v)=>[X-.14+.28*u,.14-.14*v,.16+.12*v],'#a5452f');
    for(let i=0;i<4;i++){const q=r-i*.12;if(q>.02){const S=o.anel([x0,0,.02],q,90).filter(p=>p[0]<2.2&&Math.abs(p[1])<1.1&&p[0]>-2.2);for(let j=1;j<S.length;j++)if(Math.hypot(S[j][0]-S[j-1][0],S[j][1]-S[j-1][1])<.5)o.linha([S[j-1],S[j]],K.d,.022,1-i*.23);o.linha(seq(40,u=>[x0+q*Math.cos(u*PI/2),0,q*Math.sin(u*PI/2)]).filter(p=>p[2]<1.7&&p[0]<2.2),K.d,.018,(1-i*.23)*.7)}}},
   frente:o=>o.neon(P,lu?'#fff6b0':K.h,.026)});if(!R)return;
  rot3(d,R,'você',[X,0,.3],K.ink,'center',0,-12);if(r<3.8)rot3(d,R,'som',[x0+r,0,0],K.d,'center',0,24)},
 casa:'Na próxima tempestade, dentro de casa, conte os segundos entre o clarão e o trovão e divida por 3. Dá a distância em quilômetros.'},

bacia:{t:'A onda na assadeira',alt:'Assadeira com água balançando de um lado a outro',
 lead:'Levante um lado da assadeira e solte. A água vai e volta. Com mais água, vai e volta mais depressa.',
 eq:m=>`c = √(g ${m('H','f','H')}),  t = ${fr(`2${m('L','h','L')}`,'c')}`,
 ctl:[{k:'H',l:'Profundidade da água H',c:'f',a:.5,b:6,st:.1,f:v=>n1(v)+' cm'},{k:'L',l:'Comprimento da assadeira L',c:'h',a:20,b:80,st:1,f:v=>v+' cm'}],
 pre:[['Um dedo de água',{H:1.5,L:40}],['Assadeira cheia',{H:5,L:40}],['Forma comprida',{H:1.5,L:80}]],
 c:s=>Math.sqrt(G*s.H/100),
 num(s){const c=this.c(s);return[['Velocidade da onda',n0(c*100)+' cm/s','d'],['Vai e volta em',n2(2*s.L/100/c)+' s','h']]},
 say(s){const c=this.c(s);return`Com ${n1(s.H)} cm de água, a onda anda a ${n0(c*100)} cm/s e volta em ${n2(2*s.L/100/c)} s.`},
 draw(d,W,H,s,T,y0,g){const X=.8+1.3*(s.L-20)/60,h=.18+s.H*.11,f=fase(this,T,PI*this.c(s)/(s.L/100)),a=Math.min(.16,h*.45),z=x=>h+a*Math.cos(f)*Math.sin(PI*x/2/X),u=-Math.sin(f);
  const R=cena3(g,W,H,T,y0,{...cam(.35,.42,6,.35),cena:o=>{o.caixa(0,0,-.07,X+.05,.75,.07,CI);o.folha(50,6,(i,j)=>{const x=-X+2*X*i;return[x,-.7+1.4*j,z(x)]},(i,j,p)=>mix([.16,.45,.75],[.62,.86,1],lim((p[2]-h)/a*.5+.5,0,1)));o.folha(50,4,(i,j)=>{const x=-X+2*X*i;return[x,-.7,z(x)*j]},'#2f7dbb');o.folha(1,1,(i,j)=>[X,-.7+1.4*i,z(X)*j],'#2f7dbb');o.caixa(0,0,0,X+.03,.73,1.05,VI,.14);o.linha([[-X,-.73,1.05],[X,-.73,1.05],[X,.73,1.05],[-X,.73,1.05],[-X,-.73,1.05]],'#ffffff',.014)},
   frente:o=>{const k=.8*u;if(Math.abs(k)>.08)o.seta([-k/2,-.76,h*.5],[k/2,-.76,h*.5],K.d,.05);o.linha([[-X-.15,-.73,0],[-X-.15,-.73,h]],K.f,.025)}});if(!R)return;
  rot3(d,R,'H',[-X-.15,-.73,h/2],K.f,'right',-10,5,18)},
 casa:'Assadeira com um dedo de água: levante um lado, solte e conte dez idas e voltas. Ponha mais água e conte de novo. Dá para achar g com as duas medidas.'},

riacho:{t:'A onda parada atrás da pedra',alt:'Riacho com uma pedra e ondas paradas rio abaixo',
 lead:'Atrás da pedra do riacho há ondas que não saem do lugar. Elas andam contra a correnteza na mesma velocidade em que a água as leva.',
 eq:m=>`λ = ${fr(`2π ${m('U','d','U')}²`,'g')}`,
 ctl:[{k:'U',l:'Correnteza U',c:'d',a:.3,b:2,st:.05,f:v=>n2(v)+' m/s'},{k:'h',l:'Tamanho da pedra',c:'z',a:2,b:20,st:1,f:v=>v+' cm'}],
 pre:[['Riacho',{U:.8,h:10}],['Água lenta',{U:.4,h:10}],['Corredeira',{U:1.6,h:15}]],
 num:s=>{const l=2*PI*s.U**2/G;return[['Distância entre as ondas',dist(l),'d'],['Velocidade da onda contra a água',n2(s.U)+' m/s']]},
 say:s=>`A água passa, o desenho fica. As cristas estão a ${dist(2*PI*s.U**2/G)} uma da outra.`,
 draw(d,W,H,s,T,y0,g){const l=.3+1.25*s.U**2/4*1.6,k=2*PI/l,a=.03+.1*Math.sqrt(s.h/20),x0=-1.2,A=(x,y)=>{const u=x-x0,q=Math.exp(-((y/(.45+.12*Math.max(0,u)))**2));return u<-.1?a*.9*Math.exp(-((u+.2)**2)/.04)*q:-a*Math.cos(k*u)*Math.exp(-Math.max(0,u)/2.6)*q*Math.min(1,(u+.1)*6)};
  const R=cena3(g,W,H,T,y0,{...cam(.25,.42,6.2,0),cena:o=>{o.terreno(A,(x,y,z)=>mix([.1,.36,.6],[.75,.92,1],lim(.4+z*4.5,0,1)),{n:150,m:60,Y:1.2,b:-.5});const r=.12+.2*s.h/20;o.bola([x0,0,-.02],r,'#7d7468',.1);for(let i=0;i<26;i++){const y=-1.1+2.2*((i*.618)%1),x=((i*.377*4.4+T*s.U*.8)%4.4)-2.2;if(Math.hypot(x-x0,y)>r+.05)o.ponto([x,y,A(x,y)+.03],.028,'#ffffff')}},
   frente:o=>{o.seta([-2.1,-1.35,.1],[-2.1+.35+s.U*.45,-1.35,.1],K.d,.055);const p=x0+l/2,y=-.1;if(p+l<2.2)for(const x of[p,p+l])o.linha([[x,y,A(x,y)+.03],[x,y,.42]],K.h,.014);if(p+l<2.2)o.linha([[p,y,.42],[p+l,y,.42]],K.h,.02)}});if(!R)return;
  rot3(d,R,'correnteza',[-1.7,-1.35,.1],K.d,'center',0,28,14);if(x0+1.5*l<2.2)rot3(d,R,dist(2*PI*s.U**2/G),[x0+l,-.1,.42],K.h,'center',0,-12,16)},
 casa:'Olhe atrás de uma pedra num riacho raso. Jogue uma folha: ela passa por cima das ondas, e as ondas ficam. Com a correnteza mais forte, a distância entre elas aumenta.'},

balanco:{t:'Empurrar o balanço na hora certa',alt:'Balanço de parque empurrado em ritmo, com curva de ressonância',
 lead:'Empurrões fracos, no ritmo certo, levam o balanço lá no alto. Fora do ritmo, a mesma força quase não faz nada.',
 eq:m=>`A = ${fr(m('F','z','F'),`√((ω<sub>0</sub>² − ${m('P','d','ω')}²)² + (${m('e','h','ε')}ω)²)`)}`,
 ctl:[{k:'P',l:'Um empurrão a cada',c:'d',a:1.5,b:5,st:.05,f:v=>n2(v)+' s'},{k:'F',l:'Força do empurrão F',c:'z',a:.02,b:.15,st:.01,f:v=>n2(v)+' m/s² por metro'},{k:'L',l:'Comprimento da corda',c:'f',a:1,b:4,st:.1,f:v=>n1(v)+' m'},{k:'e',l:'Freio do ar ε',c:'h',a:.1,b:.6,st:.01,f:v=>n2(v)+' s⁻¹'}],
 pre:[['No ritmo',{P:3.15,F:.12,L:2.5,e:.12}],['Depressa demais',{P:2,F:.12,L:2.5,e:.12}],['Devagar demais',{P:4.6,F:.12,L:2.5,e:.12}]],
 r:(s,P=s.P)=>{const w=2*PI/P,a=G/s.L-w*w,b=s.e*w;return{A:s.F/Math.hypot(a,b),f:Math.atan2(b,a)}},
 num(s){return[['Ritmo natural do balanço',n2(2*PI*Math.sqrt(s.L/G))+' s','f'],['Ângulo que alcança',n0(this.r(s).A*180/PI)+'°','z']]},
 say(s){const q=s.P/(2*PI*Math.sqrt(s.L/G));return Math.abs(q-1)<.04?'Cada empurrão chega na hora certa e soma com o anterior.':q<1?'Empurrões rápidos demais: metade deles atrapalha.':'Empurrões lentos demais: o balanço só acompanha a sua mão.'},
 draw(d,W,H,s,T,y0,g){const q=this.r(s),f=T*2*PI/s.P,a=Math.min(1.3,q.A)*Math.cos(f-q.f),l=.7+1.15*s.L/4,z=2.2,p=[l*Math.sin(a),0,z-l*Math.cos(a)],F=Math.cos(f),pw=W>560;
  const R=cena3(g,W,H,T,y0,{desl:pw?[-.3,0]:[0,0],larg:pw?1.2:1,...cam(.25,.15,6.6,1.15),cena:o=>{o.terreno(()=>0,[.3,.52,.33],{n:2,Y:1,b:-.15});for(const y of[-.6,.6])for(const x of[-.5,.5])o.linha([[x,y,0],[0,y,z]],CI,.05);o.linha([[0,-.6,z],[0,.6,z]],CI,.06);for(const y of[-.2,.2])o.linha([[0,y,z],[p[0],y,p[2]]],'#ffffff',.014);o.caixa(p[0],0,p[2]-.03,.16,.26,.05,'#c0487a');gente(o,p[0],0,p[2]+.02,.62,'#3567b8');o.linha(seq(30,u=>{const t=Math.min(1.3,q.A)*(2*u-1);return[l*Math.sin(t),-.35,z-l*Math.cos(t)]}),K.z,.012,1,1)},
   frente:o=>{if(Math.abs(F)>.15)o.seta([p[0]-Math.sign(F)*.75*Math.abs(F)-.0*F,-.3,p[2]+.3],[p[0]-Math.sign(F)*.12,-.3,p[2]+.3],K.d,.05)}});if(!R)return;
  if(pw){const w=W*.3,x=W-w-12,y=y0+8,h=H-y-14;vidro(g,x,y,w,h);const X=P=>x+16+(w-32)*(P-1.5)/3.5,Y=A=>y+h-40-(h-76)*Math.min(1.3,A)/1.3;brilho(d,seq(120,u=>{const P=1.5+3.5*u;return[X(P),Y(this.r(s,P).A)]}),K.z,2.5);d.disc(X(s.P),Y(q.A),7,'#ffffff');const P0=2*PI*Math.sqrt(s.L/G);d.line([[X(P0),y+30],[X(P0),y+h-40]],K.f,1.5,[4,4]);d.tag('ângulo',x+w/2,y+20,K.z,'center',13);for(const P of[2,3,4,5])d.tag(String(P),X(P),y+h-24,K.ink,'center',12);d.tag('empurrão a cada (s)',x+w/2,y+h-8,K.d,'center',12)}},
 casa:'Pendure uma chave num barbante e sopre de leve em ritmo constante. Só num ritmo ela começa a balançar de verdade. Encurte o barbante e o ritmo certo muda.'}};

const L=(cap,id,c,igual,falha)=>{const x=CAP[cap].exps.find(e=>e.id==id),o={...C[c]},tm=[];if(!o.ref){const m=(k,cor,t)=>{let i=tm.findIndex(e=>e.k==k);if(i<0){const q=o.ctl.find(e=>e.k==k);i=tm.push({n:q.l,c:cor,k,t:'O controle deste termo vai e volta. Acompanhe a cena.'})-1}return`<span data-t="${i}" class="${cor}">${t}</span>`};o.eq=C[c].eq(m);o.tm=tm}
 o.ref='No lugar de: '+x.n+', do capítulo '+cap+'.';x.dia={...o,n:o.t,id:id+'-dia',igual,falha}};
C.xicara={...CAP[5].exps.find(e=>e.id=='xicara'),casa:'Mexa o chá com folhas soltas, tire a colher e espere. As folhas se juntam no centro do fundo.'};

L(1,'escala','ralo','A pergunta é a mesma: quanto a Terra gira enquanto o fenômeno acontece? Na pia, quase nada. Num ciclone de vários dias, muitas vezes.','O tempo da pia é o de esvaziar, não o de atravessar o fenômeno. E a água gira por conservar o giro que já tinha, como a patinadora que fecha os braços.');
L(1,'pressao','canudo','O que move o fluido é a diferença de pressão, e ele vai do lado de maior pressão para o de menor.','No canudo a força é vertical e para quando o peso da coluna equilibra a diferença. O vento é quase horizontal, e quem o equilibra é Coriolis, não o peso.');
L(1,'viscosidade','mel','Cada camada arrasta a vizinha, e a que toca o sólido fica parada.','O mel escorre em camadas lisas. O ar junto ao chão é turbulento: quem carrega o movimento são os turbilhões, muito mais eficazes que as moléculas.');
L(1,'centrifuga','carro','Quem faz a curva acelera para o centro. Quem está dentro inventa uma força para fora para explicar por que sente o empurrão.','No carro a força para o centro vem do atrito do pneu e tem limite. Na bola, vem da corda. Na atmosfera, vem da pressão e de Coriolis.');
L(1,'gravidade','balde','A superfície de um líquido se acomoda de frente para a soma da gravidade com a centrífuga. O oceano faz isso com a Terra inteira.','No balde a gravidade tem direção fixa e só o giro muda. Na Terra ela aponta para o centro, e o efeito aparece como um leve achatamento do planeta.');
L(1,'referencial','carrossel','O movimento é o mesmo. Muda só quem descreve: do chão é reta, de cima do que gira é curva.','No experimento da Terra o objeto é puxado de volta ao polo e oscila. No carrossel a bola simplesmente vai embora.');
L(1,'coriolis','carrossel','O desvio cresce com o giro e com o tempo de voo, e troca de lado quando o giro troca de sentido. Giro horário imita o Hemisfério Sul: desvio para a esquerda.','O carrossel dá voltas em segundos, e a Terra, em um dia. Por isso numa bola comum o efeito da Terra não se vê. E no carrossel a centrífuga também age; na Terra, ela já está embutida na gravidade.');
L(1,'hidrostatica','piscina','A pressão em qualquer ponto é o peso do que está acima.','A água quase não se comprime, então a pressão cresce em linha reta. O ar se comprime, e por isso a pressão cai em curva, depressa embaixo e devagar em cima.');
L(1,'espessura','balao','O mesmo ar, mais quente, ocupa mais espaço. Na atmosfera, isso levanta as superfícies de pressão.','O balão cresce para todos os lados. A coluna de ar só cresce para cima, porque tem outras colunas em volta. Além disso, a borracha aperta um pouco; e perto de −190 °C o ar começa a virar líquido, e o balão murcha ainda mais.');

L(2,'derivada','corredor','Duas causas para a mesma mudança: o lugar muda ou você muda de lugar. É a diferença entre ∂T/∂t e DT/Dt.','Aqui quem anda é o termômetro e o ar fica parado. Na estação é o contrário: o termômetro está preso e o ar passa. Por isso o sinal da advecção se inverte.');
L(2,'rossby','ralo','Com pouco tempo, a rotação da Terra não conta: número de Rossby enorme. Com muito tempo, ela aparece.','A cena mostra o tempo, e não o número de Rossby direto. Ele compara a aceleração do fluido com Coriolis, e na pia essa razão passa de mil.');
L(2,'hidrostatica','elevador','Subir em velocidade constante não exige sobra de força. Só a aceleração desfaz o empate entre apoio e peso.','No elevador, 1 m/s² é normal. No ar dos grandes sistemas a aceleração vertical é milhões de vezes menor que g, e o equilíbrio é quase perfeito.');
L(2,'continuidade','mangueira','O que entra tem de sair. Se um caminho estreita, o outro acelera.','Na mangueira a passagem estreita é que acelera a água. Na atmosfera não há parede: se o ar se junta embaixo, a saída é para cima. E o ar é mais denso perto do chão.');
L(2,'potencial','bomba','Comprimir esquenta e expandir esfria, sem trocar calor. É o que acontece com o ar que desce e com o ar que sobe.','Na bomba o metal rouba calor, e a temperatura real fica abaixo da calculada. Na atmosfera as parcelas são enormes e trocam pouco calor no caminho.');
L(2,'estabilidade','rolha','Fora do lugar de equilíbrio surge uma força de volta. O resultado é um sobe e desce com ritmo próprio.','A rolha tem um degrau de densidade entre água e ar. Na atmosfera a densidade muda aos poucos, e a mola vem da diferença entre Γ e 9,8 °C por km. E a rolha para logo, freada pela água.');
L(2,'termica','quarto','A temperatura muda pela soma do que é trazido com o que é produzido ali. Duas parcelas grandes podem se anular.','No quarto falta a terceira parte: subir e esfriar por expansão. Na atmosfera ela costuma ser tão grande quanto as outras.');

L(3,'cartas','trilha','Linhas mais juntas, rampa mais íngreme. A leitura do mapa é a mesma.','Na trilha a água desce a ladeira. O vento dos grandes sistemas não desce: corre ao longo das linhas, por causa de Coriolis.');
L(3,'gradiente','carro','Fazer a curva exige uma sobra de força para o centro, e curva fechada com velocidade exige mais.','No carro a força é só o atrito. No vento, são duas: pressão e Coriolis. Por isso o ar pode girar em torno da alta e da baixa, com ventos diferentes.');
L(3,'ciclostrofico','balde','A água sobe na borda até a rampa empurrar o bastante para dentro. É o mesmo equilíbrio entre pressão e centrífuga, sem Coriolis.','O balde gira inteiro, como um disco. No tornado só o miolo gira assim; fora dele o vento diminui com a distância.');
L(3,'trajetoria','jato','A fotografia do jato é uma coisa e o caminho da gota é outra. Com a baixa é igual: o desenho do vento agora não é o caminho da parcela.','O jato mostra gotas que saíram do mesmo lugar em horas diferentes, o que se chama linha de emissão. A carta mostra a direção do vento em todos os lugares no mesmo instante.');
L(3,'vertical','caixa','O resultado é a diferença pequena entre dois números grandes. Um erro pequeno neles vira um erro enorme na resposta.','Na caixa basta olhar o nível para conferir. Não existe régua parecida para o movimento vertical dos grandes sistemas. Por isso se usam outros métodos, como a equação ômega.');
L(3,'tendencia','chamine','Ar mais quente pesa menos, e a pressão embaixo diminui.','Na chaminé a parede separa o ar leve do pesado. Na baixa térmica não há parede: a pressão só cai se uma parte do ar sair da coluna, pelos lados e em altitude.');

L(4,'circulacao','rio','Vorticidade é o giro de uma rodinha solta no fluido. Basta que um lado corra mais que o outro.','O rio tem cisalhamento só numa direção. No ar, as duas parcelas ∂v/∂x e ∂u/∂y podem somar ou se cancelar.');
L(4,'brisa','porta','O lado frio empurra por baixo e o quente volta por cima. O motor é o contraste de temperatura.','Na porta o circuito tem poucos metros e se ajusta em segundos. Na brisa são dezenas de quilômetros e horas: dá tempo de Coriolis desviar o vento.');
L(4,'jato','rio','O jato é um rio no ar: a rodinha gira para um lado em cada margem e não gira no meio.','As margens do rio seguram a água por atrito. O jato não tem margem: quem define a largura dele é o contraste de temperatura.');
L(4,'estiramento','patins','Juntar a massa perto do eixo acelera o giro. A coluna que estica também fica mais fina.','A patinadora parte de um giro que já tinha. A coluna de ar pode parecer parada e mesmo assim ganhar giro, porque já girava com a Terra. E a patinadora não fica mais alta ao fechar os braços.');
L(4,'potencial','patins','O que se conserva é uma combinação de giro e forma. Mudou a forma, o giro se ajusta.','Para a patinadora o chão não muda. Para a coluna de ar, mudar de latitude também conta, porque f muda.');

L(5,'turbilhoes','cafe','Mexer troca porções inteiras de lugar e mistura muito mais depressa que as moléculas sozinhas. Os turbilhões são as colheres da atmosfera.','No café você mexe de fora. No ar, quem mexe é o próprio aquecimento do chão e o vento.');
L(5,'richardson','garrafa','A diferença de velocidade tenta enrolar a divisa, e a diferença de peso tenta alisá-la. O limite é o mesmo, perto de 0,25.','Na garrafa há uma divisa nítida. No ar, a temperatura e o vento mudam aos poucos com a altura, e a conta é feita por camadas.');
L(5,'mistura','bici','O arrasto cresce com o quadrado da velocidade, até empatar com a força que empurra.','Na ladeira só há duas forças, na mesma reta. No vento entra Coriolis, de lado. Por isso o atrito não só freia: também faz o vento cruzar as isóbaras.');
L(5,'logaritmo','praia','É o próprio perfil logarítmico, só que na altura do seu corpo.','A fórmula vale bem acima das irregularidades do chão. Entre as folhas da grama, ou atrás de uma duna, o vento não segue essa curva. A temperatura do ar também muda o perfil.');
L(5,'bombeamento','xicara','O atrito no fundo freia o líquido, que escorre para o centro e sobe. É o bombeamento de Ekman, dentro da xícara.','Na xícara só existe o giro da colher. No ciclone, o giro que manda é o da Terra, e por isso há f na fórmula. Na xícara a viscosidade é das moléculas; no ar, dos turbilhões.');
L(5,'decaimento','xicara','O giro acaba muito antes do que o atrito direto explicaria, porque a circulação no fundo freia o líquido inteiro.','A xícara para por completo. O ciclone costuma receber energia do contraste de temperatura enquanto o atrito o freia.');

L(6,'balanco','caixa','O que não se consegue medir sai como o que falta na conta: a divergência, aqui, e o ganho da caixa, lá.','Na caixa a conta é de litros. Aqui ela é de giro, e o resultado depende também da latitude.');
L(6,'alcance','mergulho','O tamanho da onda decide até onde o efeito chega: a curta morre perto, a longa vai longe. A queda é exponencial nas duas.','No mar a causa está na superfície e o efeito desce pela própria água. Na atmosfera a ligação entre os níveis depende da rotação da Terra e da estabilidade do ar.');
L(6,'inversao','cama','Uma anomalia num só lugar muda a forma em volta, mesmo longe dela. Conhecendo a carga e as bordas, acha-se a forma toda.','A lona responde só para os lados. A anomalia de vorticidade potencial age em três dimensões e cria vento em torno dela, em vez de puxar o ar para dentro como a bola faz com as bolinhas.');

L(7,'fourier','violao','Uma forma complicada é a soma de ondas simples. A lista das amplitudes é a receita.','A corda tem pontas presas, e o círculo de latitude se fecha nele mesmo. Na corda todas as ondas andam com a mesma velocidade; na atmosfera cada uma tem a sua.');
L(7,'grupo','lago','Crista e grupo têm velocidades diferentes, e a energia viaja com o grupo.','O lago se espalha em círculos e perde altura. No experimento as ondas vão numa direção só. E no lago a crista é sempre mais rápida ou igual; em outras ondas pode ser o contrário.');
L(7,'som','trovao','A velocidade do som depende só da temperatura, e o tempo de espera mede a distância.','O trovão real vem de um raio comprido, de vários quilômetros, e por isso ronca por segundos. O vento e as camadas de ar também entortam o caminho.');
L(7,'rasa','bacia','A velocidade é √(gH) nas duas. Quanto mais fundo, mais depressa.','Na assadeira a onda bate na parede e volta. O tsunami atravessa um oceano, e cresce ao chegar ao raso.');
L(7,'interna','oleo','Com diferença pequena de densidade a mola é fraca, e tudo acontece em câmera lenta.','A garrafa tem uma só divisa, e a onda anda ao longo dela. No ar a densidade muda aos poucos, e a onda também sobe, levando energia inclinada para cima.');
L(7,'montanha','riacho','Um obstáculo parado numa corrente cria ondas que não saem do lugar. O fluido passa por elas.','No riacho a mola é a superfície da água, e a onda fica presa nela, rio abaixo. No ar a mola é a estabilidade, e a onda pode subir até a estratosfera.');
L(7,'ajuste','bacia','Um desnível solto vira ondas que se espalham com velocidade √(gH).','Na assadeira a água termina plana, porque a rotação não conta. Na atmosfera Coriolis segura parte do desnível, e sobra um vento em equilíbrio. É exatamente o que a assadeira não mostra.');
L(7,'trem','lago','Um distúrbio isolado se abre numa fila de cristas, e a energia não anda com a velocidade delas.','A diferença é invertida. No lago fundo a energia anda mais devagar que as cristas. No trem de Rossby do primeiro botão ela anda mais depressa, e por isso surgem ondas novas na frente. Além disso, o lago se abre para todos os lados e a onda de Rossby tem lado preferido.');
L(7,'ressonancia','balanco','A mesma força dá resposta enorme quando combina com o ritmo natural, e o atrito impede que cresça sem fim.','No balanço o empurrão varia no tempo. Nas montanhas a força está parada, e quem precisa combinar é o vento: há ressonância quando a onda livre ficaria parada sobre a serra.');

// ---------- Capítulos 8 e 9
C.lapis={t:'O lápis em pé na ponta',alt:'Lápis equilibrado na ponta que cai cada vez mais depressa',
 lead:'Equilibre um lápis na ponta. Um desvio menor que a espessura de um fio de cabelo basta: ele cresce devagar no começo e depressa no fim.',
 eq:m=>`θ ≈ ½ ${m('e','z','θ<sub>0</sub>')} e<sup>αt</sup>,  α = √(3g/2${m('L','f','L')})`,
 ctl:[{k:'t',l:'Tempo',a:0,b:1.5,st:.01,f:v=>n2(v)+' s'},{k:'e',l:'Desvio inicial θ₀',c:'z',a:-5,b:1,st:.1,f:v=>(v<-1.9?sci(pot(v)):nf(pot(v),v<0?2:1))+'°'},{k:'L',l:'Comprimento L',c:'f',a:.08,b:1.5,st:.02,f:v=>n0(v*100)+' cm'}],play:{k:'t',a:0,b:1.5,d:5,l:'Soltar o lápis'},
 pre:[['Lápis quase perfeito',{t:.75,e:-2,L:.18}],['Inclinado 1 grau',{t:.35,e:0,L:.18}],['Cabo de vassoura',{t:1.1,e:-1,L:1.2}]],
 a:s=>Math.sqrt(1.5*G/s.L),th(s){const a=this.a(s);let x=rad(pot(s.e)),v=0;for(let t=0;t<s.t&&x<PI/2;t+=.0025){v+=a*a*Math.sin(x)*.0025;x+=v*.0025}return Math.min(PI/2,x)},
 num(s){const a=this.a(s);return[['Ângulo agora',nf(this.th(s)*180/PI,this.th(s)<.02?3:1)+'°','z'],['O desvio dobra a cada',n2(Math.LN2/a)+' s','f']]},
 say(s){const q=this.th(s)*180/PI;return q>=89?'Caiu. Quase toda a queda aconteceu no último instante.':q<3?'Parece parado em pé, mas o desvio já está dobrando sem parar.':'Agora a queda fica visível. Começou muito antes disso.'},
 draw(d,W,H,s,T,y0,g){const q=this.th(s),L=1.25+.35*lim(s.L,0,1),P=r=>[r*Math.sin(q),0,.02+r*Math.cos(q)],e=.05;
  const R=cena3(g,W,H,T,y0,{...cam(.25,.2,5.6,.8),cena:o=>{o.terreno(()=>0,hexa(MA),{n:2,Y:1,b:-.16});o.cano(P(0),P(.22),.004,e,'#e8c79a',1,20);o.cano(P(0),P(.07),.003,.017,'#333c4a',1,16);o.cano(P(.22),P(L),e,e,'#f1b52b',1,20);o.cano(P(L),P(L+.09),e,e,'#e0736a',1,20);o.linha([[0,0,.02],[0,0,L+.35]],'#ffffff',.008,.8,2);o.linha(seq(24,u=>[L*.7*Math.sin(q*u),0,.02+L*.7*Math.cos(q*u)]),K.z,.018)},frente:o=>{const v=Math.min(.7,q*this.a(s)*.12);if(v>.06&&q<1.5)o.seta(P(L*.8),[P(L*.8)[0]+v*Math.cos(q),0,P(L*.8)[2]-v*Math.sin(q)],K.d,.05)}});if(!R)return;
  rot3(d,R,'equilíbrio',[0,0,L+.35],K.ink,'center',0,-10,14);if(q>.05)rot3(d,R,nf(q*180/PI,0)+'°',P(L*.5),K.z,'left',26,0,16)},
 casa:'Solte um cabo de vassoura e um lápis em pé ao mesmo tempo. O cabo demora mais a cair: com objeto maior, o desvio dobra mais devagar.'};
C.aquario={t:'Duas águas e uma divisória',alt:'Aquário com água salgada e doce que se rearranjam quando a divisória sai',
 lead:'Água salgada e colorida de um lado, água doce do outro. Puxe a divisória: ninguém empurra, e mesmo assim tudo se move.',
 eq:m=>`U ≈ ½[g ${fr(m('r','z','δρ'),'ρ')} ${m('H','f','H')}]<sup>1/2</sup>`,
 ctl:[{k:'t',l:'Tempo',a:0,b:12,st:.1,f:v=>n1(v)+' s'},{k:'r',l:'Diferença de densidade δρ/ρ',c:'z',a:0,b:5,st:.1,f:v=>n1(v)+'%'},{k:'H',l:'Profundidade H',c:'f',a:5,b:30,st:1,f:v=>v+' cm'}],play:{k:'t',a:0,b:12,d:8,l:'Puxar a divisória'},
 pre:[['Água com sal',{t:2.5,r:2.5,H:15}],['Com a divisória',{t:0,r:2.5,H:15}],['Pouco sal',{t:2.5,r:.3,H:15}],['Mesma água',{t:5,r:0,H:15}]],
 u:s=>.5*Math.sqrt(G*s.r/100*s.H/100),
 num(s){const u=this.u(s);return[['Velocidade da ponta',n1(u*100)+' cm/s','d'],['Chega ao fim do aquário em',u?tempo(.3/u):'nunca']]},
 say(s){const u=this.u(s);return!s.r?'Pesos iguais: nada se move. Não há energia guardada.':s.t<=0?'A água pesada está alta demais de um lado. Há energia guardada na diferença.':u*s.t<.3?`A água salgada escorre por baixo, a ${n1(u*100)} cm/s, e a doce volta por cima.`:'A salgada ficou embaixo e a doce em cima. Acabou a energia para gastar.'},
 draw(d,W,H,s,T,y0,g){const X=1.8,Y=.5,h=.55+.7*s.H/30,x=lim(this.u(s)*s.t/.3,0,1),f=lim((this.u(s)*s.t-.3)/.5,0,1),zi=p=>s.t<=0||!s.r?(p<0?h:0):(()=>{const L=x*X;if(p<-L)return h;if(p>L)return 0;const a=h/2*(1-Math.tanh(p/L*2)/Math.tanh(2)*(1-f));return a})();
  const R=cena3(g,W,H,T,y0,{...cam(.3,.24,5.8,.5),cena:o=>{o.caixa(0,0,-.1,X+.2,Y+.2,.1,MA);const n=120,xs=u=>X*(2*u-1);for(const y of[-Y,Y])o.folha(n,1,(u,v)=>[xs(u),y,zi(xs(u))*v],'#d0543c');o.folha(n,1,(u,v)=>[xs(u),Y*(2*v-1),zi(xs(u))+.002],'#ef7d5d');o.folha(1,1,(u,v)=>[-X,Y*(2*u-1),zi(-X)*v],'#d0543c');o.folha(n,1,(u,v)=>[xs(u),-Y,zi(xs(u))+(h-zi(xs(u)))*v],AG,.6);o.folha(1,1,(u,v)=>[X,Y*(2*u-1),zi(X)+(h-zi(X))*v],AG,.6);o.folha(1,1,(u,v)=>[xs(u),Y*(2*v-1),h+.004],VI,.25);o.folha(1,1,(u,v)=>[xs(u),-Y-.01,(h+.25)*v],VI,.14);if(s.t<=0)o.caixa(0,0,0,.025,Y,h+.2,'#eef3f8');for(const a of[-X,X])for(const b of[-Y,Y])o.linha([[a,b,0],[a,b,h+.25]],'#ffffff',.012,.8)},
   frente:o=>{if(s.r&&s.t>0&&x<1){o.seta([x*X-.6,-Y-.05,.1],[x*X-.05,-Y-.05,.1],K.d,.05);o.seta([-x*X+.6,-Y-.05,h-.1],[-x*X+.05,-Y-.05,h-.1],K.d,.05)}}});if(!R)return;
  rot3(d,R,'salgada',[-X*.75,-Y,h*.35],K.ink,'center',0,0,16);rot3(d,R,'doce',[X*.75,-Y,h*.65],K.ink,'center',0,0,16)},
 casa:'Num pote retangular, segure um cartão bem justo no meio. De um lado, água com sal e corante; do outro, água pura. Puxe o cartão.'};
C.tanque={t:'Uma bacia girando com gelo no meio',alt:'Bacia girando com centro frio, borda quente e ondas em volta',
 lead:'Gelo no centro é o polo, água morna na borda é o equador, e a bacia gira. Com giro lento, nada. Com giro mais rápido, aparecem ondas e redemoinhos.',
 eq:m=>`L<sub>R</sub> = ${fr(`√(g α ${m('dT','z','δT')} ${m('H','h','H')})`,`2${m('w','f','Ω')}`)}`,
 ctl:[{k:'w',l:'Giro da bacia Ω',c:'f',a:.5,b:20,st:.5,f:v=>n1(v)+' voltas por minuto'},{k:'dT',l:'Diferença de temperatura',c:'z',a:1,b:25,st:1,f:v=>v+' °C'},{k:'H',l:'Profundidade da água',c:'h',a:3,b:15,st:1,f:v=>v+' cm'}],
 pre:[['Ondas como as do tempo',{w:5,dT:8,H:8}],['Giro lento',{w:1,dT:8,H:8}],['Giro rápido',{w:18,dT:8,H:8}]],
 r(s){const f=2*s.w*2*PI/60,L=Math.sqrt(G*2e-4*s.dT*s.H/100)/f,n=2*PI*.12/(3.9*L);return{L,n,m:Math.min(14,Math.round(n))}},
 num(s){const r=this.r(s);return[['Raio de deformação',n1(r.L*100)+' cm','f'],['Ondas em volta da bacia',r.n<1.5?'nenhuma':'cerca de '+r.m,'z']]},
 say(s){const r=this.r(s);return r.n<1.5?'O giro é fraco. A água fria escorre pelo fundo e a morna volta por cima, sem ondas.':r.m<9?`A bacia escolhe cerca de ${r.m} ondas, que levam calor da borda para o centro.`:'Giro rápido: as ondas ficam pequenas e viram redemoinhos desordenados.'},
 draw(d,W,H,s,T,y0,g){const r=this.r(s),m=r.n<1.5?0:r.m,fa=fase(this,T,.25),A=m?Math.min(.3,1.5/m)*.75:0,te=(x,y)=>{const R=Math.hypot(x,y),a=Math.atan2(y,x)-fa,on=A*(Math.sin(m*a+R*2)+(m>8?.6*Math.sin((m+3)*a-R*5+T*.4):0));return lim((R-.95+on*Math.sin(PI*lim((R-.35)/1.2,0,1)))*2.1,-1,1)};
  const R=cena3(g,W,H,T,y0,{...cam(.2,.78,6,.1),cena:o=>{o.cano([0,0,-.15],[0,0,.0],1.75,1.75,'#8c6a48',1,56);o.folha(96,40,(u,v)=>{const a=u*2*PI,q=.34+1.26*v;return[q*Math.cos(a),q*Math.sin(a),.42]},(u,v)=>{const a=u*2*PI,q=.34+1.26*v;return tons(te(q*Math.cos(a),q*Math.sin(a))*.95)});o.cano([0,0,0],[0,0,.55],1.62,1.62,VI,.25,56);o.linha(o.anel([0,0,.55],1.62),'#ffffff',.02);o.cano([0,0,0],[0,0,.6],.34,.34,'#cfe8f7',1,40,2);for(let i=0;i<7;i++){const a=i*2.4,q=i?.2:0;o.bola([q*Math.cos(a),q*Math.sin(a),.62],.1,'#f2fbff',.3)}o.linha(seq(40,u=>[1.9*Math.cos(u*4.6),1.9*Math.sin(u*4.6),.2]),K.f,.025)},
   frente:o=>{const a=4.6;o.seta([1.9*Math.cos(a),1.9*Math.sin(a),.2],[1.9*Math.cos(a)-.35*Math.sin(a),1.9*Math.sin(a)+.35*Math.cos(a),.2],K.f,.05)}});if(!R)return;
  rot3(d,R,'gelo',[0,0,.7],K.f,'center',0,-14,15);rot3(d,R,'água morna',[0,-1.6,.42],K.z,'center',0,34,15)},
 casa:'Com um toca-discos velho ou um prato giratório, uma bacia e uma lata com gelo no meio, espere a água girar junto e pingue corante. As ondas aparecem em minutos.'};
C.massa={t:'Esticar a massa listrada',alt:'Massa com listras que se aproximam quando ela é esticada',
 lead:'Massa de biscoito com listras de duas cores. Puxe pelas pontas das listras: elas ficam compridas, finas e muito próximas.',
 eq:m=>`distância = d<sub>0</sub> ÷ ${m('e','d','esticada')}`,
 ctl:[{k:'e',l:'Quantas vezes esticada',c:'d',a:1,b:5,st:.05,f:v=>n1(v)+' vezes'},{k:'b',l:'Ângulo entre o puxão e as listras',c:'h',a:0,b:90,st:5,f:v=>v+'°'}],play:{k:'e',a:1,b:5,d:6,l:'Esticar'},
 pre:[['Puxar ao longo das listras',{e:2.5,b:0}],['Antes de esticar',{e:1,b:0}],['Puxar através delas',{e:2.5,b:90}],['Na diagonal',{e:2.5,b:45}]],
 k(s){const b=rad(s.b);return[-Math.sin(b)/s.e,Math.cos(b)*s.e]},
 num(s){const k=Math.hypot(...this.k(s));return[['Distância entre listras de 2 cm',n1(2/k)+' cm','z'],['Contraste por centímetro','×'+n1(k)]]},
 say(s){const k=Math.hypot(...this.k(s));return s.e<1.05?'Listras largas. Escolha para onde puxar.':k>1.1?`As listras ficaram ${n1(k)} vezes mais juntas. É o que o vento faz com as isotermas.`:k<.9?'Puxando através das listras, elas se alargam: o contraste se desfaz.':'Os dois efeitos se compensam por enquanto.'},
 draw(d,W,H,s,T,y0,g){const e=Math.sqrt(s.e),X=.85*e,Y=.85/e,k=this.k(s);
  const z=2.1/(X+.6)>1?1:2.1/(X+.6),R=cena3(g,W,H,T,y0,{...cam(.15,.72,6,0),cena:o=>{o.caixa(0,0,-.12,2.2,1.25,.1,MA);const P=(u,v)=>{const x=2*u-1,y=2*v-1,q=Math.sqrt(1-x*x*.3);return[X*z*x,Y*z*y*q,.05+.1*Math.sqrt(Math.max(0,1-Math.max(x*x,y*y)**3))]};o.folha(150,110,P,(u,v)=>{const x=(2*u-1)*X,y=(2*v-1)*Y*Math.sqrt(1-(2*u-1)**2*.3),a=Math.sin((k[0]*x+k[1]*y)*13);return a>0?[.93,.8,.55]:[.6,.32,.2]})},
   frente:o=>{const L=.12+.06*s.e;for(const c of[1,-1]){o.seta([c*X*z*.85,0,.3],[c*(X*z*.85+L*1.5),0,.3],K.d,.06);if(s.e>1.05)o.seta([0,c*(Y*z+.4),.12],[0,c*(Y*z+.4-L),.12],K.f,.05)}}});if(!R)return;
  rot3(d,R,'puxar',[X*z,0,.3],K.d,'center',0,-16,15)},
 casa:'Faça listras com massinha de duas cores e estique com as mãos. Depois junte, gire 90° e estique na outra direção.'};
C.transito={t:'O engarrafamento que surge do nada',alt:'Fila de carros em que os de trás alcançam os da frente',
 lead:'Na estrada, os carros de trás vêm mais depressa que os da frente. Ninguém freia, e a faixa entre os rápidos e os lentos encolhe até sumir.',
 eq:m=>`tempo = ${fr(m('D','f','D'),`${m('a','z','V<sub>trás</sub>')} − ${m('b','d','V<sub>frente</sub>')}`)}`,
 ctl:[{k:'t',l:'Tempo',a:0,b:180,st:1,f:v=>v+' s'},{k:'a',l:'Velocidade atrás',c:'z',a:40,b:120,st:5,f:v=>v+' km/h'},{k:'b',l:'Velocidade na frente',c:'d',a:20,b:100,st:5,f:v=>v+' km/h'},{k:'D',l:'Trecho de mudança no início D',c:'f',a:200,b:1500,st:50,f:v=>v+' m'}],play:{k:'t',a:0,b:180,d:8,l:'Andar'},
 pre:[['Quase juntos',{t:70,a:100,b:60,D:1000}],['No início',{t:0,a:100,b:60,D:1000}],['Todos iguais',{t:70,a:80,b:80,D:1000}]],
 tc:s=>s.a>s.b?s.D*3.6/(s.a-s.b):1e9,
 num(s){const t=this.tc(s);return[['Trecho de mudança agora',n0(Math.max(0,s.D*(1-s.t/t)))+' m','f'],['Some depois de',t<1e8?tempo(t):'nunca','z']]},
 say(s){const t=this.tc(s);return t>1e8?'Quem está atrás não é mais rápido. O trecho não encolhe.':s.t>=t?'O trecho sumiu: rápidos e lentos no mesmo lugar. Na vida real, freada brusca ou batida.':`Faltam ${tempo(t-s.t)} para os rápidos alcançarem os lentos.`},
 draw(d,W,H,s,T,y0,g){const tc=this.tc(s),t=Math.min(s.t,tc),D=s.D,X=2.1,va=s.a/3.6,vb=s.b/3.6,vm=(va+vb)/2,N=32,E=1600,B=(o,x,y,c)=>{o.caixa(x,y,.02,.055,.035,.04,c);o.caixa(x-.008,y,.06,.03,.03,.03,'#1f2c44')};
  const cars=seq(N,u=>{const x=(2*u-1)*E*1.5,v=va+(vb-va)*lim(x/D+.5,0,1);return[(x+(v-vm)*t)/E*X,(v-vb)/Math.max(.1,va-vb),v]}).filter(p=>Math.abs(p[0])<X);
  const R=cena3(g,W,H,T,y0,{...cam(.15,.42,5.8,.1),cena:o=>{o.terreno(()=>-.02,[.3,.5,.28],{n:2,Y:.9,b:-.15});o.folha(1,1,(u,v)=>[2.2*(2*u-1),-.24+.48*v,.0],'#3d4450');const m=calmo.matches?0:(T*vm*.02)%.4;for(let i=0;i<12;i++){const x=-2.2+((i*.4-m+4.8)%4.8);if(x<2.1)o.folha(1,1,(u,v)=>[x+.16*u,-.01+.02*v,.006],'#ffffff')}cars.forEach((p,i)=>B(o,p[0],i%2?.11:-.11,hex(tons(p[1]*1.5-.75))))},
   frente:o=>{for(const[x,v,c]of[[-1.9,va,K.z],[1.2,vb,K.d]])o.seta([x,-.5,.1],[x+v*.02,-.5,.1],c,.05);const l=Math.max(0,D*(1-t/tc))/E*X/2;if(l>.02&&l<X)o.linha([[-l,.45,.1],[l,.45,.1]],K.f,.025)}});if(!R)return;
  rot3(d,R,s.a+' km/h',[-1.9,-.5,.1],K.z,'left',0,28,15);rot3(d,R,s.b+' km/h',[1.2,-.5,.1],K.d,'left',0,28,15);rot3(d,R,'trecho de mudança',[0,.45,.1],K.f,'center',0,-14,14)},
 casa:'Observe de uma passarela um trecho em que a velocidade cai. A faixa em que os carros freiam é curta e fica quase parada, embora os carros passem por ela.'};
C.torneira={t:'O círculo na pia',alt:'Jato de torneira que se espalha raso e salta num anel mais fundo',
 lead:'Abra a torneira sobre a pia lisa. A água corre rasa e rápida e, de repente, num círculo, fica funda e lenta. É um salto hidráulico.',
 eq:m=>`R ≈ 0,73 ${m('Q','d','q')}<sup>5/8</sup>${m('v','z','ν')}<sup>−3/8</sup>g<sup>−1/8</sup>`,
 ctl:[{k:'Q',l:'Água da torneira',c:'d',a:.5,b:12,st:.1,f:v=>n1(v)+' litros por minuto'},{k:'v',l:'Viscosidade ν',c:'z',a:-6.3,b:-4.5,st:.05,f:v=>sci(pot(v))+' m²/s'}],
 pre:[['Torneira comum',{Q:4,v:-6}],['Torneira fechando',{Q:1,v:-6}],['Água quente',{Q:4,v:-6.3}],['Líquido grosso',{Q:4,v:-4.7}]],
 r:s=>.73*(s.Q/6e4/2/PI)**.625*pot(s.v)**-.375*G**-.125,
 num(s){const r=this.r(s);return[['Raio do círculo',n1(r*100)+' cm','h'],['Dentro do círculo','raso e rápido, Froude > 1','d'],['Fora','fundo e lento, Froude < 1']]},
 say(s){return`O salto fica a cerca de ${n0(this.r(s)*100)} cm do jato. Abra mais a torneira e o círculo cresce.`},
 draw(d,W,H,s,T,y0,g){const r=lim(this.r(s)*11,.15,1.6),X=1.9,h=q=>q<r?.03:.03+.13*(1-Math.exp(-(q-r)/.05))-.02*(1-Math.exp(-(q-r)/.4)),c=.08+.01*s.Q;
  const R=cena3(g,W,H,T,y0,{...cam(.25,.5,6,.35),cena:o=>{o.cano([0,0,-.12],[0,0,-.02],X+.06,X+.06,'#c9d3de',1,64,2);o.folha(72,60,(u,v)=>{const a=u*2*PI,q=X*v;return[q*Math.cos(a),q*Math.sin(a),h(q)+(q>r&&q<r+.25?.012*Math.sin(a*14+T*6):0)]},(u,v)=>X*v<r?[.62,.84,.95]:[.2,.52,.75],.92);o.cano([0,0,.03],[0,0,1.75],c*1.25,c,AG,.75,24);o.cano([0,0,1.75],[0,0,1.95],c+.06,c+.06,CI,1,24);o.linha(o.anel([0,0,.19],r+.06),K.h,.018);for(let i=0;i<40;i++){const a=i*2.4,u=((T*(.6)+i*.13)%1),q=u*r;o.bola([q*Math.cos(a),q*Math.sin(a),.045],.018,'#ffffff')}for(let i=0;i<24;i++){const a=i*2.4+1,u=((T*.12+i*.17)%1),q=r+.1+u*(X-r-.15);o.bola([q*Math.cos(a),q*Math.sin(a),h(q)+.015],.018,'#ffffff')}},
   frente:o=>{if(r>.4)o.seta([c*1.3,-.06,.12],[r*.92,-.06,.12],K.d,.045);if(X-r>.4)o.seta([r+.15,-.06,.26],[r+.32,-.06,.26],K.d,.045)}});if(!R)return;
  rot3(d,R,'salto',[0,-r-.06,.19],K.h,'center',0,26,15)},
 casa:'Encoste a ponta de uma faca na água rasa, dentro do círculo: forma-se um V, porque a onda não consegue subir a corrente. Fora do círculo, as ondas vão para todos os lados.'};
C.balonista={t:'O balão de ar quente',alt:'Balão de passeio com ar quente dentro e ar frio fora',
 lead:'O balão sobe porque o ar de dentro está mais quente que o de fora. Não importa quanto ele é quente: importa a diferença.',
 eq:m=>`empuxo ÷ peso do ar quente = ${fr(`${m('d','z','T<sub>dentro</sub>')} − ${m('f','f','T<sub>fora</sub>')}`,m('f','f','T<sub>fora</sub>'))}`,
 ctl:[{k:'d',l:'Temperatura dentro',c:'z',a:20,b:120,st:1,f:v=>v+' °C'},{k:'f',l:'Temperatura do ar de fora',c:'f',a:-5,b:38,st:1,f:v=>v+' °C'},{k:'m',l:'Peso do balão e das pessoas',c:'h',a:300,b:900,st:20,f:v=>v+' kg'}],
 pre:[['Manhã fria',{d:90,f:10,m:600}],['Tarde quente',{d:90,f:34,m:600}],['Queimador apagado',{d:45,f:15,m:600}]],
 l:s=>2800*101325/287*(1/(s.f+273.15)-1/(s.d+273.15)),
 num(s){const l=this.l(s);return[['Carga que o ar quente sustenta',n0(Math.max(0,l))+' kg','d'],['Sobra',(l>s.m?'+':'')+n0(l-s.m)+' kg','z']]},
 say(s){const l=this.l(s);return l>s.m*1.02?'A sobra faz o balão subir.':l>s.m*.98?'Empate: o balão paira.':s.f>28?'No ar quente da tarde, o mesmo balão não decola. Falta diferença de temperatura.':'O ar de dentro esfriou. O balão desce.'},
 draw(d,W,H,s,T,y0,g){const q=lim((this.l(s)-s.m)/400,-1,1),z=.55+.45*q+(Math.abs(q)<1&&!calmo.matches?.04*Math.sin(T*1.2):0);
  const R=cena3(g,W,H,T,y0,{...cam(.3,.16,6,1.05),cena:o=>{o.terreno((x,y)=>.05*Math.sin(x*2)*Math.cos(y*2)-.05,[.32,.55,.3],{n:30,Y:1.1,b:-.2});o.folha(32,24,(u,v)=>{const t=v*2.72,a=u*2*PI,r=.62*Math.sin(Math.min(t,PI*.5))*(t>PI/2?Math.cos((t-PI/2)*1.1)**.8*1:1);return[r*Math.cos(a),r*Math.sin(a),z+1+.62*Math.cos(t)*(t>PI/2?1.15:1)]},u=>Math.floor(u*16)%2?mix([.95,.75,.3],[1,.4,.25],lim((s.d-20)/100,0,1)):[.95,.94,.9]);for(const a of[.8,2.4,3.9,5.5])o.linha([[.1*Math.cos(a),.1*Math.sin(a),z+.13],[.18*Math.cos(a),.18*Math.sin(a),z+.36]],'#dfe8f2',.008);o.caixa(0,0,z,.1,.1,.13,MA);if(s.d>60)o.bola([0,0,z+.27],.04+.01*Math.sin(T*17),'#ffb347',.9)},
   frente:o=>{const a=this.l(s)/900*.75;if(a>.04)o.seta([.85,0,z+1],[.85,0,z+1+a],K.d,.06);o.seta([.85,0,z+.95],[.85,0,z+.95-s.m/900*.75],K.h,.06)}});if(!R)return;
  rot3(d,R,'empuxo',[.85,0,z+1.3],K.d,'left',14,0,15);rot3(d,R,'peso',[.85,0,z+.6],K.h,'left',14,0,15)},
 casa:'Repare no horário dos passeios de balão: quase sempre ao nascer do sol, com ar frio e calmo.'};
C.varal={t:'A roupa no varal',alt:'Camisetas no varal balançando ao vento e soltando vapor',
 lead:'Roupa molhada seca depressa em dia de vento, mesmo na sombra. Se o ar já está cheio de vapor, o vento quase não ajuda.',
 eq:m=>`evaporação ∝ ${m('v','d','V')}<sup>0,6</sup>[e<sub>s</sub>(pano) − ${m('u','f','e')}]`,
 ctl:[{k:'v',l:'Vento V',c:'d',a:.2,b:10,st:.1,f:v=>n1(v)+' m/s'},{k:'T',l:'Temperatura do ar',c:'z',a:10,b:40,st:1,f:v=>v+' °C'},{k:'u',l:'Umidade do ar',c:'f',a:10,b:100,st:5,f:v=>v+'%'}],
 pre:[['Dia seco com vento',{v:4,T:27,u:45}],['Sem vento',{v:.2,T:27,u:45}],['Tempo úmido',{v:4,T:22,u:95}]],
 es:T=>.6112*Math.exp(17.67*T/(T+243.5)),w(s){let a=-20,b=s.T;for(let i=0;i<40;i++){const m=(a+b)/2;16.5*(this.es(m)-s.u/100*this.es(s.T))>s.T-m?b=m:a=m}return(a+b)/2},e(s){return 8.3*s.v**.6*(s.T-this.w(s))},
 num(s){const e=this.e(s);return[['Temperatura do pano molhado',n0(this.w(s))+' °C','f'],['Tempo para secar, na sombra',e>1?tempo(.25*2.45e6/e):'não seca','d'],['Calor que a água leva',n0(e)+' W por m²','z']]},
 say(s){const e=this.e(s);return e<40?(s.u>80?'O ar já está cheio de vapor. A roupa passa o dia no varal.':'Ar parado: uma camada úmida fica em volta do pano e segura a evaporação.'):s.v>1?'O vento troca o ar úmido junto do pano por ar mais seco, e a água evapora depressa.':'Sem vento, a roupa seca devagar.'},
 draw(d,W,H,s,T,y0,g){const e=lim(this.e(s)/220,0,1),v=.12+s.v*.1,b=lim(s.v/9,0,1),t=calmo.matches?1:T,pano=(x,z,y0)=>b*.5*(1.32-z)/.7+.05*(.3+b)*Math.sin(x*6+z*5-t*(2+s.v*.8))*(1.32-z)/.7;
  const R=cena3(g,W,H,T,y0,{...cam(.35,.2,5.8,.65),cena:o=>{o.terreno(()=>-.02,[.32,.56,.3],{n:2,Y:1.1,b:-.16});for(const x of[-1.9,1.9])o.cano([x,0,0],[x,0,1.5],.04,.035,MA,1,16);o.linha(seq(30,u=>[-1.9+3.8*u,0,1.42-.1*Math.sin(u*PI)]),'#ffffff',.012);
    [[-1.1,'#f4f7fb'],[0,'#f1b52b'],[1.1,'#e0736a']].forEach(([x,c])=>{const P=(a,z)=>[x+a,pano(x+a,z),z];o.folha(16,16,(p,q)=>P(.28-.56*p,.62+.7*q),c);for(const k of[-1,1])o.folha(8,6,(p,q)=>P(k*(.28+.2*(k>0?1-p:p)),1.32-.26*(1-q)-.1*(k>0?1-p:p)),c);for(const k of[-.2,.2])o.caixa(x+k,-.02,1.28,.015,.02,.09,MA)});
    const n=Math.round(90*e);for(let i=0;i<n;i++){const u=(t*(.25+.05*s.v)+i*.618)%1,x=-1.35+2.7*((i*.382)%1);o.bola([x+.2*u,pano(x,.9)+u*(.2+v*1.3),.75+.5*((i*.71)%1)+u*.45],.028-.014*u,'#eaf6ff',.5)}},
   frente:o=>{for(const x of[-1.65,.55,1.65])o.seta([x,-.95,.95],[x,-.95+v*.9,.95],K.d,.05)}});if(!R)return;
  rot3(d,R,'vento',[-1.65,-.95,.95],K.d,'center',0,26,15)},
 casa:'Pendure dois panos iguais e molhados, um diante do ventilador e outro longe dele. Toque nos dois: o que seca mais depressa também está mais frio.'};

L(8,'cresce','lapis','Um equilíbrio que não se sustenta. O desvio cresce na proporção dele mesmo, então dobra sempre no mesmo tempo.','O lápis cai com qualquer empurrão. A onda só cresce se tiver o tamanho certo. E o lápis gasta o próprio peso, enquanto a onda gasta o contraste de temperatura.');
L(8,'curva','garrafa','Há um limite: a diferença de velocidade precisa vencer o que segura as camadas, e só certos tamanhos de onda crescem.','São instabilidades diferentes. Na garrafa a energia vem do próprio movimento, e as ondas têm centímetros. Na atmosfera vem do contraste de temperatura, e a rotação da Terra é essencial.');
L(8,'fase','balanco','Só entra energia se o empurrão vier na hora certa. Aqui, o vento para o polo precisa coincidir com o ar quente.','No balanço, alguém de fora empurra. A onda atmosférica arruma o próprio atraso e tira a energia do vento médio.');
L(8,'disponivel','aquario','A energia está na arrumação: pesado ao lado de leve. Depois que o pesado vai para baixo, acabou.','No aquário a água desce toda de uma vez. Na atmosfera a rotação da Terra segura o ar frio, e a energia só sai pelas ondas.');
L(8,'eady','tanque','É o mesmo fenômeno em miniatura. Lado frio, lado quente e giro: surgem ondas com tamanho ligado ao raio de deformação.','A bacia tem paredes e dura minutos, e nela f é igual em toda parte: não há efeito β. O número de ondas mostrado é uma estimativa.');
L(8,'jusante','lago','As cristas e o grupo têm velocidades diferentes, e a energia vai com o grupo.','No lago fundo o grupo é mais lento que as cristas. Aqui é mais rápido, e por isso o cavado novo nasce na frente, e não atrás.');
L(9,'frente','aquario','O fluido pesado entra por baixo do leve em forma de cunha. Uma frente fria avança assim.','No aquário a cunha escorre até deitar. Na atmosfera Coriolis equilibra o empurrão, e a rampa pode se manter por dias.');
L(9,'frontogenese','massa','Esticar numa direção aperta na outra. As listras são as isotermas, e o puxão é o eixo de dilatação.','A massa só obedece às mãos. O ar reage: quando as isotermas se juntam, nasce uma circulação que muda o próprio vento.');
L(9,'colapso','transito','Quem vem atrás é mais rápido, e a faixa de mudança encolhe até zero em tempo finito. É o que a circulação faz com a frente no chão.','Os carros não se misturam nem mudam de velocidade pela proximidade. Na frente, o aperto aumenta a circulação, que aumenta o aperto.');
L(9,'isolada','riacho','Um obstáculo parado numa corrente cria ondas que ficam no lugar.','As ondas do riacho ficam na superfície. As da serra larga sobem e levam energia para a estratosfera.');
L(9,'sotavento','riacho','Aqui a semelhança é grande: as ondas ficam presas numa camada e formam fila só corrente abaixo, com distância que aumenta com a velocidade.','No riacho quem prende é a superfície da água. No ar é a camada de cima, menos estável.');
L(9,'vendaval','torneira','Rápido e raso de um lado, lento e fundo do outro, com um salto no meio. O salto a sotavento da serra é igual.','Na pia a água já sai rápida do jato. No vendaval é a serra que faz a corrente lenta virar rápida. Na pia fina, a viscosidade e a tensão da superfície também ajudam a decidir o raio.');
L(9,'lee','bomba','Comprimir o ar o esquenta, sem chama nenhuma. O ar que desce a serra é comprimido pelo peso do ar de cima.','Na bomba quem comprime é a mão, e o calor passa para o metal. Na serra o ar desce quilômetros, quase não troca calor, e o que importa é chegar mais quente que o ar em volta.');
L(9,'cape','balonista','O que faz subir é a diferença de temperatura para o ar em volta. A CAPE soma esse empuxo em toda a altura.','O balão leva um queimador. A nuvem leva o dela no vapor: ao virar água, ele solta calor durante a subida.');
L(9,'furacao','patins','O ar que entra para o centro gira mais depressa, como a patinadora que fecha os braços.','A patinadora não perde giro. No furacão o atrito com o mar gasta parte dele, e só o calor do mar mantém o vento.');
L(9,'motor','varal','Vento mais forte evapora mais, e a água que evapora leva calor. Com ar saturado, o efeito quase para.','No varal o vapor vai embora. No furacão ele vira nuvem e solta o calor, que aumenta o vento, que aumenta a evaporação: é esse retorno que faz o motor crescer.');
}
