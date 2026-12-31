const PROYECTOS = [
  {
    "titulo": "Blasphemous PC",
    "id": "blasphemous-pc",
    "tienda": "https://store.steampowered.com/app/774361/Blasphemous/?l=spanish",
    "nombreTienda": "Steam",
    "gog": "https://www.gog.com/en/game/blasphemous",
    "origen": "PC",
    "tipo": "port",
    "motor": "Unity",
    "estado": "Disponible",
    "color": "pink",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "fecha": "2026-12-31",
    "lanzamiento": true,
    "portadaPrimero": true,
    "imagen": "assets/blasphemous-oficial.webp",
    "creditoImagen": "Carátula oficial · The Game Kitchen · Team17",
    "resumen": "Port confirmado · Vulkan",
    "descripcion": "Encarna al Penitente y recorre Cvstodia en la primera entrega de Blasphemous. Esta adaptación de Dani utiliza los datos de Windows y guarda las partidas por separado de la edición de Android.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el ZIP. Conserva juntos Blasphemous PC.sh y la carpeta blasphemouspc. Reserva 4 GB adicionales.",
          "Copia Blasphemous_Data de Windows (Unity 2017.4.40f1 Mono) en blasphemouspc/gamedata/. Conserva el original fuera de esa carpeta. El preparador retira de la copia los archivos usados y verificados.",
          "En Windows x64 ejecuta Preparar en Windows.cmd y copia el lanzador y la carpeta a ports/. También puedes preparar directamente desde Ports en consola AArch64 con FFmpeg."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Muévete con la cruceta o el stick izquierdo. R2 esquiva en el suelo y R1 bloquea.",
          "R3 alterna el contador de FPS. Si falta, usa L3 o SELECT + R1 si ningún stick es pulsable.",
          "Guarda en un altar antes de salir con SELECT + START. Al actualizar conserva blasphemouspc/saves/."
        ]
      }
    ],
    "nota": "Requiere Vulkan ARMhf con ASTC y soporte KMSDRM o Wayland. Comprueba la revisión de Windows en VERSION REQUERIDA.txt.",
    "repositorio": "https://github.com/Riosporteador124/blasphemous-pc-r36s",
    "release": "https://github.com/Riosporteador124/blasphemous-pc-r36s/releases/latest",
    "descarga": "https://github.com/Riosporteador124/blasphemous-pc-r36s/releases/latest/download/BLASPHEMOUS_PC_ADAPTADOR_DANI.zip"
  },
  {
    "titulo": "Unpacking",
    "id": "unpacking",
    "tienda": "https://store.steampowered.com/app/1135690/Unpacking/?l=spanish",
    "nombreTienda": "Steam",
    "estado": "Disponible",
    "tipo": "port",
    "motor": "Unity",
    "origen": "PC",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "fecha": "2026-12-30",
    "lanzamiento": true,
    "portadaPrimero": true,
    "imagen": "assets/juegos/unpacking.webp",
    "creditoImagen": "PortsDani",
    "fuenteImagen": "https://github.com/Riosporteador124/unpacking-r36s",
    "resumen": "Windows x64 · Build 20252641",
    "descripcion": "Abre cajas y decide dónde va cada objeto. A través de ocho mudanzas, los objetos que conservas cuentan la historia de una vida. El port adapta el cursor, el giro y el zoom a los controles físicos de la consola.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Unpacking.sh y la carpeta unpacking en ports/ de tu microSD.",
          "Copia Unpacking_Data completa y MonoBleedingEdge/etc de tu instalación de Windows x64 (build 20252641) en unpacking/gamedata/. Conserva las subcarpetas.",
          "Deja 2 GiB libres adicionales y abre el juego en Ports. También puedes preparar los datos con Preparar en Windows.cmd en Windows x64."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Mueve el cursor con el stick izquierdo o la cruceta. Mantén L1 para moverlo con precisión.",
          "El botón inferior o R1 abre cajas y coloca objetos. El botón derecho gira los objetos compatibles.",
          "L2 y R2 ajustan el zoom. Start abre la pausa. R3 alterna el indicador de FPS."
        ]
      },
      {
        "titulo": "Partidas",
        "puntos": [
          "Conserva toda la carpeta unpacking/saves/ al actualizar. Los álbumes se guardan localmente en saves/albums/."
        ]
      }
    ],
    "fps": {
      "promedio": 38,
      "estimado": true
    },
    "nota": "Rendimiento orientativo en R36S Max con dArkOS4Clone 20261008. Los FPS pueden variar según la escena y el sistema.",
    "repositorio": "https://github.com/Riosporteador124/unpacking-r36s",
    "release": "https://github.com/Riosporteador124/unpacking-r36s/releases/tag/2026-12-30",
    "descarga": "https://github.com/Riosporteador124/unpacking-r36s/releases/download/2026-12-30/UNPACKING_PC_ADAPTADOR_DANI.zip"
  },
  {
    "titulo": "Good Pizza, Great Pizza",
    "id": "good-pizza-great-pizza",
    "estado": "Disponible",
    "tipo": "port",
    "motor": "Cocos2d-x",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "color": "gold",
    "fecha": "2026-12-30",
    "origen": "Android",
    "lanzamiento": true,
    "imagen": "https://www.goodpizzagreatpizza.com/images/gpgp_logo02.png",
    "portadaPrimero": true,
    "fuenteImagen": "https://www.goodpizzagreatpizza.com/",
    "creditoImagen": "TapBlaze",
    "resumen": "R6 · Android ARM64 5.64.2 · Compatibilidad limitada",
    "descripcion": "Buena Pizza, Gran Pizza. Atiende pedidos, reparte los ingredientes y corta cada pizza al gusto del cliente. Los modos normal e infinito guardan el progreso por separado. R6 se preparó con un APK modificado de la compilación 2481. La compatibilidad con el APK oficial sigue pendiente.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Good Pizza, Great Pizza.sh y la carpeta goodpizza en ports/ de la microSD.",
          "Coloca un solo APK compatible de Android ARM64 5.64.2 (2481) en goodpizza/gamedata/. El adaptador comprueba la biblioteca y los recursos. El APK se aporta por separado.",
          "Deja unos 600 MiB adicionales libres. Abre el juego en Ports o usa Preparar en Windows.cmd en Windows x64. Conserva goodpizza/saves/ al actualizar."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Mueve el cursor con el stick izquierdo o la cruceta. Mantén L1 para ganar precisión.",
          "Pulsa el botón inferior o R1 para tocar. Mantén pulsado para arrastrar la pala al horno o marcar el corte desde la rueda hasta el borde de la pizza.",
          "R3 muestra los FPS. Select + Start sale del juego."
        ]
      }
    ],
    "nota": "La guía documenta pruebas del primer pedido en R36S Max con dArkOS4Clone. Los días posteriores y otros sistemas siguen pendientes de prueba.",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/good-pizza-r6",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/good-pizza-r6/GOOD_PIZZA_GREAT_PIZZA_ANDROID_ADAPTADOR_DANI.zip"
  },
  {
    "titulo": "Hokuto no Ken",
    "id": "hokuto-no-ken",
    "estado": "Disponible",
    "tipo": "port",
    "motor": "",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "color": "gold",
    "fecha": "2026-12-29",
    "descripcion": "Shinpan no Sōsōsei Kengō Retsuden es un juego de lucha en 2D de PlayStation 2. El port para Linux ARM64 conserva la imagen 4:3 a 640 × 480. PortsDani registró 59,75 FPS de media en combate en R36S Max.",
    "imagen": "assets/juegos/hokuto-no-ken.jpg",
    "fuenteImagen": "https://www.japanzon.com/en/game/34314-sega-hokuto-no-ken-fist-of-the-north-star-for-playstation-2-4974365831882.html",
    "creditoImagen": "Carátula japonesa de PS2 · JapanZon",
    "origen": "PS2",
    "version": "NTSC-J",
    "lanzamiento": true,
    "fps": {
      "promedio": 59.75,
      "estimado": false
    },
    "resumen": "PS2 Japón · SLPM-66660 · Versión 1.00",
    "nota": "El ZIP de 10,57 MiB requiere tu propia ISO japonesa. Puedes jugar directamente desde la ISO o preparar una copia compacta de 520,23 MiB en Windows.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Hokuto no Ken.sh y la carpeta hokutonoken en ports/.",
          "Coloca una sola ISO SLPM-66660 en ports/hokutonoken/gamedata/.",
          "Abre Hokuto no Ken desde Ports. Si usas la ISO directa, déjala en la tarjeta."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Usa la cruceta o el stick izquierdo para moverte. Los botones superior, derecho, inferior e izquierdo corresponden a Triángulo, Círculo, Cruz y Cuadrado.",
          "Start inicia o pausa. R3 muestra u oculta los FPS. Select + Start vuelve a Ports."
        ]
      },
      {
        "titulo": "Guardado y ayuda",
        "puntos": [
          "Respalda hokutonoken/state/hokuto.ps2 para conservar tu partida. Si el juego se cierra, revisa hokutonoken/logs/ports.log."
        ]
      }
    ],
    "repositorio": "https://github.com/Riosporteador124/hokuto-no-ken-r36s",
    "release": "https://github.com/Riosporteador124/hokuto-no-ken-r36s/releases/tag/2026-12-29",
    "descarga": "https://github.com/Riosporteador124/hokuto-no-ken-r36s/releases/download/2026-12-29/hokuto-no-ken-r36s.zip"
  },
  {
    "titulo": "Virtua Fighter 4 Evolution",
    "id": "virtua-fighter-4-evolution",
    "estado": "Disponible",
    "tipo": "port",
    "motor": "",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "color": "gold",
    "fecha": "2026-12-29",
    "descripcion": "Port de PS2 para Linux ARM64 con SDL2 y OpenGL ES. Dani confirma que R8.4 funciona en DavOS y alcanza entre 32 y 59 FPS según la zona.",
    "imagen": "assets/juegos/virtua-fighter-4-evolution.jpg",
    "fuenteImagen": "https://retrospillkongen.no/products/virtua-fighter-4-evolution-ps2-spill",
    "creditoImagen": "Carátula PAL de PlayStation 2",
    "origen": "PS2",
    "version": "R8.4",
    "lanzamiento": true,
    "fps": {
      "min": 32,
      "max": 59
    },
    "resumen": "PS2 PAL Europa 1.00 · SLES-51616",
    "nota": "Selecciona 60 Hz en Frecuencia de vídeo. Guarda dentro del juego antes de salir y respalda vf4e/state/vf4e.ps2.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Virtua Fighter 4 Evolution.sh y la carpeta vf4e juntos en ports/.",
          "Coloca una sola ISO propia de Evolution europea PAL 1.00 (SLES-51616, 1.851.654.144 bytes) en vf4e/gamedata/. El disco de Virtua Fighter 4 original es incompatible.",
          "Abre el juego desde Ports, espera la verificación y selecciona 60 Hz en Frecuencia de vídeo."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Cruceta o stick izquierdo para moverte. Los botones superior, inferior, izquierdo y derecho corresponden a Triángulo, Cruz, Cuadrado y Círculo.",
          "Start inicia o salta la introducción. R3 alterna el contador de FPS. Select + Start vuelve a Ports."
        ]
      },
      {
        "titulo": "Ayuda",
        "puntos": [
          "Si se cierra antes del menú, prueba con un archivo vacío llamado graficos_seguros.txt dentro de vf4e/. Conserva vf4e/logs/ports.log para informar del fallo."
        ]
      }
    ],
    "repositorio": "https://github.com/Riosporteador124/virtua-fighter-4-evolution-r36s",
    "release": "https://github.com/Riosporteador124/virtua-fighter-4-evolution-r36s/releases/tag/r8.4",
    "descarga": "https://github.com/Riosporteador124/virtua-fighter-4-evolution-r36s/releases/download/r8.4/virtua-fighter-4-evolution-r36s.zip"
  },
  {
    "id": "astalon",
    "titulo": "Astalon: Tears of the Earth",
    "tipo": "port",
    "origen": "Switch",
    "estado": "Pendiente",
    "version": "Ola 13",
    "motor": "",
    "fps": {
      "promedio": 40,
      "estimado": false,
      "estable": true
    },
    "imagen": "assets/juegos/astalon.jpg",
    "creditoImagen": "Arte promocional · Steam",
    "fuenteImagen": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/256833618/movie_full.jpg?t=1620320399",
    "fecha": "2026-12-28",
    "lanzamiento": false,
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "color": "gold",
    "resumen": "Switch · Base v0 (1.0.0) · Requiere NSP y tu propio prod.keys",
    "descripcion": "Alterna entre tres héroes para explorar la torre y superar sus trampas. El port requiere Linux ARM64 y OpenGL ES 3.2.",
    "nota": "Guarda una copia de tus archivos originales fuera de la microSD. Conserva guest/ y saves/ para mantener la instalación y las partidas.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Necesitas el NSP base de tu copia de Astalon para Switch v0 (1.0.0), ID 01004A2013ACE000, y el archivo prod.keys de tu propia consola.",
          "Extrae Astalon - Tears of the Earth.sh y la carpeta astalon-switch/ juntos en ports/.",
          "Coloca el NSP base y tu archivo prod.keys en astalon-switch/gamedata/. Mantén tus claves en privado.",
          "Abre Astalon desde Ports o ejecuta Preparar carpeta en Windows.cmd en Windows x64 antes de copiar el port a la microSD."
        ]
      },
      {
        "titulo": "Controles y ayuda",
        "puntos": [
          "Start abre el menú. R3 muestra u oculta el contador de FPS.",
          "Select + Start vuelve a Ports o cancela la preparación. Abre el juego de nuevo para reanudarla.",
          "Consulta astalon-switch/logs/instalacion.log si falla la preparación o logs/jugar.log si el juego se cierra."
        ]
      }
    ],
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/astalon-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/astalon-2026-12-28/astalon.zip",
    "pendiente": "Falta corregir el preparador de datos. La instalación puede fallar con la versión actual."
  },
  {
    "id": "the-mummy-demastered",
    "titulo": "The Mummy Demastered",
    "origen": "PC",
    "version": "R3 · Cámara 4:3",
    "estado": "Disponible",
    "tipo": "port",
    "motor": "Unity",
    "fps": {
      "promedio": 45,
      "estimado": false,
      "estable": true
    },
    "color": "gold",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/the-mummy-demastered.jpg",
    "creditoImagen": "Arte del juego · Nintendo",
    "release": "https://github.com/Riosporteador124/the-mummy-demastered-r36s/releases/tag/r3-camara-4-3",
    "descarga": "https://github.com/Riosporteador124/the-mummy-demastered-r36s/releases/download/r3-camara-4-3/the-mummy-demastered-r36s.zip",
    "tienda": "https://store.steampowered.com/app/630310/The_Mummy_Demastered/",
    "fuenteImagen": "https://www.nintendo.com/es-ar/store/products/the-mummy-demastered-switch/",
    "repositorio": "https://github.com/Riosporteador124/the-mummy-demastered-r36s",
    "nombreTienda": "Steam",
    "resumen": "Windows de 32 bits · Unity 5.5.3p4 Mono",
    "descripcion": "Prueba la última versión de The Mummy Demastered, R3 · Cámara 4:3, con una instalación desde cero. En 640 × 480, la cámara recupera el ancho de referencia en zonas verticales y mantiene el encuadre en la R36S Max. Esta revisión amplía la detección gráfica de dArkOS RE.",
    "nota": "Respalda los originales fuera de la tarjeta. Tras verificar la instalación, el preparador elimina las copias utilizadas de gamedata.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Reserva 2 GiB libres. El juego requiere ARMhf de 32 bits, OpenGL ES 3 y texturas ASTC.",
          "Extrae The Mummy Demastered.sh y mummydemastered/ juntos en ports/. Copia la carpeta completa de tu juego de Windows x86 en mummydemastered/gamedata/Mummy_Data/.",
          "Abre el juego desde Ports en Linux AArch64. También puedes ejecutar Preparar en Windows.cmd en Windows x64 antes de pasar el port a la tarjeta."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta el contador de FPS.",
          "Select + Start cancela la preparación y permite retomarla al volver a abrir. Durante la partida sale del juego. Guarda antes de salir."
        ]
      },
      {
        "titulo": "Prueba y ayuda",
        "puntos": [
          "Comprueba el encuadre, el sonido y los controles. Guarda la partida y vuelve a cargarla. Cuéntanos en GitHub qué consola, sistema y resolución usaste.",
          "Si falla la preparación, revisa reports/setup.log. Para cierres durante la partida, consulta logs/game.log o log.txt."
        ]
      }
    ]
  },
  {
    "id": "bat-boy",
    "titulo": "Bat Boy",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/bat-boy.jpg",
    "fuenteImagen": "https://www.nintendo.com/us/store/products/bat-boy-switch/",
    "creditoImagen": "Arte del juego · Nintendo",
    "motor": "",
    "resumen": "Edición base v0 · Requiere NSP y tu propio prod.keys",
    "descripcion": "Port para Linux ARM64 con preparación reanudable desde Ports. Utiliza los controladores gráficos del sistema.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Requiere Linux ARM64 con glibc 2.27 o posterior, SDL2, EGL/GLES y ALSA.",
          "Extrae Bat Boy.sh y la carpeta batboy/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu edición de Switch (01008A7018472000) en batboy/gamedata/. Consulta los requisitos del ZIP.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en batboy/gamedata/ Mantén tus claves en privado.",
          "Abre Bat Boy desde Ports y espera a que finalice la preparación."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "R3 muestra u oculta los FPS. El contador empieza oculto.",
          "Select + Start sale del juego.",
          "Conserva batboy/saves/ al actualizar.",
          "Select + Start también permite cancelar la preparación. Al volver a abrir, se reanuda desde el último bloque completado."
        ]
      }
    ],
    "nota": "Guarda una copia del juego fuera de la microSD. Tras verificar la instalación, el preparador retira de gamedata los originales utilizados.",
    "repositorio": "",
    "fps": {
      "promedio": 58,
      "estimado": true
    },
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/bat-boy-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/bat-boy-2026-12-28/bat-boy.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch",
    "version": ""
  },
  {
    "id": "blasphemous-2",
    "titulo": "Blasphemous 2",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/blasphemous-2.jpg",
    "fuenteImagen": "https://www.nintendo.com/us/store/products/blasphemous-2-switch/",
    "creditoImagen": "Arte del juego · Nintendo",
    "motor": "Unity",
    "resumen": "Edición base 1.0.0 · Requiere NSP y tu propio prod.keys",
    "descripcion": "La revisión R15h4 corrige el parpadeo del arranque y la respuesta de los enemigos. El texto y el audio se configuran por separado en Opciones → Juego.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Reserva unos 4 GiB libres en la microSD para la primera preparación.",
          "Extrae Blasphemous 2.sh y la carpeta blasphemous2/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu edición de Switch (010040801A4C8000) en blasphemous2/gamedata/. Consulta los requisitos del ZIP.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en blasphemous2/gamedata/ Mantén tus claves en privado.",
          "Abre Blasphemous 2 desde Ports y espera a que finalice la preparación."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "R3 muestra u oculta los FPS. El contador empieza oculto.",
          "Select + Start sale del juego.",
          "Conserva blasphemous2/saves/ al actualizar.",
          "Si el arranque falla, revisa blasphemous2/log.txt antes de volver a abrir el port."
        ]
      }
    ],
    "nota": "Guarda una copia del juego fuera de la microSD. Tras verificar la instalación, el preparador retira de gamedata los originales utilizados.",
    "repositorio": "",
    "fps": {
      "promedio": 36,
      "estimado": true
    },
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/blasphemous-2-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/blasphemous-2-2026-12-28/blasphemous-2.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch",
    "version": "R15h4"
  },
  {
    "id": "advent-neon",
    "titulo": "Advent Neon",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/advent-neon.jpg",
    "fuenteImagen": "https://www.igdb.com/presskit/2zco",
    "creditoImagen": "Advent Neon · Kit de prensa",
    "motor": "GameMaker",
    "resumen": "1.0.0 ARM64",
    "descripcion": "Usa la cruceta o el stick izquierdo para moverte. El port oculta la interfaz táctil.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el lanzador .sh y la carpeta adventneon/ juntos en ports/ de la microSD.",
          "Copia el APK de Android 1.0.0 (1000000) en adventneon/gamedata/. No requiere OBB.",
          "Abre el juego desde Ports y espera a que termine la preparación inicial."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "Mantén Select + Start para salir."
        ]
      }
    ],
    "nota": "Guarda una copia de tus partidas y de los archivos originales antes de actualizar.",
    "repositorio": "",
    "fps": {
      "promedio": 50.7,
      "estimado": true
    },
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/advent-neon-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/advent-neon-2026-12-28/advent-neon.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Android"
  },
  {
    "id": "berserk-boy",
    "titulo": "Berserk Boy",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/berserk-boy.jpg",
    "fuenteImagen": "https://www.nintendo.com/us/store/products/berserk-boy-switch/",
    "creditoImagen": "Arte del juego · Nintendo",
    "motor": "",
    "resumen": "Edición base · Requiere NSP y tu propio prod.keys",
    "descripcion": "Imagen a pantalla completa y controles físicos.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el lanzador .sh y la carpeta berserkboy/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu juego en berserkboy/gamedata/. Deja fuera los DLC y las actualizaciones.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en berserkboy/gamedata/ Mantén tus claves en privado.",
          "Abre el juego desde Ports y espera a que termine la preparación inicial."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "Mantén Select + Start para salir."
        ]
      }
    ],
    "nota": "Guarda una copia de tus partidas y de los archivos originales antes de actualizar.",
    "repositorio": "",
    "fps": {
      "promedio": 46.4,
      "estimado": true
    },
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/berserk-boy-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/berserk-boy-2026-12-28/berserk-boy.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch"
  },
  {
    "id": "blade-chimera",
    "titulo": "Blade Chimera",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/blade-chimera.jpg",
    "fuenteImagen": "https://www.nintendo.com/us/store/products/bladechimera-switch/",
    "creditoImagen": "Arte del juego · Nintendo",
    "motor": "",
    "resumen": "Edición base · Requiere NSP y tu propio prod.keys",
    "descripcion": "Pantalla completa adaptada al panel. Requiere Linux ARM64 y glibc 2.27 o posterior.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el lanzador .sh y la carpeta bladechimera/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu juego (01007FC01CF4E000) en bladechimera/gamedata/. Deja fuera los DLC y las actualizaciones.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en bladechimera/gamedata/ Mantén tus claves en privado.",
          "Abre el juego desde Ports y espera a que termine la preparación inicial."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "Mantén Select + Start para salir."
        ]
      }
    ],
    "nota": "Guarda una copia de tus partidas y de los archivos originales antes de actualizar.",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/blade-chimera-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/blade-chimera-2026-12-28/blade-chimera.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch"
  },
  {
    "id": "blazing-chrome",
    "titulo": "Blazing Chrome",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/blazing-chrome.jpg",
    "fuenteImagen": "https://www.nintendo.com/us/store/products/blazing-chrome-switch/",
    "creditoImagen": "Arte del juego · Nintendo",
    "motor": "",
    "resumen": "Edición base v0 · Preparación en consola ARM64 · Requiere NSP y tu propio prod.keys",
    "descripcion": "La consola prepara las texturas al abrir el juego por primera vez. En Windows solo puedes verificar el paquete. Esta versión no incluye el preparador de Windows.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Blazing-Chrome-ARM64.zip en una carpeta nueva. Copia Blazing Chrome.sh y la carpeta blazingchrome/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu juego en blazingchrome/gamedata/. Deja fuera los DLC y las actualizaciones.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en blazingchrome/gamedata/ Mantén tus claves en privado.",
          "Abre Blazing Chrome desde Ports. La caché de texturas se genera en la consola y se reutiliza en los siguientes arranques."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "Select + Start cancela la preparación. Abre el juego para reanudarla."
        ]
      }
    ],
    "nota": "Antes de actualizar, respalda blazingchrome/saves/ y conserva los originales fuera de la microSD. El preparador retira los datos de entrada usados tras verificar la instalación.",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/blazing-chrome-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/blazing-chrome-2026-12-28/Blazing-Chrome-ARM64.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch"
  },
  {
    "id": "mighty-goose",
    "titulo": "Mighty Goose",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/mighty-goose.jpg",
    "fuenteImagen": "https://www.nintendo.com/en-ca/store/products/mighty-goose-switch/",
    "creditoImagen": "Arte del juego · Nintendo",
    "motor": "",
    "resumen": "Edición base · Requiere NSP y tu propio prod.keys",
    "descripcion": "Prepara los datos de tu copia de Switch desde la consola. Conserva tus partidas al instalar una nueva versión.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el lanzador .sh y la carpeta mightygoose/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu juego en mightygoose/gamedata/. Deja fuera los DLC y las actualizaciones.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en mightygoose/gamedata/ Mantén tus claves en privado.",
          "Abre el juego desde Ports y espera a que termine la preparación inicial."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "Mantén Select + Start para salir."
        ]
      }
    ],
    "nota": "Guarda una copia de tus partidas y de los archivos originales antes de actualizar.",
    "repositorio": "",
    "fps": {
      "promedio": 42.2,
      "estimado": true
    },
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/mighty-goose-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/mighty-goose-2026-12-28/mighty-goose.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch"
  },
  {
    "id": "savage-halloween",
    "titulo": "Savage Halloween",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/savage-halloween.jpg",
    "fuenteImagen": "https://store.playstation.com/en-us/category/cf1645a7-a2e6-4151-8638-050cff3b1728/73",
    "creditoImagen": "Arte del juego · PlayStation Store",
    "motor": "",
    "resumen": "Edición base · Requiere NSP y tu propio prod.keys",
    "descripcion": "Preparación con barra de progreso y reanudación. La imagen se ajusta al tamaño del panel.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el lanzador .sh y la carpeta savagehalloween/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu juego en savagehalloween/gamedata/. Deja fuera los DLC y las actualizaciones.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en savagehalloween/gamedata/ Mantén tus claves en privado.",
          "Abre el juego desde Ports y espera a que termine la preparación inicial."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "Select + Start cancela la preparación. Abre el juego para reanudarla."
        ]
      }
    ],
    "nota": "Guarda una copia de tus partidas y de los archivos originales antes de actualizar.",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/savage-halloween-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/savage-halloween-2026-12-28/savage-halloween.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch"
  },
  {
    "id": "touhou-luna-nights",
    "titulo": "Touhou Luna Nights",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/touhou-luna-nights.jpg",
    "fuenteImagen": "https://store.playstation.com/en-us/product/UP0969-CUSA44456_00-TOUHOULUNANIGHTS",
    "creditoImagen": "Arte del juego · PlayStation Store",
    "motor": "",
    "resumen": "Edición base · Requiere NSP y tu propio prod.keys",
    "descripcion": "Imagen a pantalla completa. Requiere Linux ARM64 y glibc 2.27 o posterior.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el lanzador .sh y la carpeta touhoulunanights/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu juego (0100D850131B0000) en touhoulunanights/gamedata/. Deja fuera los DLC y las actualizaciones.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en touhoulunanights/gamedata/ Mantén tus claves en privado.",
          "Abre el juego desde Ports y espera a que termine la preparación inicial."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "Mantén Select + Start para salir."
        ]
      }
    ],
    "nota": "Guarda una copia de tus partidas y de los archivos originales antes de actualizar.",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/touhou-luna-nights-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/touhou-luna-nights-2026-12-28/touhou-luna-nights.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch"
  },
  {
    "id": "moonrider",
    "titulo": "Vengeful Guardian Moonrider",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/moonrider.jpg",
    "fuenteImagen": "https://www.nintendo.com/us/store/products/vengeful-guardian-moonrider-switch/",
    "creditoImagen": "Arte del juego · Nintendo",
    "motor": "",
    "resumen": "Edición base · Requiere NSP y tu propio prod.keys",
    "descripcion": "Requiere PortMaster y OpenGL ES 3.0. Conserva moonrider/saves/ y consulta moonrider/logs/ports.log si falla el arranque.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el lanzador .sh y la carpeta moonrider/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu juego (01003A8018E60000) en moonrider/gamedata/. Deja fuera los DLC y las actualizaciones.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en moonrider/gamedata/ Mantén tus claves en privado.",
          "Abre el juego desde Ports y espera a que termine la preparación inicial."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "Select + Start cancela la preparación. Abre el juego para reanudarla."
        ]
      }
    ],
    "nota": "Guarda una copia de tus partidas y de los archivos originales antes de actualizar.",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/moonrider-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/moonrider-2026-12-28/moonrider.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch"
  },
  {
    "id": "venture-kid",
    "titulo": "Venture Kid",
    "color": "gold",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "imagen": "assets/juegos/venture-kid.jpg",
    "fuenteImagen": "https://www.nintendo.com/es-mx/store/products/venture-kid-switch/",
    "creditoImagen": "Arte del juego · Nintendo",
    "motor": "",
    "resumen": "Edición base · Requiere NSP y tu propio prod.keys",
    "descripcion": "El primer arranque usa Python 3 de la consola para preparar los recursos del juego.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el lanzador .sh y la carpeta venturekid/ juntos en ports/ de la microSD.",
          "Copia el NSP base de tu juego (010095B00DBC8000) en venturekid/gamedata/. Deja fuera los DLC y las actualizaciones.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en venturekid/gamedata/ Mantén tus claves en privado.",
          "Abre el juego desde Ports y espera a que termine la preparación inicial."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "Mantén Select + Start para salir."
        ]
      }
    ],
    "nota": "Guarda una copia de tus partidas y de los archivos originales antes de actualizar.",
    "repositorio": "",
    "fps": {
      "promedio": 60.2,
      "estimado": false
    },
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/venture-kid-2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/venture-kid-2026-12-28/venture-kid.zip",
    "fecha": "2026-12-28",
    "lanzamiento": true,
    "estado": "Disponible",
    "tipo": "port",
    "origen": "Switch"
  },
  {
    "id": "30xx",
    "titulo": "30XX",
    "tituloDetalle": "30XX — Port por Dani",
    "tipo": "port",
    "estado": "En pruebas",
    "lanzamiento": true,
    "resumen": "Edición base · Requiere NSP y tu propio prod.keys",
    "color": "violet",
    "imagen": "assets/30xx.webp",
    "creditoImagen": "Arte promocional · Batterystaple Games / Steam",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Otros",
    "fecha": "2026-12-28",
    "ejemplo": false,
    "descripcion": "Port de la edición original de Switch con preparación automática desde Ports.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae 30XX.sh y la carpeta 30xx juntos en ports de la microSD.",
          "Coloca un solo NSP base v0 original de tu copia de 30XX para Switch (título 010059B017F9E000, ARM64) en 30xx/gamedata/. No admite la edición Windows ni actualizaciones NSP. Consulta VERSION REQUERIDA.txt para los requisitos de tu volcado.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en 30xx/gamedata/ Mantén tus claves en privado.",
          "Abre 30XX desde Ports. La primera apertura prepara los datos. Las siguientes reutilizan la instalación. Si cancelas la preparación, vuelve a abrir el port para continuar."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "R3 muestra u oculta los FPS. El contador comienza oculto.",
          "SELECT + START cancela la preparación o sale del juego.",
          "Conserva la carpeta saves/ al actualizar para mantener tus partidas."
        ]
      }
    ],
    "nota": "El ZIP incluye el port y sus instrucciones. Aporta los archivos originales de la edición compatible; no incluye el juego ni claves.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/30xx-2026-12-28/30xx.zip",
    "repositorio": "",
    "fps": {
      "promedio": 48.1,
      "estimado": true
    },
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/30xx-2026-12-28",
    "origen": "Switch"
  },
  {
    "id": "afterplace",
    "titulo": "Afterplace",
    "tituloDetalle": "Afterplace — Port por Dani",
    "tipo": "port",
    "imagen": "assets/afterplace.webp",
    "creditoImagen": "Carátula · Steam",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "violet",
    "ejemplo": false,
    "fps": {
      "promedio": 56.6,
      "estimado": true
    },
    "descripcion": "La imagen se adapta al panel 1:1 o 4:3 conservando proporciones, interfaz y textos.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Afterplace.sh y la carpeta afterplace juntos en ports de la microSD.",
          "Coloca tu APK Android 1.2.22 (226) ARM64, paquete com.kice.afterplace, en afterplace/gamedata/. También sirve un XAPK completo de esa revisión. Consulta VERSION REQUERIDA.txt.",
          "Abre Afterplace desde Ports. La primera apertura prepara los datos automáticamente, sin PC ni internet. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "SELECT + R3 muestra u oculta los FPS. El contador empieza oculto.",
          "SELECT + START cancela la preparación o sale guardando. Si cancelas la preparación, vuelve a abrir para continuar.",
          "Conserva afterplace/home/ al actualizar para mantener tus partidas."
        ]
      }
    ],
    "nota": "El ZIP contiene el port. Aporta tu APK compatible.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/afterplace-2026-12-28/afterplace.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/afterplace-2026-12-28",
    "lanzamiento": true,
    "origen": "Android"
  },
  {
    "id": "apple-knight",
    "titulo": "🍎 Apple Knight",
    "fps": {
      "promedio": 56,
      "estimado": true
    },
    "tituloDetalle": "🍎 Apple Knight — Port por Dani",
    "tipo": "port",
    "imagen": "assets/apple-knight.webp",
    "creditoImagen": "Arte de Apple Knight · Limitless, LLC",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "gold",
    "ejemplo": false,
    "descripcion": "Mi primer port. Incluye preparación automática del juego en la consola, controles físicos y mejoras en la sincronización de hilos para reducir el consumo de CPU.",
    "detalles": [
      {
        "titulo": "Imagen",
        "puntos": [
          "Imagen 4:3 centrada, sin deformación. Conserva las texturas y la resolución de los textos.",
          "Contador de FPS opcional, oculto al iniciar."
        ]
      },
      {
        "titulo": "Controles auxiliares",
        "puntos": [
          "R3 muestra u oculta los FPS.",
          "L3 activa o desactiva el cursor.",
          "A/B hacen clic con el cursor visible.",
          "SELECT + START sale del juego.",
          "Consulta el menú de controles del juego para las demás acciones."
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Apple Knight.sh y la carpeta appleknight dentro de Ports.",
          "Coloca un solo APK completo 2.3.6 ARMv7, código 23603, en appleknight/gamedata/. Consulta VERSION REQUERIDA.txt para comprobar la compilación exacta compatible.",
          "Abre Apple Knight desde Ports."
        ]
      }
    ],
    "nota": "El ZIP no incluye el APK ni datos comerciales. Conserva userdata al actualizar para mantener tu partida.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/apple-knight-2026-12-28/apple-knight.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/apple-knight-2026-12-28",
    "lanzamiento": true,
    "origen": "Android"
  },
  {
    "id": "dandara",
    "titulo": "Dandara",
    "tituloDetalle": "Dandara — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-dandara.webp",
    "creditoImagen": "Carátula · Steam",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "pink",
    "ejemplo": false,
    "fps": {
      "promedio": 29,
      "estimado": true
    },
    "descripcion": "Port de Android 1.5.24 ARM64 con instalación desde el APK original y generación automática de texturas ASTC.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Dandara.sh y la carpeta dandara juntos en ports de la microSD.",
          "Coloca tu APK completo Android 1.5.24 (200) ARM64 en dandara/gamedata/. También sirve un XAPK completo de esa edición. Consulta VERSION REQUERIDA.txt.",
          "Abre Dandara desde Ports. La primera apertura extrae el juego y prepara sus 287 texturas ASTC. Las siguientes aperturas reutilizan los datos instalados."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "SELECT + R3 muestra u oculta los FPS. El contador empieza oculto.",
          "SELECT + START cancela la preparación o sale del juego. Vuelve a abrir el port para continuar la preparación.",
          "Conserva home, userdata y saves al actualizar."
        ]
      }
    ],
    "nota": "El ZIP incluye el port. Aporta los archivos originales de la edición compatible.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/dandara-2026-12-28/dandara.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/dandara-2026-12-28",
    "lanzamiento": true,
    "origen": "Android"
  },
  {
    "id": "dead-station-2",
    "fps": {
      "promedio": 30,
      "estimado": false
    },
    "titulo": "Dead Station 2",
    "tituloDetalle": "Dead Station 2 — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-dead-station-2.webp",
    "creditoImagen": "Icono oficial · Google Play",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "GameMaker",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "cyan",
    "ejemplo": false,
    "descripcion": "Port de Android 2.0.0 con controles físicos y preparación automática de texturas ASTC desde el APK original.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Dead Station 2.sh y la carpeta deadstation2 juntos en ports de la microSD.",
          "Coloca tu APK completo Android 2.0.0 (2000000) ARM64 en deadstation2/gamedata/. También sirve un XAPK completo de esa edición. Consulta VERSION REQUERIDA.txt.",
          "Abre Dead Station 2 desde Ports. La primera apertura prepara el juego y sus 60 texturas ASTC. La conversión puede tardar. Las siguientes aperturas reutilizan lo instalado."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "SELECT + R3 muestra u oculta los FPS. El contador empieza oculto.",
          "SELECT + START cancela la preparación o sale del juego. Vuelve a abrir el port para continuar la preparación.",
          "Conserva saves, home y userdata al actualizar."
        ]
      }
    ],
    "nota": "El ZIP incluye el port. Aporta los archivos originales de la edición compatible.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/dead-station-2-2026-12-28/dead-station-2.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/dead-station-2-2026-12-28",
    "lanzamiento": true,
    "origen": "Android"
  },
  {
    "id": "dwarf-journey",
    "titulo": "Dwarf Journey",
    "tituloDetalle": "Dwarf Journey — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-dwarf-journey.webp",
    "creditoImagen": "Carátula · Steam",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "gold",
    "ejemplo": false,
    "fps": {
      "promedio": 28,
      "estimado": true
    },
    "descripcion": "Port de la edición Android con presentación 4:3.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Dwarf Journey.sh y la carpeta dwarfjourney juntos en ports de la microSD.",
          "Coloca tu APK Android 1.3.82 ARM64, paquete com.OrubeGameStudio.DwarfJourney, en dwarfjourney/gamedata/. También sirve un XAPK completo de esa revisión.",
          "Abre Dwarf Journey desde Ports. La primera apertura verifica y prepara los datos. Las siguientes reutilizan lo instalado."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "SELECT + R3 muestra u oculta los FPS. El contador empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar.",
          "Conserva home y userdata al actualizar."
        ]
      }
    ],
    "nota": "El ZIP incluye el port. Aporta los datos compatibles del juego.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/dwarf-journey-2026-12-28/dwarf-journey.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/dwarf-journey-2026-12-28",
    "lanzamiento": true,
    "origen": "Android"
  },
  {
    "id": "elderand",
    "fps": {
      "promedio": 51.8,
      "estimado": true
    },
    "titulo": "Elderand",
    "tituloDetalle": "Elderand — Port por Dani",
    "tipo": "port",
    "imagen": "assets/elderand-oficial.webp",
    "creditoImagen": "Carátula oficial · Mantra · Sinergia Games · Graffiti Games",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "violet",
    "ejemplo": false,
    "descripcion": "Elderand 3.2.1 · Ajustes de reaparición y audio. Pantalla 4:3 centrada.",
    "detalles": [
      {
        "titulo": "Imagen",
        "puntos": [
          "Renderizado interno al 100 % para recuperar la legibilidad del menú.",
          "Preparación de texturas, precarga gradual de recursos de próximas salas y reserva temporal de memoria."
        ]
      },
      {
        "titulo": "Contador de FPS",
        "puntos": [
          "R3 muestra u oculta el contador de FPS.",
          "El contador empieza oculto y muestra los FPS medidos durante la partida."
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Elderand.sh y la carpeta elderand directamente en ports de la microSD. Déjalos juntos, sin una carpeta adicional alrededor.",
          "Coloca tu APK compatible en elderand/gamedata/. Se requiere Android 1.3.22 (50), ARM64.",
          "Abre el juego desde Ports. La primera apertura prepara los datos automáticamente y muestra el progreso. Puede tardar bastante.",
          "Mantén la consola con alimentación y encendida durante la preparación. SELECT + START cancela. Al volver a abrir se reutiliza lo que ya terminó.",
          "Las siguientes aperturas utilizan los datos preparados. La instalación en la consola funciona sin Windows ni internet."
        ]
      },
      {
        "titulo": "Actualización y partidas",
        "puntos": [
          "Para actualizar, fusiona las carpetas y conserva home, userdata, saves y los datos preparados. Una instalación compatible se reutiliza."
        ]
      }
    ],
    "nota": "El ZIP contiene únicamente el port. Debes aportar tu propio APK compatible.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/elderand-2026-12-28/elderand.zip",
    "repositorio": "",
    "resumen": "1.3.22 ARM64",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/elderand-2026-12-28",
    "lanzamiento": true,
    "origen": "Android"
  },
  {
    "id": "iron-meat",
    "titulo": "Iron Meat",
    "tituloDetalle": "Iron Meat · R36S",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "resumen": "GOG para Windows · Unity 6000.0.49f1 · IronMeat.dll",
    "color": "pink",
    "imagen": "assets/juegos/iron-meat.jpg",
    "creditoImagen": "Arte del juego · Nintendo",
    "fuenteImagen": "https://www.nintendo.com/en-gb/Games/Nintendo-Switch-games/Iron-Meat-2643788.html",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "fecha": "2026-12-28",
    "ejemplo": false,
    "descripcion": "Probado por Dani en dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. Necesitas tu copia original de PC. Guarda los originales en tu PC. Tras verificar la instalación, la consola elimina los archivos usados de gamedata. Conserva ironmeat-pc/saves/ para proteger tus partidas.",
    "detalles": [
      {
        "titulo": "Versión requerida",
        "puntos": [
          "GOG para Windows · Unity 6000.0.49f1 · IronMeat.dll"
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae iron-meat-r36s.zip en ports/ de la microSD. Deja Iron Meat.sh junto a ironmeat-pc/.",
          "En ports/ironmeat-pc/gamedata/ coloca los datos de tu copia original. Copia una carpeta con Iron Meat_Data y MonoBleedingEdge/etc. Verifica que Iron Meat_Data/Managed contenga IronMeat.dll.",
          "Reserva 5,5 GiB adicionales. Conecta la consola a Internet para obtener los módulos oficiales de Unity durante el primer inicio.",
          "Abre Ports → Iron Meat y espera a que termine la preparación. Si la cancelas, abre el port de nuevo para continuar."
        ]
      },
      {
        "titulo": "Comprobación de archivos",
        "puntos": [
          "Ejemplo con una carpeta llamada Iron Meat. Copia el contenido completo de las carpetas indicadas en la instalación.",
          "ports/ironmeat-pc/gamedata/Iron Meat/Iron Meat_Data/Managed/IronMeat.dll",
          "ports/ironmeat-pc/gamedata/Iron Meat/MonoBleedingEdge/etc/mono/config"
        ]
      },
      {
        "titulo": "Preparación sin conexión",
        "puntos": [
          "Coloca en gamedata/ los dos instaladores oficiales de Unity de esta versión antes de abrir el port.",
          "UnitySetup-Android-Support-for-Editor-6000.0.49f1.exe",
          "UnitySetup64-6000.0.49f1.exe",
          "Alternativa en Windows x64",
          "Extrae el paquete, coloca los datos de GOG en ironmeat-pc/gamedata/ y abre Preparar Iron Meat en Windows.cmd. Cuando termine, copia el lanzador y la carpeta ironmeat-pc/ con game/ a la consola. Esta preparación conserva los originales en Windows."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Usa la configuración de mando del juego para consultar los botones asignados a salto, disparo y cambio de arma. La tabla describe las acciones según su función.",
          "Cruceta o stick izquierdo · Correr y dirigir el disparo. Combina dos direcciones para apuntar en diagonal.",
          "Disparo + dirección · Mantén el fuego mientras avanzas o apuntas hacia arriba.",
          "Botón de apuntado fijo + dirección · Mantén pulsado el botón de hombro asignado para apuntar sin desplazarte.",
          "Salto + disparo · Mantén el ataque en el aire para alcanzar blancos elevados.",
          "Cambio de arma · Alterna entre las dos armas que llevas equipadas.",
          "R3 · pulsa el stick derecho · Mostrar u ocultar los FPS. El contador empieza oculto.",
          "Select + Start · Cancelar la preparación o salir del juego."
        ]
      },
      {
        "titulo": "Práctica de tiro",
        "puntos": [
          "Prueba primero el apuntado fijo en terreno llano. Mantén pulsado el botón de hombro y apunta en diagonal sin avanzar.",
          "Suelta el apuntado fijo antes de correr. Practica el salto mientras mantienes el disparo.",
          "Cuando tengas dos armas, alterna entre ellas para comprobar cuál te conviene contra grupos y cuál contra un objetivo único."
        ]
      },
      {
        "titulo": "Cómo se adaptó",
        "puntos": [
          "El port convierte los datos y los shaders de Unity. El programa de inicio usa ARMv7 sobre Linux ARM64 con SDL2 de 32 bits, EGL, OpenGL ES y ALSA. Ajusta la resolución interna a las proporciones de la pantalla.",
          "El port prioriza el mando que detecta Unity y activa un mando virtual si no encuentra uno. En una pantalla 4:3 usa una resolución interna de 320 × 240 y duplica la imagen a 640 × 480."
        ]
      },
      {
        "titulo": "Partidas y solución de problemas",
        "puntos": [
          "Antes de actualizar, copia ports/ironmeat-pc/saves/ al PC. Conserva esa carpeta al instalar una versión nueva.",
          "Si gamedata queda vacía después de una preparación correcta, abre el juego desde Ports. Solo necesitas volver a copiar los originales para reinstalar.",
          "Si falla la detección de IronMeat.dll, abre la carpeta de instalación de GOG y comprueba que Iron Meat_Data y MonoBleedingEdge estén juntas dentro de la misma carpeta.",
          "Si regresa al menú, revisa ports/ironmeat-pc/log.txt antes de volver a abrirlo. Compara la versión con ironmeat-pc/VERSION REQUERIDA.txt. Al informar de un error, indica tu sistema, en qué paso ocurrió y el último mensaje del registro."
        ]
      },
      {
        "titulo": "Licencia MIT",
        "puntos": [
          "La licencia MIT cubre el código original y la documentación de Dani. El juego, sus recursos, las marcas y los componentes de terceros conservan sus propias condiciones."
        ]
      }
    ],
    "fps": {
      "promedio": 48.2,
      "estimado": true
    },
    "nota": "El ZIP del port no incluye el juego.",
    "descarga": "https://github.com/Riosporteador124/iron-meat-r36s/releases/download/iron-meat-2026-12-28/iron-meat.zip",
    "repositorio": "https://github.com/Riosporteador124/iron-meat-r36s",
    "tienda": "https://www.gog.com/es/game/iron_meat",
    "nombreTienda": "GOG",
    "release": "https://github.com/Riosporteador124/iron-meat-r36s/releases/tag/iron-meat-2026-12-28",
    "origen": "PC"
  },
  {
    "id": "oddmar",
    "titulo": "Oddmar",
    "color": "gold",
    "tipo": "port",
    "estado": "Disponible",
    "imagen": "assets/proximamente-oddmar.webp",
    "creditoImagen": "Arte de Oddmar · Nintendo eShop",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "fecha": "2026-12-28",
    "descripcion": "Port con imagen panorámica centrada, controles físicos y audio Wwise. Las cinemáticas se saltan automáticamente para continuar a la siguiente escena.",
    "tituloDetalle": "Oddmar — Port por Dani",
    "motor": "Unity",
    "ejemplo": false,
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Oddmar.sh y la carpeta oddmar juntos en ports de la microSD.",
          "Coloca tu APK completo Android 0.111 (265) ARM64, paquete com.mobge.Oddmar, en oddmar/gamedata/. También sirve un XAPK completo de esa edición. Consulta VERSION REQUERIDA.txt.",
          "Abre Oddmar desde Ports. La primera apertura extrae el APK y prepara el sonido y los metadatos. Las siguientes reutilizan los datos instalados."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "R3 muestra u oculta los FPS. El contador empieza oculto.",
          "SELECT + START cancela la preparación o sale del juego. Vuelve a abrir el port para continuar la preparación.",
          "Guarda antes de salir y conserva home, userdata y saves al actualizar."
        ]
      }
    ],
    "nota": "Usa tu propia copia de la edición indicada. Haz una copia de tus partidas antes de actualizar.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/oddmar-2026-12-28/oddmar.zip",
    "repositorio": "",
    "lanzamiento": true,
    "resumen": "0.111 (265)",
    "fps": null,
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/oddmar-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "parahcuy",
    "titulo": "ParahCuy",
    "tituloDetalle": "ParahCuy — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-parahcuy.webp",
    "creditoImagen": "Carátula · IGDB",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "GameMaker",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "gold",
    "ejemplo": false,
    "fps": {
      "promedio": 58,
      "estimado": true
    },
    "descripcion": "Port con selector 4:3 o 16:9 original. Incluye salida inmediata con SELECT + START.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae ParahCuy.sh y la carpeta parahcuy juntos en ports de la microSD.",
          "Coloca el APK Android 1.3.2 (1003002) ARM64, paquete com.sansdev_team.parahcuy, en parahcuy/gamedata/. También sirve un XAPK completo de esa revisión. Consulta VERSION REQUERIDA.txt.",
          "Abre ParahCuy desde Ports. La primera apertura verifica y prepara los datos automáticamente, sin PC ni internet. Las siguientes reutilizan los datos preparados."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "IZQ/DER elige 4:3 o 16:9 en la pantalla inicial. A, B o START entra al juego; SELECT vuelve a Ports.",
          "Cruceta o joystick izquierdo para moverte. A ataca, B salta, Y lanza, X planea, R2 hace dash y START pausa.",
          "R3 muestra u oculta los FPS. SELECT + R1 activa o desactiva el cursor. Con el cursor visible, A hace clic.",
          "SELECT + START cancela la preparación o sale inmediatamente del juego. Si cancelas la preparación, vuelve a abrir el port para continuar. Guarda dentro del juego antes de salir."
        ]
      }
    ],
    "nota": "Usa tu propia copia de la edición indicada. Haz una copia de tus partidas antes de actualizar.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/parahcuy-2026-12-28/parahcuy.zip",
    "repositorio": "",
    "lanzamiento": true,
    "resumen": "1.3.2",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/parahcuy-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "pvz-fusion",
    "titulo": "PvZ Fusion",
    "color": "gold",
    "tipo": "port",
    "estado": "Disponible",
    "imagen": "assets/proximamente-pvz-fusion.webp",
    "creditoImagen": "Captura de PvZ Fusion · Pikiran Rakyat",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "fecha": "2026-12-28",
    "descripcion": "Plants vs. Zombies Fusion en español con interfaz 4:3 y cursor de velocidad ajustable.",
    "motor": "Unity",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el archivo .sh junto con la carpeta pvzfusion/ en Ports de la microSD.",
          "Copia tu APK de Android 4.1 Español v2 ARM64 en pvzfusion/gamedata/.",
          "Abre el juego desde Ports para preparar los datos. Espera a que finalice el primer arranque."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Cruceta o sticks para mover el cursor. Usa L1 para afinar la posición y R1 para acelerar.",
          "Botón inferior (A o B) o L3 para seleccionar, arrastrar, plantar y recoger soles.",
          "SELECT + START para salir.",
          "R3 muestra u oculta los FPS."
        ]
      }
    ],
    "lanzamiento": true,
    "descarga": "https://github.com/Riosporteador124/pvz-fusion-r36s/releases/download/pvz-fusion-2026-12-28/pvz-fusion.zip",
    "resumen": "4.1 Español v2",
    "nota": "Conserva tu APK fuera de la microSD. El instalador elimina la copia de gamedata tras verificar los datos preparados. Haz una copia de tus partidas antes de actualizar.",
    "fps": null,
    "repositorio": "https://github.com/Riosporteador124/pvz-fusion-r36s",
    "fangame": true,
    "release": "https://github.com/Riosporteador124/pvz-fusion-r36s/releases/tag/pvz-fusion-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "runic-curse",
    "titulo": "Runic Curse",
    "tituloDetalle": "Runic Curse — Port por Dani",
    "fps": {
      "promedio": 30,
      "estimado": false
    },
    "tipo": "port",
    "imagen": "assets/runic-curse-oficial.webp",
    "creditoImagen": "Arte oficial de Runic Curse · Nintendo eShop",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "violet",
    "ejemplo": false,
    "descripcion": "Port de Runic Curse para R36S, R36S Max, R36 Ultra, R36 Ultra X y R36 Max V2.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Descarga RUNIC_CURSE_DANI.zip.",
          "Extrae Runic Curse.sh y la carpeta runiccurse dentro de ports de la microSD.",
          "Coloca tu APK Android 1.21 ARM64, paquete com.AlexeySuslin.RunicCurse, en runiccurse/gamedata/. Debe coincidir con la revisión indicada en VERSION REQUERIDA.txt.",
          "Abre Runic Curse desde Ports. La primera apertura prepara los datos automáticamente. Las siguientes reutilizan lo instalado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar.",
          "L3 muestra u oculta los FPS. El contador empieza oculto."
        ]
      },
      {
        "titulo": "Actualización y partidas",
        "puntos": [
          "Conserva home, userdata y saves al actualizar."
        ]
      }
    ],
    "nota": "Usa tu propia copia de la edición indicada. Haz una copia de tus partidas antes de actualizar.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/runic-curse-2026-12-28/runic-curse.zip",
    "repositorio": "",
    "lanzamiento": true,
    "resumen": "1.21",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/runic-curse-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "sparklite",
    "color": "gold",
    "tipo": "port",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "titulo": "Sparklite",
    "imagen": "assets/juegos/sparklite.jpg",
    "fuenteImagen": "https://www.nintendo.com/us/store/products/sparklite-switch/",
    "creditoImagen": "Arte oficial · Nintendo",
    "motor": "Unity",
    "descripcion": "Port V3 con pantalla completa y guardado local. Conserva gamedata e installed al actualizar.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el archivo .sh junto con la carpeta sparklite-arkos/ en Ports de la microSD.",
          "Copia tu APK de Android 1.8.356 ARM64 en sparklite-arkos/gamedata/.",
          "Abre el juego desde Ports para preparar los datos. Espera a que finalice el primer arranque."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Cruceta o stick para desplazarte. Sigue los botones indicados en pantalla para las acciones.",
          "START pausa la partida. SELECT + START guarda y vuelve al menú.",
          "R3 muestra u oculta los FPS."
        ]
      }
    ],
    "estado": "Disponible",
    "lanzamiento": true,
    "fecha": "2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/sparklite-2026-12-28/sparklite.zip",
    "resumen": "1.8.356",
    "nota": "Usa tu propia copia de la edición indicada. Haz una copia de tus partidas antes de actualizar.",
    "fps": {
      "promedio": 50.8,
      "estimado": true
    },
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/sparklite-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "super-mario-2d-world-dx",
    "titulo": "Super Mario 2D World DX",
    "tituloDetalle": "Super Mario 2D World DX — Port por Dani",
    "tipo": "port",
    "imagen": "assets/sm2dw.webp",
    "creditoImagen": "Carátula del fangame · Kotaku",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "GameMaker",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "gold",
    "ejemplo": false,
    "fps": {
      "promedio": 59.3,
      "estimado": true
    },
    "descripcion": "Port del fangame con imagen 4:3 centrada, modo rendimiento y mandos físicos.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Super Mario 2D World DX.sh y la carpeta sm2dw juntos en ports de la microSD.",
          "Pon en sm2dw/gamedata/ el APK Android Hotfix 1.5 (Gama Baja-Media), v1.0.2.4 (2001026) ARMv7, paquete com.creativearaya.sonic2sms. También sirve un XAPK completo con ese APK. Consulta VERSION REQUERIDA.txt para comprobar la edición.",
          "Abre Super Mario 2D World DX desde Ports. La primera apertura prepara los datos automáticamente, sin PC ni internet. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "Cruceta o joystick izquierdo para moverte. A/B saltan o confirman. X/Y sirven para correr y hacer acciones.",
          "R1 activa la carrera automática, SELECT usa el objeto de reserva y START pausa.",
          "R3 muestra u oculta los FPS. SELECT + START cancela la preparación o sale del juego. Vuelve a abrir para reanudar la preparación.",
          "Conserva sm2dw/saves/ al actualizar."
        ]
      }
    ],
    "nota": "Conserva tu APK fuera de la microSD. El instalador elimina la copia de gamedata tras verificar los datos preparados. Haz una copia de tus partidas antes de actualizar.",
    "descarga": "https://github.com/Riosporteador124/super-mario-2d-world-dx-r36s/releases/download/super-mario-2d-world-dx-2026-12-28/super-mario-2d-world-dx.zip",
    "repositorio": "https://github.com/Riosporteador124/super-mario-2d-world-dx-r36s",
    "lanzamiento": true,
    "resumen": "Hotfix 1.5 · Gama Baja-Media",
    "fangame": true,
    "release": "https://github.com/Riosporteador124/super-mario-2d-world-dx-r36s/releases/tag/super-mario-2d-world-dx-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "sword-of-xolan",
    "titulo": "Sword of Xolan",
    "color": "pink",
    "tipo": "port",
    "estado": "Disponible",
    "imagen": "assets/proximamente-sword-of-xolan.webp",
    "creditoImagen": "Arte oficial · Alper Sarıkaya",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "fecha": "2026-12-28",
    "descripcion": "Port para pantalla 4:3 con preparación automática. Conserva las carpetas home y userdata al actualizar.",
    "motor": "Unity",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el archivo .sh junto con la carpeta swordofxolan/ en Ports de la microSD.",
          "Copia tu APK de Android 1.0.24 ARM64 en swordofxolan/entrada/.",
          "Abre el juego desde Ports para preparar los datos. Espera a que finalice el primer arranque."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "SELECT + START cancela la instalación.",
          "R3 muestra u oculta los FPS."
        ]
      }
    ],
    "lanzamiento": true,
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/sword-of-xolan-2026-12-28/sword-of-xolan.zip",
    "resumen": "1.0.24",
    "nota": "Usa tu propia copia de la edición indicada. Haz una copia de tus partidas antes de actualizar.",
    "fps": null,
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/sword-of-xolan-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "teslagrad",
    "titulo": "Teslagrad",
    "tituloDetalle": "Teslagrad — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-teslagrad.webp",
    "creditoImagen": "Carátula · Steam",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "cyan",
    "ejemplo": false,
    "fps": {
      "promedio": 45.5,
      "estimado": true
    },
    "descripcion": "Pantalla completa con escalado interno al 75 %. En R36S se renderiza a 480 × 360 con salida a 640 × 480.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Teslagrad.sh y la carpeta teslagrad directamente en ports de la microSD.",
          "Coloca el APK Android 2.2 ARM64 y su OBB main.96, paquete com.Rain.Teslagrad, en teslagrad/gamedata/. También sirve un XAPK completo de la misma revisión. Consulta VERSION REQUERIDA.txt.",
          "Abre Teslagrad desde Ports. La primera apertura verifica y prepara los datos mostrando el progreso. Las siguientes reutilizan los recursos preparados."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "L1 aplica la carga negativa y R1 la positiva. Start abre el menú de pausa y guardado.",
          "R3 alterna el contador de FPS. SELECT abre el mapa.",
          "SELECT + START cancela la preparación o sale del juego. Si cancelas la preparación, vuelve a abrir el port para continuar."
        ]
      }
    ],
    "nota": "Guarda una copia externa de los originales. Tras verificar la instalación, el preparador elimina de gamedata las copias utilizadas. Respalda home, userdata y saves para conservar tu progreso.",
    "descarga": "https://github.com/Riosporteador124/teslagrad-r36s/releases/download/teslagrad-2026-12-28/teslagrad.zip",
    "repositorio": "https://github.com/Riosporteador124/teslagrad-r36s",
    "lanzamiento": true,
    "resumen": "2.2 + OBB main.96",
    "release": "https://github.com/Riosporteador124/teslagrad-r36s/releases/tag/teslagrad-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "turnip-boy",
    "titulo": "Turnip Boy Commits Tax Evasion",
    "color": "gold",
    "tipo": "port",
    "estado": "Disponible",
    "imagen": "assets/proximamente-turnip-boy.webp",
    "creditoImagen": "Carátula · Steam",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "fecha": "2026-12-28",
    "descripcion": "Preparación automática con barra de progreso. Si interrumpes la instalación, vuelve a abrir el port para continuar.",
    "motor": "Unity",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el archivo .sh junto con la carpeta turnipboy-arkos/ en Ports de la microSD.",
          "Copia tu APK de Android 1.1.27 (133) ARM64 en turnipboy-arkos/gamedata/.",
          "Abre el juego desde Ports para preparar los datos. Espera a que finalice el primer arranque."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "SELECT + START cancela la preparación o sale del juego.",
          "SELECT + R3 muestra u oculta los FPS."
        ]
      }
    ],
    "lanzamiento": true,
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/turnip-boy-2026-12-28/turnip-boy.zip",
    "resumen": "1.1.27 (133)",
    "nota": "Usa tu propia copia de la edición indicada. Haz una copia de tus partidas antes de actualizar.",
    "fps": null,
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/turnip-boy-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "vohenn",
    "color": "gold",
    "tipo": "port",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "titulo": "Vohenn",
    "imagen": "assets/juegos/vohenn.jpg",
    "fuenteImagen": "https://game.alpersarikaya.com/presskit/vohenn/",
    "creditoImagen": "Kit de prensa · Vohenn",
    "motor": "Unity",
    "descripcion": "Port para pantalla 4:3 con preparación automática. Conserva las carpetas home y userdata al actualizar.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el archivo .sh junto con la carpeta vohenn/ en Ports de la microSD.",
          "Copia tu APK de Android 1.0.6 ARM64 en vohenn/gamedata/.",
          "Abre el juego desde Ports para preparar los datos. Espera a que finalice el primer arranque."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "SELECT + START cancela la instalación.",
          "SELECT + R3 muestra u oculta los FPS."
        ]
      }
    ],
    "estado": "Disponible",
    "lanzamiento": true,
    "fecha": "2026-12-28",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/vohenn-2026-12-28/vohenn.zip",
    "resumen": "1.0.6",
    "nota": "Usa tu propia copia de la edición indicada. Haz una copia de tus partidas antes de actualizar.",
    "fps": null,
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/vohenn-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "wonder-boy",
    "fps": {
      "promedio": 30,
      "estimado": false
    },
    "titulo": "Wonder Boy: The Dragon’s Trap",
    "tituloDetalle": "Wonder Boy: The Dragon’s Trap — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-wonder-boy.webp",
    "creditoImagen": "Carátula · Steam",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Otros",
    "estado": "Disponible",
    "fecha": "2026-12-28",
    "color": "pink",
    "ejemplo": false,
    "descripcion": "Port de la edición Android con preparación automática y perfil de rendimiento que ajusta el mínimo de GPU según la temperatura.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Wonder Boy.sh y la carpeta wonderboy juntos en ports de la microSD.",
          "Coloca tu APK Android 1.1.0 (105) ARM64 y OBB main.103 en wonderboy/gamedata/. También sirve un XAPK completo de esa edición. Consulta VERSION REQUERIDA.txt.",
          "Abre Wonder Boy desde Ports. La primera apertura prepara los datos con una barra de progreso. Las siguientes aperturas reutilizan lo instalado."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "R3 muestra u oculta los FPS. El contador empieza oculto.",
          "SELECT + START cancela la preparación o sale del juego. Vuelve a abrir el port para continuar la preparación.",
          "Conserva home, userdata y saves al actualizar."
        ]
      }
    ],
    "nota": "Usa tu propia copia de la edición indicada. Haz una copia de tus partidas antes de actualizar.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/wonder-boy-2026-12-28/wonder-boy.zip",
    "repositorio": "",
    "lanzamiento": true,
    "resumen": "1.1.0 (105) + OBB main.103",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/wonder-boy-2026-12-28",
    "origen": "Android"
  },
  {
    "id": "bzzzt",
    "titulo": "Bzzzt",
    "version": "R2",
    "resumen": "Windows x64 · Unity 2021.3.34f1",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "fecha": "2026-12-28",
    "imagen": "assets/juegos/bzzzt.jpg",
    "creditoImagen": "Arte del juego · Nintendo",
    "fuenteImagen": "https://www.nintendo.com/en-ca/store/products/bzzzt-switch/",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "repositorio": "https://github.com/Riosporteador124/bzzzt-r36s",
    "descarga": "https://github.com/Riosporteador124/bzzzt-r36s/releases/download/r36s-2026-12-28/bzzzt-r36s.zip",
    "tienda": "https://store.steampowered.com/app/1293170/",
    "nombreTienda": "Steam",
    "descripcion": "Windows x64 · Unity 2021.3.34f1. Necesitas los datos originales de tu copia de Windows. Guarda los originales fuera de gamedata. El preparador borra los archivos usados tras verificar la instalación.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el ZIP en ports/ y deja el lanzador junto a bzzzt/.",
          "En bzzzt/gamedata/ coloca Bzzzt_Data y MonoBleedingEdge/etc. Deja 2 GiB libres adicionales.",
          "Abre el juego desde Ports o usa Preparar en Windows.cmd. Consulta el repositorio para preparar sin conexión."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "Cruceta o stick izquierdo para moverte. Start pausa la partida.",
          "R3 alterna los FPS. Guarda antes de salir con Select + Start.",
          "Al actualizar conserva bzzzt/saves/state/external/."
        ]
      }
    ],
    "nota": "Revisa los requisitos de tu consola y firmware en el repositorio antes de instalar.",
    "fps": null,
    "release": "https://github.com/Riosporteador124/bzzzt-r36s/releases/tag/r36s-2026-12-28",
    "origen": "PC"
  },
  {
    "id": "maiden-cops",
    "titulo": "Maiden Cops",
    "version": "v2.1",
    "resumen": "Windows 1.2.2 · Unity 2020.3.48f1",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "fecha": "2026-12-28",
    "imagen": "assets/juegos/maiden-cops.jpg",
    "creditoImagen": "Arte del juego · Nintendo eShop",
    "fuenteImagen": "https://ec.nintendo.com/HK/zh/titles/70010000092184",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "repositorio": "https://github.com/Riosporteador124/maiden-cops-r36s",
    "descarga": "https://github.com/Riosporteador124/maiden-cops-r36s/releases/download/r36s-2026-12-28/maiden-cops-r36s.zip",
    "tienda": "https://store.steampowered.com/app/2012670/",
    "nombreTienda": "Steam",
    "fps": {
      "promedio": 57.5,
      "estimado": true
    },
    "descripcion": "Windows 1.2.2 · Unity 2020.3.48f1. Necesitas los datos originales de tu copia de Windows. Guarda los originales fuera de gamedata. El preparador borra los archivos usados tras verificar la instalación.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el ZIP en ports/ y deja el lanzador junto a maidencops-pc/.",
          "En maidencops-pc/gamedata/ coloca Maiden Cops_Data y MonoBleedingEdge/etc. Reserva 3,5 GiB adicionales.",
          "Abre el juego desde Ports o usa Preparar en Windows.cmd. Consulta el repositorio para preparar sin conexión."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "Cruceta y stick izquierdo para moverte y navegar. Las diagonales se normalizan.",
          "R3 alterna los FPS. Guarda antes de salir con Select + Start.",
          "Al actualizar conserva maidencops-pc/saves/."
        ]
      }
    ],
    "nota": "Revisa los requisitos de tu consola y firmware en el repositorio antes de instalar.",
    "release": "https://github.com/Riosporteador124/maiden-cops-r36s/releases/tag/r36s-2026-12-28",
    "origen": "PC"
  },
  {
    "id": "max-payne-2",
    "titulo": "Max Payne 2",
    "version": "5f",
    "resumen": "Windows x86 · Edición española",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "fecha": "2026-12-27",
    "imagen": "assets/juegos/max-payne-2.jpg",
    "creditoImagen": "Arte del juego · Gameplayscassi",
    "fuenteImagen": "https://www.gameplayscassi.com.br/ofertas/produtos/jogos/max-payne-2-the-fall-of-max-payne/",
    "consolas": [
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Otros",
    "repositorio": "https://github.com/Riosporteador124/max-payne-2-r36s",
    "descarga": "https://github.com/Riosporteador124/max-payne-2-r36s/releases/download/r36s-2026-12-27/max-payne-2-r36s.zip",
    "tienda": "https://store.steampowered.com/app/12150/",
    "nombreTienda": "Steam",
    "fps": {
      "promedio": 38,
      "estimado": false
    },
    "descripcion": "Windows x86 · Edición española. La edición de Steam no garantiza los archivos en español que exige 5f. Comprueba MP2_Spanish.ras antes de comprar.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el ZIP en ports/ y deja el lanzador junto a maxpayne2/.",
          "En maxpayne2/gamedata/ coloca el contenido de la instalación española con MaxPayne2.exe, las DLL, e2driver, movies y los ocho MP2_*.ras.",
          "Abre el juego desde Ports para verificar los archivos de PC. Requiere ARM64 y GLES 3."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "Stick izquierdo para moverte, derecho para la cámara y R2 para disparar. Start abre el menú.",
          "R3 alterna los FPS. Guarda antes de salir con Select + Start.",
          "Al actualizar conserva maxpayne2/gamedata/."
        ]
      }
    ],
    "nota": "Revisa los requisitos de tu consola y firmware en el repositorio antes de instalar.",
    "release": "https://github.com/Riosporteador124/max-payne-2-r36s/releases/tag/r36s-2026-12-27",
    "origen": "PC"
  },
  {
    "id": "momodora-moonlit-farewell",
    "titulo": "Momodora: Moonlit Farewell",
    "version": "R9",
    "resumen": "Windows x64 · Compilación 17222096",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "fecha": "2026-12-27",
    "imagen": "assets/juegos/momodora-moonlit-farewell.jpg",
    "creditoImagen": "Arte del juego · Nintendo",
    "fuenteImagen": "https://www.nintendo.com/en-gb/Games/Nintendo-Switch-download-software/Momodora-Moonlit-Farewell-2739111.html",
    "consolas": [
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "repositorio": "https://github.com/Riosporteador124/momodora-moonlit-farewell-r36s",
    "descarga": "https://github.com/Riosporteador124/momodora-moonlit-farewell-r36s/releases/download/r36s-2026-12-27/momodora-moonlit-farewell-r36s.zip",
    "tienda": "https://store.steampowered.com/app/1747760/",
    "nombreTienda": "Steam",
    "fps": {
      "promedio": 35,
      "estimado": false
    },
    "descripcion": "Windows x64 · Compilación 17222096. Necesitas los datos originales de tu copia de Windows.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el ZIP en ports/ y deja el lanzador junto a momodoramf/.",
          "En momodoramf/gamedata/ coloca MomodoraMoonlitFarewell_Data y MonoBleedingEdge. Reserva 6 GiB adicionales.",
          "Abre el juego desde Ports o usa Preparar en Windows.cmd. Consulta el repositorio para preparar sin conexión."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "Botón inferior para saltar, derecho para esquivar, izquierdo para atacar y superior para usar objetos. R1 dispara y R2 permite correr.",
          "R3 alterna los FPS. Guarda antes de salir con Select + Start.",
          "Al actualizar conserva momodoramf/saves/."
        ]
      }
    ],
    "nota": "Revisa los requisitos de tu consola y firmware en el repositorio antes de instalar.",
    "release": "https://github.com/Riosporteador124/momodora-moonlit-farewell-r36s/releases/tag/r36s-2026-12-27",
    "origen": "PC"
  },
  {
    "id": "neon-abyss",
    "titulo": "Neon Abyss",
    "version": "R7",
    "resumen": "Windows x64 · Versión 1.5.3.1",
    "tipo": "port",
    "estado": "En pruebas",
    "lanzamiento": true,
    "fecha": "2026-12-27",
    "imagen": "assets/juegos/neon-abyss.jpg",
    "creditoImagen": "Arte del juego · Team17",
    "fuenteImagen": "https://www.team17.com/news/introducing-neon-abyss",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "repositorio": "https://github.com/Riosporteador124/neon-abyss-r36s",
    "descarga": "https://github.com/Riosporteador124/neon-abyss-r36s/releases/download/r36s-2026-12-27/neon-abyss-r36s.zip",
    "tienda": "https://store.steampowered.com/app/788100/",
    "nombreTienda": "Steam",
    "fps": {
      "promedio": 29.5,
      "estimado": true
    },
    "descripcion": "Windows x64 · Versión 1.5.3.1. Versión experimental. Se han observado picos de memoria y cortes de audio.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el ZIP en ports/ y deja el lanzador junto a neonabyss/.",
          "En neonabyss/gamedata/ coloca NeonAbyss_Data y MonoBleedingEdge. Reserva 5 GiB adicionales.",
          "Abre el juego desde Ports o usa Preparar en Windows.cmd. Consulta el repositorio para preparar sin conexión."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "Stick derecho para apuntar y disparar. R2 conserva la última dirección. L1 salta y R1 activa la habilidad.",
          "R3 alterna los FPS. Guarda antes de salir con Select + Start.",
          "Al actualizar conserva neonabyss/game/SavesDir/ y saves/."
        ]
      }
    ],
    "nota": "Revisa los requisitos de tu consola y firmware en el repositorio antes de instalar.",
    "release": "https://github.com/Riosporteador124/neon-abyss-r36s/releases/tag/r36s-2026-12-27",
    "origen": "PC"
  },
  {
    "id": "super-alloy-crush",
    "titulo": "Super Alloy Crush",
    "tituloDetalle": "Super Alloy Crush · R36S",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "resumen": "Windows b25114833 · Unity 2022.3.12f1 Mono",
    "color": "cyan",
    "imagen": "assets/juegos/super-alloy-crush.jpg",
    "creditoImagen": "Arte del juego · Superjump",
    "fuenteImagen": "https://www.superjumpmagazine.com/interview-creating-beat-em-up-sequel-super-alloy-crush/",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "fecha": "2026-12-23",
    "ejemplo": false,
    "descripcion": "Probado por Dani en dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. Necesitas tu copia original de PC. Guarda los originales en tu PC. Tras verificar la instalación, la consola elimina los archivos usados de gamedata. Conserva superalloy-pc/saves/ para proteger tus partidas.",
    "detalles": [
      {
        "titulo": "Versión requerida",
        "puntos": [
          "Windows b25114833 · Unity 2022.3.12f1 Mono"
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae super-alloy-crush-r36s.zip en ports/ de la microSD. Deja Super Alloy Crush PC.sh junto a superalloy-pc/.",
          "En ports/superalloy-pc/gamedata/ coloca los datos de tu copia original. Copia Super Alloy Crush_Data y MonoBleedingEdge/etc. También puedes copiar MonoBleedingEdge completa.",
          "Reserva 3,5 GiB adicionales. Conecta la consola a Internet para obtener los módulos oficiales de Unity durante el primer inicio.",
          "Abre Ports → Super Alloy Crush PC y espera a que termine la preparación. Si la cancelas, abre el port de nuevo para continuar."
        ]
      },
      {
        "titulo": "Comprobación de archivos",
        "puntos": [
          "Copia las carpetas completas. Estas rutas sirven para comprobar que quedaron en el lugar correcto.",
          "ports/superalloy-pc/gamedata/Super Alloy Crush_Data/Managed/Assembly-CSharp.dll",
          "ports/superalloy-pc/gamedata/MonoBleedingEdge/etc/mono/config"
        ]
      },
      {
        "titulo": "Preparación sin conexión",
        "puntos": [
          "Coloca en gamedata/ los dos instaladores oficiales de Unity de esta versión antes de abrir el port.",
          "UnitySetup-Android-Support-for-Editor-2022.3.12f1.exe",
          "UnitySetup64-2022.3.12f1.exe"
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "El port presenta un mando de Xbox a Unity. Las posiciones de la tabla sirven para leer los iconos de pantalla. El juego decide qué acción corresponde a cada botón.",
          "Cruceta o stick izquierdo · Mover al personaje y marcar direcciones para los ataques.",
          "A / B de Xbox · Botón inferior / derecho del grupo frontal.",
          "X / Y de Xbox · Botón izquierdo / superior del grupo frontal.",
          "L1 / R1 · Equivalen a LB / RB.",
          "L2 / R2 · Equivalen a LT / RT.",
          "L3 · Pulsa el stick izquierdo para enviar la pulsación del mando.",
          "R3 · pulsa el stick derecho · Mostrar u ocultar los FPS. El contador empieza oculto.",
          "Select + Start · Cancelar la preparación o salir del juego."
        ]
      },
      {
        "titulo": "Primeros movimientos con Kelly",
        "puntos": [
          "En el prólogo, prueba dos pulsaciones rápidas en la misma dirección para hacer una carrera corta.",
          "Pulsa salto una vez y vuelve a pulsarlo en el aire para practicar el doble salto.",
          "Encadena disparos y cambia de dirección antes del siguiente ataque. Practica primero en el entrenamiento para reconocer los iconos de cada acción."
        ]
      },
      {
        "titulo": "Cómo se adaptó",
        "puntos": [
          "El port convierte los shaders a OpenGL ES 3 y prepara los componentes de Unity y Mono. Ajusta el renderizado al panel y utiliza FMOD para el audio.",
          "El port usa texturas ASTC 6×6. Unity Input System recibe un mando virtual para evitar que la misma consola aparezca como un segundo jugador."
        ]
      },
      {
        "titulo": "Partidas y solución de problemas",
        "puntos": [
          "Antes de actualizar, copia ports/superalloy-pc/saves/ al PC. Conserva esa carpeta al instalar una versión nueva.",
          "Si gamedata queda vacía después de una preparación correcta, abre el juego desde Ports. Solo necesitas volver a copiar los originales para reinstalar.",
          "Si se queda en el arranque, espera a que termine la carga. Si vuelve a Ports, comprueba que copiaste el directorio Managed y la configuración de Mono de la misma compilación b25114833.",
          "Si regresa al menú, revisa ports/superalloy-pc/log.txt antes de volver a abrirlo. Compara la versión con superalloy-pc/VERSION REQUERIDA.txt. Al informar de un error, indica tu sistema, en qué paso ocurrió y el último mensaje del registro."
        ]
      },
      {
        "titulo": "Licencia MIT",
        "puntos": [
          "La licencia MIT cubre el código original y la documentación de Dani. El juego, sus recursos, las marcas y los componentes de terceros conservan sus propias condiciones."
        ]
      }
    ],
    "fps": {
      "promedio": 58.4,
      "estimado": true
    },
    "nota": "El ZIP del port no incluye el juego.",
    "descarga": "https://github.com/Riosporteador124/super-alloy-crush-r36s/releases/download/r36s-2026-12-23/super-alloy-crush-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/super-alloy-crush-r36s",
    "tienda": "https://store.steampowered.com/app/3092360/Super_Alloy_Crush/",
    "nombreTienda": "Steam",
    "release": "https://github.com/Riosporteador124/super-alloy-crush-r36s/releases/tag/r36s-2026-12-23",
    "origen": "PC"
  },
  {
    "id": "wild-guns-reloaded",
    "titulo": "Wild Guns Reloaded",
    "tituloDetalle": "Wild Guns Reloaded · R36S",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "resumen": "Windows x86 · Unity 5.5.0f3 Mono",
    "color": "gold",
    "imagen": "assets/juegos/wild-guns-reloaded.jpg",
    "creditoImagen": "Arte del juego · Nintendo",
    "fuenteImagen": "https://www.nintendo.com/nl-nl/Games/Nintendo-Switch-download-software/Wild-Guns-Reloaded-1364514.html",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "fecha": "2026-12-28",
    "ejemplo": false,
    "descripcion": "Paquete v4 a pantalla completa. PortCompat contempla DavOS. Respalda tus originales antes de preparar en Windows o consola. Tras verificar la instalación se eliminan los archivos utilizados de gamedata. Conserva game/data/ al actualizar.",
    "detalles": [
      {
        "titulo": "Versión requerida",
        "puntos": [
          "Windows x86 · Unity 5.5.0f3 Mono"
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae wild-guns-reloaded-r36s.zip en ports/ de la microSD. Deja Wild Guns Reloaded.sh junto a wildgunsreload/.",
          "En ports/wildgunsreload/gamedata/ coloca los datos de tu copia original. Copia una sola carpeta WildGunsReloaded_Data o un ZIP, RAR o 7Z que la contenga.",
          "Reserva 1,2 GB adicionales. Conecta la consola a Internet para obtener los módulos oficiales de Unity durante el primer inicio.",
          "Abre Ports → Wild Guns Reloaded y espera a que termine la preparación. Si la cancelas, abre el port de nuevo para continuar.",
          "En PC puedes usar Preparar en Windows.cmd. Guarda tus originales fuera de gamedata tanto en Windows como en consola."
        ]
      },
      {
        "titulo": "Comprobación de archivos",
        "puntos": [
          "Si elegiste la carpeta sin comprimir, comprueba que existe esta ruta.",
          "ports/wildgunsreload/gamedata/WildGunsReloaded_Data/Managed/Assembly-CSharp.dll"
        ]
      },
      {
        "titulo": "Preparación sin conexión",
        "puntos": [
          "Coloca en gamedata/ el módulo oficial de Unity de esta versión antes de abrir el port.",
          "UnitySetup-Android-Support-for-Editor-5.5.0f3.exe"
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Las letras corresponden al mando Xbox del manual de PC. Guíate por la posición del botón si la serigrafía de tu consola es distinta.",
          "Cruceta o stick izquierdo · Mover al personaje y apuntar en ocho direcciones.",
          "X · izquierda · Mantén para disparar. A corta distancia puedes golpear al enemigo.",
          "X varias veces · Pulsa rápidamente para lanzar el lazo.",
          "A · abajo · Saltar. Pulsa otra vez en el aire para hacer un doble salto.",
          "A mientras disparas · Rodar para esquivar.",
          "Y · arriba · Usar el ataque especial.",
          "R3 · pulsa el stick derecho · Mostrar u ocultar los FPS. El contador empieza oculto.",
          "Select + Start · Cancelar la preparación o salir del juego."
        ]
      },
      {
        "titulo": "Consejos de combate",
        "puntos": [
          "Mantén el disparo y mueve la mira en diagonal. Suelta el disparo para volver a desplazarte.",
          "Prueba el lazo con pulsaciones cortas y dispara mientras el enemigo está inmovilizado.",
          "Para esquivar sin saltar, empieza a disparar antes de pulsar el botón inferior."
        ]
      },
      {
        "titulo": "Cómo se adaptó",
        "puntos": [
          "El port prepara los recursos de Unity para Linux ARM64 con cargador ARMv7, SDL2 y OpenGL ES 3. La imagen ocupa todo el panel y conserva el encuadre. El modo local guarda partidas y clasificaciones en game/data.",
          "El port traduce las entradas del mando a las acciones del juego. El progreso y las clasificaciones se guardan en la microSD."
        ]
      },
      {
        "titulo": "Partidas y solución de problemas",
        "puntos": [
          "Antes de actualizar, copia ports/wildgunsreload/game/data/ al PC. Conserva esa carpeta al instalar una versión nueva.",
          "Si gamedata queda vacía después de una preparación correcta, abre el juego desde Ports. Solo necesitas volver a copiar los originales para reinstalar.",
          "Si no reconoce los datos, deja una sola copia de WildGunsReloaded_Data. Si usas un archivo comprimido, comprueba que contiene esa carpeta y retira la copia extraída de gamedata.",
          "Si regresa al menú, revisa ports/wildgunsreload/log.txt antes de volver a abrirlo. Compara la versión con wildgunsreload/VERSION REQUERIDA.txt. Al informar de un error, indica tu sistema, en qué paso ocurrió y el último mensaje del registro."
        ]
      },
      {
        "titulo": "Licencia MIT",
        "puntos": [
          "La licencia MIT cubre el código original y la documentación de Dani. El juego, sus recursos, las marcas y los componentes de terceros conservan sus propias condiciones."
        ]
      }
    ],
    "fps": {
      "promedio": 52.4,
      "estimado": true
    },
    "nota": "El ZIP del port no incluye el juego.",
    "descarga": "https://github.com/Riosporteador124/wild-guns-reloaded-r36s/releases/download/r36s-2026-12-28/wild-guns-reloaded-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/wild-guns-reloaded-r36s",
    "tienda": "https://store.steampowered.com/app/585910/Wild_Guns_Reloaded/",
    "nombreTienda": "Steam",
    "version": "v4",
    "release": "https://github.com/Riosporteador124/wild-guns-reloaded-r36s/releases/tag/r36s-2026-12-28",
    "origen": "PC"
  },
  {
    "id": "critadel",
    "titulo": "Critadel",
    "tituloDetalle": "Critadel · R36S",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "resumen": "Windows v1.1.007b · GameMaker Studio 2.3.7 VM",
    "color": "violet",
    "imagen": "assets/juegos/critadel.jpg",
    "creditoImagen": "Arte del juego · Epic Games Store",
    "fuenteImagen": "https://store.epicgames.com/p/critadel?lang=en-US",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "GameMaker",
    "fecha": "2026-12-23",
    "ejemplo": false,
    "descripcion": "Probado por Dani en dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. Necesitas tu copia original de PC. Guarda los originales en tu PC. Tras verificar la instalación, la consola elimina los archivos usados de gamedata. Conserva critadel-pc/userdata/ para proteger tus partidas.",
    "detalles": [
      {
        "titulo": "Versión requerida",
        "puntos": [
          "Windows v1.1.007b · GameMaker Studio 2.3.7 VM"
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae critadel-r36s.zip en ports/ de la microSD. Deja Critadel PC.sh junto a critadel-pc/.",
          "En ports/critadel-pc/gamedata/ coloca los datos de tu copia original. Copia juntos data.win, options.ini, text_test_0.txt y los 47 archivos audiogroup*.dat. La lista exacta está en tools/inputs.json.",
          "Reserva 500 MiB adicionales. La preparación se realiza sin Internet.",
          "Abre Ports → Critadel PC y espera a que termine la preparación. Si la cancelas, abre el port de nuevo para reintentar."
        ]
      },
      {
        "titulo": "Comprobación de archivos",
        "puntos": [
          "Coloca estos tres archivos junto a los 47 archivos de audio directamente en gamedata.",
          "ports/critadel-pc/gamedata/data.win",
          "ports/critadel-pc/gamedata/options.ini",
          "ports/critadel-pc/gamedata/text_test_0.txt"
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Esquema predeterminado del port. Puedes reasignar los botones en Opciones → Controles. L3 y R3 se pulsan presionando el stick correspondiente hacia dentro.",
          "Cruceta o stick izquierdo · Moverte y apuntar en ocho direcciones.",
          "Stick derecho · Apuntar en 360°. Tiene prioridad sobre la cruceta y el stick izquierdo.",
          "A / Abajo + A · Saltar o confirmar en menús. Abajo + A permite bajar de una plataforma.",
          "B · Esquivar o volver atrás en los menús.",
          "X o R1 · Disparar. Mantén para ráfagas o armas de carga.",
          "Y · Interactuar con cofres, puertas, personajes, tiendas y armas. Si no hay interacción cerca y falta munición en el cargador, recarga.",
          "L3 · Recargar manualmente incluso junto a objetos interactivos.",
          "L1 · Lanzar una granada o usar el objeto especial.",
          "L2 · Pulsa para el arma anterior o mantén para abrir la rueda de armas.",
          "R2 · Pulsa para el arma siguiente o mantén para cambiar al arma rápida.",
          "R3 · Fijar el objetivo.",
          "Select · toque corto · Abrir el mapa de la Torre.",
          "Start · Pausar y abrir la PDA.",
          "Select + R3 · Mostrar u ocultar los FPS. El contador empieza oculto.",
          "Select + Start · Cancelar la preparación o salir del juego."
        ]
      },
      {
        "titulo": "Cómo moverte y disparar a la vez",
        "puntos": [
          "Muévete con el stick izquierdo, apunta con el derecho y dispara con R1. Así puedes mantener ambos pulgares en los sticks.",
          "Si estás junto a un cofre y quieres recargar sin abrirlo, pulsa L3 en lugar de Y.",
          "Para ver los FPS sin fijar un objetivo, mantén Select antes de pulsar R3."
        ]
      },
      {
        "titulo": "Cómo se adaptó",
        "puntos": [
          "El preparador verifica los datos de GameMaker con bytecode 17 y aplica la receta v5 sin conexión en Linux ARM64. El mando se detecta al iniciar y los botones se pueden reasignar en Opciones → Controles.",
          "El port ajusta el encuadre a la pantalla y conserva las proporciones de la interfaz. Al importar una partida con los controles predeterminados de PC, adapta el esquema y conserva las asignaciones personalizadas."
        ]
      },
      {
        "titulo": "Partidas y solución de problemas",
        "puntos": [
          "Antes de actualizar, copia ports/critadel-pc/userdata/ al PC. Conserva esa carpeta al instalar una versión nueva.",
          "Si gamedata queda vacía después de una preparación correcta, abre el juego desde Ports. Solo necesitas volver a copiar los originales para reinstalar.",
          "Si falla la validación, cuenta los 50 archivos. Compara los nombres de los 47 audiogroup*.dat con tools/inputs.json y comprueba que data.win pertenece a la versión 1.1.007b.",
          "Si regresa al menú, revisa ports/critadel-pc/log.txt antes de volver a abrirlo. Compara la versión con critadel-pc/VERSION REQUERIDA.txt. Al informar de un error, indica tu sistema, en qué paso ocurrió y el último mensaje del registro."
        ]
      },
      {
        "titulo": "Licencia MIT",
        "puntos": [
          "La licencia MIT cubre el código original y la documentación de Dani. El juego, sus recursos, las marcas y los componentes de terceros conservan sus propias condiciones."
        ]
      }
    ],
    "fps": null,
    "nota": "El ZIP del port no incluye el juego.",
    "descarga": "https://github.com/Riosporteador124/critadel-r36s/releases/download/r36s-2026-12-23/critadel-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/critadel-r36s",
    "tienda": "https://store.steampowered.com/app/808010/Critadel/",
    "nombreTienda": "Steam",
    "release": "https://github.com/Riosporteador124/critadel-r36s/releases/tag/r36s-2026-12-23",
    "origen": "PC"
  },
  {
    "id": "alien-hominid-hd",
    "titulo": "Alien Hominid HD",
    "tituloDetalle": "Alien Hominid HD · R36S",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "resumen": "Pantalla completa",
    "color": "gold",
    "imagen": "assets/juegos/alien-hominid-hd.jpg",
    "creditoImagen": "Pantalla de título · The Behemoth",
    "fuenteImagen": "https://www.alienhominid.com/game/",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Otros",
    "fecha": "2026-12-23",
    "ejemplo": false,
    "descripcion": "Probado por Dani en dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. Necesitas tu propia copia original del juego de PC. El port utiliza los archivos directamente.",
    "detalles": [
      {
        "titulo": "Versión requerida",
        "puntos": [
          "Windows de 32 bits · The Behemoth",
          "Conserva la carpeta state al actualizar."
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae alien-hominid-hd-r36s.zip en ports/ de la microSD. Deja Alien Hominid HD.sh junto a la carpeta alienhominidhd/.",
          "Copia la carpeta data completa en ports/alienhominidhd/gamedata/. Comprueba que exista data/game/alien.pak y conserva game, levels, fonts, loc, sounds y music dentro de data.",
          "Abre Alien Hominid HD desde Ports. El lanzador reconoce los paquetes automáticamente. Mantén los .pak sin extraer."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Cruceta o stick izquierdo · movimiento",
          "A · saltar o aceptar / B · granada o volver",
          "X · disparar / Y · interactuar o usar vehículos",
          "Abajo + Y · cavar / L1 y R1 · rodar",
          "Start · pausar o saltar la introducción / Select · continuar con una moneda",
          "R3 · mostrar u ocultar los FPS",
          "Select + Start · salir"
        ]
      }
    ],
    "fps": null,
    "nota": "El port no incluye el juego.",
    "descarga": "https://github.com/Riosporteador124/alien-hominid-hd-r36s/releases/download/r36s-2026-12-23/alien-hominid-hd-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/alien-hominid-hd-r36s",
    "tienda": "https://store.steampowered.com/app/1285360/Alien_Hominid_HD/?l=spanish",
    "nombreTienda": "Steam",
    "fangame": false,
    "release": "https://github.com/Riosporteador124/alien-hominid-hd-r36s/releases/tag/r36s-2026-12-23",
    "origen": "PC"
  },
  {
    "id": "guilty-gear-x2-reload",
    "titulo": "Guilty Gear X2 #Reload",
    "tituloDetalle": "Guilty Gear X2 #Reload · R36S",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "resumen": "ZOO Digital Publishing",
    "color": "cyan",
    "imagen": "assets/juegos/guilty-gear-x2-reload.jpg",
    "creditoImagen": "Arte del juego · Fanatical",
    "fuenteImagen": "https://www.fanatical.com/en/game/guilty-gear-x-2-reload",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Otros",
    "fecha": "2026-12-23",
    "ejemplo": false,
    "descripcion": "Probado por Dani en dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. Necesitas tu propia copia original del juego de PC. El port utiliza los archivos directamente.",
    "detalles": [
      {
        "titulo": "Versión requerida",
        "puntos": [
          "Windows de 32 bits · ZOO Digital Publishing",
          "Conserva la carpeta state al actualizar."
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae guilty-gear-x2-reload-r36s.zip en ports/ de la microSD. Deja Guilty Gear X2 Reload.sh junto a la carpeta ggx2reload/.",
          "Copia la instalación de PC en ports/ggx2reload/gamedata/. Incluye ggx2.exe (1 818 624 bytes), los siete archivos cddata00.bin a cddata06.bin y music/22k/ con 01.ogg a 42.ogg.",
          "Abre Guilty Gear X2 Reload desde Ports. El lanzador comprueba el ejecutable y los tamaños. Pulsa Start y luego A para entrar en Arcade."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Cruceta o stick izquierdo · movimiento",
          "A · patada (K) / B · Slash (S)",
          "X · Heavy Slash (HS) / Y · puñetazo (P)",
          "L1 · provocación / R1 · Dust (D)",
          "L2 y R2 · teclas 9 y 7 respectivamente",
          "R3 · mostrar u ocultar los FPS",
          "Select + Start · salir"
        ]
      }
    ],
    "fps": {
      "promedio": 60,
      "estimado": false
    },
    "nota": "El port no incluye el juego.",
    "descarga": "https://github.com/Riosporteador124/guilty-gear-x2-reload-r36s/releases/download/r36s-2026-12-23/guilty-gear-x2-reload-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/guilty-gear-x2-reload-r36s",
    "tienda": "https://store.steampowered.com/app/314030/Guilty_Gear_X2_Reload/?l=spanish",
    "nombreTienda": "Steam",
    "fangame": false,
    "release": "https://github.com/Riosporteador124/guilty-gear-x2-reload-r36s/releases/tag/r36s-2026-12-23",
    "origen": "PC"
  },
  {
    "id": "pokemon-anil",
    "titulo": "Pokémon Añil",
    "tituloDetalle": "Pokémon Añil · R36S",
    "tipo": "port",
    "estado": "En pruebas",
    "lanzamiento": true,
    "resumen": "v4.14 para Windows",
    "color": "violet",
    "imagen": "assets/juegos/pokemon-anil.jpg",
    "creditoImagen": "Pantalla de título del fangame · Glitchworlds",
    "fuenteImagen": "https://glitchworlds.com/jeu/pokemon-anil-248",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "fecha": "2026-12-23",
    "ejemplo": false,
    "descripcion": "Probado por Dani en dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. Guarda una copia del fangame en tu PC. Tras verificar la preparación, la consola elimina los archivos de instalación usados en gamedata. Conserva userdata para mantener tus partidas. Buen rendimiento según las pruebas de Dani. Mantén R1 para acelerar el juego.",
    "detalles": [
      {
        "titulo": "Versión requerida",
        "puntos": [
          "v4.14 para Windows",
          "Motor mkxp-z ARM32 y preparador ARM64. El firmware debe admitir ejecución y gráficos ARM32."
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae pokemon-anil-r36s.zip en ports/ de la microSD. Deja Pokémon Añil.sh junto a la carpeta anil/.",
          "Copia el ZIP, RAR, 7Z o la carpeta original del fangame en ports/anil/gamedata/. No coloques ahí el ZIP del port.",
          "Abre Ports → Pokémon Añil. Espera a que termine la preparación de gráficos, sonido y archivos. Select + Start cancela la preparación. Abre el port de nuevo para continuar.",
          "Los siguientes arranques reutilizan los recursos preparados. Respalda anil/userdata/ antes de actualizar."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R1 mantenido · acelerar",
          "R3 · mostrar u ocultar los FPS",
          "Select + Start durante la preparación · cancelar y poder reanudar"
        ]
      }
    ],
    "fps": null,
    "nota": "El port no incluye el juego.",
    "descarga": "https://github.com/Riosporteador124/pokemon-anil-r36s/releases/download/r36s-2026-12-23/pokemon-anil-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/pokemon-anil-r36s",
    "tienda": "https://lostiefangames.com/juegos/pokemon-anil/",
    "nombreTienda": "Lostie Fangames",
    "fangame": true,
    "release": "https://github.com/Riosporteador124/pokemon-anil-r36s/releases/tag/r36s-2026-12-23",
    "origen": "PC"
  },
  {
    "id": "pokemon-awakening",
    "titulo": "Pokémon Awakening",
    "tituloDetalle": "Pokémon Awakening · R36S",
    "tipo": "port",
    "estado": "En pruebas",
    "lanzamiento": true,
    "resumen": "v1.1 SPA para Windows",
    "color": "pink",
    "imagen": "assets/juegos/pokemon-awakening.jpg",
    "creditoImagen": "Promoción original de la versión 1.0 · @PkmnAwakening",
    "fuenteImagen": "https://x.com/PkmnAwakening/status/1912524527017287778",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "fecha": "2026-12-23",
    "ejemplo": false,
    "descripcion": "Probado por Dani en dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. Guarda una copia del fangame en tu PC. Tras verificar la preparación, la consola elimina los archivos de instalación usados en gamedata. Conserva userdata para mantener tus partidas. Buen rendimiento según las pruebas de Dani. Mantén R1 para acelerar el juego.",
    "detalles": [
      {
        "titulo": "Versión requerida",
        "puntos": [
          "v1.1 SPA para Windows",
          "Motor mkxp-z ARM32 y preparador ARM64. El firmware debe admitir ejecución y gráficos ARM32."
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae pokemon-awakening-r36s.zip en ports/ de la microSD. Deja Pokémon Awakening.sh junto a la carpeta awakening/.",
          "Copia el ZIP, RAR, 7Z o la carpeta original del fangame en ports/awakening/gamedata/. No coloques ahí el ZIP del port.",
          "Abre Ports → Pokémon Awakening. Espera a que termine la preparación de gráficos, sonido y archivos. Select + Start cancela la preparación. Abre el port de nuevo para continuar.",
          "Los siguientes arranques reutilizan los recursos preparados. Respalda awakening/userdata/ antes de actualizar."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "R1 mantenido · acelerar",
          "R3 · mostrar u ocultar los FPS",
          "Select + Start durante la preparación · cancelar y poder reanudar"
        ]
      }
    ],
    "fps": null,
    "nota": "El port no incluye el juego.",
    "descarga": "https://github.com/Riosporteador124/pokemon-awakening-r36s/releases/download/r36s-2026-12-23/pokemon-awakening-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/pokemon-awakening-r36s",
    "tienda": "https://pokemonawakening.blogspot.com/p/descarga-del-juego.html",
    "nombreTienda": "página del proyecto",
    "fangame": true,
    "release": "https://github.com/Riosporteador124/pokemon-awakening-r36s/releases/tag/r36s-2026-12-23",
    "origen": "PC"
  },
  {
    "id": "warcraft-iii-r36s",
    "titulo": "Warcraft III",
    "tituloDetalle": "Warcraft III · PC a R36S",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "resumen": "PC clásico · 1.27b",
    "color": "gold",
    "imagen": "assets/juegos/warcraft-iii-r36s.jpg",
    "creditoImagen": "Arte del juego · PJS Games",
    "fuenteImagen": "https://www.pjsgames.com/products/warcraft-iii-reign-of-chaos-battle-net?currency=USD&variant=28165761499222",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "OpenRealm",
    "fecha": "2026-12-23",
    "ejemplo": false,
    "descripcion": "Adaptación de OpenRealm para ARM64 con SDL2, OpenGL ES 3 y FFmpeg. Requiere tu copia original de Warcraft III clásico 1.27b. Adquiere el juego en Battle.net.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el ZIP en ports/ y deja Warcraft III.sh junto a la carpeta warcraft3/.",
          "Copia war3.mpq y War3Patch.mpq en ports/warcraft3/gamedata/. Añade War3x.mpq y War3xlocal.mpq para The Frozen Throne.",
          "Copia Maps/ para partidas personalizadas y Movies/ para cinemáticas. Abre Ports → Warcraft III. La lupa junto a Un jugador cambia de edición."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Cruceta o stick izquierdo para mover la cámara. A selecciona, X da órdenes, Y abre el menú radial y B vuelve. L3 muestra los FPS.",
          "Select + Start para salir. Conserva state/ al actualizar."
        ]
      }
    ],
    "fps": {
      "promedio": 38.9,
      "estimado": true
    },
    "nota": "Compatible con dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. El ZIP no incluye los datos originales del juego.",
    "descarga": "https://github.com/Riosporteador124/warcraft-iii-r36s/releases/download/r36s-2026-12-23/warcraft-iii-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/warcraft-iii-r36s",
    "tienda": "https://shop.battle.net/product/warcraft-3-reforged",
    "nombreTienda": "Battle.net",
    "release": "https://github.com/Riosporteador124/warcraft-iii-r36s/releases/tag/r36s-2026-12-23",
    "origen": "PC"
  },
  {
    "id": "skullgirls-r36s",
    "titulo": "Skullgirls",
    "tituloDetalle": "Skullgirls · PC a R36S",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "resumen": "Recompilación ARM64",
    "color": "pink",
    "imagen": "assets/juegos/skullgirls-r36s.jpg",
    "creditoImagen": "Arte del juego · Nintendo",
    "fuenteImagen": "https://www.nintendo.com/en-za/Games/Nintendo-Switch-download-software/Skullgirls-2nd-Encore-1660834.html",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Otros",
    "fecha": "2026-12-23",
    "ejemplo": false,
    "descripcion": "Recompilación estática de x86 a ARM64 con SDL2, OpenGL ES 3 y FAudio. Usa tu copia original de Windows. Adquiere Skullgirls 2nd Encore en Steam. Versión requerida para Windows x86 con SkullGirls.exe de 4 711 936 bytes.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae el ZIP en ports/ y deja Skullgirls.sh junto a la carpeta skullgirls/.",
          "Copia SkullGirls.exe (4 711 936 bytes), LOCALE.txt y ProgressionInit.txt en ports/skullgirls/gamedata/. Comprueba el SHA-256 del ejecutable en el README.",
          "Copia data01/ con sus 17 .gfs y Salmon/ con los 12 .sal. Abre Ports → Skullgirls y espera la preparación automática de shaders. Se necesita Python 3."
        ]
      },
      {
        "titulo": "Controles",
        "puntos": [
          "Cruceta o stick izquierdo para moverte. A/B/X/Y/L1/R1 para ataques y L2/R2 para asistencias. R3 muestra los FPS.",
          "Select + Start para salir. Conserva state/ al actualizar."
        ]
      }
    ],
    "fps": {
      "promedio": 32.5,
      "estimado": true
    },
    "nota": "Compatible con dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. El ZIP no incluye los datos originales del juego.",
    "descarga": "https://github.com/Riosporteador124/skullgirls-r36s/releases/download/r36s-2026-12-23/skullgirls-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/skullgirls-r36s",
    "tienda": "https://store.steampowered.com/app/245170/Skullgirls_2nd_Encore/?l=spanish",
    "nombreTienda": "Steam",
    "release": "https://github.com/Riosporteador124/skullgirls-r36s/releases/tag/r36s-2026-12-23",
    "origen": "PC"
  },
  {
    "id": "contra-shattered-soldier-r36s",
    "titulo": "Contra Shattered Soldier",
    "tituloDetalle": "Contra Shattered Soldier · PS2 por Dani",
    "tipo": "port",
    "estado": "Disponible",
    "lanzamiento": true,
    "resumen": "Europa PAL",
    "color": "cyan",
    "imagen": "assets/juegos/contra-shattered-soldier-r36s.jpg",
    "creditoImagen": "Arte del juego · Cover Century",
    "fuenteImagen": "https://www.covercentury.com/index.php?f=Contra_Shattered_Soldier_PAL%28de%29-Front.jpg&l=c&p=ps2",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Otros",
    "fecha": "2026-12-23",
    "ejemplo": false,
    "descripcion": "Port de PS2 para Linux ARM64. Usa una ISO de tu propia copia original de la edición Europa PAL · SLES_512.84. Esta revisión corrige el arranque y la música PAL.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Contra Shattered Soldier.sh y la carpeta contrashatteredsoldier juntos en ports.",
          "Coloca una sola ISO de 4 698 669 056 bytes en contrashatteredsoldier/gamedata/.",
          "La ISO supera el límite de FAT32. Si existe disc.pal, el lanzador le da prioridad. No renombres la ISO a disc.pal.",
          "Abre el juego desde Ports y espera a que termine la verificación automática."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "Cruceta o stick izquierdo para moverte. R3 muestra los FPS. Select + Start para salir.",
          "Conserva la carpeta state al actualizar. Consulta logs/ports.log si el juego no arranca."
        ]
      },
      {
        "titulo": "Acciones del juego · botones de PS2",
        "puntos": [
          "□ · Disparar",
          "× · Saltar",
          "○ · Cargar el disparo",
          "L1 / R1 · Cambiar de arma",
          "L2 · Fijar la dirección de disparo mientras te mueves",
          "R2 · Apuntar sin desplazarte",
          "Start · Pausar",
          "La asignación física en R36S depende del perfil de controles."
        ]
      }
    ],
    "nota": "Descarga el port desde GitHub Releases. Coloca la ISO de tu copia original en ports/contrashatteredsoldier/gamedata/. No se incluyen el juego, la ISO ni un conversor.",
    "repositorio": "https://github.com/Riosporteador124/contra-shattered-soldier-r36s",
    "descarga": "https://github.com/Riosporteador124/contra-shattered-soldier-r36s/releases/download/r36s-2026-12-23/contra-shattered-soldier-r36s.zip",
    "fps": {
      "promedio": 50,
      "estimado": false
    },
    "release": "https://github.com/Riosporteador124/contra-shattered-soldier-r36s/releases/tag/r36s-2026-12-23",
    "origen": "PS2"
  },
  {
    "id": "bloody-roar-3-r36s",
    "titulo": "Bloody Roar 3",
    "tituloDetalle": "Bloody Roar 3 · PS2 por Dani",
    "tipo": "port",
    "estado": "En pruebas",
    "lanzamiento": true,
    "resumen": "R9 · Dibujo adaptativo y modo de dibujo completo",
    "color": "gold",
    "imagen": "assets/juegos/bloody-roar-3-r36s.jpg",
    "creditoImagen": "Arte del juego · Super Retro",
    "fuenteImagen": "https://superretro.com.au/products/06c2f1bf-e97e-11e9-efcf-965103cf37c9",
    "consolas": [
      "R36S",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Otros",
    "fecha": "2026-12-24",
    "ejemplo": false,
    "descripcion": "Port probado por Dani en dArkOSRE, dArkOSClone, dArkOSEN y ArkOSClone. Necesitas una ISO de tu copia original de PS2 en Español Latino v1.0 NTSC · SLUS_202.12.",
    "detalles": [
      {
        "titulo": "Novedades de R9",
        "puntos": [
          "Dibujo adaptativo activado de serie. En escenas exigentes, el motor reduce el trabajo de los cuadros intermedios que no llegan a la pantalla para mantener el ritmo del combate.",
          "Puedes elegir que se dibujen todos los cuadros. Cierra el juego, crea un archivo vacío llamado dibujar_todo.txt en ports/bloodyroar3/ y vuelve a abrirlo. Para recuperar el modo adaptativo, borra ese archivo y reinicia el juego.",
          "El lanzador conserva los perfiles de energía de la consola. El contador de FPS empieza oculto en cada sesión. Pulsa R3 para verlo.",
          "La revisión R9 (a041fdab) usa SDL2 y OpenGL ES 3 en Linux ARM64. Incluye la recompilación estática del ejecutable y de 68 programas vectoriales de PS2, 60 de VU1 y 8 de VU0.",
          "El ZIP ocupa 7,5 MiB, frente a los 21,3 MiB de la versión anterior."
        ]
      },
      {
        "titulo": "Actualizar sin perder partidas",
        "puntos": [
          "Sal con Select + Start y guarda una copia de bloodyroar3/gamedata/ y bloodyroar3/state/ en tu PC. La tarjeta de memoria está en state/br3.ps2.",
          "Extrae el nuevo ZIP dentro de ports/. Combina las carpetas y reemplaza los archivos del port. Conserva tu ISO y tus partidas.",
          "Abre Bloody Roar 3 desde Ports. Si la ISO sigue intacta, el lanzador reutiliza la verificación anterior."
        ],
        "numerado": true
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Bloody Roar 3.sh y la carpeta bloodyroar3 juntos en ports.",
          "Coloca una sola ISO de 585 076 736 bytes en bloodyroar3/gamedata/.",
          "No hace falta el BIN/CUE.",
          "Abre el juego desde Ports y espera a que termine la verificación automática."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "Cruceta o stick izquierdo para moverte. R3 muestra los FPS. Select + Start para salir.",
          "Conserva la carpeta state al actualizar. Consulta logs/ports.log si el juego no arranca."
        ]
      },
      {
        "titulo": "Acciones del juego · botones de PS2",
        "puntos": [
          "□ · Puñetazo",
          "× · Patada",
          "○ · Transformación o ataque de bestia",
          "R1 · Guardia fuerte",
          "Start · Iniciar o pausar",
          "La asignación física en R36S depende del perfil de controles."
        ]
      }
    ],
    "nota": "Descarga el port desde GitHub Releases. Coloca la ISO de tu copia original en ports/bloodyroar3/gamedata/. No se incluyen el juego, la ISO ni un conversor.",
    "repositorio": "https://github.com/Riosporteador124/bloody-roar-3-r36s",
    "descarga": "https://github.com/Riosporteador124/bloody-roar-3-r36s/releases/download/r36s-2026-12-24/bloody-roar-3-r36s.zip",
    "fps": {
      "promedio": 47.5,
      "estimado": true
    },
    "release": "https://github.com/Riosporteador124/bloody-roar-3-r36s/releases/tag/r36s-2026-12-24",
    "origen": "PS2"
  },
  {
    "id": "20xx",
    "titulo": "20XX",
    "tituloDetalle": "20XX — Port por Dani",
    "tipo": "port",
    "estado": "Jugable",
    "lanzamiento": true,
    "resumen": "Corre muy bien · 100 % jugable · Requiere NSP y tu propio prod.keys",
    "color": "cyan",
    "imagen": "assets/20xx.webp",
    "creditoImagen": "Arte promocional · Batterystaple Games / Steam",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Otros",
    "fecha": "2026-11-17",
    "ejemplo": false,
    "descripcion": "Port de la edición original de Switch con preparación automática desde Ports.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae 20XX.sh y la carpeta 20xx juntos en ports de la microSD.",
          "Coloca un solo NSP base v0 original de tu copia de 20XX para Switch (título 0100749009844000, ARM64) en 20xx/gamedata/. No admite la edición Windows ni actualizaciones NSP. Consulta VERSION REQUERIDA.txt para los requisitos de tu volcado.",
          "Coloca el archivo prod.keys de tu propia Nintendo Switch junto al NSP en 20xx/gamedata/ Mantén tus claves en privado.",
          "Abre 20XX desde Ports. La primera apertura prepara los datos. Las siguientes reutilizan la instalación. Si cancelas la preparación, vuelve a abrir el port para continuar."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "R3 muestra u oculta los FPS. El contador comienza oculto.",
          "SELECT + START cancela la preparación o sale del juego.",
          "Conserva la carpeta saves/ al actualizar para mantener tus partidas."
        ]
      }
    ],
    "nota": "El ZIP incluye el port y sus instrucciones. Aporta los archivos originales de la edición compatible; no incluye el juego ni claves.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/ports-2026-11-17-20xx-30xx/20XX_ADAPTADOR_DANI.zip",
    "repositorio": "",
    "fps": {
      "promedio": 35.5,
      "estimado": true
    },
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/ports-2026-11-17-20xx-30xx",
    "origen": "Switch"
  },
  {
    "id": "fifa-14-android",
    "titulo": "FIFA 14",
    "color": "cyan",
    "tipo": "port",
    "estado": "Disponible",
    "imagen": "assets/juegos/fifa-14-android.jpg",
    "creditoImagen": "Arte del juego · TechTudo",
    "fuenteImagen": "https://www.techtudo.com.br/noticias/2013/09/fifa-14-mantem-hegemonia-da-franquia-para-ios-e-android.ghtml",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "fecha": "2026-12-27",
    "descripcion": "Necesitas el APK completo con OBB integrado. Guarda una copia aparte. Tras verificar la instalación se borran los archivos utilizados de gamedata.",
    "tituloDetalle": "FIFA 14 · Android",
    "motor": "Otros",
    "ejemplo": false,
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae FIFA 14.sh y la carpeta fifa14 juntos en ports de la microSD.",
          "Coloca el APK completo Android FIFA 14 1.3.6 (136), paquete com.ea.game.fifa14_row, en fifa14/gamedata/. Esta edición incluye el OBB base y el motor ARMv7 dentro del APK. Consulta VERSION REQUERIDA.txt para comprobar el archivo compatible.",
          "Abre FIFA 14 desde Ports. La primera apertura extrae el motor y los datos incluidos en el APK. Las siguientes reutilizan la instalación."
        ]
      },
      {
        "titulo": "Controles y partidas",
        "puntos": [
          "R3 muestra u oculta los FPS. El contador empieza oculto.",
          "A pasa, B dispara, X o L1 da un pase al hueco, Y o R1 esprinta. En penales y tiros libres mantén B, apunta y suelta B. L3 activa el cursor en los menús.",
          "SELECT + START cancela la preparación o sale del juego. Vuelve a abrir el port para continuar la preparación.",
          "Conserva userdata, home y saves si existen."
        ]
      },
      {
        "titulo": "Mod opcional FC26 u otro mod compatible",
        "puntos": [
          "Coloca un OBB main.136.com.ea.game.fifa14_row.obb compatible con el motor 1.3.6 en fifa14/gamedata/mod/. También sirve un APK o ZIP del mod que contenga ese OBB.",
          "Al abrir desde Ports se instalan los datos del mod. La compatibilidad depende de la edición concreta del mod.",
          "Para volver a la base, retira el paquete de gamedata/mod/ y conserva el APK base en gamedata/. La siguiente preparación restaura los datos base."
        ]
      }
    ],
    "nota": "El ZIP incluye el port. Aporta los archivos originales de la edición compatible.",
    "descarga": "https://github.com/Riosporteador124/fifa-14-r36s/releases/download/r36s-2026-12-27/fifa-14-r36s.zip",
    "repositorio": "https://github.com/Riosporteador124/fifa-14-r36s",
    "lanzamiento": true,
    "version": "v2.3",
    "resumen": "1.3.6 · ARMv7 · Mod FC26 opcional",
    "fps": {
      "promedio": 29.5,
      "estimado": true
    },
    "release": "https://github.com/Riosporteador124/fifa-14-r36s/releases/tag/r36s-2026-12-27",
    "origen": "Android"
  },
  {
    "id": "pokemon-bizarre",
    "fps": {
      "promedio": 32.5,
      "estimado": true
    },
    "titulo": "Pokémon Bizarre",
    "tituloDetalle": "Pokémon Bizarre — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-pokemon-bizarre.webp",
    "creditoImagen": "Carátula · Whack a Hack",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "pink",
    "ejemplo": false,
    "descripcion": "Port de la edición de Windows con preparación automática.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Pokémon Bizarre.sh y la carpeta bizarre juntos en ports de la microSD.",
          "Coloca Pokémon Bizarre para Windows, como carpeta o archivo ZIP, RAR o 7z, en bizarre/gamedata/. También puedes copiar Game.ini y las carpetas Data, Graphics, Audio y Fonts. Si los recursos vienen en Game.rgssad, el port lo lee automáticamente.",
          "Abre Pokémon Bizarre desde Ports. La primera apertura verifica y prepara los datos con una barra de progreso. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "Mantén R1 para acelerar el juego.",
          "R3 muestra u oculta el contador de FPS. Empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar."
        ]
      }
    ],
    "nota": "El ZIP contiene el port. Aporta los datos originales del juego y conserva userdata al actualizar. El motor requiere soporte ARM32 y el preparador usa ARM64.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/ports-2026-11-07/BIZARRE_ADAPTADOR_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/ports-2026-11-07",
    "origen": "PC"
  },
  {
    "id": "pokemon-consonancia",
    "fps": {
      "promedio": 32.5,
      "estimado": true
    },
    "titulo": "Pokémon Consonancia",
    "tituloDetalle": "Pokémon Consonancia — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-pokemon-consonancia.webp",
    "creditoImagen": "Carátula · Whack a Hack",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "violet",
    "ejemplo": false,
    "descripcion": "Port de la edición de Windows con preparación automática.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Pokémon Consonancia.sh y la carpeta consonancia juntos en ports de la microSD.",
          "Coloca Pokémon Consonancia 1.3 para Windows, como carpeta o archivo ZIP, RAR o 7z, en consonancia/gamedata/. También puedes copiar Game.ini y las carpetas Data, Graphics, Audio y Fonts. Si los recursos vienen en Game.rgssad, el port lo lee automáticamente.",
          "Abre Pokémon Consonancia desde Ports. La primera apertura verifica y prepara los datos con una barra de progreso. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "Mantén R1 para acelerar el juego.",
          "R3 muestra u oculta el contador de FPS. Empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar."
        ]
      }
    ],
    "nota": "El ZIP contiene el port. Aporta los datos originales del juego y conserva userdata al actualizar. El motor requiere soporte ARM32 y el preparador usa ARM64.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/ports-2026-11-07/CONSONANCIA_ADAPTADOR_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/ports-2026-11-07",
    "origen": "PC"
  },
  {
    "id": "pokemon-frontera-digital",
    "fps": {
      "promedio": 32.5,
      "estimado": true
    },
    "titulo": "Pokémon La Frontera Digital",
    "tituloDetalle": "Pokémon La Frontera Digital — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-pokemon-frontera-digital.webp",
    "creditoImagen": "Carátula · Whack a Hack",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "cyan",
    "ejemplo": false,
    "descripcion": "Port de la edición de Windows con preparación automática.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Pokémon La Frontera Digital.sh y la carpeta frontera-digital juntos en ports de la microSD.",
          "Coloca Pokémon La Frontera Digital v0.7.8 para Windows, como carpeta o archivo ZIP, RAR o 7z, en frontera-digital/gamedata/. También puedes copiar Game.ini y las carpetas Data, Graphics, Audio y Fonts. Si los recursos vienen en Game.rgssad, el port lo lee automáticamente.",
          "Abre Pokémon La Frontera Digital desde Ports. La primera apertura verifica y prepara los datos con una barra de progreso. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "Mantén R1 para acelerar el juego.",
          "R3 muestra u oculta el contador de FPS. Empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar."
        ]
      }
    ],
    "nota": "El ZIP contiene el port. Aporta los datos originales del juego y conserva userdata al actualizar. El motor requiere soporte ARM32 y el preparador usa ARM64.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/ports-2026-11-07/FRONTERA_DIGITAL_ADAPTADOR_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/ports-2026-11-07",
    "origen": "PC"
  },
  {
    "id": "pokemon-gadir",
    "fps": {
      "promedio": 32.5,
      "estimado": true
    },
    "titulo": "Pokémon Gadir",
    "tituloDetalle": "Pokémon Gadir — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-pokemon-gadir.webp",
    "creditoImagen": "Carátula · Whack a Hack",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "pink",
    "ejemplo": false,
    "descripcion": "Port de la edición de Windows con preparación automática.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Pokémon Gadir.sh y la carpeta gadir juntos en ports de la microSD.",
          "Coloca Pokémon Gadir Deluxe DLC v1.1.1 para Windows, como carpeta o archivo ZIP, RAR o 7z, en gadir/gamedata/. También puedes copiar Game.ini y las carpetas Data, Graphics, Audio y Fonts. Si los recursos vienen en Game.rgssad, el port lo lee automáticamente.",
          "Abre Pokémon Gadir desde Ports. La primera apertura verifica y prepara los datos con una barra de progreso. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "Mantén R1 para acelerar el juego.",
          "R3 muestra u oculta el contador de FPS. Empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar."
        ]
      }
    ],
    "nota": "El ZIP contiene el port. Aporta los datos originales del juego y conserva userdata al actualizar. El motor requiere soporte ARM32 y el preparador usa ARM64.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/ports-2026-11-07/GADIR_ADAPTADOR_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/ports-2026-11-07",
    "origen": "PC"
  },
  {
    "id": "pokemon-opalo",
    "fps": {
      "promedio": 32.5,
      "estimado": true
    },
    "titulo": "Pokémon Ópalo",
    "tituloDetalle": "Pokémon Ópalo — Port por Dani",
    "tipo": "port",
    "imagen": "assets/pokemon-opalo.webp",
    "creditoImagen": "Carátula · Whack a Hack",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "violet",
    "ejemplo": false,
    "descripcion": "Port de la edición de Windows con preparación automática.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Pokémon Ópalo.sh y la carpeta opalo juntos en ports de la microSD.",
          "Coloca Pokémon Ópalo v2.11 para Windows, como carpeta o archivo ZIP, RAR o 7z, en opalo/gamedata/. También puedes copiar Game.ini y las carpetas Data, Graphics, Audio y Fonts. Si los recursos vienen en Game.rgssad, el port lo lee automáticamente.",
          "Abre Pokémon Ópalo desde Ports. La primera apertura verifica y prepara los datos con una barra de progreso. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "Mantén R1 para acelerar el juego.",
          "R3 muestra u oculta el contador de FPS. Empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar."
        ]
      }
    ],
    "nota": "El ZIP contiene el port. Aporta los datos originales del juego y conserva userdata al actualizar. El motor requiere soporte ARM32 y el preparador usa ARM64.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/ports-2026-11-07/OPALO_ADAPTADOR_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/ports-2026-11-07",
    "origen": "PC"
  },
  {
    "id": "pokemon-tectonic",
    "fps": {
      "promedio": 32.5,
      "estimado": true
    },
    "titulo": "Pokémon Tectonic",
    "tituloDetalle": "Pokémon Tectonic — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-pokemon-tectonic.webp",
    "creditoImagen": "Logo · Sitio oficial de Pokémon Tectonic",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "gold",
    "ejemplo": false,
    "descripcion": "Port de la edición de Windows con preparación automática.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Pokémon Tectonic.sh y la carpeta tectonic juntos en ports de la microSD.",
          "Coloca Pokémon Tectonic 3.4.2 para Windows, como carpeta o archivo ZIP, RAR o 7z, en tectonic/gamedata/. También puedes copiar Game.ini y las carpetas Data, Graphics, Audio y Fonts. Si los recursos vienen en Game.rgssad, el port lo lee automáticamente.",
          "Abre Pokémon Tectonic desde Ports. La primera apertura verifica y prepara los datos con una barra de progreso. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "Mantén R1 para acelerar el juego.",
          "R3 muestra u oculta el contador de FPS. Empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar."
        ]
      }
    ],
    "nota": "El ZIP contiene el port. Aporta los datos originales del juego y conserva userdata al actualizar. El motor requiere soporte ARM32 y el preparador usa ARM64.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/ports-2026-11-07/TECTONIC_ADAPTADOR_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/ports-2026-11-07",
    "origen": "PC"
  },
  {
    "id": "pokemon-titan",
    "fps": {
      "promedio": 23.5,
      "estimado": true
    },
    "titulo": "Pokémon Titán",
    "tituloDetalle": "Pokémon Titán — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-pokemon-titan.webp",
    "creditoImagen": "Carátula · Whack a Hack",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "gold",
    "ejemplo": false,
    "descripcion": "Port de la edición de Windows con preparación automática.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Pokémon Titán.sh y la carpeta titan juntos en ports de la microSD.",
          "Coloca Pokémon Titán v2.10 para Windows, como carpeta o archivo ZIP, RAR o 7z, en titan/gamedata/. También puedes copiar Game.ini y las carpetas Data, Graphics, Audio y Fonts. Si los recursos vienen en Game.rgssad, el port lo lee automáticamente.",
          "Abre Pokémon Titán desde Ports. La primera apertura verifica y prepara los datos con una barra de progreso. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "Mantén R1 para acelerar el juego.",
          "R3 muestra u oculta el contador de FPS. Empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar."
        ]
      }
    ],
    "nota": "El ZIP contiene el port. Aporta los datos originales del juego y conserva userdata al actualizar. El motor requiere soporte ARM32 y el preparador usa ARM64.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/ports-2026-11-07/TITAN_ADAPTADOR_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/ports-2026-11-07",
    "origen": "PC"
  },
  {
    "id": "pokemon-z",
    "fps": {
      "promedio": 32.5,
      "estimado": true
    },
    "titulo": "Pokémon Z",
    "tituloDetalle": "Pokémon Z — Port por Dani",
    "tipo": "port",
    "imagen": "assets/proximamente-pokemon-z.webp",
    "creditoImagen": "Carátula · Whack a Hack",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "gold",
    "ejemplo": false,
    "descripcion": "Port de la edición de Windows con preparación automática.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Pokémon Z.sh y la carpeta pokemon-z juntos en ports de la microSD.",
          "Coloca Pokémon Z v2.18 para Windows, como carpeta o archivo ZIP, RAR o 7z, en pokemon-z/gamedata/. También puedes copiar Game.ini y las carpetas Data, Graphics, Audio y Fonts. Si los recursos vienen en Game.rgssad, el port lo lee automáticamente.",
          "Abre Pokémon Z desde Ports. La primera apertura verifica y prepara los datos con una barra de progreso. Las siguientes reutilizan lo preparado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "Mantén R1 para acelerar el juego.",
          "R3 muestra u oculta el contador de FPS. Empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar."
        ]
      }
    ],
    "nota": "El ZIP contiene el port. Aporta los datos originales del juego y conserva userdata al actualizar. El motor requiere soporte ARM32 y el preparador usa ARM64.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/ports-2026-11-07/POKEMON_Z_ADAPTADOR_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/ports-2026-11-07",
    "origen": "PC"
  },
  {
    "id": "pokemon-iberia",
    "titulo": "Pokémon Iberia",
    "tituloDetalle": "Pokémon Iberia — Port por Dani",
    "fps": {
      "promedio": 32.5,
      "estimado": true
    },
    "tipo": "port",
    "imagen": "assets/iberia-pantalla-titulo.webp",
    "creditoImagen": "Pantalla de título de Pokémon Iberia · EricLostie",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "RPG Maker XP",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "gold",
    "ejemplo": false,
    "descripcion": "Port para la familia R36. Usa los archivos de Pokémon Iberia original V2.03 para Windows y los prepara en la consola.",
    "detalles": [
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae IBERIA_DANI.zip en ports de la microSD. Pokémon Iberia.sh y la carpeta iberia deben quedar juntos.",
          "Copia Game.rgssad, Game.ini y las carpetas Audio y Fonts de Pokémon Iberia original V2.03 en iberia/gamedata/.",
          "Abre Pokémon Iberia desde Ports. La primera apertura prepara los datos automáticamente. Espera a que termine.",
          "Las siguientes aperturas reutilizan lo instalado."
        ]
      },
      {
        "titulo": "Controles adicionales",
        "puntos": [
          "Mantén R1 para acelerar los diálogos y el movimiento.",
          "R3 muestra u oculta el contador de FPS, que empieza oculto.",
          "SELECT + START cancela la preparación. Vuelve a abrir el port para continuar."
        ]
      },
      {
        "titulo": "Requisitos del firmware",
        "puntos": [
          "Python 3 y compatibilidad con ejecución ARM32 y gráficos EGL/GLES ARM32."
        ]
      }
    ],
    "nota": "El ZIP requiere los datos originales del juego. Al actualizar, conserva userdata para mantener tu partida.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/pokemon-iberia-testing/IBERIA_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/pokemon-iberia-testing",
    "origen": "PC"
  },
  {
    "id": "cuphead",
    "fps": {
      "promedio": 33.3,
      "estimado": true
    },
    "titulo": "Cuphead Android",
    "tituloDetalle": "Cuphead Android — Port por Dani",
    "tipo": "port",
    "imagen": "assets/cuphead-oficial.webp",
    "creditoImagen": "Carátula oficial · Studio MDHR",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "gold",
    "ejemplo": false,
    "descripcion": "Port de Cuphead Android por Dani. Requiere el APK 1.0.2 ARM64.",
    "detalles": [
      {
        "titulo": "Imagen",
        "puntos": [
          "Selector 4:3 o 16:9. El modo 4:3 puede conservar limitaciones del HUD y 16:9 mantiene el encuadre original.",
          "Atlas comprimidos, corrección de shaders para los sprites y menos comprobaciones repetidas de fuentes.",
          "El lanzador corregido reconoce y reutiliza los datos preparados compatibles."
        ]
      },
      {
        "titulo": "Contador de FPS",
        "puntos": [
          "R3 muestra u oculta el contador de FPS.",
          "El contador empieza oculto y muestra los FPS medidos durante la partida."
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Cuphead.sh y la carpeta cuphead directamente en ports de la microSD. Déjalos juntos, sin una carpeta adicional alrededor.",
          "Coloca tu APK compatible en cuphead/gamedata/. Se requiere Android 1.0.2, ARM64, paquete com.gabedeveloper.cuphead.",
          "Abre el juego desde Ports. La primera apertura prepara los datos automáticamente y muestra el progreso. Puede tardar bastante, especialmente en Cuphead.",
          "Mantén la consola con alimentación y encendida durante la preparación. SELECT + START cancela. Al volver a abrir se reutiliza lo que ya terminó.",
          "Las siguientes aperturas utilizan los datos preparados. La instalación en la consola funciona sin Windows ni internet."
        ]
      },
      {
        "titulo": "Actualización y partidas",
        "puntos": [
          "Para actualizar, fusiona las carpetas y conserva home, userdata, saves y los datos preparados. Una instalación compatible se reutiliza."
        ]
      }
    ],
    "nota": "El ZIP contiene únicamente el port. Debes aportar tu propio APK compatible.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/r36max-testing-2026-11-07/CUPHEAD_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/r36max-testing-2026-11-07",
    "origen": "Android"
  },
  {
    "id": "blasphemous",
    "fps": {
      "promedio": 29.5,
      "estimado": true
    },
    "titulo": "Blasphemous (Android)",
    "tituloDetalle": "Blasphemous — Port por Dani",
    "tipo": "port",
    "imagen": "assets/blasphemous-oficial.webp",
    "creditoImagen": "Carátula oficial · The Game Kitchen · Team17",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "motor": "Unity",
    "estado": "Jugable",
    "fecha": "2026-11-07",
    "color": "pink",
    "ejemplo": false,
    "descripcion": "Port de Blasphemous por Dani con presentación 4:3 y texturas preparadas para la consola.",
    "detalles": [
      {
        "titulo": "Imagen",
        "puntos": [
          "Presentación 4:3 con ataques, sangre e interfaz visibles.",
          "Texturas preparadas para la consola y reserva temporal de memoria comprimida para aliviar la falta de RAM. El efecto sobre los FPS depende de la carga.",
          "El lanzador reutiliza los datos preparados."
        ]
      },
      {
        "titulo": "Contador de FPS",
        "puntos": [
          "L3 muestra u oculta el contador de FPS. R3 conserva el mapa.",
          "El contador empieza oculto y muestra los FPS medidos durante la partida."
        ]
      },
      {
        "titulo": "Instalación",
        "numerado": true,
        "puntos": [
          "Extrae Blasphemous.sh y la carpeta blasphemous-research directamente en ports de la microSD. Déjalos juntos, sin una carpeta adicional alrededor.",
          "Coloca tu APK compatible en blasphemous-research/gamedata/. Se requiere Android 1.9.0 (38), ARM64.",
          "Abre el juego desde Ports. La primera apertura prepara los datos automáticamente y muestra el progreso. Puede tardar bastante.",
          "Mantén la consola con alimentación y encendida durante la preparación. SELECT + START cancela. Al volver a abrir se reutiliza lo que ya terminó.",
          "Las siguientes aperturas utilizan los datos preparados. La instalación en la consola funciona sin Windows ni internet."
        ]
      },
      {
        "titulo": "Actualización y partidas",
        "puntos": [
          "Para actualizar, fusiona las carpetas y conserva home, userdata, saves y los datos preparados. Una instalación compatible se reutiliza."
        ]
      }
    ],
    "nota": "El ZIP contiene únicamente el port. Debes aportar tu propio APK compatible.",
    "descarga": "https://github.com/Riosporteador124/ports-by-dani/releases/download/r36max-testing-2026-11-07/BLASPHEMOUS_DANI.zip",
    "repositorio": "",
    "release": "https://github.com/Riosporteador124/ports-by-dani/releases/tag/r36max-testing-2026-11-07",
    "origen": "Android"
  },
  {
    "titulo": "El Padrino",
    "id": "el-padrino",
    "estado": "Próximamente",
    "tipo": "port",
    "motor": "",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "color": "gold",
    "fecha": "",
    "descripcion": "Port de la versión original de Xbox para R36S, R36S Max, R36 Ultra, R36 Ultra X y R36 Max V2. La fecha y los requisitos de instalación se anunciarán con la descarga.",
    "imagen": "assets/juegos/el-padrino.jpg",
    "fuenteImagen": "https://gamesdb.launchbox-app.com/games/images/5111-the-godfather-the-game",
    "creditoImagen": "Imagen de referencia · Carátula de PS2",
    "origen": "Xbox"
  },
  {
    "titulo": "Total Overdose",
    "id": "total-overdose",
    "estado": "Próximamente",
    "tipo": "port",
    "motor": "",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "color": "gold",
    "fecha": "",
    "descripcion": "Port de la versión original de Xbox para R36S, R36S Max, R36 Ultra, R36 Ultra X y R36 Max V2. La fecha y los requisitos de instalación se anunciarán con la descarga.",
    "imagen": "assets/juegos/total-overdose.jpg",
    "fuenteImagen": "https://gamestationx.online/product/total-overdose-ps2/",
    "creditoImagen": "Imagen de referencia · Carátula de PS2",
    "origen": "Xbox"
  },
  {
    "titulo": "Scarface: The World Is Yours",
    "id": "scarface",
    "estado": "Próximamente",
    "tipo": "port",
    "motor": "",
    "consolas": [
      "R36S",
      "R36S Max",
      "R36 Ultra",
      "R36 Ultra X",
      "R36 Max V2"
    ],
    "color": "gold",
    "fecha": "",
    "descripcion": "Port de la versión original de Xbox para R36S, R36S Max, R36 Ultra, R36 Ultra X y R36 Max V2. La fecha y los requisitos de instalación se anunciarán con la descarga.",
    "imagen": "assets/juegos/scarface.png",
    "fuenteImagen": "https://www.walmart.com/ip/Scarface-The-World-Is-Yours-PS2-PlayStation-2/5255663930",
    "creditoImagen": "Imagen de referencia · Carátula de PS2",
    "origen": "Xbox"
  }
];
