---
name: laionverse-shorts
description: Faz Shorts animados verticais (personagens desenhados num mundo 3D cartoon, legenda palavra por palavra, voz do ElevenLabs, música e efeitos) do roteiro até o mp4 pronto. Use para "faz um roteiro de E se...", "monta as poses do meu personagem", "aqui o mp3, monta o vídeo" ou qualquer Short animado com personagens.
---

# LaionVerse Shorts: do roteiro ao vídeo pronto

Esta skill é o processo completo do canal **LaionVerse** (@laionverse): um Short vertical 720x1280, 30 fps, com personagens "de papel" (desenhos inteiros, sem braços articulados) dentro de um mundo 3D desenhado em three.js. A câmera é suave, a legenda grande vai palavra por palavra, a música é baixinha e diferente a cada vídeo.

Os personagens do canal (Theo, Kevin, Valentina, Laion) **não vêm junto**. Cada pessoa cria os seus (passo 2) e diz ao motor quem é quem em `cast.js`.

O motor de desenho (`engine/`) é a versão leve do motor "Sen Yapardın 2.5D cartoon": ilumina e desenha a cena num navegador sem janela e grava os quadros.

## Como a pessoa pede (e o que você faz)
- **"Instala a skill" ou o primeiro uso:** rode `sh setup.sh` (uns minutos) e avise quando estiver pronto.
- **"Esses são os rostos e as poses do meu personagem X, monta as poses":** salve os rostos como `x_<expressão>.png` e as poses como `raw_<pose>.png`, rode o passo 2 (`tools/poses.py`) e mande uma folha com algumas poses prontas para a pessoa aprovar. Se faltar alguma expressão ou pose, diga qual.
- **"Me dá um roteiro de E se... / Condenaram o...":** entregue no formato do passo 1 e pergunte "O que você mudaria?".
- **"Aqui o mp3, monta o vídeo":** faça os passos 4 a 10 sem parar no meio. Mande as fotos de teste só se algo precisar de decisão da pessoa.

## 0. Instalação (uma vez só)

Precisa ter instalados: **Node.js 18+**, **Python 3.9+**, **ffmpeg** e **Chrome ou Chromium**.

```sh
sh setup.sh
```

Ele faz quatro coisas:
- instala o three.js em `web/`;
- instala as bibliotecas Python (numpy, scipy, opencv, pillow, sherpa-onnx);
- baixa o modelo de transcrição Whisper small (cerca de 600 MB) para `models/`;
- instala as fontes Anton e Poppins.

Se o Chrome não for achado sozinho, defina `export CHROME=/caminho/do/chrome`.

## Visão geral

| Passo | O que você faz | Arquivo / comando |
|---|---|---|
| 1 | Roteiro no formato do canal | `docs/roteiro.md` |
| 2 | Personagens: rostos e poses (uma vez) | `docs/personagens.md`, `tools/poses.py` |
| 3 | Grava a narração no ElevenLabs | `voz.mp3` |
| 4 | Cria a pasta do vídeo e prepara a voz | `new_project.sh`, `voz.sh` |
| 5 | Corrige a legenda | `legenda.txt`, `legendas.sh` |
| 6 | Escreve as cenas | `shots.js` (ver `docs/cenarios.md`) |
| 7 | Fotos de teste até ficar bom | `stills.sh` |
| 8 | Música e efeitos | `music.py` |
| 9 | Render, checagem e mp4 | `render.sh` |
| 10 | Título, descrição, tags | resposta final |

## 1. Roteiro

O roteiro sempre sai **no formato de análise**, que está detalhado em `docs/roteiro.md`:

1. **Gancho escolhido**, com o tempo, uma linha de "Por que funciona" e 2 alternativas.
2. **Blocos** SETUP / ESCALADA / CRISE / VIRADA / PAYOFF+CTA, cada um com o tempo e uma linha "Visual:".
3. **Uma quebra de padrão** perto dos 30 s.
4. **Cuidados na animação.**
5. **Descrição, título, tags e hashtags.**
6. **"Por que este vídeo"**, com dados.

