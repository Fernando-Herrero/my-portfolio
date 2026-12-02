# Diseño del portfolio

Los nombres (Escritorio, Ventana, Barra, Arranque) están definidos en `CONTEXT.md`. La elección de Next.js y Radix Themes, en `docs/adr/0001-next-con-radix-themes.md`.

## Ventanas

Hola, LogPose, Proyectos, Experiencia, Tecnologías, Sobre mí y Contacto.

- Cada ventana es una `section` con título y enlace propio. No se usa `Dialog`: bloquea el resto de la página.
- Arrastrar es opcional. Todo se puede hacer con clic y con teclado.
- LogPose tiene más peso que cualquier otro proyecto.
- Proyectos es la máquina del tiempo, sin años, de «Primeros pasos» a «Ahora». Con captura: LogPose antiguo, mobile-shop, CV online, Marvel, Michelin (en grupo) y Cook. En lista: los clones de El Tiempo, Polymer, Mozilla, Trello y Netflix.

## Aspecto

- Color principal `iris`. Fondo gris claro o gris grafito, según el modo del ordenador. Si se cambia, se recuerda.
- Letra de píxeles solo en el Arranque.
- Botones: principal (uno por ventana), secundario (borde), discreto (sin borde) e icono con nombre accesible. Se ven en `/muestra`, que solo existe en desarrollo.

## Arranque

1. «React, TypeScript, Next.js: correcto» y «LogPose: cargado».
2. Los años pasan de 1994 a 2026.
3. «Pulsa para empezar». Entra solo si nadie pulsa.

Sale en la primera visita, se puede saltar y no tiene sonido. No sale si el ordenador tiene activado «reducir movimiento». `/?arranque` lo repite. No usa logos ni música ajenos.

## Contacto

Correo y formulario con Netlify Forms, filtro de spam y aviso de privacidad. El teléfono no se publica, tampoco en el CV para descargar.

## Idiomas

Primero español. El inglés se añade antes de dar la web por terminada.
