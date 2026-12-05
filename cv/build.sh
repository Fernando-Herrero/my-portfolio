#!/bin/sh
# Compila el CV en PDF con LaTeX (TeX Live), en español y en inglés; los PDF van a `public/`.
set -e
cd "$(dirname "$0")"
tmp=$(mktemp -d)
for lang in es en; do
	pdf=../public/cv-fernando-herrero.pdf
	[ "$lang" = en ] && pdf=../public/cv-fernando-herrero-en.pdf
	pdflatex -interaction=nonstopmode -halt-on-error -output-directory="$tmp" "cv.$lang.tex" >/dev/null
	cp "$tmp/cv.$lang.pdf" "$pdf"
done
rm -r "$tmp"
