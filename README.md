# LaionVerse Shorts 🦁

O processo completo que eu uso para fazer os Shorts animados do canal **[LaionVerse](https://www.youtube.com/@laionverse)**: roteiro, personagens, voz, legenda palavra por palavra, cenas 3D, música, render e checagem. Tudo como uma **skill** para o Claude.

> Os personagens do canal (Theo, Kevin, Valentina e Laion) não vêm junto: você cria os seus! Veja `docs/personagens.md`.

## Como usar
1. Instale: `sh setup.sh`. Precisa de Node.js, Python 3, ffmpeg e Chrome.
2. Adicione a pasta como skill no Claude, ou leia o `SKILL.md` e siga o passo a passo.
3. Peça: *"faz um roteiro de E se..."* e depois *"aqui o mp3, monta o vídeo"*.

## O que tem aqui
- `SKILL.md`: o passo a passo do roteiro ao mp4.
- `docs/`: o formato do roteiro, como criar personagens no Gemini, e a lista de cenários e objetos 3D prontos.
- `engine/`: o motor de desenho (three.js num navegador sem janela).
- `template/`: as cenas, cenários e um vídeo de exemplo completo.
- `tools/`: voz, transcrição, legendas, boca, poses, música e efeitos.

Feito por Gabriel (Laion) · LaionVerse