Regras que mais fazem diferença, tiradas de 10 vídeos virais estudados:
- **Diversão primeiro, ciência no máximo de tempero.** Cada frase é uma cena inventada, absurda e fácil de imaginar, de preferência do dia a dia brasileiro. Dê nome às coisas: "a onda Sandra", "modo navio".
- **A voz começa em menos de 0,2 s.** No primeiro segundo aparece o objeto absurdo em close; o personagem vem logo depois. A pergunta do "E se" fica fixa no topo da tela.
- **Ritmo:** 2,3 a 2,7 palavras por segundo, e uma cena nova a cada 2 a 4 s.
- **Duração:** "E se" tem de 50 a 60 s (140 a 150 palavras). "Condenação" tem uns 80 s (200 a 220 palavras).
- **Final:** uma ironia que faz sentido e fecha o começo (o pote de biscoito, os 12 dias). Termina seco, com um CTA de uma palavra só ("Comente NAVIO") e com o último quadro emendando no primeiro.
- **Fórmula da condenação:** sentença → a zoeira que causou a pena → a resposta irônica do juiz → um número gigante mostrado de forma concreta → o tempo pulando → a virada lógica → um soco final curto. A advogada "ajuda" e piora tudo.
- **Escrita para a voz de IA:** pontuação cheia (muitos pontos e exclamações), acentuação completa e números por extenso no texto do ElevenLabs.
- **Falas de personagem entre aspas.** Só nelas a boca mexe. Na narração todo mundo fica de boca fechada.
- **Repetição:** avise se a ideia repete um vídeo anterior.

## 2. Personagens (uma vez por personagem)

Detalhes e prompts em `docs/personagens.md`. Resumo:

1. **Rostos**, um por expressão, com o personagem de frente: `luna_feliz.png`, `luna_triste.png`, `luna_bravo.png`...
   - Para quem fala, crie também a boca meio aberta (`_fa`) e a boca aberta (`_fb`).
   - Expressões usadas pelo canal: feliz, muitofeliz, triste, muitotriste, chorando, bravo, irritado, surpreso, chocado, confuso, preocupado, apaixonado, otimista, rindo, assustado, arrependido.
2. **Poses sem rosto** (gere no Gemini): `raw_andando.png`, `raw_celular.png`, `raw_sentado.png`, `raw_comemora.png`, `raw_maoscabeca.png`, `raw_aponta.png`, `raw_cruzado.png`, `raw_pensando.png`, `raw_correndo.png`, `raw_deitado.png`, `raw_maos.png`, `raw_costas.png`.
   - O rosto fica como uma área clara (creme), sem olhos e sem boca.
3. **Junte tudo:**
   ```sh
   python3 tools/poses.py --pre luna --slot theo --faces rostos/ --raw poses_sem_rosto/ --out ~/videos/personagens/art
   ```
   Isso gera `luna_<pose>_<expressão>.png` e as medidas das poses (`posemet.json`). Se um rosto ficar torto numa pose, use `--ajuste ajuste.json`.
4. **Em `cast.js`**, diga qual personagem ocupa cada vaga do motor:
   - `theo` é o protagonista ("você");
   - `kevin` é o amigo;
   - `king` é o narrador/juiz;
   - `fem_valentina` é a ajudante/advogada;
   - `fem_dona_rosa` é a mãe;
   - `fem_lara`, `fem_lia`, `fem_bia` e `ag` são figurantes.
5. **Celular e papel na mão:** meça com `python3 tools/anchors.py art/luna_celular_feliz.png "#1a1a22"` e cole o resultado em `anchors.js`.

## 3. Voz

Grave o texto limpo do roteiro no ElevenLabs e salve como `voz.mp3` na pasta do vídeo.

## 4. Pasta do vídeo e voz

```sh
sh new_project.sh ~/videos/e-se-o-sol-sumisse
cd ~/videos/e-se-o-sol-sumisse
ln -s ~/videos/personagens/art art     # ou copie as imagens para art/
cp ~/videos/personagens/posemet.json .
cp ~/caminho/voz.mp3 .
sh voz.sh
```

