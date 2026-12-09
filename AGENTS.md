# AGENTS.md — Rubén Carribero Portfolio

> Reglas y convenciones del proyecto para todos los agentes de desarrollo.
> Este archivo es VIVO y debe actualizarse al cierre de cada sesión con: qué se hizo, decisiones tomadas, pendientes y convenciones nuevas.

## 1. Stack tecnológico (inmutable sin autorización del usuario)

- **Framework**: Astro 7.x (SSG por defecto)
- **Lenguaje**: TypeScript (modo estricto)
- **Estilos**: Tailwind CSS v4 con `@theme inline`
- **Gestor de paquetes**: pnpm (SIEMPRE; nunca npm ni yarn)
- **i18n**: Astro i18n nativo con locales `es` (default) y `en`
- **Testing**: Vitest
- **Diseño**: Google Stitch MCP (design system y mockups son la única fuente de verdad visual)
- **Deploy**: Vercel

Nota sobre Astro: el proyecto inicializó Astro 7.x aunque originalmente se planeó Astro 5+. Se mantiene Astro 7 porque es compatible y funciona, pero cualquier divergencia de API respecto a v5 debe documentarse aquí al descubrirse.

## 2. Convenciones de código

- Clean Code y principios OOP cuando aplique.
- Sin over-engineering: no crear abstracciones especulativas.
- Componentes Astro por defecto; React/Preact solo si es estrictamente necesario.
- Rutas de i18n con prefijo: `/es/...` y `/en/...`. `es` es `defaultLocale`.
- Modo oscuro con estrategia `class` y persistencia en `localStorage`.
- Commits: formato `type(scope): descripción` (feat, fix, refactor, test, docs, chore).

## 3. Gestión de contenido

- Contenido profesional SOLO de la base de conocimiento validada por Rubén (CV real, proyectos reales).
- PROHIBIDO inventar experiencia, tecnologías, certificaciones, métricas o logros.
- Proyectos destacados: Departiture.es, Plataforma multiagente IA, CRM, Ecommerce, Proyecto Java OOP.
- Experiencia: Controlnet, Grupo Solutia (x2), Ayuntamiento de Sanlúcar, BEEP.

## 4. i18n

- Toda UI visible debe usar claves de traducción (`t('namespace.key')`).
- Locale files en `src/i18n/{es,en}.json`.
- Nombres de claves con namespaces: `common.*`, `nav.*`, `home.*`, `about.*`, etc.
- Localizar metadata (title, description, og:title) para cada ruta y idioma.
- Usar skill `i18n-expert` al tocar traducciones.

## 5. Diseño

- El design system y los mockups generados por Stitch MCP son la fuente única de verdad visual.
- No elegir colores, tipografías, espaciados o componentes a ciegas.
- Cualquier decisión visual que no venga del design system debe ser propuesta al usuario.

## 6. Testing

- Tests unitarios con Vitest para helpers, utilidades y lógica pura.
- Tests de componentes Astro cuando sea viable.
- `pnpm test` debe pasar antes de cualquier entrega.
- Los tests deben cubrir happy path, al menos un caso de error y al menos un edge case.

## 7. AGENTS.md vivo

Al final de CADA sesión, el coordinador activo añadirá una sección `## Registro de sesiones` al final de este archivo con:
- Fecha/sesión.
- Lo que se completó.
- Decisiones arquitectónicas o visuales tomadas.
- Pendientes para la siguiente sesión.
- Nuevas convenciones descubiertas.

El @revisor validará que esta sección exista y esté actualizada antes de aprobar.

## 8. SESSION_LOG.md

`SESSION_LOG.md` es la memoria persistente de tareas y progreso del proyecto. Todo agente que retome el proyecto DEBE leerlo antes de empezar.

- Contiene el estado detallado de cada tarea por fase.
- Registra bloqueos, decisiones arquitectónicas y riesgos.
- Incluye un checklist de inicio para la siguiente sesión.
- Se actualiza al inicio y cierre de cada sesión.

El @revisor validará que `SESSION_LOG.md` esté actualizado junto con `AGENTS.md` antes de aprobar cualquier entrega.

## 9. Flujo de trabajo estándar

1. Orquestador presenta plan → usuario confirma.
2. Todo agente que retome el proyecto lee `AGENTS.md` y `SESSION_LOG.md`.
3. Orquestador delega al coordinador frontend.
4. Coordinador ejecuta y reporta.
5. @revisor valida calidad, `AGENTS.md` y `SESSION_LOG.md`.
6. Orquestador sintetiza resultados al usuario.

## 10. Notas conocidas

- Astro 7.x instalado. Documentar aquí cualquier API o patrón que difiera de Astro 5.x si aparece.

## Registro de sesiones

