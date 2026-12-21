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
command -v ffmpeg >/dev/null || echo "!! instale o ffmpeg (https://ffmpeg.org)"
echo "PRONTO. Crie um vídeo com:  sh $SK/new_project.sh ~/videos/meu_primeiro_video"
