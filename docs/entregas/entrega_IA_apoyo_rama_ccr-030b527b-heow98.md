# Entrega de la IA de apoyo · rama `ccr-030b527b-heow98`

Documento para que la IA central del proyecto verifique todo lo hecho en esta rama y añada lo que falte. El trabajo se detiene aquí: no quedan tareas a medio hacer en el código; todo lo descrito está en los commits listados.

## 1. Qué es y dónde está
- **Juego:** `INDUSTRY_ART_v37.html` (archivo único, ~31.500 líneas, módulos `ART.nombre = (function () {...})()`, JavaScript ES2017 sin `?.`, `??` ni spread en objetos). **No sale de `src/`** (eso es la V36): se edita directamente.
- **Base:** la «INDUSTRY ART Definitiva-8» que subió el autor, con mejoras de seis sesiones más ajustes posteriores.
- **Referencias del autor usadas:** el documento de diseño en Word (`INDUSTRY_ART_kj.docx`, la visión) y la «INDUSTRY ART final-1» (otra arquitectura; referencia de mecánicas bien logradas). Ninguno de los dos se subió al repositorio.
- **Bitácora detallada de todos los cambios:** `bitacora_v37.md`.
- **Pruebas automáticas:** `tools/pruebas/` (ver sección 5).

## 2. Commits de esta rama (del más nuevo al más viejo)
- `0d10c3d` Búsqueda de errores (mono, partida larga, números, quiebra); arreglo de negociaciones con talentos inexistentes; rescate bancario a 10 años.
- `6991655` Talentos aceptan obras de clasificación más fuerte (rinden menos y cobran más); multiplicadores del calendario realistas con tope.
- `24fc079` Selector de talento como en la versión final (avatar en cualquier puesto en todos los medios, «Ver talentos» con filtros); penalización fuera de oficio en medios.
- `f503085` Sesión 6: inglés de lo nuevo, pruebas en `tools/pruebas`, README y bitácora.
- `9f46e55` Sesión 5: era previa al cine jugable, icono de dimensiones futuras, recorridos automáticos.
- `d7a92f9` Sesión 4 (paridad): venta negociada y subasta de franquicias.
- `497c99f` Sesión 4 (economía): recalibración completa.
- `add2259` Sesión 3: ficción hasta 2300.
- `2ec3c42` Sesión 2: premios del documento, estadísticas y buscador.
- `0698df4` Sesión 1: calendario, cambio de medio, materiales, cines, avatar y equipo.

## 3. Resumen de lo hecho, por área
**Calendario (sesión 1, ajustado después):** agenda «Año completo» con las 52 semanas por estación y mes del documento; festividades, premiaciones y festivales con nombres y semanas del documento. Los multiplicadores del documento (×2, ×9, ×11) se tratan como **escala de intensidad**, no como multiplicadores de dinero: cada festividad suma 0,5 a 13 % de público (`ART.cal.efectoFiesta`), todas juntas máximo 15 % (`bonoFiesta`), y el calendario del documento pesa 25 % de la temporada real (`ART.mundo.temporada`). Las pantallas muestran el efecto real en %.

**Crear obra:** selector de medio dentro del creador (cine, series, teatro, libros, música, videojuegos) conservando título y material (`ART.creacion.chipsMedio`, acción `crCambiarMedio`).

**Materiales:** 142 obras históricas con géneros, sinopsis, personajes y fama (`ART.hitosArte.DETALLE`); botón «Adaptar» en materiales propios.

**Cines:** compra y venta de cadenas propias y rivales (`ART.estreno.comprar/vender/precioCadena/cadenasDe`), con precio según lo que rinden y fama mínima.

**Talento y avatar:** editor completo del avatar con 4 especialidades; editor de talento con 2.º a 4.º oficio en modo Editor. Selector compartido `ART.selTalento` (filtros de oficio, sexo, edad, complexión y orden); tu avatar puede tomar cualquier puesto en todos los medios (fuera de oficio rinde 60 %). Los talentos **ya no rechazan** obras por clasificación: rinden 4 puntos menos y cobran 8 % más por nivel (`T.nivelesClas`, `T.recargoClas`); solo se mantiene la protección de menores.

**Premios (sesión 2):** Academia con 12 categorías del documento, Emmy para series, Independent y Bastard con sus filtros, fase de nominados una semana antes (`ART.premios.elegir/aplicar/nominar`), premios de música, teatro, libros y videojuegos en su semana con categorías por oficio, festivales regionales con premios y jurados del documento, Historial de premios, Premios en vivo. Estadísticas y «Buscar personas y obras» (`ART.buscarUI`).

**Ficción hasta 2300 (sesión 3):** 56 obras y 39 artistas inventados (licenciables y creables como talentos históricos), 96 sucesos y 9 periodos, seis eras, tipos de cine, plataformas, formatos, críticos, épocas, modas y corrientes futuras. Inicio de partida hasta 2250.

