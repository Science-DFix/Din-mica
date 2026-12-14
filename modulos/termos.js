// Equação clicável. T(cap, id, equação, termos); q(i,trecho,cor) marca o trecho ligado ao termo i.
// termo: [nome, cor na cena, controle que ele mexe, explicação, valor(s) opcional, extras]
{
const q=(i,x,c='')=>`<span data-t="${i}" class="${c}">${x}</span>`,LN='ln ',vet=x=>`<b>${x}</b>`,f1=x=>nf(x,1);
const T=(cap,id,eq,L)=>{const e=CAP[cap].exps.find(x=>x.id==id);e.eq=eq;const ix=x=>x.replace(/_([a-z0-9]+)/gi,'<sub>$1</sub>').replace(/\^\((.*?)\)/g,'<sup>$1</sup>');e.tm=L.map(([n,c,k,t,v,o])=>({n:ix(n),c,k,t:ix(t),v,...o}))};
const{grav,desv,HT,esp}=fis1,OK=p=>2*OM*Math.sin(rad(p));

// ---------- Capítulo 1
T(1,'escala',`${q(0,'τ','h')} ~ ${fr(q(1,'L','f'),q(2,'U','z'))}`,[
['Tempo típico τ','h',null,'É o arco amarelo em volta da Terra: quanto ela gira enquanto o ar atravessa o fenômeno.',s=>tempo(10**s.L/s.U)],
['Tamanho L','f','L','Suba e desça a régua: fenômeno maior dura mais, e a Terra gira mais durante a vida dele.'],
['Velocidade U','','U','Vento mais forte atravessa o fenômeno em menos tempo. O arco da rotação encolhe.']]);
T(1,'pressao',`${q(0,fr('F','m'),'d')} = −${fr('1',q(1,'ρ','h'))} ${fr(q(2,'δp','z'),q(3,'δx','f'))}`,[
['Força por massa F/m','d',null,'A seta verde: o que sobra quando um lado aperta mais que o outro. O sinal de menos a faz apontar da alta para a baixa.',s=>sci(-s.p*100/(s.r*s.L*1e3))+' m/s²'],
['Densidade ρ','h','r','Menos bolinhas no bloco, menos massa para mover. A mesma pressão acelera mais.'],
['Diferença de pressão δp','z','p','As duas setas vermelhas apertam o bloco. Só a diferença entre elas move o ar.'],
['Distância δx','f','L','A mesma diferença em distância menor deixa o relevo mais íngreme, e a força cresce.']]);
T(1,'viscosidade',`${q(0,fr('∂u','∂t'))} = ${q(1,'ν','z')} ${q(2,fr('∂²u','∂z²'),'f')}`,[
['Aceleração ∂u/∂t','','t','Deixe o tempo passar: as camadas ganham velocidade até o perfil virar reta.'],
['Viscosidade ν','z','v','Quanto maior, mais depressa o movimento da placa desce pelo fluido.'],
['Curvatura do perfil ∂²u/∂z²','f','l','Só onde a linha é curva a camada ganha velocidade. Numa camada fina a curvatura é grande e o ajuste é rápido.']]);
T(1,'centrifuga',`${q(0,fr('D<b>V</b>','Dt'),'z')} = −${q(1,'ω²','z')} ${q(2,'<b>r</b>','f')}`,[
['Aceleração DV/Dt','z',null,'As setas vermelhas: a corda puxa a bola para o centro o tempo todo. Por isso o sinal de menos.',s=>f1((s.w*Math.PI/30)**2*s.r)+' m/s²'],
['Rotação ω, ao quadrado','z','w','Dobrar a rotação faz a força crescer 4 vezes.'],
['Raio r','f','r','Mais longe do eixo, a bola percorre um círculo maior no mesmo tempo. Para quem gira junto, a centrífuga azul também cresce.']]);
T(1,'gravidade',`${q(0,'<b>g</b>','h')} = ${q(1,'<b>g</b>*','f')} + ${q(2,'Ω² <b>R</b>','z')}`,[
['Gravidade g','h','lat','A soma das outras duas. É a direção do fio de prumo.',s=>nf(grav(s).g,3)+' m/s²'],
['Gravitação g*','f','z','Aponta sempre para o centro da Terra e enfraquece com a altitude.',s=>nf(grav(s).gs,3)+' m/s²'],
['Centrífuga Ω²R','z','n','Aponta para fora do eixo, e não para cima. Cresce com a rotação e com a distância R ao eixo.',s=>nf(grav(s).c,3)+' m/s²']]);
T(1,'referencial',`${q(0,fr('d²<b>R</b>','dt²'),'z')} + ${q(1,'Ω²','h')} ${q(2,'<b>R</b>','f')} = 0`,[
['Aceleração d²R/dt²','z','t','A linha vermelha é o caminho. Do espaço o objeto vai e volta em reta; da Terra, faz um círculo.'],
['Rotação da Terra Ω²','h',null,'O meridiano em destaque mostra o giro. É Ω que fixa o período, seja qual for a velocidade.',()=>'7,29×10⁻⁵ s⁻¹, ao quadrado'],
['Distância ao polo R','f','V','Quanto mais longe do polo, mais forte o puxão de volta. Lançar mais rápido aumenta a distância, mas não o período.',s=>'até '+nf(s.V/OM/1e3,0)+' km']]);
T(1,'coriolis',`${q(0,fr('D<b>V</b>','Dt'))} = −${q(1,'f','f')} ${q(2,'<b>k</b> ×')} ${q(3,'<b>V</b>','z')}`,[
['Aceleração DV/Dt','','t','Muda a direção do movimento, nunca a rapidez. Com mais tempo, o desvio aparece.'],
['Parâmetro de Coriolis f','f','lat','Zero no equador e máximo nos polos. O sinal troca com o hemisfério, e o desvio troca de lado.',s=>sci(OK(s.lat))+' s⁻¹'],
['Produto k ×','','a','Gira a força 90° em relação ao vento. Mude a direção: a força acompanha, sempre de lado.'],
['Velocidade V','z','u','Ar mais rápido sofre força maior. Parado, não sofre nenhuma.']]);
T(1,'hidrostatica',`p(z) = ${q(0,'p<sub>0</sub>')} e<sup>−${q(1,'z','f')}/H</sup>,  ${q(2,'H','h')} = ${fr(`R${q(3,'T','z')}`,'g<sub>0</sub>')}`,[
['Pressão ao nível do mar p₀','','p','É o peso da coluna inteira. Mudar p₀ muda a pressão em todas as alturas, na mesma proporção.'],
['Altitude z','f','z','Ao subir, fica menos ar em cima. A queda é rápida embaixo e lenta em cima.'],
['Altura de escala H','h',null,'A cada H que se sobe, a pressão cai para 37% do valor anterior.',s=>nf(HT(s.T)/1e3,1)+' km'],
['Temperatura T','z','T','Ar quente ocupa mais espaço: H aumenta e a pressão cai mais devagar com a altura.']]);
T(1,'espessura',`${q(0,'Z<sub>T</sub>')} = ${fr(`R⟨${q(1,'T','z')}⟩`,'g<sub>0</sub>')} ${q(2,`ln ${fr('p<sub>1</sub>','p<sub>2</sub>')}`)}`,[
['Espessura Z_T','',null,'A distância vertical entre as duas superfícies de pressão. Compare a altura das duas colunas.',s=>nf(esp(s.a,s.p),0)+' m na fria e '+nf(esp(s.b,s.p),0)+' m na quente'],
['Temperatura média ⟨T⟩','z','b','Aquecer a coluna a faz crescer, sem mudar a quantidade de ar dentro dela.'],
['Razão das pressões','','p','Escolhe quanto ar há entre as duas superfícies. Com p₂ menor, entra mais ar e a camada engrossa.']]);

// ---------- Capítulo 2
T(2,'derivada',`${q(0,fr('∂T','∂t'))} = ${q(1,fr('DT','Dt'),'h')} − ${q(2,'v','z')} ${q(3,fr('∂T','∂y'),'f')}`,[
['Variação no lugar ∂T/∂t','','t','O que o termômetro parado da estação marca.',s=>f1(s.q+fis2.adv(s))+' °C/h'],
['Variação seguindo o ar DT/Dt','h','q','O que o balão sente, à deriva com o vento. Só muda se o próprio ar for aquecido ou resfriado.'],
['Vento v','z','v','Traz para a estação o ar que estava longe. Sem vento, não há advecção.'],
['Gradiente ∂T/∂y','','g','Contraste de temperatura no caminho do vento. Sem contraste, o vento traz ar igual ao que já estava.']]);
T(2,'rossby',`Ro = ${fr(q(0,'U','z'),`${q(1,'f','f')} ${q(2,'L','h')}`)}`,[
['Velocidade U','z','U','Aumenta a aceleração do ar mais depressa que a força de Coriolis. Ro cresce.'],
['Parâmetro de Coriolis f','f','lat','Perto do equador f é pequeno, Ro cresce e a aproximação geostrófica falha.',s=>sci(OK(s.lat))+' s⁻¹'],
['Tamanho L','h','L','O que mais separa os fenômenos: num tornado a rotação da Terra não conta; num ciclone, ela domina.']]);
T(2,'geostrofico',`${q(0,'<b>V</b><sub>g</sub>','d')} = ${fr('1',`ρ${q(1,'f','f')}`)} <b>k</b> × ${q(2,'∇p','z')}`,[
['Vento geostrófico V_g','d','t','O vento em que as duas forças se equilibram. Ele corre ao longo das isóbaras, com a alta à esquerda no Hemisfério Sul.',s=>f1(Math.abs(fis2.geo(s).V))+' m/s'],
['Parâmetro de Coriolis f','f','lat','Está embaixo na fração: perto do equador, é preciso mais vento para equilibrar a mesma pressão.'],
['Gradiente de pressão ∇p','z','g','Isóbaras mais juntas empurram mais, e o vento de equilíbrio cresce na mesma proporção.']]);
T(2,'hidrostatica',`${q(0,fr('Dw','Dt'),'d')} = −${q(1,fr('1','ρ')+fr('∂p','∂z'),'z')} − ${q(2,'g','h')} + ${q(3,'…','f')}`,[
['Aceleração vertical Dw/Dt','d','W','Nos grandes sistemas é milhões de vezes menor que g. Só em tempestades fortes ela aparece.'],
['Gradiente vertical de pressão','z',null,'Segura o ar para cima. Praticamente empata com a gravidade.',()=>'cerca de 10 m/s²'],
['Gravidade g','h',null,'Puxa o ar para baixo. É a outra metade do equilíbrio.',()=>'9,8 m/s²'],
['Coriolis e curvatura','f','U','Os termos que sobram. Crescem com o vento horizontal, mas seguem minúsculos diante de g.']]);
T(2,'continuidade',`${q(0,fr('∂(ρ<sub>0</sub>w)','∂z'),'d')} = −${q(1,'ρ<sub>0</sub>')} ${q(2,'∇·<b>V</b>','z')}`,[
['Variação do fluxo vertical','d','a','Se entra ar pelos lados, o ar tem de sair por cima ou por baixo. A curva verde mostra o w resultante.'],
['Densidade ρ₀','',null,'O ar é mais denso embaixo. Por isso a divergência em cima precisa ser maior para equilibrar a mesma massa. Compare com a linha tracejada, de densidade constante.'],
['Divergência ∇·V','z','b','Negativa, o ar se junta embaixo e sobe. Positiva, se espalha e desce.']]);
T(2,'potencial',`${q(0,'θ','h')} = ${q(1,'T','z')} (${fr('p<sub>s</sub>',q(2,'p','f'))})<sup>${q(3,'R/c<sub>p</sub>')}</sup>`,[
['Temperatura potencial θ','h',null,'A temperatura que a parcela teria se fosse levada a 1000 hPa. Não muda durante a subida.',s=>f1(fis2.th(s))+' K'],
['Temperatura T','z','T','Muda o ponto de partida da parcela e, com ele, o valor de θ.'],
['Pressão p','f','p','Com menos pressão a parcela se expande e esfria. T cai, mas θ fica igual.'],
['Expoente R/c_p','',null,'Diz quanto a temperatura responde à pressão. Vem da energia que a parcela gasta para se expandir.',()=>'0,286']]);
T(2,'estabilidade',`${q(0,'N','d')}² = ${q(1,fr('g','T'))} (${q(2,'Γ<sub>d</sub>','f')} − ${q(3,'Γ','z')})`,[
['Frequência N','d',null,'O ritmo do sobe e desce. Se N² for negativo, não há oscilação: a parcela dispara.',s=>{const e=fis2.est(s);return e.n2>1e-9?sci(e.n)+' s⁻¹':'sem oscilação'}],
['g/T','','T','Transforma diferença de temperatura em empuxo. Muda pouco na troposfera.'],
['Queda da parcela Γ_d','f',null,'Quanto a parcela esfria ao subir, sempre 9,8 °C por km. É a linha azul.',()=>'9,8 °C/km'],
['Queda do ambiente Γ','z','G','A linha vermelha. Se o ambiente esfria menos que a parcela, ela sobe, fica mais fria que o redor e volta.']]);
T(2,'termica',`${fr('∂T','∂t')} = −${q(0,'v','f')}${q(1,fr('∂T','∂y'),'f')} − ${q(2,'w','z')}(${q(3,'Γ<sub>d</sub> − Γ','z')}) + ${q(4,fr('J','c<sub>p</sub>'),'h')}`,[
['Vento v','f','v','Traz ar quente ou frio de outro lugar.'],
['Gradiente ∂T/∂y','f','g','Quanto o ar trazido é diferente do local.'],
['Velocidade vertical w','z','w','Ar que sobe se expande e esfria. Ar que desce esquenta.'],
['Estabilidade Γ_d − Γ','z','G','Quanto a subida consegue esfriar. Se o ambiente já cai 9,8 °C por km, subir não muda nada.',s=>f1(9.8-s.G)+' °C/km'],
['Aquecimento J/c_p','h','J','Radiação, condensação e outras fontes de calor do próprio ar.']]);

// ---------- Capítulo 3
T(3,'cartas',`${q(0,'V<sub>g</sub>','d')} = ${fr('g',q(1,'|f|','f'))} ${fr('δZ',q(2,'δn','z'))}`,[
['Vento geostrófico V_g','d',null,'Corre ao longo das linhas da carta, com o mais alto à esquerda no Hemisfério Sul.',s=>f1(fis3.vg(s))+' m/s'],
['Parâmetro de Coriolis |f|','','lat','Perto do equador, as mesmas linhas indicam vento mais forte.'],
['Distância entre linhas δn','z','dn','Linhas juntas: rampa íngreme e vento forte. É a leitura mais rápida de uma carta.']]);
T(3,'gradiente',`${q(0,fr('V²','R'),'h')} + ${q(1,'fV','f')} = −${q(2,fr('∂Φ','∂n'),'z')}`,[
['Centrífuga V²/R','h','R','Cresce quando a curva é fechada. É ela que faz o vento diferir do geostrófico.'],
['Coriolis fV','f','lat','Sempre perpendicular ao vento. Na baixa, ajuda a equilibrar a pressão; na alta, segura o ar na curva.'],
['Gradiente de pressão','z','g','Aponta da alta para a baixa. Em torno da alta há um limite: forte demais, não existe equilíbrio.']]);
T(3,'ciclostrofico',`${fr(q(0,'V²','h'),q(1,'R'))} = −${q(2,fr('∂Φ','∂n'),'z')}`,[
['Vento V, ao quadrado','h','V','O dobro do vento exige 4 vezes mais queda de pressão.'],
['Raio R','','r','Um vórtice menor precisa de gradiente maior para o mesmo vento. A queda total até o centro não muda.'],
['Gradiente de pressão','z',null,'O funil vermelho da pressão. Aqui ele equilibra sozinho a centrífuga: Coriolis é pequeno demais.']]);
T(3,'trajetoria',`${q(0,'R<sub>t</sub>')} = ${q(1,'R<sub>s</sub>')} (1 − ${fr(`${q(2,'C','z')} ${q(3,'cos γ')}`,q(4,'V','d'))})<sup>−1</sup>`,[
['Curva da trajetória R_t','','t','O caminho que cada parcela realmente percorre.'],
['Curva da linha de corrente R_s','',null,'O desenho do vento num só instante: os círculos em torno da baixa.',()=>'500 km'],
['Velocidade da baixa C','','C','Com a baixa parada, trajetória e linha de corrente coincidem. Em movimento, elas se separam.'],
['Ângulo γ','',null,'Compara a direção do vento com a do deslocamento. Dos dois lados da baixa o sinal é oposto: de um lado a curva abre, do outro fecha.'],
['Vento V','','V','Se o vento é muito mais rápido que a baixa, o deslocamento dela quase não importa.']]);
T(3,'termico',`${q(0,'u<sub>T</sub>','d')} = −${fr('R',q(1,'f','f'))} ${q(2,fr('∂⟨T⟩','∂y'),'z')} ${q(3,`ln ${fr('p<sub>0</sub>','p<sub>1</sub>')}`)}`,[
['Vento térmico u_T','d',null,'Não é um vento que sopra: é quanto o vento muda entre dois níveis. As setas crescem com a altura.',s=>f1(fis3.ut(s,s.p)-s.u0)+' m/s'],
['Parâmetro de Coriolis f','','lat','Em latitudes menores, o mesmo contraste produz mais vento em altitude.'],
['Contraste de temperatura','z','g','Inclina as superfícies de pressão. Quanto maior, mais forte o jato.'],
['Camada ln(p₀/p₁)','','p','Quanto mais alto, mais contraste acumulado e mais vento.']]);
T(3,'giro',`${q(0,'<b>V</b><sub>g1</sub>','f')} = ${q(1,'<b>V</b><sub>g0</sub>','d')} + ${q(2,'<b>V</b><sub>T</sub>','z')}`,[
['Vento em cima','f','p1','A soma dos outros dois. Subir o nível aumenta o vento térmico.'],
['Vento embaixo','d','dd','O ponto de partida. Mude a direção e veja o giro com a altura trocar de sentido.'],
['Vento térmico','z','g','Corre ao longo das isotermas, com o ar quente à esquerda no Hemisfério Sul.']]);
T(3,'vertical',`ω ≈ −ρg${q(0,'w','d')},  ${fr('∂ω','∂p')} = −(${q(1,fr('∂u','∂x'),'z')} + ${q(2,fr('∂v','∂y'))})`,[
['Velocidade vertical w','d',null,'Pequena demais para medir direto: só alguns cm/s. Por isso é calculada pelo vento horizontal.',s=>nf(fis3.cine(s).w*100,2)+' cm/s'],
['Divergência leste-oeste ∂u/∂x','z','e','Um erro pequeno numa só estação já muda muito o w calculado.'],
['Divergência norte-sul ∂v/∂y','',null,'Tem quase o mesmo tamanho da outra parte, com sinal trocado. O resultado é a sobra de uma conta entre números grandes.',()=>'−1,1×10⁻⁵ s⁻¹']]);
T(3,'tendencia',`${q(0,fr('∂p<sub>s</sub>','∂t'),'f')} ≈ −${q(1,'∫<sub>0</sub><sup>p<sub>s</sub></sup>','f')} (${q(2,'∇·<b>V</b>','z')}) dp`,[
['Variação da pressão na superfície','f','t','Se sai mais ar da coluna do que entra, o peso diminui e a pressão cai.',s=>nf(-fis3.bt(s).r*36,2)+' hPa/h'],
['Soma em toda a coluna','f','c','O que conta é o total. A convergência embaixo devolve quase todo o ar que saiu em cima.'],
['Divergência ∇·V','z','D','O ar aquecido se expande e escapa pelos lados em altitude.']]);

// ---------- Capítulo 4
T(4,'circulacao',`${q(0,'ζ','z')} = ${q(1,fr('C','A'))} = ${q(2,fr('∂v','∂x'),'d')} − ${q(3,fr('∂u','∂y'),'f')}`,[
['Vorticidade ζ','z',null,'O giro local: para onde e quão depressa uma rodinha solta no vento giraria.',s=>sci(fis4.qua(s).z)+' s⁻¹'],
['Circulação por área C/A','','L','Some o vento ao longo do contorno e divida pela área. Mudar o tamanho muda C, mas não a razão.'],
['Cisalhamento ∂v/∂x','d','b','Vento norte-sul diferente a leste e a oeste faz girar.'],
['Cisalhamento ∂u/∂y','f','a','Vento leste-oeste diferente ao norte e ao sul também faz girar, com sinal contrário.']]);
T(4,'brisa',`${q(0,fr('Dv','Dt'),'d')} = ${fr(q(1,'R ln(p<sub>0</sub>/p<sub>1</sub>)','f'),q(2,'2(h + L)'))} ${q(3,'(T<sub>2</sub> − T<sub>1</sub>)','z')}`,[
['Aceleração da brisa Dv/Dt','d','t','O vento em volta do circuito ganha velocidade enquanto houver contraste.',s=>sci(fis4.bri(s).A)+' m/s²'],
['Espessura do circuito','f','p','Um circuito mais alto reúne mais diferença entre as superfícies de pressão e as de densidade.'],
['Comprimento do circuito','','L','A mesma força espalhada por um caminho maior acelera menos o ar.'],
['Terra menos mar T₂ − T₁','z','dT','O motor da brisa. Se o sinal troca, como de noite, o vento se inverte.']]);
T(4,'latitude',`${q(0,'C<sub>2</sub> − C<sub>1</sub>')} = −2Ω (${q(1,'A<sub>2</sub>','d')} ${q(2,'sen φ<sub>2</sub>','h')} − ${q(3,'A<sub>1</sub> sen φ<sub>1</sub>')})`,[
['Circulação ganha','','q','Acompanhe o anel: o giro aparece durante a viagem, sem ninguém o empurrar.',s=>sci(fis4.anel(s).C)+' m²/s'],
['Área na chegada A₂','','r2','Um anel maior abraça mais rotação da Terra.'],
['Latitude de chegada φ₂','h','l2','Vista do eixo, a área do anel muda com a latitude. É essa área projetada, em amarelo, que conta.'],
['Situação na partida','','l1','Só a diferença entre partida e chegada produz giro.']]);
T(4,'jato',`${q(0,'ζ','z')} = −${fr(q(1,'∂V','d'),q(2,'∂n'))}`,[
['Vorticidade ζ','z','y','Leve a roda de um lado ao outro do jato: o giro troca de sentido e some no centro.',s=>sci(fis4.jat(s).z)+' s⁻¹'],
['Diferença de vento ∂V','d','V','Jato mais forte, maior diferença entre as duas pontas da roda.'],
['Distância ∂n','','L','Jato estreito concentra a diferença em menos espaço, e o giro aumenta.']]);
T(4,'curva',`${q(0,'ζ','z')} = ${q(1,fr('V','r'),'f')} + ${q(2,fr('∂V','∂r'),'d')}`,[
['Vorticidade ζ','z','r','O giro próprio da roda, marcado pela pá vermelha. Nem sempre ela gira, mesmo andando em círculo.',s=>sci(fis4.vor(s).z)+' s⁻¹'],
['Parte da curvatura V/r','f','V','Seguir a curva já faz a roda girar.',s=>sci(fis4.vor(s).cu)+' s⁻¹'],
['Parte do cisalhamento ∂V/∂r','d','n','Se o vento diminui para fora, esta parte gira ao contrário. Com n = −1 as duas se cancelam.',s=>sci(fis4.vor(s).ci)+' s⁻¹']]);
T(4,'potencial',`${fr(`${q(0,'ζ','z')} + ${q(1,'f','f')}`,q(2,'h','h'))} = ${q(3,'constante')}`,[
['Vorticidade relativa ζ','z','z','O giro em relação ao solo. É quem se ajusta quando a latitude ou a espessura muda.'],
['Giro da Terra f','f','l2','Muda com a latitude. Se o módulo de f diminui, ζ compensa.'],
['Espessura h','h','h2','Esticar a coluna concentra o giro; achatar o enfraquece.'],
['A constante','',null,'A vorticidade potencial. A coluna a carrega como uma etiqueta enquanto não houver atrito nem aquecimento.',s=>sci(fis4.vp(s).P)+' m⁻¹ s⁻¹']]);
T(4,'andes',`${q(0,'ζ','z')} = ${q(1,'f<sub>0</sub>')} ${fr(q(2,'h','h'),'H')} − ${q(3,'f','f')}`,[
['Vorticidade relativa ζ','z','U','O giro que a coluna ganha ao cruzar a serra. Ele entorta o caminho do ar e forma o cavado.'],
['Giro trazido de longe f₀','','lat','O giro da Terra na latitude de onde o ar veio. A coluna guarda essa memória.'],
['Espessura h','h','m','Sobre a serra a coluna achata; na descida, estica de novo.'],
['Giro da Terra no lugar f','','lat','Muda conforme o ar se desvia para norte ou para sul. É o que faz o ar voltar e oscilar.']]);
T(4,'inclinacao',`${q(0,fr('Dζ','Dt'),'z')} = −(${q(1,fr('∂w','∂x'),'d')} ${q(2,fr('∂v','∂z'),'f')} − ${q(3,fr('∂w','∂y')+' '+fr('∂u','∂z'))})`,[
['Ganho de giro vertical','z','t','O rolo deitado é erguido e passa a girar em torno da vertical: um de cada lado da corrente.',s=>sci(fis4.inc(s).tx)+' s⁻²'],
['Variação de w na horizontal','d','W','A corrente ascendente levanta o meio do rolo e deixa as pontas embaixo.'],
['Cisalhamento vertical ∂v/∂z','','S','Cria o rolo deitado. Sem ele, não há giro para erguer.'],
['A outra parte','',null,'Vale zero nesta cena, porque w só varia de oeste para leste.',()=>'0']]);
T(4,'escalas',`${q(0,fr('D(ζ + f)','Dt'),'z')} = ${q(1,'divergência','d')} + ${q(2,'inclinação','h')} + ${q(3,'solenoidal')}`,[
['Variação do giro absoluto','z','U','Nos grandes sistemas, cresce com o quadrado do vento.'],
['Divergência','d','W','Esticar ou achatar a coluna. É quem manda na escala sinótica.'],
['Inclinação','h','W','Só compete com os outros em fenômenos pequenos, como tempestades.'],
['Solenoidal','','r','Vem do contraste de densidade. Importa na brisa e some nos grandes sistemas.']]);

// ---------- Capítulo 5
T(5,'turbilhoes',`<span style="text-decoration:overline">${q(0,'w′','d')}${q(1,'θ′','z')}</span> = −${q(2,'K<sub>h</sub>','h')} ${q(3,fr('∂θ','∂z'),'z')}`,[
['Vaivém vertical w′','d','w','Os turbilhões sobem e descem. A média é zero, mas eles carregam calor.'],
['Desvio de temperatura θ′','z',null,'O ar que vem de outra altura chega mais quente ou mais frio que o local.',s=>'até '+nf(fis5.tur(s).th,2)+' °C'],
['Difusão turbulenta K_h','h','l','Turbilhões maiores levam o ar mais longe e misturam mais.',s=>f1(fis5.tur(s).K)+' m²/s'],
['Variação de θ com a altura','','g','Dá o sentido do transporte: do lado quente para o frio. Sem contraste, misturar não muda nada.']]);
T(5,'richardson',`${q(0,'R<sub>f</sub>')} = −${fr('BPL','MP')} ≈ ${fr(`${fr('g','θ<sub>0</sub>')} ${q(1,'∂θ/∂z','f')}`,`(${q(2,'∂U/∂z','z')})²`)}`,[
['Número de Richardson R_f','',null,'Freio dividido por motor. Abaixo de 0,25 a turbulência costuma nascer; acima de 1 ela morre.',s=>nf(Math.max(-99,Math.min(99,fis5.ric(s).R)),2)],
['Estratificação ∂θ/∂z','f','g','O freio: com ar quente em cima, erguer ar frio gasta a energia dos turbilhões.'],
['Cisalhamento ∂U/∂z','z','S','O motor, e entra ao quadrado: o dobro do cisalhamento vale 4 vezes mais.']]);
T(5,'mistura',`${q(0,'f<b>k</b> × <b>V</b>','f')} = −${q(1,fr('1','ρ<sub>0</sub>')+'∇p','z')} − ${fr(q(2,'C<sub>d</sub>','h'),q(3,'h','d'))} ${q(4,'|<b>V</b>|<b>V</b>')}`,[
['Coriolis','f','lat','Fica a 90° do vento. Com atrito o vento é mais fraco, e ela já não equilibra a pressão sozinha.'],
['Gradiente de pressão','z','u','Com Coriolis enfraquecida, a pressão vence em parte e o vento cruza as isóbaras rumo à baixa.'],
['Arrasto C_d','h','c','Superfície áspera freia mais. O ângulo com as isóbaras abre.'],
['Altura da camada h','','h','O atrito do chão é dividido por toda a camada. Camada alta sente menos.'],
['Vento |V|V','',null,'O arrasto cresce com o quadrado do vento e aponta contra ele.',s=>f1(fis5.mis(s).V)+' m/s']]);
T(5,'logaritmo',`${q(0,'ū','z')} = ${fr(q(1,'u<sub>*</sub>','d'),'k')} ln ${fr(q(2,'z','f'),q(3,'z<sub>0</sub>','h'))}`,[
['Vento médio ū','z','U','Cresce depressa junto ao chão e devagar mais acima.',s=>f1(fis5.lo(s).u)+' m/s no anemômetro'],
['Velocidade de atrito u*','d',null,'Mede a força com que o vento arrasta o chão.',s=>nf(fis5.lo(s).us,2)+' m/s'],
['Altura z','f','z','Suba o anemômetro. Cada vez que a altura dobra, o ganho é o mesmo.'],
['Rugosidade z₀','h','r','Altura em que o vento zera. Cidade e floresta empurram o perfil para cima.']]);
T(5,'ekman',`u = ${q(0,'u<sub>g</sub>','z')}(1 − ${q(1,'e<sup>−γz</sup>')} ${q(2,'cos γz')}),  γ = √(${fr(q(3,'|f|','f'),`2${q(4,'K','h')}`)})`,[
['Vento geostrófico u_g','z','u','O vento no topo da camada, longe do atrito. Todas as setas crescem com ele.'],
['Enfraquece com a altura e^(−γz)','','z','O efeito do chão some aos poucos para cima.'],
['Giro cos γz','','z','Faz o vento mudar de direção com a altura. Junto com a exponencial, desenha a espiral.'],
['Parâmetro de Coriolis |f|','','lat','Rotação mais forte encolhe a camada.'],
['Viscosidade turbulenta K','h','K','Mais mistura leva o atrito mais alto: a camada engrossa.']]);
T(5,'bombeamento',`${q(0,'w','d')}(De) = ${q(1,'|ζ<sub>g</sub>|','z')} √(${fr(q(2,'K','h'),`2${q(3,'|f|','f')}`)}) na baixa`,[
['Velocidade vertical w','d',null,'O ar que o atrito junta no centro só pode subir. Na alta, desce.',s=>nf(fis5.bom(s).w*100,2)+' cm/s'],
['Giro do sistema ζ_g','z','z','Quanto mais forte o giro, mais ar é empurrado para o centro.'],
['Viscosidade turbulenta K','h','K','Camada de atrito mais espessa transporta mais ar.'],
['Parâmetro de Coriolis |f|','f','lat','Com rotação forte a camada é rasa e o bombeamento diminui.']]);
T(5,'xicara',`${q(0,'τ')} ≈ ${fr(q(1,'H','d'),`√(${q(2,'Ω','z')} ${q(3,'ν')})`)}`,[
['Tempo para parar τ','','t','Em cada τ, o giro cai para 37%. É muito menor que o tempo da difusão sozinha.',s=>tempo(fis5.xic(s).te)],
['Profundidade H','d','H','Mais líquido para frear com a mesma camada no fundo.'],
['Rotação Ω','z','n','Giro mais rápido bombeia mais e se freia em menos tempo.'],
['Viscosidade ν','',null,'Cria a camada fina no fundo, onde começa a circulação que junta as folhas.',()=>'10⁻⁶ m²/s, água']]);
T(5,'decaimento',`ζ<sub>g</sub>(t) = ζ<sub>g</sub>(0) ${q(0,'e<sup>−t/τ</sup>')},  τ = ${q(1,'H','d')} √(${fr('2',`${q(2,'|f|','f')} ${q(3,'K','h')}`)})`,[
['Quanto resta do giro e^(−t/τ)','','t','Deixe os dias passarem e compare com a difusão sozinha, muito mais lenta.',s=>nf(fis5.dec(s).q*100,0)+'%'],
['Altura do sistema H','','H','Ciclone alto tem mais ar girando e demora mais a perder força.'],
['Parâmetro de Coriolis |f|','f','lat','A circulação secundária é mais eficiente onde a rotação é forte.'],
['Viscosidade turbulenta K','','K','Mais atrito perto do chão, vida mais curta.']]);
T(5,'oceano',`${q(0,'M','d')} = ${fr(q(1,'τ','z'),q(2,'|f|','f'))}, ${q(3,'a 90° do vento')}`,[
['Transporte M','d',null,'A soma do movimento de toda a camada. Não depende da viscosidade, só do vento e da latitude.',s=>sci(fis5.oce(s).M)+' kg/(m s)'],
['Força do vento τ','z','t','Vento mais forte arrasta mais água.'],
['Parâmetro de Coriolis |f|','f','lat','Perto do equador, o mesmo vento move mais água.'],
['A 90° do vento','','dd','Para a esquerda no Hemisfério Sul. Gire o vento: em Cabo Frio, o de nordeste leva a água para longe da costa.']]);

// ---------- Capítulo 6
T(6,'onda',`−${q(0,'<b>V</b><sub>g</sub>','f')} · ${q(1,'∇T','z')} ${q(2,'&gt; 0: chega ar quente')}`,[
['Vento geostrófico V_g','','A','O vento da onda leva ar de um lado para o outro.'],
['Gradiente de temperatura ∇T','z','dU','Contraste entre equador e polo. Pelo vento térmico, é o mesmo que o aumento do vento com a altura.'],
['O sinal da advecção','','lag','Depende da inclinação da onda. Com o cavado de cima atrasado para oeste, chega ar quente na frente dele.']]);
T(6,'cavado',`${fr(`∂ζ<sub>g</sub>`,'∂t')} = −${q(0,'<b>V</b><sub>g</sub>','d')}·${q(1,'∇ζ<sub>g</sub>','z')} − ${q(2,'β','f')}${q(3,'v<sub>g</sub>')}`,[
['Vento V_g','d','U','O vento médio carrega o desenho da onda para leste.'],
['Giro da própria onda ∇ζ_g','z','L','Em ondas curtas o giro muda muito em pouca distância: esta parte vence e a onda vai para leste.'],
['Variação de f com a latitude β','f','lat','Empurra a onda para oeste. Só vence nas ondas muito longas.'],
['Vento norte-sul v_g','','A','Leva ar de uma latitude a outra, trocando o giro da Terra que ele carrega.']]);
T(6,'balanco',`${q(0,'δ','d')} = −${fr('1',q(1,'f<sub>0</sub>','f'))}[${q(2,fr('∂ζ<sub>g</sub>','∂t'),'h')} + ${q(3,'<b>V</b><sub>g</sub>')}·∇(${q(4,'ζ<sub>g</sub>','z')} + ${q(5,'f')})]`,[
['Divergência δ','d',null,'O que falta para fechar a conta do giro. Sai sem medir a divergência direto.',s=>sci(fis6.bal6(s).D)+' s⁻¹'],
['Giro da Terra f₀','','lat','Com f grande, basta uma divergência pequena para mudar o giro.'],
['Mudança no lugar ∂ζ/∂t','h','t','O giro que a estação vê aumentar ou diminuir.'],
['Vento V_g','','V','Traz o giro de rio acima.'],
['Contraste de giro ∇ζ','z','g','Se há mais giro rio acima, o vento o traz para cá.'],
['Giro da Terra trazido f','','dir','Vento de sul ou de norte também traz ar com outro f.']]);
T(6,'tendencia',`${q(0,`[∇² + ${fr('∂','∂p')}(${fr('f<sub>0</sub>²','σ')}${fr('∂','∂p')})]`)}${q(1,'χ','d')} = ${q(2,'vorticidade','z')} + ${q(3,'temperatura','h')}`,[
['Operador: espalha a resposta','','L','Troca o sinal e suaviza: a resposta aparece também em volta e em outras alturas. Ondas longas alcançam mais.'],
['Queda ou subida do geopotencial χ','d','x','O que se quer prever: onde a superfície de pressão vai baixar ou subir.'],
['Advecção de vorticidade','z','dU','Faz a onda andar. No eixo do cavado ela é zero, por isso não o aprofunda.'],
['Advecção de temperatura','h','lag','Quando muda com a altura, aprofunda o cavado. Precisa de onda inclinada.']]);
T(6,'alcance',`${fr('d²X','dp²')} − ${q(0,'λ²','d')}X = ${q(1,'forçante')},  λ² = ${fr(`${q(2,'(k² + l²)')}${q(3,'σ','h')}`,q(4,'f<sub>0</sub>²','f'))}`,[
['Rapidez com que some λ','d',null,'Quanto maior λ, mais depressa a resposta enfraquece ao se afastar da causa.'],
['Forçante','',null,'A causa, presa acima de 250 hPa nesta cena. Tudo o que aparece abaixo é resposta.'],
['Tamanho da onda k² + l²','','L','Onda curta tem k grande e fica presa perto da causa. Onda longa chega ao chão.'],
['Estabilidade σ','','sg','Ar muito estável resiste ao movimento vertical e segura a resposta em cima.'],
['Giro da Terra f₀²','f','lat','Rotação forte liga os níveis entre si: a resposta vai mais fundo.']]);
T(6,'inversao',`${q(0,'q','z')} = ${q(1,fr('1','f<sub>0</sub>')+'∇²Φ','d')} + f + ${q(2,`${fr('∂','∂p')}(${fr('f<sub>0</sub>','σ')}${fr('∂Φ','∂p')})`,'h')}`,[
['Vorticidade potencial q','z','q','A bola que causa tudo. Conhecendo q, se obtém o vento e a temperatura em volta.'],
['Parte do giro ∇²Φ','d','b','O vento que circula em torno da anomalia, mesmo onde q é normal.'],
['Parte da estabilidade','h','z','As linhas de θ se afastam ou se juntam junto da anomalia. É a temperatura se ajustando ao giro.']]);
T(6,'omega',`${q(0,`[∇² + ${fr('f<sub>0</sub>²','σ')}${fr('∂²','∂p²')}]`)}${q(1,'ω','d')} = ${q(2,'vorticidade','z')} + ${q(3,'temperatura','h')}`,[
['Operador: espalha a resposta','','L','Suaviza e troca o sinal: forçante positiva vira ω negativo, ou seja, subida.'],
['Movimento vertical ω','d','x','Sobe a leste do cavado e desce a oeste. Percorra a onda.'],
['Vorticidade','z','dU','Conta se a advecção de giro aumenta com a altura.'],
['Temperatura','h','lag','Onde chega ar quente o ar sobe; onde chega ar frio, desce.']]);
T(6,'vetorq',`${q(0,'<b>Q</b>','h')} = ${fr('R','p')}${q(1,fr('∂T','∂y'),'z')} <b>k</b> × ${q(2,fr('∂<b>V</b><sub>g</sub>','∂x'),'f')},  ${q(3,`σ∇²ω + f<sub>0</sub>²${fr('∂²ω','∂p²')}`,'d')} = −2∇·${q(0,'<b>Q</b>','h')}`,[
['Vetor Q','h',null,'Onde as setas se encontram, o ar sobe. Onde se afastam, desce.'],
['Contraste de temperatura','z','g','Sem contraste não há Q: o vento só misturaria ar igual.'],
['Mudança do vento ao longo da isoterma','','V','O vento da perturbação aproxima, afasta ou gira as isotermas.'],
['Movimento vertical','d','L','Uma só forçante, sem duas partes que se cancelam. Verde sobe, azul desce.']]);
T(6,'sistema',`vento ${q(0,'geostrófico','f')} + camada ${q(1,'hidrostática','h')} ⟹ só um ${q(2,'ω','d')} possível`,[
['Vento geostrófico','f','dU','O vento precisa continuar ligado à pressão enquanto o ciclone evolui.'],
['Camada hidrostática','h','lag','A espessura precisa continuar ligada à temperatura. A advecção térmica tenta quebrar esse acordo.'],
['Movimento vertical ω','d','x','Surge para manter as duas condições ao mesmo tempo. Percorra as colunas A, B, C…']]);

// ---------- Capítulo 7
T(7,'fourier',`f(x) = ${q(0,'Σ','d')}(${q(1,'A<sub>s</sub>','f')} ${q(2,'sen k<sub>s</sub>x')} + ${q(1,'B<sub>s</sub>','f')} ${q(2,'cos k<sub>s</sub>x')})`,[
['Soma Σ','d','n','Somando mais ondas, a linha verde se aproxima do mapa real.'],
['Amplitudes A_s e B_s','f',null,'Quanto cada onda pesa e onde ela começa. São as barras azuis.'],
['Ondas puras','','fo','Cada mapa pede uma receita diferente das mesmas ondas.']]);
T(7,'grupo',`ψ = 2 ${q(0,'cos(δk x − δν t)','d')} ${q(1,'cos(kx − νt)','h')},  ${q(2,'c<sub>g</sub>','d')} = ${fr('∂ν','∂k')}`,[
['Envelope cos(δk x − δν t)','d','ng','Onde as duas ondas se reforçam. Ondas mais diferentes formam grupos mais curtos.'],
['Crista cos(kx − νt)','h',null,'A onda rápida dentro do grupo. Siga a marca amarela.'],
['Velocidade de grupo c_g','d','r','A velocidade da energia. Pode ser menor, igual ou maior que a da crista, ou até ir no sentido contrário.']]);
T(7,'som',`c = ${q(0,'u','d')} ± √(γR${q(1,'T','z')})`,[
['Vento u','d','u','Carrega o som junto. A favor do vento as ondas se afastam; contra, se apertam.'],
['Temperatura T','z','T','No ar quente as moléculas são mais rápidas e o som também.',s=>s.T+' °C → '+nf(fis7.som(s).c,0)+' m/s']]);
T(7,'rasa',`c = √(g${q(0,'H','f')}${fr(q(1,'δρ','h'),'ρ<sub>1</sub>')})`,[
['Profundidade H','f','H','Mais fundo, mais rápida. Ao chegar ao raso, o tsunami freia.'],
['Contraste de densidade δρ/ρ₁','h','r','Com água sobre água o peso aparente é pequeno, e a onda interna anda devagar.']]);
T(7,'interna',`${q(0,'ν','z')} = ${fr(`${q(1,'N','h')}${q(2,'k','f')}`,q(3,'√(k² + m²)','d'))} = N ${q(4,'cos α')}`,[
['Frequência ν','z',null,'Nunca passa de N. Depende da inclinação da onda, não do tamanho.',s=>sci(fis7.inte(s).v)+' s⁻¹'],
['Estabilidade N','h','N','A mola da atmosfera. Mais estável, oscila mais depressa.'],
['Número de onda horizontal k','f','Lx','Onda estreita tem k grande, e as linhas ficam mais em pé.'],
['Número de onda total','d','Lz','Com a onda baixa, as linhas deitam e a oscilação fica lenta.'],
['Inclinação cos α','',null,'A parcela desliza ao longo das linhas inclinadas e sente só parte do empuxo.',s=>nf(Math.cos(fis7.inte(s).a),2)]]);
T(7,'montanha',`${q(0,'m²')} = ${fr(q(1,'N²','h'),q(2,'U²','d'))} − ${q(3,'k²','f')}`,[
['Número de onda vertical m²','',null,'Positivo: a onda sobe. Negativo: ela morre logo acima da serra.',s=>{const r=fis7.mont(s);return r.sobe?'positivo, a onda sobe':'negativo, a onda não sobe'}],
['Estabilidade N','h','N','Ar mais estável ajuda a onda a subir.'],
['Vento U','d','U','Vento forte cruza a serra depressa demais, e a onda fica presa embaixo.'],
['Tamanho da serra k','f','L','Serra estreita tem k grande. Serra larga deixa a onda subir.']]);
T(7,'inercial',`${q(0,'ν²','z')} = ${q(1,'f²','f')} + ${q(2,'N²','h')}${fr(q(3,'k²'),q(4,'m²','d'))}`,[
['Frequência ν','z',null,'Soma de duas molas: a rotação da Terra e a estabilidade.',s=>sci(fis7.ig(s).v)+' s⁻¹'],
['Rotação f','f','lat','Entorta o vaivém e faz a parcela percorrer uma elipse.'],
['Estabilidade N','h','N','A mola vertical. Quanto maior, mais a onda parece uma onda de gravidade comum.'],
['Comprimento horizontal k','','Lx','Onda curta sente pouco a rotação, e a elipse fica estreita. Onda longa quase faz um círculo.'],
['Comprimento vertical m','d','Lz','Onda vertical mais longa oscila mais depressa.']]);
T(7,'ajuste',`${q(0,'λ<sub>R</sub>','d')} = ${fr(`√(g${q(1,'H','h')})`,q(2,'|f|','f'))}`,[
['Raio de deformação λ_R','d','t','Até onde a água consegue se mover antes de a rotação a segurar. A rampa final tem essa largura.',s=>nf(fis7.aj(s).lR/1e3,0)+' km'],
['Profundidade H','','H','Ondas mais rápidas vão mais longe antes do equilíbrio.'],
['Rotação |f|','f','lat','Rotação forte segura a água mais perto do degrau.']]);
T(7,'rossby',`${q(0,'ζ','z')} = −${q(1,'β','f')}${q(2,'δy')},  c = ${q(3,'U','d')} − ${fr(q(1,'β','f'),q(4,'k² + l²'))}`,[
['Giro da parcela ζ','z',null,'Ao mudar de latitude, a parcela ganha giro próprio para compensar a mudança de f.'],
['Variação de f com a latitude β','f','lat','É a mola desta onda. Sem β não haveria onda de Rossby.',s=>sci(fis7.be(s.lat))+' m⁻¹ s⁻¹'],
['Desvio norte-sul δy','',null,'Quanto a parcela se afasta da latitude original. Dos dois lados, o giro a empurra de volta.'],
['Vento médio U','d','U','Carrega a onda para leste. A onda, sozinha, anda para oeste em relação ao ar.'],
['Tamanho da onda k² + l²','','L','Onda longa tem este número pequeno e anda mais para oeste.']]);
const arc=(x,a,b,h,la=x.l0)=>[...Array(25)].map((_,i)=>x.pos(a+(b-a)*i/24,la,h)),traco=(o,x,a,b,h,c)=>{if(Math.abs(b-a)<.6)return;const P=arc(x,a,b,h);o.linha(P,c,.03);o.seta(P[22],P[24],c,.04)};
const regua=(o,s,x)=>{const a=x.lc,w=x.gr(s.L*1e3)/2,h=s.Ly/4/111.2;o.linha(arc(x,a,a+w,1.22),K.h,.035);for(const v of[a,a+w])o.linha([x.pos(v,x.l0,1.12),x.pos(v,x.l0,1.3)],K.h,.02);const N=[...Array(21)].map((_,i)=>x.pos(a,Math.max(-88,x.l0-h+2*h*i/20),1.22));o.linha(N,K.z,.035)},
rreg=(d,R,s,x)=>{const w=x.gr(s.L*1e3)/2;rot3(d,R,'metade leste-oeste: '+nf(s.L/2,0)+' km',x.pos(x.lc+w,x.l0,1.22),K.h,'left',10,16,14);rot3(d,R,'metade norte-sul: '+nf(s.Ly/2,0)+' km',x.pos(x.lc,Math.min(0,x.l0+s.Ly/4/111.2),1.22),K.z,'center',0,-12,14)};
const tr=s=>{const r=fis7.ros(s);return{...r,bt:r.gx-s.U}};
T(7,'trem',`${q(0,'c<sub>gx</sub>','d')} = ${q(1,'U')} + ${fr(`${q(2,'β','f')}${q(3,'(k² − l²)')}`,q(4,'(k² + l²)²'))}`,[
['Velocidade da energia c_gx','d','t','A marca verde. Parte junto com o cavado e corre na frente dele.',s=>f1(tr(s).gx)+' m/s'],
['Vento médio U','','U','A seta branca: até onde o vento sozinho levaria a energia. O resto vem de β.',null,{tres:(o,s,x)=>traco(o,x,x.LO,x.LO+x.gr(s.U*s.t*864e2),1.46,'#ffffff'),dois:(d,R,s,W,H,y0,g,x)=>s.t>.4&&s.U&&rot3(d,R,'só o vento',x.pos(x.LO+x.gr(s.U*s.t*432e2),x.l0,1.46),K.ink,'center',0,-12,15)}],
['Variação de f com a latitude β','f','lat','A seta azul: o que β acrescenta ao vento. Sem ela a energia andaria exatamente com o ar.',s=>sci(fis7.be(s.lat))+' m⁻¹ s⁻¹, que aqui soma '+f1(tr(s).bt)+' m/s',{tres:(o,s,x)=>{const a=x.LO+x.gr(s.U*s.t*864e2);traco(o,x,x.LO,a,1.46,'#ffffff');traco(o,x,a,x.lg,1.46,K.f)},dois:(d,R,s,W,H,y0,g,x)=>s.t>.4&&Math.abs(tr(s).bt)>.3&&rot3(d,R,'parte de β',x.pos((x.LO+x.gr(s.U*s.t*864e2)+x.lg)/2,x.l0,1.46),K.f,'center',0,30,15)}],
['Forma da onda k² − l²','','L','Compare as duas réguas. Onda estreita de leste a oeste: k maior que l, e a energia corre na frente do vento. Se for o contrário, fica para trás.',s=>{const r=tr(s);return Math.abs(r.k-r.l)/r.l<.02?'quase zero: a energia anda com o vento':r.k>r.l?'positivo: energia à frente do vento':'negativo: energia atrás do vento'},{tres:regua,dois:(d,R,s,W,H,y0,g,x)=>rreg(d,R,s,x)}],
['Tamanho da onda (k² + l²)²','','Ly','Mede o tamanho nas duas direções. Onda pequena torna este número enorme e quase apaga o efeito de β.',s=>sci(tr(s).K2**2)+' m⁻⁴',{tres:regua,dois:(d,R,s,W,H,y0,g,x)=>rreg(d,R,s,x)}]]);
T(7,'ressonancia',`ψ<sub>0</sub> = ${fr(`f<sub>0</sub>${q(0,'h<sub>0</sub>','z')}`,`H(${q(1,'K²')} − ${q(2,'K<sub>s</sub>²','f')} − i${q(3,'ε','h')})`)},  K<sub>s</sub>² = ${fr(q(4,'β','f'),q(5,'U','d'))}`,[
['Altura das montanhas h₀','z','h','A força que sacode a onda. Dobrar a altura dobra a resposta.'],
['Tamanho da onda K²','','L','Fixado pela distância entre as montanhas.'],
['Onda parada K_s²','f',null,'O tamanho da onda livre que ficaria parada neste vento. Quando K² se iguala a K_s², há ressonância.',s=>sci(fis7.be(s.lat)/s.U)+' m⁻²'],
['Atrito ε','h','te','Impede que a resposta cresça sem limite e desloca o cavado.'],
['Variação de f com a latitude β','f','lat','Muda com a latitude e, com isso, o vento que dá ressonância.'],
['Vento médio U','d','U','Varie devagar: existe um vento em que a resposta dispara.']]);

// ---------- Capítulo 8
const F8=fis89,lv=s=>Math.abs(s.lat)<10?(s.lat<0?-10:10):s.lat,dob=a=>a>1e-9?nf(a*86400,2)+' por dia':'zero';
T(8,'cresce',`${q(0,'α','z')} = ${q(1,'k','d')}${q(2,'U<sub>T</sub>','h')}[${fr(`2${q(3,'λ²','f')} − ${q(1,'k²','d')}`,`2${q(3,'λ²','f')} + ${q(1,'k²','d')}`)}]<sup>1/2</sup>`,[
['Taxa de crescimento α','z','t','A onda cresce como e^(αt). Deixe o tempo correr: os mesmos minutos somam cada vez mais metros. A fórmula é para β = 0; os números do painel incluem β.',s=>dob(F8.duas(s).al)],
['Número de onda k','d','L','É 2π dividido pelo comprimento. Onda curta demais deixa a raiz negativa, e nada cresce.'],
['Vento térmico U_T','h','UT','O contraste de temperatura norte-sul. As duas setas amarelas mostram o vento em cima e embaixo. Sem ele não há energia.'],
['Rotação e estabilidade λ²','f','lat','λ² = f²/[σ(δp)²]. Perto do equador fica pequeno, e só ondas enormes crescem.']]);
T(8,'curva',`${q(0,'δ','z')} = ${fr(`${q(1,'β²','f')}λ⁴`,`${q(2,'k⁴','d')}(k² + 2λ²)²`)} − ${fr(`${q(3,'U<sub>T</sub>²','h')}(2${q(4,'λ²')} − k²)`,'2λ² + k²')} < 0`,[
['Condição δ','z',null,'Se for negativo, a velocidade da onda ganha uma parte imaginária e a onda cresce. No terreno, é a parte que sai da planície.',s=>F8.duas(s).inst?'negativo: cresce':'positivo: não cresce'],
['Efeito β','f','lat','Sempre positivo, atrapalha. Pesa mais nas ondas longas e perto do equador.'],
['Número de onda k','d','L','Ande para a esquerda até o corte: passou dele, nenhum vento faz a onda crescer.'],
['Vento térmico U_T','h','UT','O termo que faz crescer. Precisa vencer o de β.'],
['Estabilidade, dentro de λ²','','sg','Ar mais estável diminui λ², e o corte anda para ondas mais longas.']]);
T(8,'estrutura',`${q(0,'w','d')} ∝ −${fr(q(1,'f<sub>0</sub>'),q(2,'σ'))}${q(3,'U<sub>T</sub>','h')}${q(4,fr('∂ζ<sub>2</sub>','∂x'),'f')}`,[
['Movimento vertical w','d',null,'As setas verdes. O ar sobe entre o cavado e a crista que vem a leste.',s=>f1(CAP[8].exps[2].r(s).w)+' cm/s'],
['Rotação f_0','',null,'Negativa no Hemisfério Sul. Como o giro do cavado também troca de sinal, o ar sobe do mesmo lado nos dois hemisférios.'],
['Estabilidade σ','','sg','Ar mais estável deixa subir menos.'],
['Vento térmico U_T','h','UT','Quanto mais forte, mais comprido o vetor Q e mais intensa a subida.'],
['Variação da vorticidade para leste','f','Z','Cresce com a amplitude da onda. A leste do cavado, o vento térmico traz giro ciclônico: o ar sobe, nos dois hemisférios.']]);
T(8,'fase',`${q(0,fr('d(K′ + P′)','dt'),'h')} ∝ ${q(1,'U<sub>T</sub>','h')}${q(2,'A<sub>m</sub>','f')}${q(3,'A<sub>T</sub>','z')} k sen(${q(4,'kx<sub>0</sub>','z')})`,[
['Variação da energia da onda','h',null,'Positiva quando o ar quente vai para o polo. No gráfico, é a altura da curva.',s=>(F8.ener(s).G>0?'+':'')+nf(F8.ener(s).G*86400,0)+' J/kg por dia'],
['Vento térmico U_T','h','UT','O contraste de temperatura de onde a energia é tirada.'],
['Amplitude da altura A_m','f','Z','Onda mais alta tem vento norte-sul mais forte.'],
['Amplitude da temperatura A_T','z','Te','Mais contraste dentro da onda, mais calor transportado.'],
['Atraso kx_0','z','x0','Deslize: em 90° o vento para o polo coincide com o ar quente. Em zero, os dois não se encontram.']]);
T(8,'disponivel',`${q(0,'V','d')} ~ [2${q(1,fr('P','M'),'h')}]<sup>1/2</sup>,  P ∝ (${q(2,'θ<sub>2</sub>','z')} − ${q(3,'θ<sub>1</sub>','f')})`,[
['Vento possível V','d','t','O vento se toda a energia disponível virasse movimento. Tire a parede e veja quanto já virou.',s=>nf(F8.ape(CAP[8].exps[4].q(s)).V,0)+' m/s'],
['Energia disponível por massa P/M','h',null,'Só a parte que um rearranjo consegue soltar. É uma fração pequena do total.',s=>nf(F8.ape(CAP[8].exps[4].q(s)).fr*100,2)+'% do total'],
['Lado quente θ_2','z','b','Mais quente, mais energia.'],
['Lado frio θ_1','f','a','Quando os dois lados se igualam, a energia some.']]);
T(8,'rampa',`0 < ${q(0,fr('δz','δy'),'d')} < ${q(1,fr('|∂θ/∂y|','∂θ/∂z'),'z')}`,[
['Inclinação do caminho δz/δy','d','p','A seta verde. Precisa ficar dentro da cunha, entre a horizontal e a isentrópica.'],
['Inclinação das isentrópicas','z','g','As linhas brancas. Contraste maior as deixa mais íngremes e abre a cunha; ar mais estável a fecha.',s=>nf(F8.ramp(s).st,2)+' m por km']]);
T(8,'rayleigh',`${q(0,fr('∂q','∂y'),'z')} = ${q(1,'β','f')} − ${q(2,fr('∂²u','∂y²'),'d')} + ${q(3,`${fr('1','ρ<sub>0</sub>')}${fr('∂','∂z*')}(−ρ<sub>0</sub>ε${fr('∂u','∂z*')})`,'h')}`,[
['Inclinação da vorticidade potencial ∂q/∂y','z',null,'A ladeira do terreno. Vermelha onde se inverte.',s=>F8.ray(s).tr?'muda de sinal':'sempre positiva'],
['Efeito β','f','lat','Faz a ladeira subir para o norte nos dois hemisférios.'],
['Curvatura do jato ∂²u/∂y²','d','U','Jato mais forte ou mais estreito aumenta a curvatura, que pode vencer β.'],
['Parte do cisalhamento vertical','','S','Com cisalhamento constante ela é pequena no interior. O efeito grande está no chão, na condição de borda.']]);
T(8,'eady',`${q(0,'α<sub>máx</sub>','z')} ≈ 0,31 ${fr(`${q(1,'|f|','f')}${q(2,'Λ','h')}`,q(3,'N','z'))},  ${q(4,'L<sub>máx</sub>','d')} ≈ 5,5 ${fr('NH','|f|')}`,[
['Maior taxa de crescimento','z',null,'A da onda do tamanho preferido. O 0,31 vale para uma onda que não muda na direção norte-sul; na onda quadrada desta cena é cerca de 0,22.'],
['Rotação |f|','f','lat','Mais perto do polo, cresce mais depressa e o tamanho preferido é menor.'],
['Aumento do vento com a altura Λ','h','S','As setas à esquerda. Dobrar Λ dobra a taxa e não muda o tamanho.'],
['Estabilidade N','z','N','Ar estável freia o crescimento e aumenta a onda.'],
['Tamanho preferido L_máx','d','L','Procure no controle o comprimento que dobra mais depressa.',s=>nf(5.54*F8.eady({...s,fo:0}).LR,0)+' km']]);
T(8,'semente',`${q(0,fr('∂b<sub>0</sub>','∂t'),'z')} = ik${q(1,'Λ','h')}${q(2,'ψ(0)','f')}`,[
['Aquecimento no chão','z','t','A temperatura embaixo muda porque o vento da perturbação carrega ar quente ou frio.'],
['Aumento do vento com a altura Λ','h','S','Pelo vento térmico, é o mesmo que o contraste de temperatura de norte a sul. Sem ele, o vento não teria o que carregar.'],
['Vento que chega ao chão ψ(0)','f','L','Soma do giro próprio e do que desce da tropopausa. Onda larga alcança mais fundo.']]);
T(8,'passageiro',`${q(0,fr('ψ<sub>máx</sub>','ψ<sub>0</sub>'),'h')} = ${fr('1',q(1,'μ','d'))},  ${q(2,'t<sub>máx</sub>','d')} = ${fr('π',`2kμ${q(3,'U<sub>T</sub>','h')}`)}`,[
['Crescimento máximo','h',null,'Quantas vezes a parte comum às duas camadas aumenta.',s=>'×'+f1(F8.pass(s).fat)],
['Distância até o corte μ','d','L','Vai a zero quando a onda chega ao tamanho que seria instável. Aproxime-se de 3.040 km.',s=>nf(F8.pass(s).mu,2)],
['Tempo até o auge','d','t','Siga o gráfico: depois do auge a onda devolve o que ganhou.',s=>tempo(F8.pass(s).tm)],
['Vento térmico U_T','h','UT','Apressa o ciclo, mas não muda o máximo.']]);
T(8,'jusante',`${q(0,'c<sub>g</sub>','d')} = ${q(1,'U<sub>m</sub>')} + ${q(2,'U<sub>T</sub>','h')}μ(1 + ${fr(`4${q(3,'k²','d')}λ²`,'k⁴ − 4λ⁴')})`,[
['Velocidade do grupo c_g','d','t','A marca verde. É nela que vai a energia.',s=>f1(F8.paco({L:s.L,UT:s.UT,Um:s.Um}).cg)+' m/s'],
['Vento médio U_m','','Um','Carrega cristas e grupo por igual.'],
['Vento térmico U_T','h','UT','Multiplica as duas velocidades próprias da onda.'],
['Número de onda k','d','L','Perto do corte, o parêntese cresce muito: o grupo dispara na frente.']]);

// ---------- Capítulo 9
T(9,'frente',`${q(0,fr('dz','dy'))} = ${fr(`${q(1,'f','f')} T ${q(2,'(u<sub>gw</sub> − u<sub>gc</sub>)','d')}`,`g ${q(3,'(T<sub>w</sub> − T<sub>c</sub>)','z')}`)}`,[
['Inclinação da frente dz/dy','',null,'A rampa da cunha azul. No Sul é negativa: sobe para o sul.',s=>{const m=CAP[9].exps[0].m(s).m;return m?'1 para '+nf(1/m,0):'zero'}],
['Rotação f','f','lat','Sem ela o ar frio se deitaria no chão. O sinal troca com o hemisfério, e a rampa sobe sempre para o lado do polo.'],
['Diferença de vento','d','du','As setas verdes opostas. É o giro ciclônico da frente.'],
['Diferença de temperatura','z','dT','Está embaixo na fração: contraste maior deita a frente.']]);
T(9,'frontogenese',`${q(0,'F','z')} = ½|∇θ|(${q(1,'D','d')} cos 2${q(2,'β','h')} − ${q(3,'δ','f')})`,[
['Função frontogenética F','z','t','Positiva, o gradiente aumenta. Vale para o instante inicial; depois as isotermas giram.',s=>{const F=F8.fron(s).F*86400;return(F>0?'+':'')+f1(F)+' °C em 100 km por dia'}],
['Deformação D','d','D','As quatro setas verdes: estica num eixo e aperta no outro.'],
['Ângulo β','h','b','Entre o eixo amarelo e as isotermas. Abaixo de 45° aperta; acima, afasta.'],
['Divergência δ','f','e','Negativa é convergência, que junta as isotermas.']]);
T(9,'circulacao',`${q(0,'N<sub>s</sub>²','h')}${fr('∂²ψ','∂y²')} + ${q(1,'F²','f')}${fr('∂²ψ','∂z²')} + 2${q(2,'S²','h')}${fr('∂²ψ','∂y∂z')} = 2${q(3,'Q<sub>2</sub>','z')}`,[
['Estabilidade N_s²','',null,'Resiste à subida e achata a circulação.'],
['Resistência da rotação F²','f',null,'Resiste ao movimento através da frente. Fica menor onde o giro é anticiclônico, e a circulação se alarga ali.'],
['Termo cruzado S²','h','dT','Vem do contraste de temperatura. É ele que inclina a circulação. Na versão quase geostrófica não existe: troque a teoria e compare.'],
['Aperto do vento Q_2','z','K','A causa de tudo. Com K zero a circulação some.']]);
T(9,'colapso',`${q(0,fr('D<sub>g</sub>','Dt'))}${q(1,fr('∂b','∂y'),'z')} = ${q(2,'Q<sub>2</sub>','z')} − ${q(3,fr('∂v<sub>a</sub>','∂y'),'d')}${fr('∂b','∂y')} − ${q(4,fr('∂w','∂y'))}N²`,[
['Mudança seguindo o ar','','t','Deixe o tempo correr e compare as duas curvas do gráfico.'],
['Gradiente de temperatura','z','dT','A distância entre as linhas no chão.',s=>{const h=F8.hosk(s);return h.fe?'sem limite':f1(h.gs(s.t*3600)*1e5)+' °C em 100 km'}],
['Aperto do vento Q_2','z','K','Sozinho, aumenta o gradiente como uma exponencial, a linha azul.'],
['Ajuda da circulação ∂v_a/∂y','d',null,'No chão a circulação converge na frente e multiplica o próprio gradiente. Por isso a curva vermelha dispara.'],
['Subida e descida ∂w/∂y','',null,'Zero no chão. Mais acima, afrouxa as isotermas: lá a frente não se fecha.']]);
T(9,'simetrica',`${q(0,'Ri','h')}(1 + ${q(3,'ζ<sub>g</sub>/f','h')}) < 1,  Ri = ${fr(q(1,'N<sub>s</sub>²','z'),`(${q(2,'∂u<sub>g</sub>/∂z','d')})²`)}`,[
['Número de Richardson Ri','h',null,'O número que resume a disputa. Sem giro do vento médio, basta que seja menor que 1.',s=>nf(CAP[9].exps[4].e(s).Ri,2)],
['Estabilidade N_s²','z','N','Deita as rampas vermelhas e protege.'],
['Aumento do vento com a altura','d','S','Levanta as rampas vermelhas e deita as azuis. Perto de frentes ele é grande.'],
['Giro do vento médio ζ/f','h','z','Anticiclônico, aproxima da instabilidade.']]);
T(9,'isolada',`${q(0,'m²','d')} = ${fr(q(1,'N²','h'),q(2,'U²','d'))} − ${q(3,'k²','f')}`,[
['Número de onda vertical m²','d',null,'Positivo, a onda sobe. Negativo, ela morre perto do chão. Cada pedaço da serra tem o seu.'],
['Estabilidade N²','h','N','Ar mais estável deixa subir ondas mais curtas.'],
['Vento U²','d','U','Vento forte aumenta o comprimento da onda, e só serras largas mandam energia para cima.'],
['Larguras contidas na serra k²','f','a','Serra larga contém k pequeno. A estreita contém quase só k grande.']]);
T(9,'sotavento',`${q(0,'l<sub>2</sub>','f')} < ${q(1,'k','d')} < ${q(2,'l<sub>1</sub>','h')},  l = ${fr('N',q(3,'U','d'))}`,[
['Scorer em cima l_2','f','N2','Precisa ser menor que k, para a onda não escapar.',s=>nf(s.N2/s.U,2)+' por km'],
['Onda presa k','d','zi','O valor que encaixa na camada de baixo. Mude a espessura e veja o comprimento mudar.',s=>{const p=F8.presas(s);return p.length?f1(p[0])+' km de crista a crista':'nenhuma'}],
['Scorer embaixo l_1','h','N','Precisa ser maior que k, para a onda existir na camada.',s=>nf(s.N/s.U,2)+' por km'],
['Vento U','d','U','Vento mais forte diminui os dois valores e estica a onda.']]);
T(9,'vendaval',`${q(0,'Fr²','h')} = ${fr(`${q(1,'U','d')}²`,`${q(2,'g′','h')}${q(3,'H','f')}`)},  (1 − Fr²)${q(4,fr('∂u','∂x'),'d')} ∝ ${q(5,fr('∂h<sub>M</sub>','∂x'),'z')}`,[
['Número de Froude Fr','h',null,'Vento dividido pela velocidade das ondas na camada. Quando passa de 1, tudo se inverte.',s=>nf(F8.hidr(s).F0,2)+' antes da serra'],
['Vento antes da serra U','d','U','Com mais vento, a corrente vira rápida com serra mais baixa.'],
['Gravidade reduzida g′','h','r','A diferença de peso entre o ar frio e o de cima. Pequena, a camada reage devagar e o Froude aumenta.'],
['Espessura H','f','H','Camada funda é mais difícil de virar.'],
['Aceleração do vento ∂u/∂x','d',null,'Positiva na subida da serra se Fr < 1 e positiva na descida se Fr > 1. No vendaval, as duas coisas acontecem.'],
['Inclinação da serra ∂h_M/∂x','z','h','Serra mais alta leva o Froude até 1 no topo.']]);
T(9,'lee',`${q(0,fr('∂T′','∂t'),'z')} = −${q(1,'v′','f')}${q(2,fr('∂T','∂y'),'d')} + ${fr(`(Γ<sub>d</sub> − ${q(3,'Γ','h')})${q(4,'h','z')} − T′`,'τ')} − U<sub>0</sub>${fr('∂T′','∂x')}`,[
['Temperatura ao pé da serra','z','t','É a cor do chão na cena. Ar mais quente pesa menos, e a superfície de pressão afunda ali.',s=>'até '+f1(Math.max(...CAP[9].exps[8].m(s).b))+' °C acima da média'],
['Vento da perturbação v′','f','A','O cavado em altitude faz o vento girar até o chão. À frente dele, o vento vem do norte e traz ar quente.'],
['Contraste entre norte e sul ∂T/∂y','d','U','Pelo vento térmico, acompanha o aumento do vento com a altura. É a energia que a baixa usa para crescer.'],
['Queda da temperatura do ar Γ','h','G','Se o ar em volta já esfria quase 9,8 °C por km, quem desce chega quase sem diferença.'],
['Descida h','z','h','Cada quilômetro de descida soma Γ_d − Γ graus.',s=>f1((9.8-s.G)*s.h)+' °C']]);
T(9,'cape',`${q(0,'CAPE','z')} = ∫ g ${fr(`${q(1,'T<sub>parcela</sub>','d')} − ${q(2,'T<sub>fora</sub>','h')}`,'T<sub>fora</sub>')} dz,  ${q(3,'w<sub>máx</sub>','d')} = √(2 CAPE)`,[
['Energia disponível CAPE','z','u','A área vermelha do gráfico. A umidade do chão é o que mais a alimenta.',s=>nf(F8.sond({T:s.T,u:s.u,G:s.G}).B,0)+' J/kg'],
['Temperatura da parcela','d','T','Sai do chão. Mais quente e mais úmida, chega mais quente lá em cima.'],
['Temperatura do ar em volta','h','G','Se cair depressa com a altura, o ar de cima é frio, e a parcela ganha vantagem.'],
['Subida máxima','d',null,'O teto sem mistura e sem peso das gotas.',s=>nf(F8.sond({T:s.T,u:s.u,G:s.G}).w,0)+' m/s']]);
T(9,'entranha',`${fr('d','dz')}(${q(0,fr('w²','2'),'d')}) = ${q(1,`g${fr('T<sub>nuvem</sub> − T<sub>fora</sub>','T<sub>fora</sub>')}`)} − ${q(2,'λ','z')}w²`,[
['Energia da subida w²/2','d',null,'No gráfico, a curva verde é w.',s=>{const r=CAP[9].exps[10].r(s)[1];return r.lnb==null?'não sobe':nf(r.wm,0)+' m/s no máximo'}],
['Empuxo','','u','A mistura também o diminui, porque esfria a nuvem. Ar seco em volta piora.'],
['Mistura λ','z','la','As setas vermelhas. O ar engolido estava parado e rouba velocidade.']]);
T(9,'supercelula',`${q(0,fr('∂ζ′','∂t'),'z')} = ${q(1,fr('∂w′','∂y'),'d')} ${q(2,fr('du','dz'),'h')}`,[
['Giro em pé que aparece','z','t','Os dois anéis: vermelho anti-horário, azul horário. Um de cada lado.'],
['Variação da subida de sul para norte','d','w','De um lado da corrente a subida aumenta para o norte; do outro, diminui. Daí os sinais opostos.'],
['Giro deitado du/dz','h','S','As linhas amarelas. A corrente as dobra para cima.',s=>sci(s.S/4e3)+' s⁻¹']]);
T(9,'furacao',`${q(0,fr('v²','r'),'z')} + ${q(1,'fv','f')} = ${q(2,fr('∂Φ','∂r'))}`,[
['Centrífuga v²/r','z','V','Cresce com o quadrado do vento. Perto do olho é dezenas de vezes maior que Coriolis.'],
['Coriolis fv','f','lat','Só iguala a centrífuga longe do centro, no círculo azul.',s=>'iguais a '+nf(CAP[9].exps[12].f(s).ri/1e3,0)+' km'],
['Força da pressão ∂Φ/∂r','','r','A rampa do funil. Precisa segurar as outras duas.',s=>nf(1010-CAP[9].exps[12].f(s).p(0),0)+' hPa a menos no centro']]);
T(9,'motor',`${q(0,'V<sub>p</sub>²','h')} = ${fr('C<sub>k</sub>','C<sub>D</sub>')} ${fr(`${q(1,'T<sub>s</sub>','z')} − ${q(2,'T<sub>0</sub>','f')}`,q(2,'T<sub>0</sub>','f'))} ${q(3,'(k<sub>s</sub>* − k)','d')}`,[
['Vento no limite V_p','h',null,'A linha tracejada do gráfico. Fórmula de Emanuel, que vai além do texto de Holton.',s=>nf(F8.moto(s).Vp,0)+' m/s'],
['Temperatura do mar T_s','z','T','Conta duas vezes: aumenta o rendimento e, principalmente, o vapor que o mar oferece.'],
['Temperatura do topo T_0','f','o','Topo mais frio, máquina mais eficiente.'],
['Desequilíbrio entre mar e ar','d','u','Quanto calor o mar ainda pode ceder. Com ar saturado na mesma temperatura, seria zero.',s=>f1(F8.moto(s).dk/1e3)+' kJ/kg']]);
}
