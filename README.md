# Portafolio de Wilson Javier Molina Lozano

Sitio personal de Wilson Molina, Desarrollador Web Junior y Analista de Datos (Power BI): presentación,
experiencia, proyectos con sus demos y formulario de contacto.

Publicado en <https://wilmo9808.github.io/portafolio/>.

## Tecnologías

React 18, TypeScript, Vite, CSS Modules, React Router (`HashRouter`), EmailJS, Vitest, Testing Library y ESLint.

## Cómo correrlo

Requiere Node.js 22.12 o superior.

```bash
npm ci
cp .env.example .env   # completa los datos de EmailJS
npm run dev
```

El sitio queda en <http://localhost:5173/portafolio/>.

| Variable                   | Para qué sirve                      |
| -------------------------- | ----------------------------------- |
| `VITE_EMAILJS_SERVICE_ID`  | Servicio de correo de EmailJS       |
| `VITE_EMAILJS_TEMPLATE_ID` | Plantilla del mensaje de contacto   |
| `VITE_EMAILJS_PUBLIC_KEY`  | Clave pública de la cuenta EmailJS  |

Estas variables quedan incluidas en el JavaScript publicado: no pongas aquí claves privadas. Sin ellas el sitio
funciona, pero el formulario muestra un error al enviar.

## Pruebas y calidad

```bash
npm run lint
npm test
npm run build
```

## Despliegue

`npm run deploy` construye el sitio y publica `dist/` en la rama `gh-pages`. El `.env` debe estar completo en el
equipo desde el que se despliega.

## Contenido

- Proyectos: `src/data/projects.ts`
- Experiencia, educación, cursos y habilidades: `src/data/about.ts`
- Hoja de vida: `public/CV-Wilson-Molina.pdf`

## Proyectos

- **OrdenaYa** — [demo](https://ordenaya-web-8h9o.onrender.com) · [código](https://github.com/wilmo9808/restaurant-app)
- **Sistema de gestión de citas** — [código](https://github.com/wilmo9808/sistema-citas) (la URL de la demo está en `src/data/projects.ts`)
- **Perfil accesible sin dependencias** — [demo](https://wilmo9808.github.io/prueba-tecnica-perfil/) · [código](https://github.com/wilmo9808/prueba-tecnica-perfil)
- **VentasBot** — en desarrollo, repositorio privado