**Economía (sesión 4):** presupuesto típico sin desplomes, inflación futura moderada, ruido sin correlación, impuestos históricos, gastos fijos por capacidad, tarifas de estrellas, dividendos con reserva = máx(12 presupuestos típicos, 80 % del gasto anual) para jugador y rivales, taquilla y piratería recalibradas, crítica con dispersión (`E.escalarCrit/escalarPub`), fama por calidad. Rescate bancario a 10 años.

**Paridad con la versión final:** venta de franquicias con precio negociado y subasta de derechos.

## 4. Cifras de referencia (bot «normal», partida desde 1900)
| Año | Caja jugador | Rival mayor | Obras con pérdida | Crítica media (desv.) |
|---|---|---|---|---|
| 1950 | 67 M | 42 M | 27 % | 69 (11) |
| 2000 | 1.459 M | 592 M | 30 % | 70 (11) |
| 2020 | 4.685 M | 1.581 M | 32 % | 68 (11) |
| 2040 | 8.311 M | 2.718 M | 44 % | 69 (11) |
Antes de los cambios: 41.085 M en 2020, rivales en decenas de millones, casi ninguna obra con pérdida, crítica plana 72–75.

## 5. Cómo verificar (Playwright + Chromium)
`node tools/pruebas/<prueba>.js $PWD/INDUSTRY_ART_v37.html [argumentos]`
- `econ.js desde hasta normal paso` · economía por época.
- `recorrido.js [eras]` · 46 pantallas por época, busca errores y textos rotos.
- `fichas.js [eras]` · fichas y pestañas de los creadores de los seis medios.
- `mono.js [eras] [pasos]` · toques y cambios de campos al azar.
- `largo.js desde hasta` · tamaño del guardado y tiempo por semana.
- `numeros.js desde años` · NaN, infinitos y negativos imposibles.
- `guardado.js`, `quiebra.js`, `equipo.js`, `humo.js`, `futuro.js`, `ingles.js`.
Último resultado: todas sin errores. El bot de la V36 (`tools/bot.js`) usa la API `IA.*` y **no funciona con la V37** (usa `ART.*`).

## 6. Pendiente o a revisar por la IA central
- **Paridad con la versión final:** se comparó a mano y por palabras clave, no línea por línea; puede faltar algún detalle menor. El subagente de paridad se cortó por límite de uso y no entregó resultados.
- **Pagos por persona en medios:** la versión final permite elegir contrato por integrante (tarifa fija o fijo + %); en teatro, libros, música y videojuegos V37 solo tiene contrato para todo el equipo.
- **Complexión:** el modelo de talentos no tenía ese dato; se asigna de forma determinista por hash (`ART.selTalento.complexion`). Si se quiere real, guardarla en el talento (`t.cx`) al crearlo.
- **Pulitzer / Editorial Book Award:** el documento define 17 categorías; se implementaron 5.
- **Inglés:** se añadieron 147 frases para lo nuevo; las notas largas pueden quedar mezcladas.
- **Guardado:** crece a ~16 MB de JSON hacia 2100 (sobre todo las obras de rivales); sin errores, pero es lo primero a vigilar en celulares modestos.
- **Pandemia 2020–2022:** el mercado de esos años es real; estrenar mucho ahí da pérdidas (el bot lo hace y sufre).
- **Año máximo de inicio:** 2250 (`ART.juego.ANIO_MAX`).

## 7. Memorias de la IA de apoyo
No hay archivos de memoria persistente en este entorno; estas son las notas de trabajo y decisiones que guiaron la rama.
- **Pedido del autor (OneZero):** mejorar la Definitiva sin quitar funciones ni mecánicas, basándose en el documento Word y en la final-1; 6 sesiones; ahorrar tokens: un solo bot y como mucho un subagente, sin capturas salvo para verificación propia.
- **Preferencias del autor:** español; quiere mecánicas, no textos literales del documento («no los agregues literalmente: hazlos realistas»); rechaza todo lo que genere despegues de dinero; quiere su avatar en cualquier rubro; quiere el selector de talento detallado de la final-1; no quiere rechazos de talentos por clasificación.
- **Convenciones técnicas:** editar `INDUSTRY_ART_v37.html` con reemplazos exactos (old/new que aparezcan una sola vez); verificar sintaxis extrayendo el `<script>` y `node --check`; nada de `?.`, `??` ni spread en objetos.
- **Decisiones de diseño:** multiplicadores del documento = intensidad; dividendos para frenar el crecimiento exponencial; crítica centrada ~63–68; público sin desplazar su centro (la taquilla está calibrada con público ~72); fama que depende de la calidad y no del volumen de estrenos.
- **Errores encontrados y lecciones:** desplazar el centro del público hundía la taquilla (se revirtió); la regla de dividendos con el presupuesto típico de cine congelaba la era previa a 1895 (se usa también el gasto anual); dimensiones de juego nuevas sin icono mostraban «undefined»; `exclusivoDe(null)` rompía el equipo cuando un talento desaparecía.
