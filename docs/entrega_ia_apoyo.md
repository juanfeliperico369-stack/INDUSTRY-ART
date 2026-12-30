# Entrega de la IA de apoyo (sesión de auditoría v37 → INDUSTRY ART 5.0)

Este documento es para la IA central del proyecto. Reúne lo que hizo esta IA de apoyo, lo que quedó sin terminar o sin verificar, y sus notas de trabajo («memorias»). Todo está en la rama `ccr-3c707894-wkxf1j`. No hay cambios sin subir.

El trabajo se detuvo a pedido del usuario, que quiere estabilizar el proyecto. No se dejó nada a medias en el código: cada commit pasó la revisión de sintaxis y las pruebas que se indican abajo.

## 1. Commits de esta sesión (en orden)

| Commit | Contenido |
|---|---|
| `5ab68df` | Las 4 auditorías de la v37: el Word de la idea, la versión «Final», errores y seguridad para tiendas, y residuos de IA (`docs/auditoria_v37.md`). También corrige la migración de partidas guardadas en la v37 y agrega el giro argumental opcional. |
| `8a70889` | INDUSTRY ART 5.0: todas las correcciones de la auditoría, needle drops, géneros de fiestas, 17 infraestructuras, más premios, privacidad, anuncios y apps listas para tiendas. El HTML se renombró a `INDUSTRY_ART.html`, sin «v37». |
| `c565813` | Franquicias, primera versión: hasta 3 crossovers y un gran crossover, la línea por fecha de estreno y la cronología del canon editable con ramas. |
| `936fed7` | Franquicias rehechas como en la «Final»: canon visual ramificado, indicadores (KPI), personajes con licencias y obras propias, modal de continuación con cálculo de hype y derivados en otros medios. |
| (este commit) | Este documento y la prueba `pruebas/auditoria_v37/franq2.js`. |

El informe completo de las auditorías y del estado final está en `docs/auditoria_v37.md`. Sus secciones «Estado final» y «Franquicias» son la referencia de lo que quedó hecho.

## 2. Qué se agregó o cambió en `INDUSTRY_ART.html` (versión 5.0)

- **Guardado:** `ART.VERSION_GUARDADO = 40`. Se corrigió un error de la migración 39, que fallaba con «D is not defined»; ahora usa `ART.datos.oficio(k)`. Las partidas de la v20 y la v36 cargan y se pueden seguir jugando sin errores.
- **Giro argumental:** es opcional y está en las 6 clases de obra. Hay 32 tipos en `GIROS`, y su efecto se calcula en `bonoGiro`.
- **Needle drops:** son opcionales y están en las 6 clases de obra. Hay 10 tipos en `NEEDLE_DROPS`; cada uno tiene un texto (`ctx`) que cambia según el medio. Su efecto se calcula en `bonoNeedle`, y la interfaz está en `crNd` y en `mdHist`.
- **Géneros de fiestas:** Halloween, Navidad, Pascua y Festival, con las familias SM/HM/FJ y JF/LZ/MF/XF. Su bono de temporada está en `GENERO_FIESTA` / `bonoFiesta`, y también aplica a las ventas de los demás medios.
- **Anuncios:** se muestra uno por sesión, en la primera pausa natural (`primeraPausaMin` = 3).
- **Privacidad y controles:**
  - modal de privacidad;
  - confirmación antes de las acciones destructivas;
  - atajos de teclado;
  - botón «atrás» de Android, programado en una función que se ejecuta sola antes del bloque `convertir`.
