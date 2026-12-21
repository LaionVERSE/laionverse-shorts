# Cenários e objetos prontos

Todos os cenários ficam no mesmo mundo, longe uns dos outros no eixo X. Cada um tem uma constante com o centro e um nome em `SET` (em `shots.js`). Esse nome acende a luz, o céu e a névoa do lugar. Use `S(tempo, 'nome', ...)`.

| Nome em SET | Centro | O que tem |
|---|---|---|
| `casa` | `HX=1500` | sala/cozinha: sofá (`HOME.sofa`), geladeira (`HOME.fridge`), mesa, rede, luminária. Teto a 4,4 m |
| `rua` | `RX=2100` | rua com prédios, padaria, calçada, postes, camas elásticas, fachada do tribunal (`TFX`); cidade atrás para cenas de gigante |
| `tribunal` | `TX=600` | tribunal com a mesa do juiz |
| `escola` | `EX2=7000` | sala de aula (use `lousa()` para escrever) |
| `hospital` | `HX2=7700` | quarto de hospital |
| `cozinha` | `KX2=8400` | cozinha com bancada e fogão |
| `mercado` | `MX2=9100` | supermercado |
| `praca` | `PX2=9900` | praça com árvores e bancos |
| `bairro` / `escolaFora` / `lavajato` | `GX=12000`, `SCX`, `LJX`, `RICEX`, `MOMX` | bairro de casinhas, escola de 2 andares com janela aberta, lava-jato, prato gigante com caminhão de arroz, casa da mãe |
| `rio` | `RJX=15000` | mar, Pão de Açúcar (`PAO`), Urca e bondinho (`RJ_C`) |
| `everest` | `EVX=17000` | mar de nuvens e picos nevados |
| `paraguai` | `PYX=19000` | placa de boas-vindas, chuva, poças |
| `estratosfera` | `SPX=21000` | a Terra curva lá embaixo, céu escuro com estrelas |
| `macro` | `MCX=23000` | casinha minúscula do lado de um grão de arroz, grama gigante |
| `mar` | `OCX=25000` | navio em mar aberto (`SHIP`, convés em `DECK=4.2`), onda com olhos (`WAVE`) |
| `porto` | `PORTX=27000` | navio no cais, contêineres, placa PORTO |
| `parque` | `PKX=29000` | parque de diversões inventado: castelo de brinquedo, roda-gigante, montanha-russa, relógio |
| `onibus` | `BUSX=31000` | ônibus por dentro: poltronas, janelas com paisagem andando, painel "RECIFE · 48 h", carrinho de lanche |
| `aero` | `AIRX=33000` | aeroporto: terminal, torre, campo de futebol, pista de skate com rampas |
| `ceu` | `EVX+400` | céu acima das nuvens, bando de pássaros (`BIRDS`), urubu de férias (`URU`) |
| (estúdio) | `0` | estúdio do narrador com bolo, calendário, placas (`STU`) |

Para criar um cenário novo, faça uma função de luz parecida com `casaS()` ou `outdoor(...)` em `giant.js` e coloque o nome dela em `SET`.

## Objetos 3D prontos
Todos começam escondidos. Na cena, faça `obj.visible=true` e posicione.

- **casa / comida:** `JAR` e `JAR2` (pote de biscoito), `COOKIE`, `PLATE` + `setPile(arroz, feijão)`, `GRAINS` + `grains(...)`, `PIG` (cofrinho) e `COINS`
- **veículos:** `CAR`, `CAR2`, `BUS` (ônibus escolar), `TRUCK` (caçamba que vira: `TRUCK.userData.bed.rotation.z`), `SHIP`, `BONDC` (bondinho)
- **na mão / no corpo:** `HPHONE` (celular; tela com `scrSet('navio'|'config'|'desligando')` ou `setPhone(...)`), `MEGA` (megafone), `BOND` (bondinho brinco), `CAPT` (quepe de capitão), `CABIN` (quepe de comissária)
- **outros:** `RULER` + `ruler(x,z,altura)` (trena), `BRFLAG` (bandeira do Brasil), `COPASIGN`, `AP.ball`, `AP.skate`, `LJ.b` e `LJ.top` (escovas do lava-jato)
- **sombra de gigante:** `shd(x,z,raio)`
- **céu de qualquer cenário aberto:** `sky(cx,cz,topo,horizonte,chão)`

## Medidas úteis
- Personagem normal: cerca de 1,7 m. Gigante: `S` multiplica o tamanho (`S:12` dá uns 20 m).
- Para um ponto da imagem do personagem no mundo (pé, mão, orelha): use `uvW(mesh,u,v)` no posicionamento e `uvF(mesh,u,v)` para mirar a câmera.
- A câmera vertical enxerga, na largura, cerca de 0,47 × a distância (com `f:46`).
