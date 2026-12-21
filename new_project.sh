#!/bin/sh
# Cria a pasta de um vídeo novo:  sh new_project.sh ~/videos/e-se-o-sol-sumisse
# (se você já tem personagens em outra pasta, depois rode:  ln -s /caminho/art ~/videos/e-se-o-sol-sumisse/art)
set -e
SK="$(cd "$(dirname "$0")" && pwd)"; P="$1"; [ -n "$P" ] || { echo "uso: sh new_project.sh <pasta>"; exit 2; }
mkdir -p "$P/out" "$P/art"; for f in "$SK"/template/*.js "$SK/tools/music.py"; do [ -e "$P/$(basename "$f")" ] || cp "$f" "$P/"; done
[ -f "$P/posemet.json" ] || echo '{}' > "$P/posemet.json"
cat > "$P/build.sh" <<B
cd "\$(dirname "\$0")"
cat head.js help2.js base.js trib.js props.js casa.js rua.js phone.js sets2.js giant.js aviao.js shots.js tail.js > scene.js
B
cat > "$P/stills.sh" <<B
# fotos de teste:  sh stills.sh "1.5,4,9.2" [colunas]   -> out/sheet.jpg
cd "\$(dirname "\$0")"; D="\$(pwd)"; sh build.sh; [ -f "$SK/.chrome" ] && export CHROME="\$(cat "$SK/.chrome")"
node "$SK/engine/make.mjs" "\$D/scene.js" "\$D/out/s.png" --at "\$1" 2>&1 | grep -E "ERROR|error|done" | head -40
python3 "$SK/tools/sheet.py" out \${2:-6}
B
cat > "$P/render.sh" <<B
# vídeo inteiro: quadros + som + mp4 + checagem.  sh render.sh
cd "\$(dirname "\$0")"; D="\$(pwd)"; sh build.sh; rm -rf frames; mkdir -p frames; [ -f "$SK/.chrome" ] && export CHROME="\$(cat "$SK/.chrome")"
NF=\$(python3 -c "import json;print(int((json.load(open('dur.json'))+.1)*30))")
FRAMES_DIR="\$D/frames" FROM=0 TO=\$NF node "$SK/engine/mk.mjs" "\$D/scene.js" "\$D/out/x.mp4" || exit 1
sh "$SK/tools/encode.sh" "\${1:-video.mp4}"
B
python3 - "$P/music.py" "$SK/tools" <<'PY'
import sys;f,t=sys.argv[1],sys.argv[2];s=open(f).read();open(f,'w').write(s.replace("os.environ.get('TOOLS') or os.path.join(os.environ.get('SK','..'),'tools')",repr(t)))
PY
cat > "$P/voz.sh" <<B
# passo 4: prepara a voz e transcreve.  sh voz.sh   (precisa de voz.mp3 na pasta)
cd "\$(dirname "\$0")"; python3 "$SK/tools/seg.py" voz.mp3 && python3 "$SK/tools/asr.py"
B
cat > "$P/legendas.sh" <<B
# passo 5: depois de corrigir legenda.txt -> legendas, boca, lista de imagens e rostos.  sh legendas.sh
cd "\$(dirname "\$0")"; T="$SK/tools"
python3 "\$T/build_caps.py" && python3 "\$T/mkenv.py" && python3 "\$T/mkvow.py" && python3 "\$T/gen_data.py" && python3 "\$T/facemeta.py" .
B
echo "Pasta criada: $P"
echo "Próximos passos: coloque voz.mp3 e as imagens em art/, depois siga o SKILL.md (passo 4 em diante)."
