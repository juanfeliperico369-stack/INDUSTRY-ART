# Informe de la IA de apoyo · V41 y V42 (INDUSTRY ART 1.0)

Este archivo es para la IA central del proyecto. Resume todo lo que hizo esta IA de apoyo, cómo verificarlo y qué falta o hay que revisar. La IA de apoyo deja de trabajar aquí: no quedan tareas a medias en el código.

- **Rama:** `ccr-d5380f37-im4wcl` (no se abrió PR).
- **Último commit de esta IA:** `88359fd` «Realidad o ficción como segunda decisión, tras el título, en todas las obras».
- **Archivo del juego final:** `INDUSTRY_ART_v42.html` (`ART.VERSION = '1.0'`, `ART.VERSION_GUARDADO = 42`, con migración desde la 40 y la 41).
- **Bitácoras:** `bitacora_v41.md` y `bitacora_v42.md`. La de la V42 explica cada cambio en palabras simples, por sistema; este informe no la repite entera.
- **Mis memorias de trabajo:** `docs/ia_apoyo/MEMORIAS_IA_APOYO.md`.

## 1. Qué hizo esta IA, en orden

### V41 · Edición Definitiva (commits `db4ad70` a `c329118`)
Base: la V40 que subió el usuario. Agregó 12 retos con medallas, 92 logros y el Salón de la Fama (después pasó a ser una sección). También el resumen anual, atajos de teclado, el reproductor de música por época, la cronología de franquicias, la biblioteca de clásicos con fichas y la migración 40→41. Corrigió lo que encontró la auditoría.

### V42 (commits `1c9f34d` a `88359fd`, unos 60)
Copia de la V41 con guardado 42. Lista de commits: `git log --oneline c329118..88359fd`. Bloques grandes:

1. **Avatar y talento:**
   - el avatar tiene país, estudios, oficio, sombrero y color de camisa;
   - nueva capacidad Audacia;
   - cualquiera puede trabajar en cualquier rubro (con experiencia y costo), y la misma persona en varios rubros (10 % de energía por rubro);
   - filtros de edad y de sexo, y «Otro mejor» sin repetir talento;
   - la habilidad en otro medio sale del oficio que encaja con ese medio.
2. **Historia y contenido:**
   - 45 hitos del arte, 36 artistas, 59 hechos del mundo con consecuencias, 325 obras de material detallado y obras de dominio público y de culto;
   - nombres por cultura, menores en las obras (nunca en las eróticas) y censura regional.
3. **Economía y negocio:**
   - casino con probabilidades visibles;
   - jingles con límite, y el presupuesto pesa en la taquilla;
   - monopolio total posible: la ley antimonopolio pasa a ser una multa, con la meta «El monopolio total»;
   - un rival puede ser tu distribuidor exclusivo;
   - encargo automático y encargo detallado;
   - inversiones por porcentaje (1 a 100 % de la caja libre) y venta del 25 %, la mitad o todo.
4. **Producción:**
   - las megaproducciones dejan terreno, sets e infraestructura que abaratan las siguientes;
   - rodaje con todos los terrenos, terreno inventado o set, todo el mundo, varios idiomas e idiomas según la nacionalidad del reparto.
5. **Piratería:** minijuego «Caza piratas» y la opción de provocar piratería contra rivales (minijuego y dilemas).
6. **Creador de obras** (lo que más pidió el usuario; ver la sección 3):
   - un solo marco de pasos y un solo modo rápido para cine, TV, música, videojuegos, teatro y libros; el título va primero;
   - «¿Realidad o ficción?» es la segunda decisión, con su tipo de ficción o su tipo de relato real;
   - el modo Realidad es estricto (sección 3);
   - hasta 3 tipos y hasta 5 públicos en todas las obras; tema «Moda»;
   - época con deslizador en todos los medios;
   - idiomas: «Varios idiomas» y «Según la nacionalidad del talento», en orden alfabético y con hasta 3 elegidos a mano;
   - traducciones en una lista (hasta 10 o «Todos»).
   - Por medio:
     - **Música:** canciones con «ft.», duración por canción y total, y Tipo de ficción.
     - **Videojuegos:** 2 formatos y 2 modos de juego, plataformas sin límite, crear y mejorar el motor desde el creador, y banda sonora con 7 paquetes.
     - **Teatro:** 5 opciones de música, y deslizadores de temporada y ensayo.
     - **Duración ligada al tamaño** en videojuegos, teatro y libros, con las clases del documento.
     - **Complejidad y ritmo** en teatro, libros y videojuegos.
     - **Televisión:** la serie se configura dentro del creador, con deslizadores de episodios, minutos y sala de guionistas.