- **Herramientas de desarrollo:** solo aparecen con `?dev` en la URL (`MODO_DEV`).
- **Partidas:** se puede borrar una ranura y poner nombre a la partida. Las estadísticas suman todos los medios.
- **Más contenido:** 17 infraestructuras, más categorías de premios, 4 precios mundiales en el editor y una «Guía de la partida».
- **Inglés:** 401 claves nuevas en `Object.assign(ART.INGLES_FORZAR, {...})`.
- **Franquicias (`ART.franquicias` y la interfaz en `ART.teleUI`):**
  - *Datos de la franquicia:*
    - `f.o` guarda los ids de sus obras.
    - `f.cont` guarda las ramas como `{id, nom, tipo, padre, de}`.
    - `f.xo` guarda los crossovers, con un máximo de 3 (`MAX_CROSSOVER`), y `f.xh` su historial.
  - *Datos de cada obra:*
    - `o.cnt` es la rama donde está (-1 si está fuera del canon) y `o.ord` su orden en el canon.
    - Las obras conjuntas llevan `o.frx` / `o.fr2`.
  - *Obras de otros medios:* las de música, videojuegos, teatro y libros viven en `S.med.p` y se buscan con `F.obraDe` (comparten la secuencia de ids). `F.esMedio(o)` dice si una obra es de otro medio.
  - *Reglas:*
    - `CAMINO_K` es el multiplicador de hype de cada camino: secuela 1, precuela .85, spin-off .6, paralela .7, remake .8, soft reboot .75, reboot .5, crossover 1.2.
    - `CAMINO_CRIT` es el ajuste a la crítica: secuela -1, spin-off +1, paralela +1, remake -2.
    - `etiquetaBase` aplica la regla de los 10 años del Word. Una etiqueta buena da +6 si la obra tiene menos de 10 años, y -4 si es más vieja. Una etiqueta mala da +5 si tiene 10 años o más, y -8 si es más reciente.
  - *Cálculo del hype:*
    - `estimar(baseId, camId, opc)` calcula el hype y devuelve el texto desglosado que muestra el modal.
    - `bonoDeseo` usa ese cálculo: total × 0,5, limitado entre -15 y 12, más 1,5 si hay mente maestra.
    - `bonoCritica` se suma a la calidad base en cine y a `arteBono` en los demás medios.
  - *Fatiga:* baja a la mitad fuera del canon y a ×0,6 en los derivados de otro medio.
  - *Funciones para crear obras:*
    - `continuar` y `continuarMedio` crean una continuación; `continuarCruce` crea una obra conjunta.
    - `alMedioLanzado` sube la popularidad de la franquicia y de sus personajes cuando sale una obra de otro medio.
    - También: `titulo`, `persObras`, `canon`, `moverEnCanon`, `sumables`, `sumar`, `cntDe`, `ordDe` y `socios`.
  - *Ficha de la franquicia (`fichaFranquicia`):*
    - cabecera con los KPI;
    - canon visual (`#frCanon`) con nodos `.fr-nodo` y conectores SVG;
    - panel de la obra seleccionada;
    - fila por fecha de estreno;
    - taquilla por obra;
    - personajes con chips de licencia y el botón «Obra propia»;
    - crossovers, sumar obras sueltas y venta.
  - *Modal de continuación (`modalContinuar`):* caminos, formato, personaje, socios, dentro o fuera del canon, título y «Continuar al asistente». Sus acciones son `tvSel`, `tvCam`, `tvMed`, `tvPersK`, `tvSoc`, `tvNc`, `tvLlamar`, `tvLicChip`, `tvLicModo`, `tvPersObra` y `tvRenFr`. Para redibujar la ficha sin perder la posición de desplazamiento se usa `reabrirFr`.
  - *Conexión con los demás medios:*
    - `mediosUI.nuevo(med, {tit, franq})` recibe los datos de la franquicia;
    - `iniciar` llama a `franquicias.alCrear`;
    - `lanzar` llama a `franquicias.alMedioLanzado`.

## 3. Archivos fuera del HTML

- `docs/auditoria_v37.md` es el informe de las 4 auditorías, con el estado final y las franquicias.
- `docs/privacidad.html` es la política de privacidad, y `docs/tienda.md` y `docs/tienda/` son los textos para las tiendas.
- Las guías de publicación son `docs/publicar_google_play.md`, `docs/publicar_app_store.md` y `docs/publicar_pc.md`.
- `app/` contiene Capacitor 8 (Android/iOS, versión 5.0.0, con `@capacitor/app`) y Electron (`app/escritorio`, objetivos appx y dir, con un manejador de permisos).
- `tools/preparar_app.py` copia `INDUSTRY_ART.html` a las apps.
- `.github/workflows/` tiene android, ios, web y escritorio.
- Las pruebas son `pruebas/auditoria_v37/*.js`. Se corren con Playwright. Los scripts de Python que se usaron para parchear quedaron en la carpeta temporal de la sesión, que ya no existe.

## 4. Cómo verificar

1. **Sintaxis:** extrae los `<script>` del HTML a un archivo `.js` y corre `node --check` sobre él.
2. **Pruebas:** usan Playwright con `NODE_PATH` apuntando a los `node_modules` globales.
   - `node pruebas/auditoria_v37/franq2.js $PWD/INDUSTRY_ART.html [carpeta_capturas]` prueba las franquicias. En la última corrida todos los `res` dieron `true`, verif `[]` y errs `[]`, con 28 nodos.
   - `node pruebas/auditoria_v37/final_test.js $PWD/INDUSTRY_ART.html` prueba la guía, los needle drops, las tarifas, el nombre de la partida, el borrado de ranuras, las confirmaciones, la privacidad y las estadísticas. Dio verif `[]` y errs `[]`.
   - `node pruebas/auditoria_v37/migra.js <carpeta con v37.html> <repo>` prueba la migración. El segundo argumento debe ser la carpeta que tiene `INDUSTRY_ART_v20.html` e `INDUSTRY_ART_v36.html`, y en la primera va una copia de `INDUSTRY_ART.html` con el nombre `v37.html`. Las partidas de la v36 en 1990 y 1900, y de la v20 en 1950, migraron a la v40 sin errores.
