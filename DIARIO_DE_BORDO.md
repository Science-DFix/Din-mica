# Diário de bordo: Dinâmica da atmosfera interativa

Última atualização: 14/12/2026

## Onde estamos
- **Capítulos 1 a 9 prontos** (Holton + Prakki Satyamurty), todos com cenas 3D.
- **Próximo: Capítulo 10, circulação geral.** Só existe em Holton. Previsto: célula de Hadley, balanço de momento angular, ciclo de energia de Lorenz.
- Para abrir: `index.html` (funciona sem internet). Cópia online, privada: https://claude.ai/artifact/N4LY64hAZgdL2eNh7PjnHh
- Para retomar com o Claude: abrir o terminal nesta pasta e pedir "leia o DIARIO_DE_BORDO.md e siga para o capítulo 10".

## Pontos anotados (14/12/2026)
- **Tela cheia** (pedido do usuário, feito): ícone no canto da cena. Os controles viram painel flutuante de fundo opaco, que pode ser escondido. Código: `telaCheia` em `motor.js` e `cheia.css`.
- **GitHub:** https://github.com/Science-DFix/Din-mica (público). `biblioteca/` e `video/` ficam fora pelo `.gitignore`: livros com direitos autorais, vídeos de terceiros e 1,5 GB.

## O que foi feito
0. Sugestões do professor (14/12/2026): **equação clicável** e versão **No dia a dia**. Hoje: 89 experimentos, todos com equação clicável, 61 com dia a dia (ver seções próprias abaixo).
1. Levantamento de livros, artigos e aulas, reunidos em `biblioteca/`.
2. Formato do curso: uma aba por capítulo. Cada experimento tem equação, cena animada, controles, situações prontas, "Preveja antes de mexer", dedução e limites do modelo.
3. Novo visual 3D, inspirado nos vídeos da pasta `video/`, aplicado a todas as cenas dos capítulos 1 a 5. Os capítulos 6 a 9 já nasceram assim.

| Cap. | Experimentos |
|---|---|
| 1 | escala, gradiente de pressão, viscosidade, centrífuga, gravidade, dois referenciais, Coriolis, hidrostática, espessura |
| 2 | derivada total, número de Rossby, geostrófico, equilíbrio vertical, continuidade, temperatura potencial, estabilidade, balanço térmico |
| 3 | vento na carta, gradiente, tornado, trajetórias, vento térmico, giro com a altura, medir o w, baixa térmica |
| 4 | circulação, brisa, latitude, jato, curvatura, estiramento, vorticidade potencial, Andes, inclinação, escalas |
| 5 | turbilhões, Richardson, vento com atrito, perfil logarítmico, Ekman, bombeamento, xícara, decaimento, Ekman no mar |
| 6 | onda inclinada, cavado anda, medir o invisível, cavado se aprofunda, até onde desce, bola de vorticidade, ômega, vetor Q, ciclone completo |
| 7 | Fourier, grupo, som, água rasa, onda interna, serra, inércia-gravidade, ajuste geostrófico, Rossby, trem de ondas, ressonância |
| 8 | onda que cresce, curva de estabilidade, por dentro da onda, energia e atraso da temperatura, energia disponível, rampa da instabilidade, Rayleigh, Eady, semente em altitude, crescimento passageiro, desenvolvimento a jusante |
| 9 | rampa da frente, frontogênese, circulação da frente, frente que se fecha, instabilidade simétrica, serra isolada, ondas presas, vendaval, cavado dos Andes (`lee`), CAPE, nuvem que se mistura, supercélula, furacão, motor do furacão |

Ficou de fora: vento ageostrófico (Holton 6.4.3, Fig. 6.15) e pêndulo simples (7.2). A instabilidade inercial (7.5.1) entrou em `simetrica`, como caso de giro anticiclônico.

Contas que vão além do texto dos livros, avisadas na página: solução de Hoskins e Bretherton (`colapso`), altura crítica da serra e salto (`vendaval`), fórmula de Emanuel (`motor`), modelo de Eady com ar aquecido na descida (`lee`, montagem nossa a pedido do usuário, apoiada em Mendes 2007 e Dalanhese 2023, na biblioteca). Em `supercelula`, a divisão da tempestade é um roteiro desenhado, não uma simulação.

