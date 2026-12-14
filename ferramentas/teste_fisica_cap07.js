const F=fis7,L=console.log,n=x=>+x.toPrecision(5);
L('som 20C',n(F.som({T:20,u:0,f:1}).c),'(343)');L('rasa 4000',n(F.rasa({H:Math.log10(4000),r:0}).c),'termoclina',n(F.rasa({H:3,r:-2}).c));
const i=F.inte({Lx:10,Lz:5,N:12,sg:1});L('inte ortog cg.K',n((i.gx*i.k+i.gz*i.m)/Math.hypot(i.gx,i.gz)/Math.hypot(i.k,i.m)),'gz>0',i.gz>0,'cz<0',i.cz<0,'v=Ncos',n(i.v/(i.N*Math.cos(i.a))));
{const e=1e-9,v=(k,m)=>.012*k/Math.hypot(k,m);L('cg num',n((v(i.k+e,i.m)-v(i.k-e,i.m))/2/e),n(i.gx),n((v(i.k,i.m+e)-v(i.k,i.m-e))/2/e),n(i.gz))}
const m=F.mont({L:2*Math.PI/3,U:5,N:20,h:50});L('P7.12 m',n(m.m),'(2.646e-3) w',n(m.w(Math.PI/2/3e-3,0)),'(-0.75) u',n(m.u(Math.PI/2/3e-3,0)),'(0.66) fl',n(m.fl));
for(const q of[m,F.mont({L:4,U:20,N:12,h:200})]){const e=1,x=300,z=200,L2=(q.w(x+e,z)+q.w(x-e,z)+q.w(x,z+e)+q.w(x,z-e)-4*q.w(x,z)),U=q===m?5:20;L('eq 7.46 residuo',n(L2+(q.N/U)**2*q.w(x,z)),n((q.N/U)**2*q.w(x,z)),'div',n((q.u(x+e,z)-q.u(x-e,z)+q.w(x,z+e)-q.w(x,z-e))/(q.w(x,z+e)-q.w(x,z-e))),'w=U eta_x',n(U*(q.eta(x+e,z)-q.eta(x-e,z))/2/q.w(x,z)))}
{let best=0,bl;for(let l=2;l<20;l+=.01){const f=-F.mont({L:l,U:10,N:12,h:100}).fl;if(f>best){best=f;bl=l}}L('fluxo max em k2u2/N2',n((2*Math.PI/bl/1e3*10/.012)**2),'(0.5)')}
const g=F.ig({lat:-45,N:12,Lx:500,Lz:10});L('ig periodo h',n(2*Math.PI/g.v/3600),'r',n(g.r),'tg',n(g.tg),n(Math.abs(g.k/g.m)));
const A=t=>F.aj({lat:-45,H:1000,h:10,t});const a=A(96);L('ajuste lR',n(a.lR/1e3),'h final',[200,900,2000].map(x=>[n(a.h(x*1e3)),n(a.hf(x*1e3)),n(a.v(x*1e3)),n(a.vf(x*1e3))]));
{const b=A(24),le=b.le;L('tau 2: xi 1,3',n(le('h',1,2)),n(le('h',3,2)),'u',n(le('u',1,2)),n(le('u',3,2)),'v',n(le('v',1,2)));
// residuo u_t = s v... nondim: u_tau = v - h_xi ; v_tau = -u
const e=.08;let mx=0;for(const t of[1,2,5,12])for(const x of[.3,.8,2.5,4,7]){if(Math.abs(x-t)<.4)continue;const r1=(le('u',x,t+e)-le('u',x,t-e))/2/e-(le('v',x,t)-(le('h',x+e,t)-le('h',x-e,t))/2/e),r2=(le('v',x,t+e)-le('v',x,t-e))/2/e+le('u',x,t);mx=Math.max(mx,Math.abs(r1),Math.abs(r2))}L('residuo max',n(mx));
// energia total em xi<16: KE+PE/ analitico
for(const t of[0,2,8]){let E=0;for(let x=.02;x<15;x+=.04)E+=(le('u',x,t)**2+le('v',x,t)**2+le('h',x,t)**2-1)*.04;L('E-E0',t,n(E))}}
const o=F.ros({L:6000,Ly:6000,U:0,lat:-45});L('rossby 6000',n(o.c),'gx',n(o.gx));L('7.16 -24.3 ->',n(-F.be(45)/((2*Math.PI/1e7)**2+F.fg(45)**2/9.80665/4000)));
const t=F.trem({L:5000,Ly:8000,U:15,lat:-45});const pk=T=>{let b=0,l;for(let x=-Math.PI;x<Math.PI;x+=.005){const e=t.env(x,T);if(e>b){b=e;l=x}}return[n(l*t.R/2/Math.PI/1e3),n(b)]};L('trem c,cg',n(t.c),n(t.gx),'pico',pk(0),pk(86400),pk(172800),pk(345600),'esperado km',n(t.gx*172.8),n(t.gx*345.6));
const tp={L:8000,Ly:3900,h:1000,te:5,lat:-45,U:17},w=F.top7(tp);L('top Ur',n(w.Ur),'A',n(w.A),'fa',n(w.fa*57.3));const w2=F.top7({...tp,U:w.Ur});L('ressonancia fa',n(w2.fa*57.3),n(w2.A));
// residuo equacao: U*ik*(-K2)psi+b ik psi - r K2 psi + f0/H U ik h=0
{const p=w.q.map(x=>x*9.80665/w.f),r=1/(5*86400),K=w.K2,U=17,k=w.k,c=[-U*K*k+w.b*k,0],re=-c[0]*p[1]-r*K*p[0],im=c[0]*p[0]-r*K*p[1]+w.f/8000*U*k*1000;L('res',re,im,w.f/8000*U*k*1000)}
for(const q of[0,1,2]){const f=F.four(q);L('four',q,'top',f.top,[1,3,5,8,12,20].map(i=>n(f.ex(i))),'err20',n(Math.max(...f.f.map((z,j)=>Math.abs(z-f.soma(20,j))))),'max',n(Math.max(...f.f)),n(Math.min(...f.f)))}