3. **Verificador interno:** `ART.verificador.correr({anios:[2000], vistas:80, clics:250, semanas:52})` debe dar `errores: []`.

## 5. Lo que quedó sin terminar o sin verificar (para la IA central)

- **Inglés de la interfaz nueva de franquicias:** no se revisó si los textos de la ficha y del modal de continuación (escritos después de las 401 claves) tienen traducción. Hay que correr la herramienta de faltantes (`tools/ingles.py` o `pruebas/auditoria_v37/faltan_en.js`) y completar las claves.
- **Pantalla ancha:** el canon visual se revisó solo en móvil, a 412 px. Falta mirarlo en escritorio y tableta, y con franquicias de más de 30 obras.
- **Etiquetas del canon:** los nombres de rama largos se cortan en el borde derecho, porque el contenedor se desplaza en horizontal. Funciona, pero se podría acortar el nombre o poner un `title`.
- **Persistencia:** no se probó guardar y cargar una partida con ramas y obras de otros medios en la franquicia. Sí se probó la migración desde v20/v36 y el verificador.
- **Equilibrio económico:** los multiplicadores de §2 y las licencias (canon o no canon, que paga +35 % pero cansa la franquicia) se probaron con un bot, no con una partida larga a mano.
- **Apps:** Android, iOS, Electron y Microsoft Store no se compilaron ni firmaron en esta sesión. Faltan las cuentas de tienda del usuario, los certificados y los iconos finales. Steam y Epic requieren sus SDK y cuentas; esto está documentado en `docs/publicar_pc.md`.
- **Versiones viejas:** `INDUSTRY_ART_v16.html` … `INDUSTRY_ART_v36.html` siguen en la raíz del repo. Se usan en la prueba de migración. Decidir si se mueven a una carpeta `historico/`.

## 6. Memorias de trabajo (decisiones, reglas y trampas conocidas)

**Preferencias del usuario**
- Escribe en español y quiere respuestas cortas, sin chats de progreso ni capturas; las capturas son solo para revisión interna.
- Pide no quitar funciones, solo complementarlas, y dejar el juego jugable y profesional.
- La versión «INDUSTRY ART Final» es su referencia de diseño, sobre todo en franquicias. Rechazó un diseño por módulos o listas («espantoso»); quiere el espacio visual ramificado como en la Final.
- Pide gastar pocos tokens y usar un solo bot y un solo subagente.
- Ahora quiere estabilizar el proyecto con la IA central y cerrar las IA de apoyo.

**Reglas del código**
- El juego es un solo archivo HTML y todo cuelga del espacio de nombres `ART`.
- Solo se usa sintaxis ES2017: nada de `?.` ni `??`.
- Los textos son en español, con un comentario breve solo donde hace falta; no se dejan TODO ni notas abiertas.
- Los géneros de los demás medios pueden venir como texto, no como lista. Por eso se usa `[].concat(o.gens || o.gen)`.
- Las obras de otros medios no tienen escala (`esc`). La continuación filtra los géneros con `D.familiaDe`.

**Trampas conocidas**
- `ART.negocio.capacidad` limita los proyectos en curso. Las pruebas la reemplazan para poder crear muchas continuaciones.
- El número de una secuela cuenta solo las obras de su misma rama (`tituloPara`).
- El nombre de una rama nueva no repite el año si el título ya termina en «(AAAA)» (`alCrear`).
- En los parches, cada reemplazo debe calzar exactamente una vez. Hay que comprobarlo con un `count` antes de reemplazar.
- No usar `pkill -f` con un patrón que también calce con el propio comando, porque mata su propio shell.

**Diseño de franquicias**
- La lógica está en `ART.franquicias` y la interfaz en `ART.teleUI`.
- El estado de la interfaz vive en `st`, con `fr`, `frSel`, `cont`, `licCanon` y `xo`.
- La obra propia de un personaje es un spin-off con `persK`: dentro del canon abre su rama, y fuera va a `cnt = -1`.
- Al separar un crossover, las obras conjuntas quedan en ambas franquicias.