`voz.sh` corta a voz em trechos (`seg.json`), transcreve cada trecho (`asr.json`) e cria um rascunho de `legenda.txt`.

## 5. Legenda

Abra `legenda.txt`. Tem **uma linha por trecho**, e o número de linhas precisa continuar igual.
- Corrija o texto: o Whisper erra nomes, por exemplo "na Viu" no lugar de "NAVIO".
- Marque as palavras de destaque com `*asteriscos*`.
- Números podem ficar em algarismos ("12 dias").

Depois rode:

```sh
sh legendas.sh
```

Ele gera:
- as legendas (`caps2.json` e `caps_words.json`);
- o movimento da boca (`env.js`, com vogais abertas e redondas);
- a lista de imagens e a duração (`data.js`);
- a posição dos olhos e da boca em cada imagem (`facemeta.js`).

## 6. Cenas (shots.js)

`shots.js` vem com um vídeo inteiro de exemplo ("E se ninguém tivesse inventado o avião?"). Copie o jeito dele. A referência completa de cenários e funções está em `docs/cenarios.md`.

Formato de uma cena:

```js
S(10.4,'mar',(u,k,t,d)=>{                 // começa em 10,4 s, no cenário 'mar'
  const g=gest([[10.4,'celular','feliz'],[11.6,'celular','chocado']],t);  // troca de pose/expressão na palavra certa
  TP(g.pose,g.face,{x:OCX+3,z:-2,y:DECK,sq:g.sq,nolook:true});          // protagonista (vaga theo)
  cmv(u,d,[{p:[OCX+3.3,DECK+1.5,2.2],l:[OCX+3,DECK+1.2,-2],f:46},       // câmera: de / para
           {p:[OCX+3.3,DECK+1.5,1.8],l:[OCX+3,DECK+1.2,-2],f:44}]);
  dof(4.2);                                // foco na distância do personagem
},{creep:.05});                            // empurrão lento da câmera (toda cena tem movimento)
```

- **Personagens:**
  - `TP` é o protagonista, `KP` o amigo, `LP` o narrador/juiz e `VP` a ajudante. Todos recebem `(pose, expressão, opções)`.
  - `ch(vaga, expressão, {pre})` serve para qualquer outro.
  - Opções:
    - `x, y, z`: posição;
    - `S`: escala (gigante = 10, 30...);
    - `flip`: espelhar;
    - `look`: para onde os olhos olham, de -1 a 1;
    - `nolook`: tira o olhar automático;
    - `talk`: mexe a boca;
    - `sh`: sombra;
    - `sq`: achatamento;
    - `still`: sem balanço.
- **Escreva pose e expressão juntas e entre aspas** (`'celular','feliz'`). É assim que `gen_data.py` sabe quais imagens carregar.
- **Boca:** só quem tem fala entre aspas recebe `talk: tkw(JANELAS, T_NOW)`, com a janela de tempo da fala (veja `VW_` no exemplo).
- **Objetos na mão:** `attach(objeto, vaga, chaveDoAnchor, {k, front})`. Para o celular: `attach(HPHONE,'theo','theo_celular',{k:6.9})`. A tela é desenhada com `scrSet(modo)`.
- **Chapéu e quepe:** `capOn(chapéu, mesh, nomeDaImagem)`.
- **Texto na tela:**
  - `ov(fn)` desenha por cima, em canvas 2D, a cada quadro;
  - `tag(texto, x, y, alvoX, alvoY)` faz a etiqueta com seta;
  - `stamp('300 KG', t)` faz um carimbo;
  - `spark(t, x, y)` faz brilhos;
  - `card2d(t, desenho)` faz um cartão que pula na tela.
  - O HUD com a pergunta fixa no topo é a função `hud()`.
- **Efeitos:**
  - `kick(t, t0, força)` faz um tremor;
  - `punch(t, t0)` faz um zoom de impacto;
  - `jump(t, t0)` faz um pulinho;
  - `puff()` solta poeira;
  - `flashW()` dá um flash branco;
  - `tint(vaga, k)` deixa o personagem verde de enjoo.
