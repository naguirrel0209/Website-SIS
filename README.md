# OnlyWebSiteSIS — Corporación SIS

Copia independiente del sitio institucional, preparada el 9 de diciembre de 2026 a partir de SitioSIS. Conserva las páginas, textos, fotografías, logos, formularios y recursos originales. No incluye el sistema de encuestas ni Supabase. Los proyectos originales permanecen separados.

## Contenido

- `src/`: código editable de la web institucional.
- `public/` y `Recursos/`: todos los recursos públicos y fotografías del sitio de origen, sin cambios.
- `package.json` y `package-lock.json`: dependencias y comandos reproducibles.
- `.env.example`: variables necesarias para los formularios de EmailJS.
- `dist/`: compilación de esta copia. Se regenera con `npm run build`.

## Trabajar en la página

Requiere Node.js compatible con Vite: `^20.19.0 || >=22.12.0`, y npm.

```bash
npm ci
npm run dev
```

La dirección local habitual es `http://localhost:5173/SISSAWebSite/`.

Para generar y revisar la compilación:

```bash
npm run build
npm run preview
```

No hay script de lint ni suite de pruebas configurados.

## Formularios

Copiar `.env.example` a `.env` y completar `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` y `VITE_EMAILJS_PUBLIC_KEY`. Reiniciar el servidor local o recompilar después de cambiarlas. No se incluyen credenciales de los proyectos originales. La entrega real de Contacto y Oportunidades requiere configurar EmailJS y probar ambos formularios. No hay carga de CV/PDF.

## Publicación pendiente

Aún no se conocen el servidor, el dominio ni el acceso al hosting. Esta carpeta no se ha publicado.

Se conserva la configuración original: base de Vite `/SISSAWebSite/`, basename del router `/SISSAWebSite`, URL de GitHub Pages en SEO/sitemap/robots/manifest y fallback `public/404.html`. No cambiar estos valores por suposiciones sobre el futuro servidor.

Cuando se conozca el alojamiento, confirmar el dominio y la carpeta de publicación; ajustar conjuntamente base, router, URLs públicas y fallback de rutas; configurar EmailJS; recompilar y probar rutas directas, recargas, imágenes y formularios. El contenido de `dist/` es el resultado estático para el servidor una vez ajustada esa configuración. No subir `src/`, `node_modules/`, `.env` ni este proyecto completo a la carpeta pública del servidor.

No se copian `.git/`, workflows del repositorio anterior, dependencias instaladas, el módulo de encuestas, `EncuestaSystem/` ni configuraciones de Supabase.