## Decisões que valem para os próximos capítulos
- Prakki escreve para o **Hemisfério Sul**: testar com f < 0 antes de dizer que um sinal está errado. Baixa gira no sentido horário; alta fica à esquerda do vento.
- Erro de impressão só entra no experimento depois de conferido na página do PDF.
- O visual muda só na cena; texto, equação e controles seguem o mesmo padrão.

## Arquivos
- `index.html`: carrega os módulos. Capítulo novo = uma linha `<script>` a mais.
- `modulos/motor.js`: página, controles, animação, cores `K` (claras, sobre fundo escuro) e `KD` (escuras, sobre relevo claro), desenho 2D `d.line`, `d.tag`, `d.arrow`.
- `modulos/relevo.js`: **motor 3D** (WebGL 2, sem bibliotecas).
- `modulos/capNN.js`: a física e os experimentos de cada capítulo.
- `modulos/fis08.js`: física dos caps. 8 e 9 (objeto `fis89`), separada das cenas para poder ser testada sozinha.
- `.claude/skills/cena-3d/SKILL.md`: skill do Claude Code com a receita completa de um experimento novo (chamar com `/cena-3d`). Atualizar quando a receita mudar.
- `ferramentas/`: scripts de captura e teste.

## Equação clicável (`modulos/termos.js`)
- `T(cap, id, equação, termos)`; `q(i, trecho, cor)` liga um trecho ao termo `i`. Termo: `[nome, cor, controle, explicação, valor, extras]`.
- Ao clicar: só a cor do termo fica viva na cena (`FO` em `motor.js`), o controle dele vai e volta sozinho e aparece a explicação com o valor.
- Cor `''`: a cena não escurece. Usar quando essa cor pertence a outro objeto da cena.
- Desenho extra para um termo: `tres:(o,s,x)=>` (3D) e `dois:(d,R,s,W,H,y0,g,x)=>` (2D). Exemplo: `trem`.
- `01_estiramento_da_coluna.html` é página à parte e tem seu próprio código para isso.
- **Capítulo novo:** acrescentar um `T(...)` por experimento.

## No dia a dia (`modulos/cotidiano.js`)
- `C` guarda as cenas; `L(cap, id, cena, o que é igual, onde falha)` liga a cena ao experimento. Uma cena pode servir a vários.
- Endereço: `#cap7-trem-dia`. Captura: `bash ver.sh 7 trem-dia:0`. Termo em destaque: `bash ver.sh 7 trem:0:620:2`.
- Sem par no cotidiano, de propósito: geostrófico, vento térmico, giro com a altura, circulação e latitude, curvatura, Andes, inclinação, escalas, Ekman, Ekman no mar, onda inclinada, cavado anda, cavado se aprofunda, ômega, vetor Q, ciclone completo, inércia-gravidade, Rossby; no cap. 8: por dentro da onda, rampa, Rayleigh, semente, crescimento passageiro; no cap. 9: circulação da frente, simétrica, nuvem que se mistura, supercélula. A xícara de chá já é do cotidiano.

## Como reproduzir as figuras 3D

### Para usar em slide ou apostila
1. Abrir o experimento, por exemplo `index.html#cap7-ajuste`.
2. Escolher a situação pronta ou mexer nos controles.
3. Arrastar a cena com o mouse para girar.
4. Capturar com `Win + Shift + S`.

Ou gerar a imagem pelo terminal do WSL, dentro de `ferramentas/`:

```bash
bash ver.sh 7 ajuste:0 trem:0          # capítulo, depois id:situação (0 = primeiro botão)
bash ver.sh 7 trem:0:375               # terceiro número = largura em pixels (375 = celular)
ALT=2500 bash ver.sh 7 fourier:0 som:1 rasa:2 interna:0   # ALT = altura da folha; aumentar com muitas cenas
bash pag.sh 1300 cap7-som cap7-rasa    # cena na página real; pedir duas ou mais
```

As imagens saem em `ferramentas/saida/` (`c.png` e `j.png`). É preciso ter Chrome no Windows, WSL com Python 3 e, para `pag.sh`, o ffmpeg. O `id` de cada cena é o nome depois de `#capN-` no endereço. Os scripts usam o caminho desta pasta: se ela mudar de lugar, trocar dentro deles.

### Como uma cena é construída
Toda cena nasce no `draw` do experimento. Modelo mínimo:

```js
draw(d,W,H,s,T,y0,g){            // s = valores dos controles, T = tempo em segundos, y0 = altura livre abaixo da frase
  const X=2.2,Y=1.2,A=(x,y)=>.3*Math.cos(3*x-T);      // a física vira altura
  const R=cena3(g,W,H,T,y0,{bus:true,larg:W<500?1.4:1,cam:{az:.2,el:.45,d:5.8,z:0},
    cena:o=>{ o.terreno(A,(x,y,z)=>tons(z/.3),{n:90,m:20,X,Y,b:-.6});          // bloco colorido
              o.neon([...Array(91)].map((_,i)=>{const x=X*(i/45-1);return[x,-Y,A(x)]}),K.d,.02) },
    frente:o=>{ o.seta([0,0,.6],[.6,0,.6],K.h,.06) }});                        // sempre visível, por cima
  if(!R)return;
  rot3(d,R,'vento',[0,0,.6],K.h,'center',0,-14,15);                            // rótulo preso ao ponto 3D
}
```

- **Eixos:** x para leste, y para o norte, z para cima. A cena cabe em x de −2,2 a 2,2.
- **Câmera:** `az` gira, `el` é a inclinação, `d` a distância, `z` a altura do alvo. `larg` **maior afasta** a câmera (usar cerca de 1,4 no celular). Com gráfico ao lado: `desl:[-.32,0]` e `larg` de 1,12 a 1,3.
- **Peças:** `terreno` (bloco com relevo), `folha` (superfície qualquer, com transparência), `cano`, `caixa`, `bola`, `globo`, `roda`, `linha`, `neon` (linha com brilho), `anel`, `ponto`, `seta`.
- **Partículas de vento:** dar `v:(x,y)=>[u,v]`, `alt:A`, `n` (quantidade) e os limites `lx`, `ly`.
- **Cores:** `tons(t)` vai de azul (−1, frio ou baixo) a vermelho (1, quente ou alto). Fundo azul-marinho automático.
- **Letras e painéis:** `letra` escreve A e B grandes; `vidro` faz o painel escuro; `brilho` desenha curva no gráfico; `barra` faz barra com volume.
- **Globo com relevo e continentes:** função `terra` em `cap07.js` (experimentos `trem` e `fourier`).
- **Cena 3D mais simples para copiar:** `rasa`, em `cap07.js`.

### Problemas já resolvidos
- Cena vazia: testar sempre com a placa de vídeo. Não usar `--disable-gpu` no Chrome.
- Bloco cortado: conferir na página real (`pag.sh`), onde a cena é mais alta.
- Linha some contra uma superfície: afastar um pouco em z ou desenhar em `frente`.

## Como testar

```bash
cd ferramentas
bash extremos.sh 7      # leva todos os controles aos extremos; o certo é "ruins 0"
bash fisica.sh          # confere as contas do cap. 7 com os problemas dos livros
bash fisica89.sh        # o mesmo para os caps. 8 e 9; "RUIM" não pode aparecer
```

Últimos resultados, todos com 0 ruins: cap. 1: 1.461; 2: 1.467; 3: 1.420; 4: 1.879; 5: 1.574; 6: 1.925; 7: 2.108; 8: 2.197; 9: 2.891 testes (inclui termos e cenas do dia a dia).

## Erros de impressão encontrados (caps. 6 a 9)
Os dos capítulos anteriores estão dentro dos experimentos correspondentes.
- **Satyamurty, cap. 6:** sinal de βyu_g na seção 6.4; ζ_g = +(1/f)∇²Φ na 6.6; sinal na p. 81; último termo da Eq. 6.18.
- **Satyamurty, cap. 7:** sinais nas Eqs. 7.29, 7.32, 7.60, 7.61 e 7.68; K⁴ em c_gy na 7.53; raiz na 7.70; na 7.7, tan α = θ₂/θ₁.
- **Holton:** Eq. 6.36 aproximada dá metade da intensidade para onda simples; legenda da Fig. 6.12 repete "decreases"; após a Eq. 7.68, o exemplo deve ter ν > 0.
- **Satyamurty, cap. 8 (frentes, no nosso cap. 9):** após a Eq. 8.6, no Hemisfério Sul é u_gw > u_gc; na 8.9, os três sinais são os do Hemisfério Norte; na 8.10, β é medido a partir das isotermas, e não do gradiente (a Fig. 8.5 confirma).
- **Holton, cap. 8:** Fig. 8.11, "8 vezes em 48 h" não sai da Eq. 8.74 com os valores do texto (dá 4,7 vezes em 28 h).
