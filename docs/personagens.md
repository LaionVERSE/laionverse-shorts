# Criando os seus personagens

O motor usa **desenhos inteiros** (um PNG por pose e expressão), e não bonecos articulados. Para um personagem você precisa de duas coisas.

## 1. Rostos (um por expressão)
Personagem de frente, corpo inteiro ou meio corpo, fundo branco ou transparente. O **rosto precisa ser uma área clara lisa** (creme ou bege) com olhos e boca desenhados por cima.

Prompt para o Gemini (troque a descrição):
> Personagem cartoon 2D, contorno preto grosso, cores chapadas: [uma leoa de moletom verde e fone de ouvido]. De frente, corpo inteiro, fundo branco. Expressão: FELIZ (sorriso aberto).

Repita para cada expressão: feliz, muitofeliz, triste, muitotriste, chorando, bravo, irritado, surpreso, chocado, confuso, preocupado, apaixonado (olhos de coração), otimista (piscando), rindo, assustado, arrependido.

Se o personagem fala, gere também a mesma expressão com a **boca meio aberta** (salve como `nome_feliz_fa.png`) e com a **boca bem aberta** (`nome_feliz_fb.png`).

Nomes dos arquivos: `luna_feliz.png`, `luna_feliz_fa.png`, `luna_feliz_fb.png`, `luna_triste.png`...

## 2. Poses sem rosto
O mesmo personagem em cada pose, com o **rosto em branco (só a área creme, sem olhos e sem boca)**, fundo branco.

Prompt:
> O mesmo personagem da imagem, na pose: [sentado num banco olhando para frente]. Rosto completamente em branco, só a cor da pele creme, sem olhos, sem boca, sem nariz. Fundo branco, corpo inteiro.

| Arquivo | Pose |
|---|---|
| raw_andando.png | andando de lado (imagem deitada, mais larga que alta) |
| raw_correndo.png | correndo (mais larga que alta) |
| raw_deitado.png | deitado (mais larga que alta) |
| raw_sentado.png | sentado, pés no chão |
| raw_celular.png | segurando um celular na frente do peito |
| raw_comemora.png | braços para cima |
| raw_maoscabeca.png | mãos na cabeça |
| raw_aponta.png | apontando para o lado |
| raw_cruzado.png | braços cruzados |
| raw_pensando.png | mão no queixo |
| raw_maos.png | mãos juntas na frente |
| raw_costas.png | de costas (não precisa de rosto) |

## 3. Juntar
```sh
python3 tools/poses.py --pre luna --slot theo --faces rostos/ --raw poses_sem_rosto/ --out ~/videos/personagens/art
```
Ele cria `luna_<pose>_<expressão>.png` para todas as combinações e grava as medidas em `posemet.json`, na pasta acima de `art/`.

Se um rosto ficar pequeno, grande ou torto numa pose, crie `ajuste.json`:
```json
{"celular":{"dx":0.02,"dy":-0.03,"kx":1.05,"ky":1.0,"rot":-4}}
```
e rode de novo com `--ajuste ajuste.json`.

## 4. Elenco
Em `cast.js` de cada vídeo, troque o nome da vaga pelo começo do nome dos seus arquivos: `theo:'luna'`.

## 5. Objetos na mão
Para o celular 3D ficar em cima do celular desenhado:
```sh
python3 tools/anchors.py art/luna_celular_feliz.png "#1a1a22"   # cor do celular no desenho
```
Cole o resultado em `anchors.js` como `"theo_celular":[u,v,l,a]`. A chave usa o nome da **vaga**.
