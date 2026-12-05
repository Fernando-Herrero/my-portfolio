# Diseño del portfolio

Los nombres (Escritorio, Ventana, Barra, Arranque) están definidos en `CONTEXT.md`. La elección de Next.js y Radix Themes, en `docs/adr/0001-next-con-radix-themes.md`.

## Ventanas

Hola, LogPose, Proyectos, Experiencia, Tecnologías, Sobre mí y Contacto.

- Cada ventana es una `section` con título y enlace propio. No se usa `Dialog`: bloquea el resto de la página.
- Cada ventana se abre en su sitio de siempre. Si taparía a otra, las demás se apartan lo justo, deslizándose (`src/components/desktop/tile.ts`), y vuelven a su sitio cuando queda libre. Si no caben todas, la que hace más que no se usa se queda detrás. Al soltar una ventana, las que tapa se apartan igual. Al abrir otra, las movidas a mano se quedan donde están.
- Arrastrar es opcional. Todo se puede hacer con clic y con teclado.
- En móvil vertical van escalonadas: de las de detrás solo se ve el título, con su X, y la barra se queda en iconos. Si la pantalla es muy estrecha (letra grande) o el móvil está tumbado, solo se ve la de delante.
- LogPose tiene más peso que cualquier otro proyecto.
- Proyectos es la máquina del tiempo, sin años, de los primeros proyectos a LogPose. Todas las fichas son iguales y van en cuadrícula, en este orden: los clones de Netflix, Trello, Mozilla, Polymer y El Tiempo, Cook, Michelin (en grupo), Marvel, CV online, LogPose antiguo (sin enlace), Mobile Shop y LogPose, que abre su ventana. La ventana es más ancha que las demás; caben de una a cuatro columnas. Al señalar una ficha o llegar con el teclado, sube y la marcan unas esquinas, como al elegir personaje en un videojuego.
- Tecnologías son teclas de ordenador antiguo, una por tecnología, con su logo en un solo color y su nombre siempre a la vista. Al pasar el ratón se hunden. Los logos están en `media/logos`: la mayoría, de simple-icons; los de BullMQ, oRPC, Testcontainers y Playwright, de sus webs o repos, retocados. AWS S3 lleva un icono porque Amazon pide permiso para usar su logo; CI/CD, porque no es una marca.

## Aspecto

- Color principal `iris`. Fondo gris claro o gris grafito, según el modo del ordenador. Si se cambia, se recuerda.
- El fondo del escritorio es un mar en píxeles (`src/components/sea/`): de noche en modo oscuro y amaneciendo en claro, con luna o sol, nubes, un faro y un velero a la deriva. Es decorativo y queda detrás de todo.
  - Al señalar o enfocar «Ver LogPose», el barco navega al faro. Al pulsarlo se abre la ventana LogPose. La web de LogPose no se enlaza hasta que su servidor esté publicado.
  - Las flechas manejan el barco si el foco no las necesita, y al pulsarlo salta; otra pulsación en el aire es un mortal. Al pulsar el faro, su luz late dos veces; al pulsar el cielo pasa una estrella fugaz o, de día, unas gaviotas, y al pulsar el agua se asoma un personaje de anime o videojuego, cada vez el siguiente, de los de la época elegida (`sea/heroes/`). Con pantalla táctil, ni las flechas ni estas pulsaciones actúan y las ventanas no se arrastran. Al llegar al faro, su luz crece y «Ver LogPose» late unos segundos.
  - Nada se mueve solo más de 5 s; con «reducir movimiento», todo quieto y los cambios de golpe.
- Letra de píxeles solo en el Arranque.
- Botones: principal (uno por ventana), secundario (borde), discreto (sin borde) e icono con nombre accesible. Se ven en `/muestra`, que solo existe en desarrollo.

## Arranque

Un ordenador de sobremesa antiguo, dibujado con CSS y sin marca, apagado.

1. «Encender» lo arranca con sonido y «Entrar sin sonido», sin él. Si nadie pulsa en 4 segundos, arranca solo y mudo.
2. En su pantalla: «React, TypeScript, Next.js: correcto» y «LogPose: cargado», los años pasan de 1994 a 2026 y se llena una barra verde. Dura unos 5 segundos.
3. La pantalla se acerca, hay un cortocircuito y un único destello, y aparece el Escritorio con la ventana de la dirección.

Sale en la primera visita y `/?arranque` lo repite. «Saltar» y Escape lo cierran en cualquier momento. No sale si el ordenador tiene activado «reducir movimiento»; si se fuerza con `/?arranque`, no hay acercamiento, sacudida ni destello.

El sonido es un módem conectándose, generado con Web Audio y sin grabaciones. Solo suena tras pulsar «Encender», y se corta al saltar, al acabar o al ocultar la pestaña. No usa logos ni música ajenos.

## Contacto

Correo y formulario con Netlify Forms, filtro de spam y aviso de privacidad. El teléfono no se publica, tampoco en el CV para descargar.

- Campos: nombre, correo y mensaje. El aviso promete borrar los mensajes como mucho un año después del último; se hace a mano en Netlify.
- Netlify detecta el formulario en `public/__forms.html`, porque no lee los formularios de las páginas de Next. Si cambia un campo en `contact.window.tsx`, cambia también ahí.
- Antes de publicar, en Netlify: activar la detección de formularios y el aviso por correo. El envío real solo se prueba allí.
- No está en la Barra: la abren el botón «Contacto» de la cabecera y «Escríbeme», en Hola.

## Idiomas

Español en la raíz e inglés bajo `/en`, con las direcciones traducidas. Si el idioma del navegador no es el de la página, un aviso arriba ofrece el otro; nunca cambia solo. El CV en PDF va en los dos idiomas (`cv/build.sh`).
