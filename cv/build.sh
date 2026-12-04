#!/bin/sh
# Convierte el CV en PDF con Chrome (con la letra del sistema, la de Mac), en español y en inglés.
cd "$(dirname "$0")"
for lang in es en; do
	pdf=../public/cv-fernando-herrero.pdf
	[ "$lang" = en ] && pdf=../public/cv-fernando-herrero-en.pdf
	"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --user-data-dir="$(mktemp -d)" \
		--no-pdf-header-footer --print-to-pdf="$pdf" "cv.$lang.html"
done