7. **Lanzamiento:**
   - la obra queda «lista» al terminar la producción, y después vienen el marketing y el lanzamiento (dos pasos);
   - mientras se crea, solo existe el anuncio de la producción;
   - Obras › Proyectos muestra las etapas, de ideado a terminadas, y Películas tiene su propia pestaña;
   - bandas y solistas firmados tienen perfil.
8. **Clasificaciones por edad según el documento:** escala por grupos con lo que rinde cada una:

   | Clasificación | Rinde |
   |---|---|
   | G | 60 % |
   | PG | 70 % |
   | PG-13 | 100 % |
   | 16 | 90 % |
   | NC-17 | 80 % |
   | 18 | 50 % |
   | R | 40 % |
   | X | 30 % |
   | N | 50 % |

   Antes de 1968 se llama «Edad recomendada (orientativa)».
9. **Interfaz:**
   - alertas compactas: 1,8 s, se agrupan como «×3» y caben 2 a la vez;
   - barra de tiempo compacta: «+1 sem», «+1 mes», «Evento», «Auto», el deslizador de semanas y «▶ N sem»;
   - arreglos de espaciado en Encargos, Inversiones, el anuncio, las casillas largas y las tarjetas sueltas;
   - las portadas de los medios ahora dibujan la imagen elegida (19 motivos);
   - el premio a la trayectoria solo llega con carrera larga, y los eventos de vida salen menos y no se repiten.
10. **Derechos y anuncios:**
    - las obras reales con derechos son solo referencia histórica, salvo las que agregue el Editor;
    - hay anuncios en la web y en la versión gratis, no en la de pago ni en PC;
    - 61 enlaces (`docs/enlaces.md`, `docs/privacidad.html`).

## 2. Mapa del código (para orientarse en `INDUSTRY_ART_v42.html`)

Es un solo `<script>` en ES2017 (sin `?.`, `??`, spread en objetos, `flat` ni `replaceAll`), con el espacio de nombres `ART.*`. Los números de línea cambian, así que busca por nombre.

| Módulo | Qué hace |
|---|---|
| `ART.creador` | Marco único del creador. Tiene `PASOS`, `RAPIDO` (1 Título, 2 Realidad o ficción, 3 Tipo de obra…) y `ficha(ad)`, que dibuja el modo detallado o el rápido a partir de un adaptador `ad`. |
| `ART.creacion` | Creador de cine y TV (borrador de `ART.obras`). Tiene `adaptadorCine(modo)`, `SECCIONES`, `bloqueNatCine`, `bloqueFiccion` (compartido, también exportado) y `escalaClas`. Las acciones empiezan por `cr…`. |
| `ART.mediosUI` | Creador de música, videojuegos, teatro y libros (borrador de `ART.medios`). Tiene `adaptadorMd(b, modo)` con los mapas `PASO` y `RAP`, `bloqueNatMd`, `bloqueTraduccion`, `bloqueMotorObra`, `bloqueDuracionMus` y `selTamano`. Las acciones empiezan por `md…`. |
| `ART.medios` (`Md`) | Motor de los medios. Agregados: `limitesMin`, `segCancion`, `minutosMusica`, `ajustarMinutos`, `duracionK`, `DUR_MED`, `durDe`, `aplicarDur`, `durK`, `BSO`, `bsoDe`, `modoJ` (2 modos), `gustoDim2` (2 formatos), `mejorarMotor`, `costoMejora` y `faltanMotor`. |
| `ART.taxonomia` | Datos de ideas. Agregados para el modo Realidad: `soloFiccion`, `esFiccionEn`, `filtrarReal`, `epocaReal`, `lugaresPara`, `RELATOS_REALES`, `depurarReal`, `idiomasAZ`, y `epocasDisponibles(anio, b)` filtra en Realidad. |
| `ART.datos` | `clasificaciones`, ahora con `ingreso` y `grupo`, y `factorClas(cl, g)`, que usan la taquilla del cine (`accesoClasificacion`) y `Md.accesoMd`. |
| `ART.talentos` | `perfilExtra(t).medios`: la habilidad por medio sale del oficio. |
| `ART.teleUI` | `bannerCrear`, ahora solo con la línea de franquicia, y `bloqueSerie` (la serie dentro del paso Forma). |
| `ART.carrera` | `trayectoria()`; eventos de vida con `si` y `espera`, guardados en `S.vidaVista`. |
| `ART.eventos` | El requisito `trayectoria` (premio a la trayectoria del estudio). |
| `ART.ui` | `aviso` (alertas nuevas), la barra (`ritmo-rapido`), `semanasElegidas` y la acción `avRapido`. |

