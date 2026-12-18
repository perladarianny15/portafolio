# Portafolio de Perla

Sitio web personal con una presentación y una sección de proyectos. Hecho con React y Vite.

## Estructura

- `index.html`: plantilla HTML raíz que monta la app.
- `src/main.jsx`: punto de entrada de React.
- `src/App.jsx`: composición de las secciones de la página.
- `src/components/`: componentes (Header, Hero, About, Projects, ProjectCard, Contact, Footer).
- `src/data/projects.js`: lista de proyectos que se muestran en la página.
- `src/styles.css`: estilos del sitio.

## Instalación

```bash
npm install
```

## Cómo ejecutarlo

Modo desarrollo (con recarga en caliente):

```bash
npm run dev
```

Luego visita la dirección que indique Vite (normalmente http://localhost:5173).

Compilar para producción:

```bash
npm run build
npm run preview
```

## Personalizar

- Cambia el texto de presentación y el correo de contacto en los componentes dentro de `src/components/`.
- Agrega o edita tus proyectos en el arreglo `proyectos` de `src/data/projects.js`.
- Ajusta colores en las variables `:root` de `src/styles.css`.