- **Câmera:**
  - `cmv` desliza com suavidade entre pontos;
  - `camset(p, l, f)` fixa a câmera;
  - `{hard:true}` faz um corte seco, sem o "whip" de transição.
- **O final** volta para o primeiro quadro: `tail.js` faz o loop nos últimos 0,7 s, então enquadre o fim parecido com o começo.

Erros que já aconteceram (veja a seção Problemas comuns):
- Os personagens são planos que giram para a câmera. Com a câmera muito de lado, um gigante "entra" nos prédios atrás dele. Deixe gigantes uns metros à frente dos prédios.
- Quem fica entre a câmera e o alvo esconde o alvo, por exemplo o Theo na frente da onda.
- Nunca comece o vídeo colado num rosto. Abra com um plano mais aberto ou com o objeto do gancho.

## 7. Fotos de teste

```sh
sh stills.sh "0.1,3,8.8,16,22.3,30,38.8,46,52" 6     # -> out/sheet.jpg
```

Abra `out/sheet.jpg` e confira:
- todo mundo aparece inteiro e de frente;
- nada importante fica cortado;
- nada fica atrás da legenda (perto de 72% da altura) nem do topo (a pergunta fixa);
- os objetos estão na mão;
- os textos estão legíveis.

Corrija e repita. É bem mais barato que renderizar tudo.

## 8. Som

Edite `music.py`:
- `CUTS`: as trocas de cena;
- `ev(tempo, nome, som, ganho)`: os efeitos;
- `am(...)`: os ambientes;
- `style(...)`: a música.

Use **um estilo de música diferente do vídeo anterior**: o histórico fica em `../music_log.txt`. Os estilos são festa, chip, lofi, musette, pizz, jazz, suspense, country e marimba. Coloque poucos efeitos, só os necessários.

```sh
python3 music.py        # -> mix.wav (voz + música baixinha + efeitos, com a música abaixando quando há fala)
```

## 9. Render

```sh
sh render.sh "E se o sol sumisse.mp4"
```

Ele faz quatro coisas:
- desenha todos os quadros (cerca de 2 quadros por segundo num computador comum: um vídeo de 55 s leva uns 15 minutos);
- junta com o som em -14 LUFS;
- confere se há tela preta, imagem travada ou silêncio;
- gera `out/contact.jpg`.

Os quadros são apagados no final.

## 10. Entrega

Responda com:
- o vídeo;
- **Título**;
- **Descrição**;
- **Tags**;
- **Hashtags**;
- a linha: "Na legenda do TikTok, cole a descrição e depois as hashtags."

## Regras do canal

- **Boca:** só mexe em fala entre aspas.
- **Emoji:** nenhum flutuando sobre as cabeças.
- **Objetos:** prefira objetos, animais e móveis em 3D.
- **Personagens:** desenhos inteiros, sem braços e pernas articulados. Gestos são troca de pose com um "pop" elástico (`gest`).
- **Câmera e efeitos:** a câmera está sempre se movendo um pouco. Partículas, tremor e zoom dramático só nos momentos certos.
- **Música:** um estilo diferente em cada vídeo.

## Problemas comuns

| Sintoma | Causa | Correção |
|---|---|---|
| Personagem some ou aparece de lado | Sem cena carregada nos quadros de teste | Já resolvido: cada cena roda duas vezes por quadro. Não tire isso de `S()` |
| Gigante cortado ou sumindo | O plano girou e entrou nos prédios | Ponha o gigante mais à frente (`z`) ou a câmera mais de frente |
| Celular minúsculo | Escala do anchor | Use `k:6.9` com `HPHONE` |
| `Identifier ... has already been declared` | Dois cenários com o mesmo nome de função | Renomeie a sua função |
| Legenda com número de linhas diferente | `legenda.txt` não bate com `seg.json` | Uma linha por trecho (veja `asr.json`) |
| Imagem não aparece | Pose e expressão não estão escritas juntas entre aspas | Escreva `'pose','expressão'` em `shots.js` e rode `legendas.sh` |
| Rosto não entra na pose | O rosto da pose não é uma área clara | Gere a pose com o rosto em creme liso, ou ajuste `skin()` em `tools/face.py` |
