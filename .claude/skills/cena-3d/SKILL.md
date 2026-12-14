---
name: cena-3d
description: Cria ou altera experimentos e cenas 3D do curso de dinâmica da atmosfera (modulos/capNN.js, relevo.js, termos.js, cotidiano.js). Usar ao fazer um capítulo novo, um experimento novo, uma figura ou cena 3D, uma versão "No dia a dia", uma equação clicável, ou ao corrigir o desenho de uma cena existente.
---

# Cena 3D do curso

Antes de começar, leia `DIARIO_DE_BORDO.md`: estado do curso, decisões e erros de impressão já achados nos livros. Escreva tudo em português (pt-BR) simples.

## Ordem de trabalho

1. **Ler a fonte.** Seção, equações, figuras e problemas em Holton e em Satyamurty (os livros não estão no repositório; peça ao usuário se faltarem). Cite-os em `ref`.
2. **Física primeiro, separada do desenho.** Confira com um problema resolvido ou caso limite antes de desenhar. Modelo: `modulos/fis08.js`, testado por `ferramentas/fisica89.sh`.
3. **Cena**, no `draw` do experimento.
4. **Equação clicável** em `termos.js`: obrigatória.
5. **No dia a dia** em `cotidiano.js`: só se houver boa comparação. Diga sempre onde ela falha. Sem comparação boa, não faça e anote no diário.
6. **Verificar** (lista no fim).
7. **Atualizar** `DIARIO_DE_BORDO.md` e `README.md`.

## Regras de física

- **Hemisfério Sul por padrão:** f < 0, baixa gira no sentido horário, Coriolis para a esquerda, polo sul em y negativo.
- Satyamurty escreve para o Hemisfério Sul. Refaça a conta com f < 0 antes de dizer que um sinal está errado, e confira na página do livro.
- Em `lim`, declare o que o modelo deixa de fora. Se algo for montagem nossa ou roteiro desenhado, e não cálculo, diga isso na página.
- A frase de `say` precisa valer para todos os valores dos controles, não só para a situação inicial.

## Estilo aprovado

- Muda só a cena. Página, textos e controles seguem o padrão existente.
- Fundo azul-marinho (automático), relevo colorido, cena que gira com o arraste, painel escuro ao lado para gráfico.
- A cor do termo na equação é a mesma do objeto na cena e do controle.
- Poucos rótulos, curtos, sem sobrepor.

## Experimento mínimo

Entra em `CAP[n].exps`. A linha deve começar por `{id:'...'`, só com letras minúsculas, porque os testes procuram esse formato.

```js
{id:'modelo',n:'Nome da aba',t:'Título',ref:'Holton, seção X, Eq. Y.',alt:'Descrição da cena para quem não a vê',
 lead:'Duas frases: o que acontece e o que observar.',
 eq:'',   // preenchida por termos.js
 ctl:[{k:'a',l:'Altura da onda',c:'z',a:0,b:1,st:.05,f:v=>nf(v)+' m'}],   // a = mínimo, b = máximo, st = passo
 pre:[['Onda alta',{a:.8}],['Onda baixa',{a:.2}]],   // o primeiro é o estado inicial
 num:s=>[['Altura',nf(s.a)+' m','z']],
 say:s=>s.a?'A onda anda para leste.':'Superfície lisa.',
 draw(d,W,H,s,T,y0,g){const X=2.2,Y=1.2,t=calmo.matches?0:T,A=(x,y)=>.4*s.a*Math.cos(3*x-t);
  const R=cena3(g,W,H,T,y0,{bus:true,larg:W<500?1.4:1,cam:{az:.2,el:.45,d:5.8,z:0},
   cena:o=>{o.terreno(A,(x,y,z)=>tons(z/.4),{n:90,m:20,X,Y,b:-.6});
    o.neon([...Array(91)].map((_,i)=>{const x=X*(i/45-1);return[x,-Y,A(x)+.02]}),K.d,.02)},
   frente:o=>{o.seta([0,0,.6],[.6,0,.6],K.h,.06)}});
  if(!R)return;
  rot3(d,R,'vento',[0,0,.6],K.h,'center',0,-14,15)},
 ask:[['Pergunta para a turma?','Resposta.']],   // 3 ou 4
 math:'<p>Dedução.</p>',
 lim:'<p>Limites do modelo.</p>'}
```

Opcional: `play:{k:'t',a:0,b:48,d:10,l:'Texto do botão'}` anima um controle de `a` a `b` em `d` segundos.

## Peças e câmera

