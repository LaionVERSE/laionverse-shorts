#!/bin/sh
# Instalação única (Linux / macOS):  sh setup.sh
# Precisa de: Node.js 18+, Python 3.9+, ffmpeg e um Chrome/Chromium instalados.
set -e
SK="$(cd "$(dirname "$0")" && pwd)"
echo "== three.js (motor 3D)"; (cd "$SK/web" && npm install --silent)
echo "== bibliotecas Python"; python3 -m pip install --quiet numpy scipy opencv-python-headless pillow sherpa-onnx 2>/dev/null || python3 -m pip install --quiet --break-system-packages numpy scipy opencv-python-headless pillow sherpa-onnx
echo "== modelo de transcrição (Whisper small, ~600 MB)"
if [ ! -f "$SK/models/sherpa-onnx-whisper-small/small-tokens.txt" ]; then
  curl -fL --retry 3 -o "$SK/models/w.tar.bz2" https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2
  tar -xjf "$SK/models/w.tar.bz2" -C "$SK/models" && rm "$SK/models/w.tar.bz2"
fi
echo "== fontes (Anton e Poppins, licença OFL)"
case "$(uname -s)" in Darwin) FD="$HOME/Library/Fonts";; *) FD="$HOME/.local/share/fonts";; esac
mkdir -p "$FD" && cp "$SK"/fonts/*.ttf "$FD"/ && (command -v fc-cache >/dev/null && fc-cache -f >/dev/null || true)
command -v ffmpeg >/dev/null || python3 -m pip install --quiet imageio-ffmpeg 2>/dev/null || echo "!! instale o ffmpeg (https://ffmpeg.org)"
echo "== navegador (Chrome/Chromium)"
CH="${CHROME:-}"
for c in "$CH" /usr/bin/google-chrome /usr/bin/chromium /usr/bin/chromium-browser "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" $(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux*/chrome 2>/dev/null); do
  [ -n "$c" ] && [ -x "$c" ] && { CH="$c"; break; }; CH=""
done
if [ -z "$CH" ]; then
  python3 -m pip install --quiet playwright 2>/dev/null || python3 -m pip install --quiet --break-system-packages playwright; python3 -m playwright install chromium >/dev/null 2>&1 || true
  CH="$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux*/chrome "$HOME"/Library/Caches/ms-playwright/chromium-*/chrome-mac*/Chromium.app/Contents/MacOS/Chromium 2>/dev/null | head -1)"
fi
[ -n "$CH" ] && echo "$CH" > "$SK/.chrome" && echo "   usando $CH" || echo "!! nenhum Chrome encontrado: instale o Google Chrome"
echo "PRONTO. Crie um vídeo com:  sh $SK/new_project.sh ~/videos/meu_primeiro_video"
