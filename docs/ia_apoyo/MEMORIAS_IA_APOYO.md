# Memorias de la IA de apoyo (V41 y V42)

Esta IA no tenía archivos de memoria guardados: su memoria era la conversación con el usuario. Aquí queda escrito lo que aprendió en ella, para que la IA central lo use. No incluye contraseñas ni datos privados.

## Sobre el usuario y cómo quiere que se trabaje
- Escribe en español y prueba el juego en su celular Android. Reporta los problemas con capturas de pantalla, a veces varias seguidas mientras la IA trabaja.
- **Quiere cambios puntuales y sin pérdidas:** se molesta mucho cuando desaparece algo que ya existía («Dejaste perdido el Tipo de ficción»). Antes de mover o rehacer una parte, hay que comprobar que todo lo anterior sigue ahí.
- **No acepta adaptaciones que no son reales.** Cuando pide «universal» o «en todos los tipos de obra», quiere decir de verdad en todos: cine, TV, música, videojuegos, teatro y libros, en el modo detallado y en el rápido.
- Pide ahorrar recursos («Economiza en uso»): nada de capturas salvo que hagan falta, ni flujos de muchos agentes si no los pide.
- Al terminar cada ronda espera el **HTML y el APK firmado** (versión de pago, sin anuncios).
- **Sigue su documento de reglas al pie de la letra:** duraciones por medio, clasificaciones por edad con sus porcentajes, presupuestos por época, cargos y deslizadores. Si algo «está en el documento», hay que hacerlo como dice el documento.
- **Ideas suyas que se repiten:**
  - el teatro es como el cine sin lo técnico, y la televisión es como el cine con extras (episodios, sala de guionistas);
  - todo lo que tiene rango va en deslizador y no en un número escrito;
  - las listas van en orden alfabético;
  - «Varios idiomas» y «Según la nacionalidad del talento» deben estar en cualquier lista de idiomas, más hasta 3 idiomas elegidos a mano;
  - en Realidad no puede quedar nada de ficción;
  - «¿Realidad o ficción?» es la segunda decisión, después del título;
  - el título va primero en todas las obras;
  - el marketing y el lanzamiento van al terminar la producción; mientras se crea la obra, solo cabe el anuncio de la producción;
  - hasta 3 tipos, 3 géneros y 5 públicos en todas las obras;
  - las plataformas no tienen límite, pero cada una cuesta más;
  - los diseños deben ser compactos y proporcionados, porque los grandes le resultan engorrosos.

## Reglas técnicas del proyecto
- El juego es un solo archivo HTML (hoy `INDUSTRY_ART_v42.html`) en JavaScript **ES2017**: sin `?.`, `??`, spread en objetos, `flat` ni `replaceAll`.
- El azar de la simulación sale de `N.azar` y `N.probabilidad`; los minijuegos de la interfaz usan azar criptográfico.
- El estado de la partida (`ART.n.S`) guarda solo datos. Las funciones nuevas que se guardan deben ser opcionales y tener migración.
- **Textos en inglés:** una línea `Object.assign(ART.INGLES_FORZAR, {...});` antes de `ART.INGLES_EXTRA = {`.
- **Commits:** mensaje en español y estas dos líneas al final:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_013EXBqZtjdtqhQgTBhiiPXr
  ```
- No escribir identificadores de modelo en los archivos. Subir a la rama `ccr-d5380f37-im4wcl` y no abrir PR salvo que el usuario lo pida.
- **Para editar el archivo grande:** scripts de Python que reemplazan textos exactos y únicos, y que abortan sin escribir si un texto no aparece exactamente una vez. Después, la revisión de sintaxis con `node --check` sobre el `<script>` extraído.
- **APK de pago:** `app/config.json` con `modo 'pago'` y `anuncioAlAbrir false`, solo mientras se prepara; después `tools/preparar_app.py`, `npx cap sync android` y `gradle assembleRelease` con las variables `KEYSTORE_*`. La clave vieja se perdió (ver el informe, sección 3).

## Lo que funcionó bien
- Mapear antes de tocar: leer por rangos de líneas y buscar por nombre de función, nunca leer el archivo entero.
- Probar cada pedido en Chromium a tamaño de celular (390×844), con las acciones del juego (`ART.ui.acciones.*`) y buscando `ART.verificador.MALO`.
- Correr la prueba de humo (verificador y bot) antes de cada commit.
- Entregar después de cada ronda: commit, push, APK firmado y un mensaje corto en español con lo hecho y lo que queda.

## Lo que salió mal y conviene evitar
- Unir dos asistentes con adaptadores dejó campos fuera (por ejemplo, el Tipo de ficción solo aparecía dentro del bloque de subarcos). Cada vez que se mueve un bloque, hay que revisar los dos modos y todos los medios.
- Los porcentajes inventados para mezclas, plataformas o bandas sonoras deben quedar a la vista del usuario para que los confirme.
- Los archivos de entrega y las pruebas vivían en un directorio temporal y se perdieron al cambiar de contenedor. Lo que haya que conservar va al repositorio o a un lugar durable.
