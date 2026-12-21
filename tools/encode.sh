#!/bin/sh
# encode.sh [nome.mp4] : junta frames/ + mix.wav num mp4 (-14 LUFS) e confere tela preta, imagem travada e silêncio.
O="${1:-video.mp4}"
ffmpeg -v error -y -framerate 30 -i frames/%05d.jpg -i mix.wav -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 160k -af loudnorm=I=-14:TP=-1.5:LRA=11 -movflags +faststart -shortest "$O" || exit 1
echo "== $O: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$O") s"
P=$(ffmpeg -v info -i "$O" -vf "blackdetect=d=.3,freezedetect=d=1" -af silencedetect=n=-45dB:d=1 -f null - 2>&1 | grep -E "black_start|freeze_start|silence_start")
[ -z "$P" ] && echo "== checagem: OK (sem tela preta, sem imagem travada, sem silêncio)" || echo "== ATENÇÃO:\n$P"
ffmpeg -v error -y -i "$O" -vf "fps=1/2.5,scale=180:-2,tile=8x4" -frames:v 1 out/contact.jpg && echo "== folha de contato: out/contact.jpg"
rm -rf frames
