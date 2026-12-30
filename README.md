# Portfolio de Ian Monfil

Una sola página, en castellano con conmutador a inglés.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
npm run shots    # regenera las imágenes de los proyectos
npm run audit    # mide el contraste de todo el texto (necesita el dev server)
```

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion y Lenis.

## Diseño

Carteles: blanco, negro y un color pleno por proyecto. El mismo color aparece en
la portada y en la sección del proyecto. Una sola familia, Bricolage Grotesque;
su eje de anchura da la letra estrecha de los titulares (`.poster-type`).

## Dónde está cada cosa

| Ruta | Qué contiene |
| --- | --- |
| [`src/lib/content.ts`](src/lib/content.ts) | Todo el contenido: proyectos y sus colores, trayectoria, stack y textos en ES/EN |
| [`src/app/globals.css`](src/app/globals.css) | Colores de la página, tipografía y animaciones |
| [`src/components/sections/`](src/components/sections) | Una sección por fichero |
| [`scripts/prepare-shots.mjs`](scripts/prepare-shots.mjs) | Imágenes: captura velhoura.com y toma las pantallas de las apps del repo `../velhoura` |

## Regla de contenido

Todo dato sale del CV, del `package.json` de cada proyecto o de la web
desplegada. Nada de métricas de negocio ni testimonios, **tampoco dentro de las
capturas**: revísalas después de `npm run shots`.

## Variables de entorno

Copia [`.env.example`](.env.example) a `.env.local` y rellénalo. Ninguna es
obligatoria para que el sitio arranque, pero sin ellas dos cosas no funcionan:

| Variable | Para qué |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública. Sin ella, el Open Graph y la canónica apuntan a `localhost` |
| `RESEND_API_KEY` | Envío del formulario de contacto |
| `CONTACT_TO_EMAIL` | A dónde llegan los mensajes (por defecto, el email del CV) |
| `CONTACT_FROM_EMAIL` | Remitente (por defecto `onboarding@resend.dev`) |

En Vercel hay que definirlas también en el panel del proyecto: `.env.local` no
se despliega.

## El formulario de contacto

El botón **EMAIL** del cierre abre el formulario en una ventana modal, que envía a través de
[Resend](https://resend.com) desde la server action
[`src/app/actions.ts`](src/app/actions.ts). No usa el SDK: es una llamada
`fetch` a su API, para no arrastrar una dependencia por tres campos.

Cómo ponerlo en marcha:

1. Crea una cuenta en [resend.com](https://resend.com) (plan gratuito: 3.000
   emails al mes) y genera una API key.
2. Ponla en `RESEND_API_KEY`, en `.env.local` y en Vercel.
3. Con el remitente por defecto (`onboarding@resend.dev`) **solo se puede
   escribir a la dirección dueña de la cuenta de Resend**. Para recibir en
   cualquier otra, verifica un dominio en Resend y pon el remitente en
   `CONTACT_FROM_EMAIL`.

**Si falta la clave, el formulario no finge que ha enviado nada**: dice en
pantalla que el envío no está configurado y ofrece el correo directo, de modo
que un mensaje nunca se pierde en silencio. Lo mismo si Resend devuelve error.

Contra los bots hay un campo trampa (`company`), colocado fuera de la vista
pero sin `display:none`, que es lo que los delata. Si llega relleno, la acción
responde "enviado" y no manda nada.

## Decisiones que conviene no deshacer sin querer

- **Los carteles de proyecto solo se fijan si caben enteros** (1024 × 780 o
  más). En pantallas menores, fijarlos taparía el botón de visitar.
- **La trayectoria no mueve nada con el scroll.** Una versión anterior
  desplazaba el texto en horizontal y no se podía leer.
- **La entrada de la portada es CSS, sin JavaScript**, para que el nombre se vea
  aunque el bundle tarde.
- **El `<dialog>` lleva `m-auto`.** El preflight de Tailwind pone
  `margin: 0` a todo y el diálogo se centra con `margin: auto`: sin él se
  queda pegado a la esquina superior izquierda.
- **El modal de contacto se cierra por estado de React, nunca por el cierre
  nativo del `<dialog>`** ([`src/components/contact-dialog.tsx`](src/components/contact-dialog.tsx)).
  El `onCancel` del Escape se cancela a propósito. Dejar que el navegador lo
  cerrara por su cuenta desincronizaba el estado: React lo seguía creyendo
  abierto, no se ejecutaba la limpieza del efecto y **el `body` se quedaba con
  `overflow: hidden`**, es decir, la página entera sin scroll.
