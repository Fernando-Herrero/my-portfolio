# Portfolio de Fernando Herrero

Mi portfolio, montado como un escritorio con ventanas: Hola, LogPose, Proyectos, Sobre mí, Experiencia, Tecnologías y Contacto. Cada ventana tiene su propia dirección (`/proyectos`, `/contacto`…), y en inglés bajo `/en` (`/en/projects`, `/en/contact`…).

En línea: [fernando-herrero.netlify.app](https://fernando-herrero.netlify.app)

## Con qué está hecho

Next.js, React, TypeScript, Radix Themes, Tailwind CSS e iconos de Phosphor. Next genera páginas estáticas en `out` y Netlify las publica tal cual, sin servidor. El formulario de Contacto usa Netlify Forms.

## Arrancarlo

```bash
pnpm install
pnpm dev
```

Se abre en `http://localhost:3010`.

## Documentación

- [`docs/diseno.md`](docs/diseno.md): cómo es y cómo se comporta cada parte.
- [`docs/adr`](docs/adr): decisiones de arquitectura.
- [`CONTEXT.md`](CONTEXT.md): vocabulario del proyecto.
