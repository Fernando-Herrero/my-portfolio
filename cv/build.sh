#!/bin/sh
# Convierte el CV en PDF con Chrome (con la letra del sistema, la de Mac).
cd "$(dirname "$0")"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --user-data-dir="$(mktemp -d)" \
	--no-pdf-header-footer --print-to-pdf=../public/cv-fernando-herrero.pdf cv.es.html