- **Eixos:** x leste, y norte, z para cima. A cena cabe em x de −2,2 a 2,2.
- **Câmera:** `az` gira, `el` inclina, `d` distância, `z` altura do alvo. `larg` maior **afasta**; perto de 1,4 no celular.
- **Gráfico ao lado:** `desl:[-.32,0]`, `larg` de 1,12 a 1,3, painel `vidro` em x de `W*.67` até a borda. Esconda o painel se `W<500`.
- `terreno(f(x,y), cor, {n,m,X,Y,b})`: bloco com relevo; `b` é o fundo.
- `folha(nu,nv,(u,v)=>[x,y,z],cor,alfa)`: qualquer superfície, com u e v de 0 a 1.
- `cano(a,b,r1,r2,cor,alfa)`, `caixa(x,y,z,a,b,c,cor)` (a e b são meias-larguras), `bola(p,r,cor)`, `roda(p,r,ângulo,cor)` (mostra giro), `globo(p,r)`.
- `linha(pontos,cor,largura,alfa,tracejado)`, `neon(pontos,cor,largura)`, `anel(centro,r)` (devolve pontos para `linha`), `ponto(p,r,cor)`, `seta(a,b,cor,largura)`.
- `cena:` é desenhada com profundidade; `frente:` fica sempre por cima (setas).
- **Partículas de vento:** `v:(x,y)=>[u,v]`, `alt`, `n`, `lx`, `ly`.
- **Cores:** `K` (claras) e `KD` (escuras, sobre relevo claro): `z` vermelho, `f` azul, `d` verde, `h` amarelo, `ink` texto. `tons(t)` vai de azul (−1) a vermelho (1), e o zero é amarelo: para fundo neutro, misture a partir de azul-escuro.
- Isolinhas, nuvem pequena e misturas prontas: objeto `fer8`, definido em `cap08.js` (`iso8`, `nuv8`, `mix8`, `L_`, `mod`, `mais`, `porc`).
- Cada `capNN.js` fica dentro de `{ }`: ajudantes de um capítulo não aparecem em outro.

## Equação clicável

```js
T(8,'modelo',`${q(0,'h','z')} = ${q(1,'A','z')} cos(kx − ωt)`,[
['Altura h','z',null,'O que se vê na cena.',s=>nf(s.a)+' m'],
['Amplitude A','z','a','Mexa neste controle e veja a crista subir.']]);
```

Cada termo: nome, cor, controle (ou `null`), explicação, valor (opcional). Use cor `''` se ela já pertence a outro objeto da cena. Termos que usam `CAP[n].exps[i]` dependem da posição: ao inserir um experimento no meio da lista, corrija os índices.

## No dia a dia

`C.nome={t,alt,lead,eq:m=>...,ctl,pre,num,say,draw,casa}` e `L(cap,'id','nome','o que é igual','onde falha')`. Em `eq`, `m('controle','cor','texto')`. `casa` é uma experiência segura para fazer em casa. Uma cena pode servir a vários experimentos.

## Capítulo novo

Acrescentar `<script src="modulos/capNN.js"></script>` em `index.html`, depois do capítulo anterior e **antes** de `termos.js` e `cotidiano.js`.

## Verificação antes de dar por pronto

Dentro de `ferramentas/` (Windows com Chrome, WSL, Python 3 e ffmpeg; os scripts têm o caminho da pasta escrito dentro, ajuste ao seu computador):

```bash
bash ver.sh 9 lee:0 lee:1 lee-dia:0   # capítulo, id:situação; -dia = versão do cotidiano
bash ver.sh 9 lee:0:420 lee:0:620:2   # largura de celular; termo 2 em destaque
bash pag.sh 1280 cap9-lee cap9-cape   # página real; pedir duas ou mais
bash extremos.sh 9                    # o certo é "ruins 0"
bash fisica.sh; bash fisica89.sh      # nenhum "RUIM"
```

As imagens saem em `ferramentas/saida/` (`c.png` e `j.png`). **Abra e olhe cada uma**; o teste sem erro não garante desenho certo.

- [ ] Todas as situações prontas vistas, no computador e no celular.
- [ ] Sentido das setas e do giro conferido com a física, no Sul e no Norte.
- [ ] Números conferidos com o livro.
- [ ] Frase, cena e números contam a mesma história em cada situação.
- [ ] Bloco não cortado na página real.

## Problemas conhecidos

- **Cena vazia:** teste com placa de vídeo; não use `--disable-gpu` no Chrome.
- **Linha some contra a superfície:** afaste um pouco em z ou desenhe em `frente`.
- **Tracejado falha:** `linha` tracejada precisa de muitos pontos.
- **Cena lenta:** guarde a conta pesada com `fis89.memo`, que só refaz quando os controles mudam.

## Repositório

É público. Nunca envie `biblioteca/` nem `video/` (direitos autorais). Commit e envio só quando o usuário pedir.
