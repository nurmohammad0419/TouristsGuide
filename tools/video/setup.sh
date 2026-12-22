#!/usr/bin/env bash
# One-time setup for the video tools: Piper TTS (free, offline) + public-domain/CC0 male voices.
set -e
cd "$(dirname "$0")"
pip install -q piper-tts
mkdir -p voices
base=https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US
for v in norman john joe bryce; do
  f=voices/en_US-$v-medium.onnx
  [ -f "$f" ] || curl -sL -o "$f" "$base/$v/medium/en_US-$v-medium.onnx"
  [ -f "$f.json" ] || curl -sL -o "$f.json" "$base/$v/medium/en_US-$v-medium.onnx.json"
done
echo "voices ready: $(ls voices/*.onnx | wc -l)"
