# AstralCompany

Portafolio del estudio AstralCompany (Guatemala). Sitio estático para GitHub Pages: HTML, CSS y JavaScript sin build.

En vivo: https://rakataxxd.github.io/

## Estructura

- `index.html`: la página.
- `css/estilo.css`: estilos.
- `js/datos.js`: integrantes, categorías y proyectos (textos en español e inglés).
- `js/app.js`: arma la página a partir de `datos.js`, filtros, ficha de cada proyecto y cambio de idioma.
- `img/p/`: capturas de los proyectos en `.webp`.
- `robots.txt`, `sitemap.xml`, `og.png`, `favicon.svg`, `404.html`.

## Agregar un proyecto

Sumar un objeto a `window.PROYECTOS` en `js/datos.js`:

```js
{
  id: "mi-proyecto",
  titulo: "Mi proyecto",
  anio: 2026,
  destacado: false,            // true = fila grande arriba
  img: "mi-proyecto",          // img/p/mi-proyecto.webp, o null para la lámina generada
  autores: ["ricardo"],        // ids de window.INTEGRANTES
  cats: ["ia", "hack"],        // ids de window.CATEGORIAS
  estado: { es: "Prototipo", en: "Prototype" },
  resumen: { es: "...", en: "..." },
  detalle: { es: "...", en: "..." },
  roles: { ricardo: { es: "...", en: "..." } },
  tags: ["Go", "Vue 3"],
  enlaces: [{ tipo: "demo", href: "https://..." }, { tipo: "repo", href: "https://github.com/..." }]
}
```

Para un integrante nuevo, sumar un objeto a `window.INTEGRANTES` y agregarlo en el JSON-LD de `index.html`.

## Probar en local

```
python -m http.server 8771
```

y abrir http://127.0.0.1:8771/ (también `?lang=en`).
