#!/usr/bin/env bash
# One-time setup for the video tools: Kokoro TTS (free, offline, Apache 2.0 model) and its voice pack.
set -e
cd "$(dirname "$0")"
pip install -q kokoro-onnx soundfile
mkdir -p voices
base=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.int8.onnx voices-v1.0.bin; do
  [ -s "voices/$f" ] || curl -sSL --retry 3 -o "voices/$f" "$base/$f"
done
python3 -c "import kokoro_onnx, soundfile" && echo "voice model ready: $(du -sh voices | cut -f1)"
