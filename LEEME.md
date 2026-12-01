# wrightperez.com — versión lista para publicar

Sitio estático (HTML, CSS y JavaScript sin dependencias). Se sube tal cual a cualquier hosting: la raíz de esta carpeta es la raíz del dominio.

## Archivos

- `index.html`: inicio (áreas, socios, cita, contacto)
- `arbitraje.html`: guía del área de arbitraje con la auditoría de cláusula
- `javier-wright-perez.html`: perfil del socio
- Perfiles de los seis socios: `jorge-wright-ycaza.html`, `javier-wright-tanca.html`, `nuria-perez-puig-mir.html`, `tomas-wright-perez.html`, `rodolfo-perez-pimentel.html` (textos de la presentación aprobada; el de Tomás añade datos de su CV 2026)
- `privacidad.html`: aviso de privacidad (LOPDP)
- `javier-wright-perez.vcf`: vCard descargable
- `robots.txt`, `sitemap.xml`, `favicon.svg`, `apple-touch-icon.png`
- `assets/`: estilos, script, fuentes (alojadas en el propio sitio) e imágenes

## Qué cambió respecto del borrador

1. **Publicable.** El borrador era una maqueta empaquetada que dependía de un motor de diseño y de React. Ahora son páginas HTML normales, con una URL propia cada una. La barra "Maqueta" desapareció.
2. **Sin textos internos a la vista.** Se quitaron las notas de trabajo que se leían en público ("La firma dice unir el ejercicio con la academia, pero eso hoy no aparece en el sitio…", "Abra Arbitraje para ver el modelo", "Cifras por confirmar") y los campos vacíos ("00", títulos de artículos de ejemplo, membresías y publicaciones por completar).
3. **Cifras.** Se dejaron solo las verificables: 17 áreas, 5 socios y atención en español e inglés.
4. **Botones que funcionan.** "Agendar consulta" lleva al formulario; WhatsApp abre un chat con mensaje prellenado; los correos son enlaces `mailto:`; la vCard se descarga. Antes ningún botón hacía nada.
5. **Formulario.** Campos obligatorios validados, teléfono y materia opcionales, casilla de consentimiento con enlace al aviso de privacidad. Al enviar, abre el correo del visitante con la consulta armada para info@wrightperez.com.
6. **Sin enlaces rotos.** Solo Arbitraje y el perfil de Javier Wright Pérez tienen página; las otras áreas y socios se muestran sin enlace hasta que existan sus páginas.
7. **Equipo.** Se agregó a Tomás Wright Pérez con su foto (recortada y optimizada, 14 KB en WebP). Los socios sin foto llevan sus iniciales completas (JWT, JWP, JWY…), porque "JW" se repetía en tres personas.
8. **Móvil.** El borrador no tenía diseño adaptable. Ahora tiene menú desplegable, columnas que se apilan, botón flotante de WhatsApp y nada se desborda a 390 px.
9. **Accesibilidad.** Enlace "Saltar al contenido", estructura header/nav/main/footer, un solo H1 por página, etiquetas `<label>` asociadas a cada campo, botones de la auditoría con `aria-pressed`, veredicto anunciado a lectores de pantalla, foco visible, objetivos táctiles de 44 px y colores de texto con contraste AA (antes había grises por debajo).
10. **SEO.** Título y descripción propios por página, URL canónica, Open Graph con imagen de 1200×630, datos estructurados (LegalService, Person, BreadcrumbList), `sitemap.xml` y `robots.txt`. El español es el texto que indexa Google; el inglés se activa con el botón EN y se recuerda.
11. **Ecuador.** Aviso de privacidad según la LOPDP, aviso de que la información no es asesoría legal y de que una consulta no crea relación abogado–cliente, y la cita de Couture con su fuente (*Los mandamientos del abogado*, 1949).
12. **Rendimiento.** Fuentes alojadas en el sitio (4 archivos) y sin librerías externas: el JavaScript pasa de unos 275 KB (React y el motor de la maqueta) a 7 KB, y la página se ve aunque el JavaScript falle.

## Rediseño (Hallmark)

- **Sistema:** colores y tipografías del manual de marca "Nocturne" en `assets/css/tokens.css`; reglas base en `assets/css/base.css`; el diseño de las páginas en `assets/css/site.css`, que empieza con el sello de Hallmark.
- **Portada:** el titular y el texto aprobado arriba; la lista de las 17 áreas como índice visible al abrir la página; los seis socios con su foto; la cita de Couture sobre el azul de sección; el contacto con el formulario al cierre.
- **Cabecera:** el monograma WP y el logotipo al centro, los enlaces a la izquierda y "Agendar consulta" (siempre en contorno) a la derecha.
- **Pie:** columnas con todas las páginas del sitio y el aviso legal.
- **Fotos:** los seis socios tienen retrato (640×800, WebP y JPG).
- **Textos:** la copia aprobada no se reescribió. Solo cambió la forma: se quitaron las etiquetas sobre los títulos, las flechas de los enlaces y los puntos que unían datos; "Socios" pasó a ser el título de su sección y la frase aprobada quedó debajo, palabra por palabra; la banda de cifras se integró al texto (17 áreas en el título, los seis socios en la lista, español e inglés en el contacto).

## Para revisar antes de publicar

- **Fotos de los socios:** los seis tienen retrato, confirmados por Javier.
- **Tomás Wright Pérez:** no se publicaron su teléfono, su correo personal ni sus referencias; tampoco el nombre de AW Trust.
- **Página de arbitraje:** verificar los artículos citados. En particular: (a) que el Art. 5 LAM exija los seis puntos de la auditoría; (b) los Arts. 77 y 78 COGEP como base del cómputo en días hábiles; (c) el término para proponer la acción de nulidad del Art. 31 LAM; (d) la fecha de la reforma al Reglamento (02-abr-2025).
- **"Respondemos el mismo día hábil":** confirmar que se puede cumplir.
- **Aviso de privacidad:** es un borrador general. Revisarlo y ajustarlo.
- **Dirección física:** si hay oficina abierta al público, agregarla mejora el posicionamiento local (Google Business Profile).

## Cómo publicar

1. Subir el contenido de esta carpeta a la raíz del hosting (Netlify, Vercel, Cloudflare Pages, cPanel u otro).
2. Comprobar que `https://www.wrightperez.com/` abre `index.html`.
3. Registrar el sitio en Google Search Console y enviar `sitemap.xml`.
4. (Opcional) Para recibir el formulario sin que el visitante abra su correo, conectarlo a un servicio como Formspree: poner su URL en `action` del `<form id="form-contacto">`, cambiar `enctype` y agregar el atributo `data-endpoint`.

## Publicaciones

- `publicaciones.html`: índice de artículos. Enlazado desde el menú de la portada y desde el pie de las páginas nuevas.
- `caucion-casacion-articulo-271-cogep.html` y `nulidad-sentencia-falta-de-citacion.html`: versiones divulgativas de los capítulos de Javier Wright Pérez y Nuria Pérez y Puig-Mir (base: versiones Dykinson).
- Estilos propios en `assets/css/publicaciones.css`, para no tocar `site.css`.
- Para añadir un artículo: copiar una de las dos páginas, cambiar cabecera, datos estructurados y cuerpo, y agregarlo a `publicaciones.html` y a `sitemap.xml`.
- Pendiente: el enlace "Publicaciones" en el menú y el pie de las páginas que ya existían (se deja para después de fusionar la guía por áreas y evitar conflictos).