| Fecha | Sesión | Completado | Decisiones | Pendientes | Convenciones nuevas |
|---|---|---|---|---|---|
| 2026-06-27 | Setup inicial (Fase 0) | Carpeta del proyecto creada; Astro 7.x + Tailwind v4 + TypeScript estricto inicializados con pnpm; i18n es/en configurado; Vitest configurado con tests reales; BaseLayout importa CSS correctamente; README actualizado; AGENTS.md creado con normas del proyecto. | Se mantiene Astro 7.x aunque originalmente se planeó Astro 5+. Se usa `prefixDefaultLocale: true` para rutas `/es/` y `/en/`. Modo oscuro con estrategia `class`. | Fase 1: diseño del design system y mockups con Google Stitch MCP. Fase 2: implementación de componentes y páginas. Fase 3: tests, review y deploy en Vercel. | pnpm obligatorio; actualización obligatoria de AGENTS.md al cierre de cada sesión; contenido solo del CV real validado; Stitch MCP como fuente canónica de diseño. |
| 2026-06-27 | Cierre sesión Fase 0 + intento Fase 1 | Fase 0 aprobada por revisor. Proyecto Stitch "Rubén Carribero Portfolio" creado. Design system creado (Geist/Inter, dark, tonal-spot, azul #3b82f6). | Se mantiene Astro 7.x. Design system de Stitch es fuente canónica. | T1.3 Generar mockups en Stitch (bloqueado por timeouts persistentes del servicio). T1.4 Iterar diseño. Fase 2 implementación. Fase 3 tests/deploy. | Sesión cerrada por timeout de Stitch MCP; se retomará reintentando T1.3. |
| 2026-06-27 | Fase 2 implementación + T3.1 tests | Mockups aprobados con ajuste de color primario a #171717. Fase 2 completada: layout, header, footer, navegación, theme/lang toggle, páginas Home, About, Experience, Projects, Skills, Education, Contact en es/en. Content Collections de Astro 7.0.3 no funcionaron (bug lee colecciones vacías); se migró a src/data con validación Zod. i18n actualizado con interpolación y getRaw. Tests añadidos (30 passed). | Color primario #171717. Astro Content Collections descartado por bug en 7.0.3; datos en src/data/json + schemas Zod. Componentes Astro por defecto. | T3.2 Lighthouse/a11y/SEO. T3.3 Review @revisor. T3.4 Deploy Vercel. Validar contenido real (fechas, descripciones, ubicaciones) con Rubén. | Astro 7.0.3 Content Collections generan colecciones vacías a pesar de archivos presentes; solución alternativa validada con Zod documentada. |
| 2026-06-27 | Formulario de contacto funcional con Formspree | Formulario conectado a Formspree (`https://formspree.io/f/mnjkdkyy`). Añadidas páginas de confirmación `/es/gracias/` y `/en/thank-you/`. Traducciones es/en. Honeypot `_gotcha` para spam. Build y tests: 30 passed. | Se mantiene Astro 7.x. Formspree elegido por simplicidad en SSG. Redirección post-envío a página de confirmación estática. | Deploy a Vercel para actualizar la URL de producción. Validar contenido real con Rubén. Optimizar performance. Añadir CV PDF real. | Formspree endpoint documentado en `src/components/sections/ContactContent.astro`. Páginas de gracias en ambos idiomas. |
| 2026-06-27 | Fase 3 completa: Lighthouse, review, deploy | T3.2: Lighthouse en producción da 100 en a11y, best-practices y SEO; performance 66 (mejorable). T3.3: review manual de calidad sin issues críticos. T3.4: deploy exitoso en Vercel. URL https://ruben-carribero-portfolio.vercel.app. Añadidos sitemap, robots.txt, site config. | Site configurado a https://ruben-carribero-portfolio.vercel.app. Integración @astrojs/sitemap. Lighthouse prod: 100/100/100/66. | Validar contenido real con Rubén. Optimizar performance si se requiere. Considerar dominio personalizado. | Vercel CLI autenticado y proyecto vinculado. Deploy aliasado a dominio .vercel.app. |


| 2026-12-09 | Alineación DevOps (revisión) | Datos de experiencia y formación corregidos según cronología confirmada; se añadieron dos tarjetas formativas sin destacar; se actualizaron i18n, metadatos y email; se aclararon los límites técnicos de Bash/Terraform. La sustitución del CV descargable queda pendiente de decidir si se publica el teléfono. | Sin cambios visuales; no se desplegó. La referencia a la skill `i18n-expert` de este repositorio no estaba disponible en el entorno. | Revisar el PR; ejecutar `pnpm astro check`, `pnpm test`, `pnpm build`, validar paridad de traducciones y revisar los enlaces/PDF antes de fusionar o desplegar. Los laboratorios siguen sin validar en runtime. | Los datos públicos deben conservar el alcance junior; Terraform/Bash se presentan como prácticas educativas y no como producción. No crear publicaciones en redes. |