Los textos nuevos llevan su inglés en líneas `Object.assign(ART.INGLES_FORZAR, {...});` insertadas antes de `ART.INGLES_EXTRA = {`.

## 3. Lo que la IA central debe revisar o completar

Estado honesto. Ordenado de más a menos importante.

1. **La clave de firma del APK se perdió.**
   - El APK se firmaba con un keystore creado dentro del contenedor de esta IA: `/root/ia-key.jks`, alias `industryart`.
   - Ese contenedor ya no existe y la clave nunca se subió al repositorio.
   - Consecuencia: un APK nuevo firmado con otra clave no se instala encima del que el usuario ya tiene; hay que desinstalar primero.
   - Lo mismo vale para Google Play si se llegó a subir algo con esa clave, aunque no consta que se subiera.
   - Hay que crear una clave definitiva y guardarla fuera del contenedor, como secreto del entorno o en las recetas de la nube. El `app/android/app/build.gradle` ya lee `KEYSTORE_FILE`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` y `KEY_PASSWORD`.
2. **El último APK entregado no está en el repositorio.**
   - El HTML sí está: `INDUSTRY_ART_v42.html`.
   - Para rehacer el APK de pago:
     1. pon `modo: 'pago'` y `anuncioAlAbrir: false` en `app/config.json`, solo para compilar;
     2. corre `python3 tools/preparar_app.py`;
     3. devuelve `app/config.json` a como estaba;
     4. corre `npx cap sync android` dentro de `app`;
     5. compila con `gradle assembleRelease` en `app/android`, con las variables del keystore;
     6. verifica con `apksigner verify`.
   - El SDK de Android y Gradle se instalaron a mano en el contenedor viejo; hay que instalarlos de nuevo.
3. **El creador «universal» es un solo marco, no una reescritura total.**
   - `ART.creador.ficha` da los mismos pasos, el mismo modo rápido y el mismo orden a todas las obras.
   - Pero el contenido de cada paso todavía sale de dos bases de código: `ART.creacion` para cine y TV, `ART.mediosUI` para los demás medios, unidas por `adaptadorCine` y `adaptadorMd`.
   - El usuario pidió varias veces una reescritura completa en un solo código; queda pendiente.
   - Antes de hacerla, hay que mapear todo lo que hacen los dos asistentes para no perder funciones. El usuario se enojó cuando se perdió el «Tipo de ficción».
4. **Porcentajes que puso esta IA sin estar en el documento.** Revisar el balance:

   | Qué | Valor |
   |---|---|
   | Cada tipo de más (medios) | +4 % de costo y +2 % de alcance |
   | Plataforma de más | +6 % de costo |
   | Banda sonora: paquetes | de −3 % a +10 % de costo y de −1 a +5 de calidad |
   | Banda sonora como álbum | +3 % de alcance y +1 % de costo |
   | Mezcla de formatos | +8 % de costo y +5 % de gusto |
   | Mezcla de modos de juego | fórmula en `Md.modoJ` |
   | Traducción por idioma (videojuegos) | +2 % de costo |
   | Traducción por idioma (libros) | +8 % de costo |
   | «Todos los idiomas» | cuenta como 14 idiomas |
   | Duración (`durK`) | entre ×0,45 y ×2,4 del costo |
   | Premio a la trayectoria | 10 obras terminadas y 15 años desde el primer estreno |

5. **Balance tras las clasificaciones del documento.** G, PG y las obras de adultos ahora rinden menos. La prueba del bot no dio errores, pero conviene medir los ingresos por clasificación.
6. **El modo Realidad filtra por expresión regular** (`RE_SOLO_FICCION` en `ART.taxonomia`).
   - Puede tener falsos positivos y negativos.
   - Decisiones tomadas:
     - «Mitología» y «Folklore» se permiten (documental posible), y el folclor musical también;
     - «Leyendas», «Futurismo», «Utopía» y «Sobrenatural» se bloquean;
     - el «Espacio» como lugar se permite (misiones reales).
   - El motor no usa `b.rel` (tipo de relato real): es solo descriptivo.
   - `b.tipos`, los tipos extra, solo cambian el costo y el alcance; el motor sigue usando `b.tipo`, que es el primero.
7. **Pendientes que salieron del mapeo y no se tocaron:**
   - `crEncargar` y `ART.imperio.encargarDetallado` no pasan por `puedeIniciar` ni por `ideas.validar`, así que tampoco por la regla de Realidad, y no cobran la financiación.
   - En el modo rápido de cine faltan algunos campos del detallado: efectos, IA, pulido, el paso de rodaje completo, el reparto del presupuesto y el diseñador del póster.
   - El modal de contratación muestra dos filtros de edad a la vez (el propio y el de `ART.selTalento`).
   - En los medios, el botón «Otro» del título siempre genera un título de drama.
   - Un libro de franquicia elegido en el formulario no llama a `franquicias.alCrear`.
   - Hay código muerto en `ART.creacion`: `crIA`, `crNivM`, `crIrPaso`, `crPaso`, `crIr`, `crTodo`, `crSeccion` y `bloqueEquipo` con `conReparto`. En `ART.mediosUI` sobran `largoTab`, `mdGen` y `mdNuevo`.
8. **El documento de reglas del usuario no está en el repositorio.**
   - Esta IA siguió un texto que subió el usuario: duraciones por medio, clasificaciones, presupuestos y cargos.
   - Lo más parecido en el repositorio está en `docs/INDUSTRY_ART_Especificacion_v2.md`, `docs/datos_v2.txt` y `docs/plan_maestro.txt`.
   - Vale la pena pedirle al usuario ese documento y guardarlo en `docs/`.

## 4. Cómo se verificó cada cambio

Las pruebas se hacían en Chromium con Playwright. Los scripts estaban en un directorio temporal que se perdió con el contenedor; no están en el repositorio. Para rehacerlas:

1. **Sintaxis:**
   - extraer el `<script>` principal y pasarlo por `node --check`;
   - buscar con grep sintaxis no ES2017 en las líneas nuevas: `?.`, `??`, `.flat(`, `replaceAll`, `{...`.
2. **Prueba de humo:**
   - corre en 390×844, 844×390 y 1366×768;
   - `ART.verificador.correr()` en 3 épocas, con partida y sin ella: siempre dio 0 errores;
   - `ART.pruebas.jugar` (el bot) con 3 estrategias de 1900 a 2000: sin errores;
   - migración desde la V40 y la V41.
3. **Pruebas dirigidas:**
   - crear una partida con `ART.juego.nuevaPartida({ semilla, anio: 2026, … })`;
   - abrir el creador con `ART.creacion.abrirCon(borrador)` o `ART.mediosUI.nuevo(medio, { ia: true })`;
   - recorrer las pestañas (`.cr-tab`) y llamar acciones con `ART.ui.acciones.<acción>(valor)`;
   - comprobar que no aparece `ART.verificador.MALO` (NaN o undefined) y que la página no se desborda a lo ancho.
4. **Selectores útiles:**
   - el creador está en `#ficha`, las pestañas en `.cr-tab` y el panel en `.cr-panel`;
   - las tarjetas del modo rápido aparecen en el texto como «1 · Título»;
   - los modales usan `#modal`.

## 5. Para el usuario

El usuario prueba en el celular y manda capturas. Prefiere cambios puntuales, sin perder funciones que ya existían, con la lógica del documento y explicados en palabras simples.
