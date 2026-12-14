# Historial de cambios

## 4.0.0

Una pestaña Placa para llevar el circuito a una placa de circuito impreso con KiCad por detrás, una cinta que cambia con la vista, una protoboard mejor armada y piezas con modelo SPICE.

### Nuevo

- Conectar un asistente instala de un clic en Claude Desktop (guarda un paquete .mcpb de unos 9 KB que arranca el Kirchi ya instalado) y en VS Code (botón que abre VS Code con Kirchi listo), y para los demás (Claude Code, Cursor, Codex y otros clientes MCP) trae cuatro pasos cortos: eliges qué tiene tu archivo, copias el bloque y ves cómo queda.
- La pestaña Placa lleva el circuito a una placa de circuito impreso sin salir de Kirchi. «Generar placa» coloca las piezas del esquema con su huella de KiCad, juntas y con una línea amarilla por cada conexión que falta, y las acomoda en orden: parte de los pines de los integrados, alinea cada pieza a las columnas de la rejilla de 2.54 mm, deja las resistencias y los capacitores en hileras parejas y pone cada referencia fuera del cuerpo de su pieza. Después se acomodan arrastrando y girándolas (`R` y `Shift+R`), y la placa se dibuja con las capas, los pads y las siluetas reales. Si el esquema perdió piezas, «Generar placa» quita antes las pistas y vías que se quedaron sin ninguna pieza y dice cuántas, y todo lo que hace (acomodar y trazar) se deshace con un solo `Ctrl+Z`. KiCad 9 o 10 trabaja por detrás como programa aparte: sin él la pestaña ofrece descargarlo.
- Las pistas se trazan solas o a mano. «Siguiente: Trazar automático» las traza con Freerouting, un programa gratis (GPL-3) que corre aparte y sin ventana y que Kirchi descarga la primera vez, con permiso; desde entonces «Generar placa» también traza. Usa los anchos de Automático y las reglas del perfil, pregunta antes de tocar las pistas hechas a mano y un `Ctrl+Z` lo quita: el 555 sale trazado en medio segundo y la computadora analógica, con 51 conexiones, en menos de un segundo y sin errores de KiCad. «Quitar pistas» (en Trazar y en el renglón de pasos) vuelve a la placa sin el trazado automático: las piezas y lo trazado a mano se quedan y las conexiones quedan otra vez como líneas amarillas. A mano, `X` o el botón «Trazar pista» empiezan una pista que gira de 45 en 45 grados, `V` pone una vía y pasa a la otra cara, `Esc` sale, y los vértices se mueven, se borran y siguen a la pieza. Hay dos perfiles de reglas, JLCPCB (pensado para fabricar) y Casero (para planchado o fresadora, con pistas de 0.5 mm y la TO-92 de pines abiertos).
- «Revisar reglas» hace que KiCad revise la placa por detrás y abre un panel a la derecha con cuatro contadores (colocadas, por trazar, errores y avisos) y una fila por cada falta, con su ícono, su color por gravedad y su explicación; un clic lleva al lugar de la falta. Antes hay una revisión rápida de Kirchi, y los mensajes de KiCad salen traducidos al español.
- «Exportar» ▾ junta todo lo que se saca de Kirchi: la imagen de cualquier vista (también la Placa a escala real, en PNG, SVG o PDF, y la Placa en 3D en PNG), el zip de Gerber con las siete capas y los taladros con las opciones que pide JLCPCB, el proyecto de KiCad y la lista de materiales. Si la última revisión tiene errores, Kirchi pide confirmar antes de exportar los Gerber.
- «Ver en 3D» abre un visor 3D de la placa sin salir de Kirchi: KiCad la arma con los modelos 3D de su librería, las pistas, la serigrafía, la máscara y el plano de tierra, y Kirchi la dibuja. Se gira arrastrando con el botón izquierdo o el derecho, se mueve con el central y se acerca con la rueda. «Abrir en ventana aparte» saca el visor a su propia ventana y un botón oculta sus controles para que la imagen llene todo el espacio. Las seis vistas fijas (arriba, abajo, perspectiva de frente y de atrás, y los dos lados) y el giro de 45 grados quedan como atajos, con Ajustar, Acercar y Alejar. Los pads se ven dorados, como el cobre de una placa de verdad, y la serigrafía blanca queda encima de la máscara. La primera vez tarda unos 4 segundos con una placa de 24 piezas y después abre al momento, hasta que la placa cambia. Exportar imagen saca la Placa en 3D desde la cámara del visor. En una computadora sin aceleración 3D se ven, con un aviso, imágenes que dibuja KiCad desde las seis vistas. «Abrir en KiCad» escribe la carpeta `<archivo>-kicad` junto al archivo, sin diálogo, y abre la placa en el editor de KiCad con los mismos modelos: con `Alt+3` se gira a mano.
- Inicio es la misma cinta en las tres vistas, con lo que una práctica usa de principio a fin (archivo, colocar, cable, Generar ▾ y Armar paso a paso, instrumentos, tiempo y exportar), y lo propio de cada vista va en una pestaña junto a Inicio, con sus mismos colores, con el nombre de la vista con el foco. Las tres pestañas de vista (Esquema, Protoboard y Placa) empiezan con el mismo grupo Generar (Generar esquema, Generar protoboard y Generar placa), siguen el mismo orden de grupos y traen lo que antes vivía solo en el clic derecho: Rieles partidos, Montar parado o acostada, Color del cable y Llevar al fondo. Lo elegido en la cinta lleva fondo y borde azules. Generar ▾ ofrece Generar esquema, Generar protoboard y Generar placa desde cualquier vista, y lo generado se suma a lo que ya se ve.
- Los clics derechos del esquema y de la protoboard traen Cortar, Copiar y Pegar, y el de un lugar vacío termina con Generar ▸ (Esquema, Protoboard y Placa) en las tres vistas. El de un lugar vacío de la Placa trae Trazar ▸, Cara ▸, Ancho de pista ▸, Cobre ▸, Revisar reglas, Capas visibles ▸, Ver desde abajo, Encuadrar la placa, Ver en 3D, Acomodar todo, Ajustar al borde, Girar la placa ▸, Exportar Gerber y Abrir en KiCad. «Resaltar red» marca todo lo que está unido a un cable, una pieza o una pista (otro clic o `Esc` lo quita), «Seleccionar la red» elige todo el cobre de una pista y «Ver en el esquema» muestra en el esquema la pieza elegida en la placa.
- Distribución junta las tres vistas como en Windows: ocho formas (dos lado a lado, una grande y dos chicas, tres columnas y más), cada espacio vacío pregunta «¿Qué va aquí?», una vista vive en un solo espacio (elegirla en otro la mueve o intercambia) y los divisores se arrastran. La vista y la distribución se guardan en el archivo.
- La protoboard se arma mejor. Las resistencias y los diodos bajan de pie desde el riel a su columna, los puentes de los rieles quedan en la orilla, los displays van junto a su decodificador y los cables que pasan sobre un cuerpo bajaron de 33 a 6 en el banco de 47 circuitos. «Cambiar protoboards» marca «apretada» la combinación que deja un circuito sin holgura y propone la de 830 en su lugar.
- Las piezas de la protoboard se ven y se mueven como en la mesa. La pieza se arrastra completa y solo se estira al tomar uno de sus pines (con `Alt` también desde el cuerpo), `R` y `Shift+R` la giran en sentidos contrarios, `X` y `Y` la voltean con aviso si tiene polaridad, un integrado se acomoda a caballo del canal con su sombra completa y una pieza cuyo cuerpo pisa a otro sale en amarillo con el aviso «El cuerpo pisa a R1».
- En la protoboard lo que está más abajo en la pantalla tapa a lo de arriba, como una mesa vista en perspectiva: cada pieza y cada cable se dibuja completo, con sus pines, por su punto más bajo. Al pasar el puntero por una pieza o un cable tapado, lo que lo tapa se vuelve traslúcido y el clic elige lo que se ve sólido. Traer al frente y Enviar atrás (clic derecho y pestaña Protoboard) cambian el orden, que se guarda en el archivo, y la pieza que se coloca se ve traslúcida hasta soltarla.
- Propiedades trae la ficha «Montaje en la protoboard»: «Entre pines» deja una resistencia, un diodo o un capacitor parado (un agujero) o con el largo de 3 a 10 agujeros, y el clic derecho ofrece «Montar parado» y «Montar acostada».
- Una pieza con modelo SPICE: «Asignar modelo» (en una caja gris o en Propiedades) muestra una vista previa de sus pines con nombre y posición para confirmar cuál es cuál. Si todas sus primitivas existen en el motor de Kirchi, corre en tiempo real; si no, corre en ngspice con `ngbehavior=ltpsa` y Avisos lo dice. El diodo toma su propio modelo SPICE y se edita en «Más ajustes».
- Los errores de la simulación dicen qué pasó y qué hacer, y un clic en el aviso encuadra la pieza. «Avanzar hasta» un tiempo corre sin dibujar los pasos intermedios, con barra de avance y `Esc` para cancelar: un segundo del 555 baja de 166 a 113 ms.
- Librería › De KiCad tiene el diseño de la Librería de Kirchi y abre en unos 0.3 segundos (la primera vez, sin el índice en disco, lee las 223 bibliotecas con una barra de avance): los 22,802 símbolos de KiCad van por categorías con su tono (Pasivos, Semiconductores, Circuitos integrados, Alimentación, Conectores y Otros), cada biblioteca de KiCad es un grupo plegable con su cuenta y cada fila lleva la miniatura del símbolo, su encapsulado y su marca («Simula en Kirchi», «Simula en Kirchi (aproximado)» o «Solo dibujo para PCB»). La lista abre plegada, como un índice de seis categorías, solo dibuja las filas que se ven y pide las miniaturas por tandas al detenerse, así que se recorre entera sin trabarse. El doble clic en el lienzo suma, con KiCad instalado, el selector Kirchi · KiCad · Las dos: en Las dos salen primero las piezas de Kirchi y luego los símbolos de KiCad con su marca, y el detalle de uno que Kirchi simula ofrece «Usar modelo Kirchi (simula)» y «Usar modelo KiCad (dibujo, no simula)». La elección se recuerda.
- NA555, SA555 y SE555, LM2904 y LM2902, uA741, SA5532 y NJM5532, los LM7805 a LM7815 en TO-220, PMBT2222A y PZT2222A se simulan con la pieza de Kirchi de su tipo (NE555, LM358, LM324, LM741, NE5532, 7805 a 7815 y 2N2222): en De KiCad pasan a «Simula en Kirchi» y al importar llegan como esa pieza.
- La placa completa gira 90° a la derecha o 180° (Girar la placa ▾ en Placa › Toda la placa, el clic derecho del borde y del vacío y el buscador de comandos `Ctrl+K`): piezas, pistas, vías, referencias y borde giran como un solo bloque, las conexiones no cambian y un `Ctrl+Z` lo deshace. Los Gerber, Abrir en KiCad y la vista 3D salen girados igual. «Ver desde abajo», junto a Capas visibles, muestra la placa en espejo como se ve por debajo, con la cara de abajo encima y sin cambiar la placa, y se sigue trazando y eligiendo donde se ve. Arrastrar un tramo de pista elegido lo mueve en paralelo y los tramos vecinos se estiran o se acortan sin perder sus 45° o 90°, como en KiCad. El tramo no se acerca al cobre de otra red más de lo que pide la revisión rápida, y un `Ctrl+Z` lo devuelve.
- Configuración tiene un buscador arriba de sus pestañas: encuentra ajustes y atajos de todas, en español o en inglés, dice de qué pestaña viene cada uno y lleva al ajuste, resaltado un momento.
- La librería baja de 424 a 215 cajas grises en los proyectos de prueba. Se leen los símbolos de LTspice por su `.asy` y entran el 74LS194, el 7495, el interruptor analógico 160 de Falstad y el L293D, el transformador con derivación central (TRAN-2P3S de Proteus) y el LM317K en TO-3.
- Nueva ventana (`Ctrl+Shift+N`) abre otro Kirchi y se puede copiar y pegar entre ventanas.
- Nueva protoboard Pro'sKit BX-4112 de 840 puntos (64 columnas, cuatro rieles de 50 agujeros partidos a la mitad, la línea roja arriba de la azul en las dos tiras y las filas A a J de arriba abajo, como la placa real). Se elige en Colocar › Protoboard, en «Agregar una protoboard» y en «Cambiar protoboards»; «Generar protoboard» sigue usando la de 830 y nunca la sugiere.
- El asistente pasa de 37 a 47 herramientas: genera la placa, la traza con Freerouting, la revisa, lee su estado, exporta los Gerber, importa y asigna un modelo SPICE, cambia las protoboards y limpia los análisis.
- El asistente arma el esquema con reglas: cada pin de tierra o alimentación lleva su símbolo, los cables son rectos cuando los pines comparten eje (`conectar` con `via: recto` o `simbolo`), `colocar` alinea un pin con otro y deja la referencia y el valor juntos, y `revisar_acomodo` lista los defectos de dibujo con su arreglo. `revisar_acomodo` también marca los textos encimados (con otro texto, un símbolo, un pin o un cable) con cuánto mover, `colocar` elige para los rótulos el lado libre, `conectar` termina en T a mitad de un cable de la misma red y no dibuja puentes sobre ella, y el símbolo de un suministro busca un lugar donde su nombre no tape nada. `leer_circuito` y `catalogo_piezas` traen la posición de cada pin. El cable recto entre dos pines al mismo nivel ya no hace un escalón de 2 unidades.
- El asistente aplica las reglas de simetría de las plantillas: la tercera rama de una red sale del punto medio del cable entre dos pines y no del pin, el símbolo de tierra o de alimentación queda en esquina (2.5 mm en línea y 2.5 mm hacia abajo o arriba) al final de una pieza horizontal y recto a 2.5 mm en un pin que ya mira hacia allá, y `colocar` con `alinear` y sin `en` deja los pines a 5 mm. `revisar_acomodo` avisa de las ramas que salen del pin (R14), de los pines en línea a más de 5 mm (R15) y de los símbolos fuera de su lugar (R16), con el movimiento que lo arregla. En la alarma, el 555, el emisor común y el no inversor el largo medio del cable baja de 15.2, 5.3, 5.3 y 10 mm a 14.8, 4.2, 4.3 y 8.6 mm.
- Novedades y Guía de uso son nuevas: tres tarjetas por versión con «También en esta versión», un selector de versiones, y seis temas de la guía en pasos con captura y atajos, con «Abrir en kirchi.app». El tutorial suma el capítulo «La placa», que genera la placa sin trazar, enseña a trazar una pista a mano y deja el resto a Trazar automático, y se revisan los de conocer Kirchi y armar y medir.
- El plano de tierra y la placa de una cara se eligen en Toda la placa, en la pestaña Placa. El plano cubre la cara de abajo (o las dos) con cobre unido a tierra, con la separación del perfil alrededor de lo de otras redes y alivios térmicos en los pads de tierra: KiCad 9 no rellena zonas desde la línea de comandos, así que Kirchi calcula el relleno y lo escribe ya hecho, y la Placa, el Gerber y KiCad ven lo mismo. Con plano, Trazar automático no traza la tierra en esa cara y la revisión avisa de un pad de tierra que queda aislado. «Una cara (cobre solo abajo)», pensada para planchado o fresadora, quita la cara de arriba y las vías, hace que Freerouting trace en una sola capa y deja lo que no alcanza como puentes de cable por arriba, listados en la revisión; el Gerber sale solo con el cobre y la máscara de abajo. El relleno del plano se calcula aparte, así que soltar una pieza no traba la pantalla; una cara en la computadora analógica tarda cerca de 35 segundos y la barra dice qué estrategia prueba Freerouting.
- «Generar placa» avisa antes de actuar: dice qué piezas coloca, qué pistas quita y si las traza sola con Freerouting o solo las coloca (cuando falta KiCad o Freerouting).
- El tamaño de letra de notas, etiquetas y textos de figura va en puntos (pt): una lista de 16 tamaños, de 5 a 48 pt como en Word, con 6 pt por omisión y un rango de 3 a 56 pt, y la lista de contornos muestra el color de cada uno. Los archivos anteriores se convierten al abrir.
- La sonda del esquema se arrastra por su red con su bandera siguiéndola. Donde no mide se ve en rojo, y la bandera se acomoda aparte, con imán a los lugares libres o libre con `Alt`, y queda fija.
- La Librería trae 161 piezas que simulan, en más de 300 modelos de fabricante y familias lógicas. De los 22,802 símbolos de KiCad, 761 simulan como una pieza de Kirchi (351 exactos y 410 aproximados) y el resto sirve de dibujo para hacer la placa.

### Diseño

- Las pestañas de vista son Esquema, Protoboard y Placa. «Las dos» ya no es una pestaña: lo que antes era Las dos es la distribución de dos vistas lado a lado.
- La hoja de atajos va por pestañas a la izquierda (Comunes, Esquema, Protoboard, Placa, Simulación y Ver), abre en la de la vista al frente y su pestaña Placa avisa que `X` traza y `V` pone una vía. Nueva ventana está en Archivo.
- La barra de la Placa desaparece del lienzo: sus controles viven en la cinta y los cuatro pasos (Generar placa, Acomodar y trazar, Revisar reglas y Exportar Gerber) son un renglón de abajo con su contador y el botón «Siguiente».
- El ancho de pista se dibuja a escala con su medida y «Automático» muestra las dos líneas, señal 0.25 mm y alimentación 0.50 mm. Las capas de la Placa se encienden y apagan, incluida «Componentes».
- El transformador se redibuja con su núcleo, sus devanados y la regleta con P1, P2, S1, S2 y CT, y sus cables salen rectos y sin cruzarse.
- Los íconos de «Cambiar protoboards» distinguen la actual, la sugerida, la que no cabe, la que pide no tener integrados y la que sobra.

### Cambios

- Las piezas de KiCad con huella DIP, o integrados de 8, 14, 16 o 20 pines sin huella, se arman en la protoboard sobre el canal central y van con los integrados en Armar paso a paso; la Librería dice su clase («Integrado · DIP-8»). Al abrir otro archivo, el panel de instrumentos se pliega y vuelve a abrirse solo al simular con osciloscopio, y el panel de Armar paso a paso ya no tapa las pestañas de vista.
- «Inspector» se llama «Propiedades» en toda la interfaz.
- Pegar con una pieza de la protoboard seleccionada pega en la protoboard, y «Guardar como plantilla» sale del grupo Archivo de la cinta (sigue en Selección y en el clic derecho).
- Los importadores guardan los parámetros de un diodo (`.model D` de LTspice, KiCad y SPICE) en su pieza, y al importar un archivo SPICE, una X que llama a un `.subckt` del mismo archivo llega como pieza con modelo.
- Kirchi abre más rápido y gasta menos: el arranque queda en 654 ms (718 en la 3.2.0, mediana de cinco corridas), la memoria recién abierta en 267 MB con una pantalla de 1080p y con cien piezas en 276 MB. El instalador de Windows mide 100 MB (97.8 en la 3.2.0).
- El color por omisión de cada traza de las gráficas sale de su nombre y ya no cambia de una corrida a otra del mismo circuito; lo elegido a mano en el archivo se respeta.
- «Reemplazar por…» gira y coloca la pieza nueva donde mejor quedan sus pines, lleva cada cable al suyo sin perder ninguno y acerca su tierra. Si los pines no coinciden, pregunta a qué pin va cada cable.
- Reemplazar una caja gris por un amp op ya no congela la ventana: el operacional queda derecho, con la realimentación en un lazo limpio y la carga a la salida, y el ejemplo de importar es ahora un seguidor con OPA134.
- Un circuito importado llega más junto: se quita el espacio sobrante de su dibujo, con los cables cortos, sin cambiar su orden ni sus conexiones, y la tercera rama de una red sale del punto medio de un cable y no del pin. Una netlist SPICE sin dibujo se acomoda como un esquema hecho a mano: la señal de izquierda a derecha, una tierra y un símbolo de alimentación en cada pin y las fuentes de alimentación como voltaje de su riel.
- Importar Proteus empareja el LM317 por el nombre de sus pines: VO es OUT, VI es IN y ADJ es ADJ.
- El archivo guarda la vista en un `vista.json` opcional dentro del `.kir`: el formato pasa a 16 por los tamaños de letra en pt.
- El zip de Gerber ya no lleva el `.gbrjob` ni el taladro sin metalizar cuando está vacío, para que el visor de Gerber de KiCad abra todo el zip.
- Las unidades de un mismo paquete (las cuatro compuertas de un CD4011 o los dos operacionales de un TL082) van en un solo chip en la protoboard, como en la placa, también en Armar paso a paso y en los avisos. El circuito de la alarma pasa de 4 chips, 2 protoboards y 59 cables a 1 chip, 1 protoboard y 39 cables. Un archivo que ya tiene un chip por compuerta se abre como estaba y solo cambia si se genera desde cero.
- Kirchi abre siempre con solo el Esquema, también en una ventana nueva, y un archivo que guardó su distribución la recupera al abrirse.
- Los rótulos de una pieza ya no se apartan de notas, etiquetas, banderas ni textos de otras piezas: solo se corren si caen sobre un cuerpo o un cable. Un rótulo dentro del recuadro de su pieza se toma y se arrastra antes que el cuerpo.

### Arreglos

- «Nuevo» y «Abrir» vacían los análisis de la corrida anterior y cancelan el que estaba corriendo.
- F en la protoboard la centra aun con el selector de Equipos a un lado, y en la distribución de tres encuadra en el espacio de la vista y no en la ventana.
- Arrastrar los divisores entre vistas ya no se traba después de un paso o dos.
- Tras «Generar placa» ya no sale el aviso «Tramo fuera de 45°» en pistas trazadas por Freerouting: sus uniones a media unidad se redondeaban mal. Tampoco quedan las pistas de un circuito que se borró del esquema al generar otro.
- Generar protoboard otra vez ya no quita los cables de tierra que llegan al pin GND de un chip lógico.
- Generar protoboard desde cero agrega otra protoboard de 830 cuando una pieza no cabe, en lugar de dejarla por colocar, quita los cables que quedaron con una punta al aire y no pone piezas nuevas sobre cables o etiquetas que ya estaban, así que generar varias veces da lo mismo.
- El osciloscopio en pausa conserva la pantalla congelada.
- Abrir el menú de una protoboard sin armar toma de 10 a 24 ms con la computadora analógica y nunca arma el circuito.
- «Serie comercial» de Propiedades pasa el contraste al cambiar de tema.

## 3.2.0

Arma el circuito paso a paso en la protoboard, lo reparte en varias protoboards y abre más proyectos de Proteus.

### Nuevo

- «Armar paso a paso» muestra cómo armar la protoboard en la mesa: primero los integrados, luego los puentes a los rieles, las resistencias y capacitores, los potenciómetros y al final los cables, cada paso con sus agujeros. Los cables de señal se ponen de uno en uno y en el orden que sigue la señal, con un paso por cada etapa que recorre: «Cable 3 de 10», con un halo fino y la coordenada de sus dos agujeros.
- Clic derecho en la protoboard › «Repartir en estas protoboards» arma el circuito en las protoboards que ya pusiste, de cualquier medida (830, 400 o 170) y sin moverlas, y «Cambiar protoboards» ofrece una protoboard de 830, dos de 830, una de 400, dos de 400, una de 830 y una de 400, y una de 170 (la de 170 solo sin integrados; las que no caben salen apagadas con su motivo) y marca con «sugerida» la que elige la regla: una de 830, una de 400 si el circuito usa menos de media protoboard, y una segunda protoboard solo cuando no cabe en una. Cada etapa queda completa en su protoboard, el display junto al chip que lo maneja, los rieles unidos con puentes cortos y la protoboard de 170 toma la alimentación de la vecina.
- Al simular, el DIP-switch y los teclados se accionan con un clic desde la protoboard, y con el esquema simulado la tecla C también dibuja las flechas de corriente en la protoboard.
- Al grabar, el osciloscopio y las gráficas que están en su propia ventana entran al video encima de la imagen de Kirchi, en su lugar de la pantalla; si se mueven, se abren o se cierran mientras se graba, el video lo sigue.
- Importar Proteus trae 19 piezas nuevas (registros de desplazamiento y búferes genéricos de Proteus, 74LS373 y 74HC573, 74175, 74174, 74273 y sus versiones 40xx, 74191, 74192, 4510, 4512, 74LS183 y 4068) y el terminal de alimentación sin nombre va a VCC. En los proyectos de prueba las cajas grises bajan de 417 a 223.

- En el lienzo limpio, la barra lleva Simular con su flecha de fuente, Avanzar, Detener, Grabar con sus opciones, Voltajes y el osciloscopio, con los mismos iconos y colores de la cinta. Un botón la pliega a un asa mínima para dejar el lienzo completamente limpio, y el ajuste se recuerda.
- El botón del osciloscopio abre el osciloscopio en un panel flotante sobre el lienzo limpio: se mueve por su barra de título, cambia de tamaño desde la esquina, se cierra con Esc, recuerda dónde quedó y sale en la grabación.

### Diseño

- Simular elige qué simular (Esquema o Protoboard) con la flecha junto al botón, como Grabar. Instrumentos (Etiquetas y Equipos) pasa arriba a la derecha y se pliega, y el rótulo Protoboard va abajo a la derecha.
- La guía de uso y las novedades se abren encima del lienzo y se cierran con Esc, con un botón para abrirlas en una ventana aparte.
- El display de 7 segmentos se lee mejor: los segmentos apagados quedan tenues y los encendidos llenos, en el esquema y en la protoboard.
- La plantilla Contador de 0 a 99 se acomodó por dígito, con cables rectos y etiquetas de red.

### Cambios

- Toda la interfaz dice «protoboard»: el botón Placa de Colocar pasa a «Protoboard» (de 830, 400 o 170 puntos), el botón de menú Protoboard pasa a «Generar» (con Generar protoboard y Generar esquema) y los avisos, menús y la guía ya no dicen «placa». «Placa» queda para la placa de circuito impreso.
- En el clic derecho de un cable, cada color del submenú Color lleva su muestra.
- Cable es una herramienta con la tecla `W` y un botón en Colocar, en el esquema y en la protoboard: un clic en un pin o agujero y otro en el siguiente, y `Esc` la cancela.
- Una sola palabra para cada cosa: la sección del menú Protoboard, el botón del diálogo y los avisos dicen «Generar», «Armar» queda para lo que hace la persona («Armar paso a paso»), y el aviso de una sonda sin punta en la protoboard usa «sonda» para el esquema y «punta» para la protoboard.
- Generar protoboard desde el esquema, y Generar esquema desde la protoboard, llevan a Las dos al terminar.
- F encuadra cada vista llenando su panel, también con la franja del osciloscopio abierta, y la vista encuadrada se ajusta sola al abrir o cerrar la franja.
- Un clic en una esquina sin agujeros de la protoboard la selecciona.
- Clic derecho en la protoboard › «Cambiar protoboards» ofrece una o dos protoboards de 830, una o dos de 400, una de 830 con una de 400 y una de 170 (solo sin integrados). La combinación que conviene lleva la marca «sugerida» y la que ya está, «actual»; las que no caben dicen por qué. Abrir el menú ya no arma el circuito.
- Mover una protoboard con sus cables es fluido: mientras se arrastra se ve en su lugar nuevo y al soltar queda un solo paso de deshacer.
- Cambiar «Lo que falta», «Diferencias» o Equipos ya no cuenta como edición: no crea pasos de deshacer ni marca el archivo como modificado.
- Un instrumento sin conectar en la protoboard ya no impide simular las dos vistas: sale como aviso gris en Avisos.
- El primer Generar protoboard en un archivo es un solo paso de deshacer, y Cancelar no deja rastro.
- En el lienzo limpio, al simular solo se abre el osciloscopio flotante.
- Un canal del osciloscopio sin nada conectado ya no se dibuja, y los números del eje ya no se enciman en anchos chicos.
- Al abrir otro archivo con el tutorial en marcha, el capítulo se deja y su avance queda guardado.
- Kirchi usa menos memoria al abrir: el editor de exportar y el de gráficas se cargan al usarlos.
- Los colores de voltaje toman la escala de las señales: las alimentaciones quedan en el extremo y un voltaje chico ya se ve de color. Una fuente cuenta como alimentación solo si llega a la alimentación de un integrado o a un riel; la de una entrada es señal.
- Las cifras de red se escriben como un multímetro de tres cifras: con ±15 V, lo que no llega a 1 mV dice 0.00 V, y nunca nV, pV ni fV.
- En modo valores, la protoboard lleva un solo valor por red, y al pasar el ratón por una red se marcan sus agujeros y sale su valor.

### Arreglos

- F con un panel abierto, y con el lienzo limpio, ya no deja el dibujo pegado a una orilla: una barra ancha en el borde de abajo mandaba el encuadre a la franja de la izquierda. Al entrar o salir del lienzo limpio, y al plegar la barra o abrir el osciloscopio flotante, la vista encuadrada que no se movió se reencuadra sola.
- En el lienzo limpio, el selector de vista ya no tapa el nombre del archivo.
- «Acerca de» y las novedades mostraban 3.1.1 en la versión 3.1.2.
- Avanzar (F6) y «Avanzar hasta» arrancan con las mismas reglas que Simular: los avisos en rojo y la vista que se simula.
- Con la guía, las novedades u otro diálogo abiertos, los atajos del lienzo ya no actúan (Supr borraba la pieza de debajo).
- Pegar en la protoboard usa lo que se copió en la protoboard; si lo copiado viene del esquema, lo avisa.
- Deshacer simulando dice por qué no se puede: «Detén la vista previa para deshacer o rehacer».
- Armar paso a paso: Avanzar queda bloqueado, el selector de instrumentos se apaga, la barra de estado dice el paso (y el cable, en los pasos de cables de señal) y al salir se vuelve a la vista de entrada.
- La barra de estado describe la protoboard cuando el foco está en ella.
- La ayuda al pie del menú Velocidad ya no ensancha el menú al pasar el ratón por «Sin límite de tiempo real».
- El aviso de sobrecorriente de un LED se actualiza si la corriente sigue subiendo: con la perilla al tope ya no se queda en la cifra del primer cruce.
- Con Equipos, mover o borrar una protoboard ya no cambia el agujero donde llegan los cables de la fuente, el osciloscopio o el multímetro en las otras.

## 3.1.2

Abre proyectos de Proteus 9, enciende las dos vistas al simular en Las dos y trae una guía de uso y unas novedades más fáciles de leer.

### Nuevo

- Importar abre proyectos de Proteus 8.15 a 9.1, también las copias automáticas («[Autosaved]»). Un componente descompuesto en el dibujo (pines sueltos sin dispositivo) entra como caja gris con sus nombres de pin, y sus cables conservan las conexiones.
- Más piezas de Proteus llegan como piezas de Kirchi en vez de caja gris: resistencias, capacitores y bobinas con nombre de fabricante, diodos 1N400x, botón, reloj, punta lógica, biestable D, búfer, motores, zumbador, displays de siete segmentos, osciloscopio y generador, y los integrados 74157, 74LS283, 74148 y 4075. Los que se aproximan se dicen en el informe.
- Un circuito de Proteus solo digital, que en Proteus no lleva tierra, recibe una al importarse y el informe lo dice.
- Si un archivo no se puede leer, el mensaje dice por qué y de qué versión de Proteus es, en vez de solo «no tiene piezas».

### Diseño

- La guía de uso se lee por secciones: índice con buscador a un lado, una sección por pantalla con su avance, temas en tarjetas y Anterior y Siguiente.
- Las novedades muestran una versión a la vez, con tu versión marcada y una pestaña por tipo de cambio.

### Cambios

- En Las dos, cuando el esquema y la protoboard son el mismo circuito, las dos vistas muestran la simulación, sea cual sea la fuente. Si no coinciden, la otra vista se atenúa con un aviso que dice cuántas diferencias hay.
- Las perillas, los interruptores y los botones se accionan también desde la protoboard mientras se simula.

### Arreglos

- Con la interfaz en inglés ya no salen en español el modo rodillo del osciloscopio, los ejes de Bode, las notas de Exportar para fabricar, la fuente de pulso, Entrada y Salida de las calculadoras ni los rótulos de los análisis.
- Las compuertas genéricas de Proteus ya no cruzan su salida con una entrada, y el 74148 importado ya no une redes distintas.

## 3.1.1

Kirchi sigue siendo gratis, ahora con términos de uso de un programa de código cerrado, y la interfaz en inglés ya no muestra textos en español.

### Cambios

- Kirchi se usa con sus términos de uso (archivo LICENSE, también en «Acerca de»): es gratis y se pueden compartir los instaladores oficiales sin cobrar, pero no venderlo ni distribuir copias modificadas. Su código ya no es público. Las versiones hasta la 3.0.0 se publicaron con MIT y la 3.1.0 con Apache 2.0, y siguen bajo esas licencias. Los componentes de terceros conservan las suyas y su código fuente se entrega con cada versión.
- La página de descarga tiene un acceso a Apoyar a Kirchi en la barra de arriba, en la portada y en el celular, y una sección de apoyo nueva con PayPal, Mercado Pago y GitHub Sponsors.
- Las notas de cada versión en GitHub incluyen sus cambios y una versión en inglés.

### Arreglos

- Los textos que todavía salían en español con la interfaz en inglés (informe de importación, menú de la protoboard, mesa, osciloscopio y barra de estado) ya están traducidos.

## 3.1.0

Exportar el esquema para fabricar una placa y Kirchi en inglés. Desde esta versión Kirchi se distribuye bajo Apache 2.0, con su archivo NOTICE en el paquete, en «Acerca de», en el README y en la página. Las versiones hasta la 3.0.0 siguen bajo MIT.

### Nuevo

- Archivo › Exportar para fabricar revisa cada pieza antes de exportar: su huella de KiCad, el mapa de pines (el número de cada pin de la huella con su nombre en Kirchi) y a qué red va la alimentación de cada integrado. Una pieza sin huella bloquea la exportación y dice qué le falta, y se puede cambiar la huella, marcar una pieza como conector u omitirla. Los transistores en TO-92, TO-220 o SOT-23 llevan un aviso por el orden de sus pines.
- La exportación escribe un proyecto de KiCad (esquema, placa vacía con las reglas de JLCPCB y biblioteca de símbolos), la lista de materiales para JLCPCB en `.csv` o solo la netlist. Todo va en una subcarpeta con el nombre del proyecto, que nunca sobrescribe otra, y el diálogo pide el nombre si el circuito no está guardado.
- Ayuda › Aprender › Fabricar una placa abre una guía de dieciséis pasos, con un dibujo por paso, para llegar del circuito de Kirchi, pasando por KiCad, a los archivos Gerber y su zip para JLCPCB. Fabricar y la guía tienen su botón en la cinta.
- La pestaña Ayuda tiene cuatro grupos: Aprender, Kirchi, Ayúdanos y Comunidad. La guía de uso y las novedades se abren dentro de Kirchi, sin internet y en el idioma de la aplicación. Ejemplos, Atajos e «Ir al tutorial» salen de la cinta: Atajos sigue en la fila de título y F1 lleva al tutorial en marcha.
- Kirchi está en español e inglés. El idioma se elige en Configuración (Automático sigue el del sistema) y con Ctrl+K › «Cambiar idioma», y cambia al momento.
- Las piezas, las plantillas, las calculadoras y el tutorial «Aprende Kirchi» también están en inglés, junto con los avisos y los diálogos.
- La página de descarga y los documentos (README, guía de uso e historial de cambios) tienen versión en inglés.
- Formato 12 del `.kir`: guarda cómo se fabrica cada pieza (conector, omitida o huella elegida). Un archivo anterior se abre igual, y uno que no usa esto se sigue guardando como antes.
- El tutorial de la protoboard marca con sombras el lugar de cada paso y pone la punta del instrumento antes de simular.
- Exportar la protoboard tiene sus propias opciones y pregunta primero «Qué vista».
- Contacto abre un diálogo para copiar el correo o abrirlo en Gmail, Outlook web o la app de correo, y un enlace que no abre se ve. «Copiar datos del error» incluye los últimos cinco errores aunque ya se hayan cerrado.
- Apoyar a Kirchi: sección en el README y en la página, con los enlaces para hacerlo.

### Cambios

- La lista de materiales va en ASCII y neutraliza las fórmulas de Excel en sus celdas.
- Los rótulos de los símbolos de KiCad ya no se enciman entre pines vecinos, y los terminales sueltos y los rieles de reserva llevan «sin conexión».
- Un revisor de textos encuentra lo que falta por traducir.
- Generar protoboard da el mismo armado cada vez que se genera el mismo circuito, aunque se borre el esquema y se vuelva a pegar, y quita lo que quedó de la vez anterior.
- Generar protoboard deja cada etapa junta alrededor de su integrado, con el aire entre etapas, sin cables en diagonal y con un puente recto propio para cada pin de alimentación.
- Generar protoboard no pone nada en la tira de un pin que el circuito no usa (ajuste de offset, NC o la otra unidad del chip), y a los pines que van a un riel, como LT y BI de un decodificador, les pone su puente.
- Una pieza o un cable en la tira de un pin sin uso sale en Avisos y lleva un aro amarillo.
- El halo amarillo de una unión de más marca solo el cable o el pin que la causa, no toda la cadena de puentes.
- Al mover el extremo de un cable doblado, su doblez se vuelve a trazar y no queda un tramo en diagonal.
- Las grabaciones MP4 se guardan con su duración, así que los reproductores y editores muestran el tiempo correcto y se pueden recortar.
- Las puntas sin usar de un instrumento quedan fuera del archivo.
- Los cables curvos se dibujan encima de los rectos.
- El multímetro lleva COM en tierra.
- Medir avisa por qué no actúa cuando la vista previa está corriendo.
- Los avisos y nombres de la protoboard dicen «pin» en lugar de «pata».
- La protoboard dice «cable» en lugar de «alambre», «colocar» en lugar de «tender» y «amarillo» en lugar de «ámbar».

### Arreglos

- «Generar protoboard» ya no se queda en «Calculando cambios…» cuando falla: muestra el motivo y avisa.
- Los errores que nadie atrapó se anotan recortados, para que una traza muy larga no llene el registro.
- En Windows, Kirchi ya no queda en blanco en pantalla completa mientras un programa como NVIDIA App graba la pantalla.

## 3.0.0

El circuito se arma en una protoboard junto a su esquema: el esquema es el plano y la protoboard lo que se arma. Cada vista trabaja por separado con las mismas piezas, se sincronizan en las dos direcciones, se simula y se analiza lo de la pestaña abierta y se marca lo que difiere. Los avisos pasan a su propia pestaña.

### Nuevo

- Pestañas Esquema, Protoboard y Las dos sobre el lienzo. En Las dos cada vista se encuadra por su lado y tiene su propia selección, con un divisor que se arrastra. F, Encuadrar y el zoom de la barra actúan sobre la vista del último clic. Las pestañas se pliegan a un botón con el icono y el nombre de la vista actual, y el ajuste se recuerda.
- Una pieza puede estar solo en la protoboard y una nota ser de la protoboard. El esquema no dibuja, conecta ni simula lo que solo vive en la placa, y Avisos lo lista en gris. Borrar en el esquema una pieza ya armada la deja en la protoboard, y Supr en la protoboard devuelve a la mesa la que también está en el esquema o borra la que solo vive allí.
- Edición en la protoboard: la herramienta Pieza, la Librería y el buscador colocan piezas en la placa, y también Tierra, Alimentación, Nota y Cable. Hay selección con rectángulo y `Shift`, cortar, copiar, pegar, duplicar y girar en grupo, y `Esc` o el clic derecho cancelan la herramienta.
- Placas de 830, 400 y 170 puntos, una o varias por circuito, con rieles partidos opcionales. Los rieles de dos placas no se unen solos.
- Las piezas del esquema esperan en la mesa «Por colocar» y se arrastran a la placa. Al arrastrar se marcan los agujeros de los pines y se ilumina cada tira: verde si cabe, rojo si no cabe (agujero ocupado, fuera de la placa, pin que no alcanza) y amarillo si cabe pero hace corto, como un integrado que no cruza el canal.
- La punta de un pin se lleva a otro agujero y el pin se dobla, hasta el largo real de su encapsulado. Más corta que el cuerpo, la pieza queda de pie.
- Cables de agujero a agujero, rectos a ras de la placa o curvos por encima (tecla A), con color por función que se cambia con clic derecho › Color. Un cable recto se dobla arrastrando un punto de su recorrido.
- Las fuentes, la tierra y las puntas de los instrumentos se ven como una etiqueta con su nombre completo, en dos alturas: las del riel + fuera de la placa y las del − junto a su riel. Se arrastran de una altura a la otra, se pueden intercambiar y, si no caben junto a sus postes, salen escalonadas fuera de la placa sin cruzarse. Con Ver equipos pasan a ser fuentes, generador, osciloscopio y multímetro dibujados fuera de la placa, en el lado más cercano, y cada cable va al agujero libre más cercano de su red. Un par simétrico como +15 V y −15 V va en una fuente doble.
- Líneas punteadas muestran las conexiones que faltan y se marcan las diferencias con el esquema (faltan, sobran, cortos). Las dos ayudas se apagan en Vista › Protoboard y se guardan con el archivo.
- «Generar protoboard» y «Generar esquema» igualan una vista con la otra. Un resumen previo dice qué se agrega, qué se quita y qué se recablea, con una casilla para conservar lo que sobra, y un solo deshacer lo revierte. Generar protoboard reparte los integrados a lo ancho, sin encimar piezas, agrega placas si hace falta, colorea los cables para que vecinos no repitan color y voltea las resistencias, capacitores y bobinas cuando así ningún cable pasa sobre un agujero ocupado. Generar esquema acomoda las piezas siguiendo la señal y une con cables o etiquetas de red, también con lo seleccionado.
- F5 simula la pestaña abierta, y en Las dos un selector elige entre el esquema y lo armado. Los análisis usan la misma fuente, con las trazas por nombre de red del esquema o por tira cuando no hay uno. Al simular la protoboard la corriente se anima por cables y pines, y los LED y displays encienden. Los colores por voltaje de tiras y cables, y el valor de cada tira, se piden con la tecla V. Un pin sin conectar se simula abierto.
- Una selección completa de la protoboard se mueve con el arrastre, con piezas, cables, etiquetas y notas juntos, también a otra placa. El doble clic derecho borra en la protoboard como en el esquema.
- Medir, en el clic derecho de una pieza, una tira o un cable de la placa, clava las puntas de un multímetro o un osciloscopio en agujeros libres de la red de sus pines.
- Las resistencias llevan sus bandas: cuatro en cuerpo beige para valores E24, cinco en cuerpo azul para E96 y bandas grises con el valor escrito para un valor sin código comercial, que se simula con su valor exacto.
- Las piezas sin dibujo propio, como la caja gris de Importar, se insertan como una hilera de pines con su nombre.
- La protoboard se exporta a PNG, SVG y PDF con las mismas herramientas del esquema.
- «Guardar selección» como plantilla puede guardar también cómo está armado el circuito, y al colocarla llega armado.
- El asistente tiene las herramientas `estado_protoboard`, `armar_protoboard` y `armar_esquema`.
- El tutorial presenta en el capítulo 1 las pestañas y la cinta que cambia con la vista, y el capítulo 3 pasa a «Armar y medir»: arma el circuito del LED a mano en la protoboard, la simula y mide con Medir.
- Los archivos con protoboard usan el formato 11. Un archivo sin protoboard se guarda como antes, y una versión anterior de Kirchi abre los de formato 11 en solo lectura.

### Diseño

- La cinta pasa a tener Simular, Grabar y Mostrar en la fila de título y las pestañas Inicio, Analizar, Vista y Ayuda. Sigue a la vista con el último clic, no al paso del ratón. La tecla V cicla en tres pasos al simular: colores por voltaje, colores con valores y nada. Las placas tienen las proporciones reales de 830, 400 y 170 puntos, y un selector Etiquetas | Equipos elige cómo se ven los instrumentos. En el lienzo limpio de Las dos, la barra flotante queda sobre el divisor y los rótulos de vista suben para no quedar debajo.
- Los cambios de la cinta: Los instrumentos salen de la cinta y se colocan desde la Librería y Medir, Agrupar en encapsulados se quita de la interfaz, Grabar tiene su propio grupo con pausa y detener, y la flecha que pliega la cinta pasa a la fila de pestañas. En la protoboard, Colocar trae Pieza, Placa y Alimentación, Tierra, Nota y Cable, y el grupo Protoboard concentra Generar protoboard, Generar esquema, la forma de los cables y las ayudas visuales. El clic derecho tiene iconos en todas sus entradas.
- Pestaña Avisos en el riel derecho, con un número del color del aviso más grave: rojo impide simular, amarillo avisa de algo que se quema o no es comercial y gris lista las diferencias con la protoboard. Solo muestra el estado actual, lo corregido desaparece solo. Al pasar el ratón por una tarjeta se resalta su lugar y un clic lo encuadra. F5 con un aviso rojo abre la pestaña en lugar de simular.
- Se quita la pestaña Registro de la franja inferior. Los avisos tampoco salen ya en el inspector sin selección ni en Proyecto.
- La placa, la mesa y las piezas conservan sus colores reales en tema oscuro.

### Rendimiento

- Los textos del lienzo se dibujan con WebGL desde un atlas, en lugar de una segunda capa a pantalla completa, y el anillo de foco ya no ocupa una capa del tamaño del lienzo. Con la app recién abierta se usan unos 20 MB menos de memoria.

## 2.2.1

Los circuitos importados se ven y se simulan como en su programa original, y llegan las condiciones iniciales en capacitores e inductores y las fuentes de corriente AC y de pulso.

### Nuevo

- Capacitores e inductores con voltaje o corriente inicial opcional. Cuando alguna pieza lo tiene, el análisis transitorio parte de esas condiciones: la casilla «Partir de cero» queda marcada y una nota nombra las piezas. La exportación a SPICE escribe `ic=` y `uic`.
- Fuentes de corriente AC y de pulso, 113 piezas en total.
- Las gráficas analógicas de Proteus y sus osciloscopios virtuales pasan también a un osciloscopio con su base de tiempo, su escala y etiquetas de red en sus entradas.

### Importar

- Se conservan los cables, terminales, tierras y etiquetas del original en su lugar y a su escala, en vez de colocar cables largos por todo el esquema.
- Una fuente de CD que alimenta un terminal con nombre se convierte en ese terminal de alimentación con su voltaje (como VCC). Si su corriente se grafica en un análisis, se queda como fuente.
- Las piezas conservan su orientación: los amplificadores de Proteus ya no salen reflejados y el UniversalOpamp2 de LTspice lleva In− arriba.
- Las etiquetas de red crecen hacia su lado libre, evitan pines, números de pin y nombres de otras piezas, y se corren por su cable cuando no hay lugar.
- Las fuentes conservan amplitud, frecuencia, flancos, ancho y retardo. PWL, EXP y los pulsos invertidos se importan por tramos, y un pulso que no cabe en su periodo pasa al generador.
- Los transistores conservan los parámetros del `.model` del archivo.
- Los estados guardados por Falstad, el `ic=` y el `.ic` de SPICE pasan a las condiciones iniciales de cada pieza.
- El `.tran` de un solo argumento se lee como el tiempo final.

### Diseño

- La etiqueta seleccionada ya no abre un globo de texto: las líneas punteadas señalan lo que une.

### Arreglos

- Copiar, cortar o duplicar una etiqueta ya no duplica la sonda de su punto.
- Un archivo con coordenadas absurdas o con muchas hojas se abre sin colgar Kirchi.

## 2.2.0

Kirchi abre circuitos de Falstad, LTspice, netlists SPICE, KiCad y Proteus, con un informe de lo convertido, lo aproximado y lo que no tiene equivalencia, y un capítulo del tutorial para aprenderlo.

### Nuevo

- Abrir (Ctrl+O) y arrastrar a la ventana aceptan circuitos de otros programas: el texto que exportan Falstad y CircuitJS (.txt), esquemas de LTspice (.asc), netlists SPICE (.cir, .net, .sp), esquemas de KiCad 7 a 9 (.kicad_sch, con sus hojas) y proyectos de Proteus 8 (.pdsprj). El programa de origen se reconoce por el contenido del archivo, el circuito se abre como documento nuevo sin guardar y el original no se modifica.
- Cada pieza se busca en las equivalencias de la librería. Si no hay una exacta pero el tipo existe (transistor, diodo, amplificador, compuerta), se usa la pieza más cercana y se marca como modelo aproximado. Si no hay nada parecido, queda una caja gris con los pines del original, que se reemplaza con clic derecho › «Reemplazar por…» conservando sus cables.
- Al abrir aparece el informe de importación, con tarjetas para lo aproximado, lo que no tiene equivalencia, las redes unidas con etiqueta y los análisis convertidos. Después queda en Proyecto: al pasar el ratón o el foco por una tarjeta se resaltan sus piezas en el lienzo, y un clic las encuadra. El informe se guarda con el archivo hasta que se oculta.
- Se conservan los instrumentos y los análisis del original: sondas de voltaje y de corriente, generadores de pulso y senoidales, fuentes de CD, multímetros y osciloscopios virtuales, y los análisis de punto de operación, barrido de CD, transitorio, CA y Fourier. En Proteus, las gráficas analógicas pasan a análisis transitorio con sus trazas, y los potenciómetros conservan la posición de su cursor.
- El tutorial tiene un quinto capítulo, «Importar», que abre un circuito de ejemplo, recorre el informe y reemplaza una pieza sin equivalencia.
- El asistente tiene la herramienta `importar`, que convierte un circuito de su carpeta y devuelve el informe.
- Los archivos que guardan una caja gris o un informe de importación usan el formato 9. Una versión anterior de Kirchi los abre en solo lectura.

### Diseño

- Las piezas traen sus equivalencias de KiCad, LTspice, Falstad y Proteus, verificadas contra archivos y librerías reales.

## 2.1.0

Nueve piezas nuevas (111 en total) con convertidores A/D y D/A, interruptores DIP, teclados y registros de desplazamiento, el ajuste de las perillas en su propio recuadro, cuatro tipos nuevos en la calculadora de amplificadores, un tutorial que recorre todo Kirchi, Configuración reordenada y modelos más fieles del TL431, el foco y el comparador.

### Nuevo

- Piezas nuevas, 111 en total:
  - Convertidor A/D ADC0804 y convertidor D/A DAC0808, con la conversión por aproximaciones sucesivas y la corriente de sus 256 códigos. El Registro avisa una vez cuando una entrada del DAC lleva más de un microsegundo sin nivel definido.
  - Interruptores DIP de 4 y de 8 posiciones, y teclados matriciales de 4x4 y de 4x3. Con la vista previa corriendo, un clic en la palanca o en la tecla mueve sus contactos, y las teclas de la computadora accionan el teclado seleccionado.
  - Registros de desplazamiento 74164 (entrada serie, salida paralela), 74165 (carga paralela) y 74595 (con almacenamiento y salidas de tres estados).
- El ajuste del potenciómetro, los termistores y los sensores de temperatura va en su propio recuadro, que se mueve y se deshace como la Referencia y el Valor. La opción Mostrar de cada pieza ofrece «Como en Configuración», «Ajuste», «Valores», «Ambos» y «Nada», y Configuración › General tiene «Texto de las piezas ajustables» con la opción por omisión.
- Los diálogos de exportar de gráficas y capturas conservan lo ajustado mientras los datos sean los mismos, y «Restablecer» los devuelve a sus valores.
- La calculadora de amplificadores se llama «Amplificadores con operacional» y suma integrador, derivador, sumador inversor de 2 a 4 entradas y amplificador de instrumentación, cada uno con su ecuación, su revisión de saturación y su circuito.
- El editor de la figura que se exporta permite elegir varios elementos del mismo tipo (trazas, textos, flechas, etiquetas de valor, ejes o títulos) con Mayús o Ctrl y clic, y cambiar su color, tamaño o grosor a la vez.
- El asistente coloca chips por paquete y unidad, cambia la unidad de una pieza, agrupa encapsulados y lee los paquetes y los números de pin.
- La pestaña Análisis dice a la vista por qué no se puede elegir un análisis (la vista previa no está detenida o el archivo es de solo lectura).

### Diseño

- El tamaño de letra de notas y etiquetas se muestra y se escribe en puntos (la omisión es 5.7 pt y el rango va de 2.8 a 56.7 pt).
- La interfaz dice «pin» en lugar de «patilla»: menús, avisos, inspector, asistente y guías.
- Configuración tiene las pestañas en una columna a la izquierda y una tarjeta por grupo, con el mismo interruptor para todo lo que es sí o no, la ayuda (i) junto al nombre y las carpetas con la misma fila. Algunos rótulos se aclararon: «Serie de valores al escribir» (con «Sin serie»), «Texto de las piezas ajustables», «Evitar parpadeo del lienzo» (ahora en Apariencia) y «Conectar un asistente».
- La Librería agrupa también Pasivos, Fuentes, Semiconductores, Interruptores y Circuitos integrados en grupos plegables.
- El panel de la figura que se exporta sigue el orden Restablecer figura, Datos, Tema, Mostrar, Letra, Apariencia de texto, Rejilla, Grosor de la rejilla, Subdivisiones de los ejes, Grosor de los ejes y Adornos, en gráficas y capturas, y la pista dice «Da clic para modificar algo específico.»
- Los avisos de la vista previa dicen lo que sí se puede hacer mientras corre: los valores se ajustan, y solo mover, cablear, borrar o los análisis esperan a detenerla.
- En Gráficas, las lecturas de los cursores van en una columna a la derecha de la gráfica (lista de análisis, gráfica y cursores) y bajan debajo de ella cuando el panel es angosto.
- El deslizador general de texto se llama «Tamaño del texto» y tiene globo.
- El grosor de los ejes del osciloscopio engrosa también la cruz central.
- El tutorial «Aprende Kirchi» es un recorrido completo en cuatro capítulos: Conoce Kirchi, Tu primer circuito, Medir y Analizar y exportar. Cada uno parte de su propio circuito, así que se puede hacer solo, y el selector dice en una frase de qué trata. Los pasos «Mira» enmarcan una zona con una línea de explicación y se avanzan con «Siguiente»; los pasos «Haz» comprueban la acción. Todo paso señala su zona con el marco, también sobre el diálogo de exportar, y los textos llevan los iconos de la interfaz junto a sus nombres. El avance guardado de la versión anterior se reinicia.

### Arreglos

- Al elegir varias trazas en el exportar, el color, el grosor y el eje que ya tenía la primera se aplican también a las demás.
- En el exportar de una gráfica, las muestras de color de Datos siguen al color que se eligió para cada traza.
- Al exportar una gráfica o una captura del osciloscopio, el color que se elige para una traza ya no lo pisan los colores que guardaba el diálogo de versiones anteriores.
- Duplicar o pegar una etiqueta o una nota la deja en un lugar libre, sin encimarla sobre piezas, cables u otros textos.
- La barra de formato de una etiqueta o una nota se coloca arriba, abajo o al costado, donde no tape las piezas.
- Lo capturado del osciloscopio se dibuja sin escalones al verlo hacia atrás o con menos tiempo por división: una senoidal ya no sale cuadrada.
- El recuadro del valor del NTC, el PTC y la fotorresistencia vuelve a mostrar su modelo en vez de quedar vacío.
- Un cambio hecho en caliente en una parte del circuito que no cambia con el tiempo se aplica desde el instante de la simulación, y sus voltajes, promedios y sondas lo muestran de inmediato.
- La vista previa corre más rápido en los circuitos que mezclan lógica y analógico y en el motor 28BYJ-48 con ULN2003, que ya alcanzan el tiempo real con ×1.
- Si ngspice no arranca, el error dice la ruta, el código del sistema y, en macOS, qué hacer. En macOS la comprobación espera más y se reintenta.
- La aplicación libera memoria apartada dos segundos después de cargar cada ventana.
- Al abrir, la interfaz y el proceso principal ocupan unos 10 MB menos: su código se guarda a un byte por carácter y la librería del asistente se carga solo cuando se conecta.
- Al elegir el tramo a exportar se ve todo el eje, así que un tramo elegido antes ya no limita la elección.
- La búsqueda de la Librería y del buscador pone primero la mejor coincidencia («led» da el LED y no las fuentes controladas) y descarta las que solo contienen el texto dentro de otra palabra.
- Con la vista previa corriendo, la nota de la referencia fija ya no tapa el campo Valor del editor, y los voltajes esquivan las banderas de las sondas, las pantallas de los medidores y las cifras de los instrumentos.
- Los cursores de tiempo del osciloscopio se quedan fijos en la pantalla mientras ella avanza, como en un osciloscopio real, y se mide sin pausar.
- Los números de pin se ven desde el 100 % de zoom y el botón de Vista los oculta y los muestra.
- El TL431 y el LM4040 se asientan en microsegundos y dan su voltaje en mediciones cortas, se muestree o no.
- El foco sube su resistencia con la temperatura del filamento: su corriente crece con el voltaje y se funde al doble de su potencia.
- La salida del comparador ya no pasa del voltaje de su alimentación al conmutar.
- El asistente mide frecuencia, promedio y rms del osciloscopio sobre periodos completos, sin contar el arranque.

## 2.0.1

El instalador de macOS vuelve a publicarse junto con los de Windows y Linux.

### Arreglos

- El instalador de macOS (dmg universal con firma ad hoc) se publica en el Release junto con los de Windows y Linux.

## 2.0.0

Un asistente de IA opcional, 102 piezas con sus datos físicos, perillas en vivo, circuitos integrados de varias unidades y de lógica MSI, y los análisis de la Microsoft Store funcionando de nuevo.

### Nuevo

- Asistente opcional (protocolo MCP): cualquier cliente MCP, como Claude Desktop o Claude Code, puede colocar piezas, cablear, cambiar valores, simular, mover perillas, leer mediciones y exportar la imagen del circuito. Viene apagado, todo ocurre en tu equipo y Kirchi sigue sin conexión.
- Con la ventana abierta, el asistente edita en vivo el circuito que tienes a la vista y no lo escribe en el disco por su cuenta. Cada paso se deshace con Ctrl+Z y queda anotado en el Registro. Si el archivo cambia fuera de Kirchi, «Conservar el mío» deja fuera al asistente.
- Plantillas y calculadoras desde el asistente, análisis con trazas por patilla y redes con nombre, análisis guardados en el documento y exportación de gráficas con título y subtítulo.
- Carpeta propia del asistente (Documentos\Kirchi\Asistente por omisión), indicador en la fila de título con un botón para desconectarlo y «Copiar configuración del asistente» para pegarla en cualquier cliente MCP.
- Perillas en vivo: el potenciómetro, el reóstato, los termistores, la fotorresistencia y los sensores de temperatura se mueven mientras se simula, desde el inspector, Mediciones, la rueda o las teclas, con escala logarítmica y campo escrito. El valor de la pieza muestra el ajuste y la resistencia en vivo según la opción Mostrar.
- Circuitos integrados de varias unidades: el lienzo los nombra como U1A, U1B, con el selector Unidad en el inspector, y «Agrupar en encapsulados» (en Inicio y en el clic derecho) junta las piezas sueltas. Las patillas compartidas se unen y Proyecto lista los encapsulados.
- Vista › Números de patilla dibuja el número de cada pin de los chips, y el archivo exportado los lleva si están visibles.
- «Datos de la pieza» en el inspector: encapsulado, patillas con número, nombre y nota, huella, parte y hoja de datos. «Copiar» deja la huella en el portapapeles y «Abrir» lleva la hoja o el número LCSC al navegador, solo al pulsarlo. Los datos aún no cotejados con una fuente llevan la marca «sin verificar».
- La Librería agrupa las piezas digitales en grupos plegables con su conteo, y recuerda cuáles quedaron plegados.
- Mediciones tiene la sección «Lógica y convertidores», con la cifra grande, los bits con su nivel, el estado y el reloj de los chips MSI.
- Los circuitos guardan la lista de lo que necesitan. Al abrir uno en una versión que no tiene una pieza o un modelo, un aviso lo nombra y se conserva al guardar.
- Piezas nuevas, 102 en total:
  - Compuertas AND, OR, NAND, NOR, XOR y XNOR de 2 a 8 entradas, inversor Schmitt 74HC14, búfer de tres estados 74HC125 (varias salidas pueden compartir una red y el Registro avisa si dos la manejan a niveles distintos) y estado lógico.
  - Lógica MSI en 74HC y 74LS: decodificadores 138, 139, 7447 y CD4028, multiplexores 151, 153 y 157, codificador de prioridad 148, sumador 283, comparador de magnitud 85, búfer octal 244, transceptor 245, contadores 161, 163, 190 y 193, y contador Johnson CD4017.
  - Semiconductores: JFET de canal N y P, IGBT (IRG4BC30UD y FGA25N120ANTD) y UJT 2N2646.
  - Fuentes: controladas de voltaje y de corriente (E, G, H y F) y fuente de voltaje por tramos (PWL), con su gráfica miniatura.
  - Sensores: termistores NTC y PTC con autocalentamiento, fotorresistencias GL5516, GL5528 y GL5539, y los sensores LM35 y TMP36.
  - Optoacopladores 4N25 y PC817, con los rangos de CTR de la hoja.
  - Motores a pasos 28BYJ-48 (unipolar) y 17HS4401 (bipolar), con ángulo y pasos en Mediciones, y el puente H L298.
  - Referencias TL431 y LM4040 (seis voltajes), amplificador de instrumentación INA128, amplificador de audio LM386 con ganancia de 20 a 200 y punta lógica CMOS y TTL con luces de alto y bajo.
  - Modelos nuevos ajustados a la hoja: reguladores 7809, 7815, 7912 y 7915, transistores BC337, BC327, 2N5551, 2N5401 y 2N3055, amplificadores MCP6002 y OP27, comparador LM339 y diodo 1N4001.
- Plantillas nuevas: Puente H discreto con TIP31, TIP32 y cuatro 1N4007, y Contador de 0 a 99 con dos 74HC161 y dos 74LS47 en displays de ánodo común. Son quince plantillas incluidas.
- Cursores y lectura con cruz en el osciloscopio X-Y y en las gráficas X-Y, con la pendiente entre dos puntos. Al exportar el osciloscopio, Desde y Hasta se escriben en cada eje.
- Menú «Medir ▸» en el clic derecho de un cable o etiqueta, con Sonda, Multímetro y Osciloscopio.
- El barrido de CA admite «Incluir frecuencias» exactas, como 60 Hz, además de su rejilla.

### Diseño

- Configuración tiene cinco pestañas (General, Apariencia, Simulación, Atajos y Asistente) y una pista (i) con globo en los ajustes que la necesitan.
- Cada transistor, SCR, triac y amplificador lleva el símbolo que numera sus patillas como su hoja de datos. El relé SRD y el botón de 6 mm toman la numeración de su huella.
- Las piezas traen sus datos físicos, cotejados con los símbolos y huellas de KiCad y con las hojas de los fabricantes.
- Los circuitos integrados dibujan su caja funcional con negación, reloj, tres estados y colector abierto.
- La pestaña Análisis sin elegir ofrece los seis análisis con su icono, y cada corrida empieza con el Registro vacío.
- El chip de una entrada de compuerta queda junto a su patilla y se arrastra por toda su red.
- En X-Y, la marca de 0 V del canal horizontal se arrastra de lado, en el borde de la retícula.
- Los instaladores se llaman por su sistema: Windows-instalador, Windows-portable, macOS y Linux.

### Arreglos

- Los análisis con ngspice vuelven a funcionar en la versión de la Microsoft Store: antes fallaban todos por la ruta de instalación con espacios.
- La simulación en tiempo real es más rápida en circuitos grandes y en los de motores a pasos, porque la factorización dispersa reutiliza su orden de pivotes.
- Un foco fundido se repone con un clic, como un fusible.
- Copiar y pegar lleva también las sondas del osciloscopio.
- Una red llamada «V(Salida)» ya no aparece como «V(V(Salida))» en las gráficas.

## 1.2.2

- Los análisis con ngspice vuelven a funcionar en Windows: el paquete lleva la biblioteca que faltaba y, si ngspice no arranca, el mensaje lo dice en lugar de hablar de otra versión.
- Osciloscopio: modo X-Y (B/A y A/B), voltios, posición, acoplamiento y tiempo por división que se cambian en pausa sobre lo capturado, y nivel del disparo escrito con su unidad.
- Gráficas: una traza contra otra (X-Y), Desde y Hasta escritos en cada eje, rangos que terminan en una marca redonda y márgenes que se ajustan al ancho de los números.
- Exportar gráficas: marcas del tiempo en pasos redondos dentro del tramo elegido, decimales de los ejes y de las etiquetas de valor por separado, subtítulo en blanco, y tamaño de letra y grosores generales para todos los ejes.
- Exportar el esquema: pausa sola la vista previa, las etiquetas de lectura salen con su valor en el archivo guardado y pueden mostrar solo la cifra.
- Generador: amplitud en pico a pico, pico o rms.

## 1.2.1

- La vista previa ajusta su paso al circuito y a la pantalla: los circuitos lentos, como una computadora analógica, corren hasta 12 veces más rápido y Avanzar llega en segundos.
- Ocho velocidades (×10, ×5, ×2, ×1, ×0.5, ×0.1, ×0.01 y ×0.001) más «Sin límite de tiempo real», cada una con su equivalencia, por ejemplo «×10 (1 s = 10 s simulados)».
- El osciloscopio en pausa se recorre arrastrando sin regresar solo al final.
- La simulación ya no se atora cuando un tramo termina a una fracción mínima de un paso.

## 1.2.0

- Medidor rápido: clic derecho sobre un cable, «Medir con el multímetro» y «Medidor rápido» pone una pantalla con el voltaje de la red o la corriente del cable, en DC o AC. Doble clic cambia lo que mide.
- Grabar la pantalla de Kirchi en MP4 (o WebM si el sistema no tiene MP4), con o sin micrófono, desde Inicio › Simular. Se guarda en Videos › Kirchi.
- Avanzar en el tiempo con una división, un paso de cálculo, un tiempo fijo o hasta un instante, y Retroceder al avance anterior.
- Exportar el esquema con vista grande, área a mano, margen, tema claro u oscuro, colores de voltaje y lecturas, y con texto, flechas, resaltados, llamadas numeradas y etiquetas de lectura solo para la imagen.
- Exportar gráficas con tramo libre, vista previa de lo que se coloca, ejes que se arrastran y decimales por eje.
- Clic derecho ordenado por secciones con iconos, paneles del mismo ancho, etiquetas de red que se reflejan y notas y figuras que se mueven libres con Alt.
- Correcciones en las sondas del osciloscopio, el editor del doble clic al simular y la grabación en Electron 44.

## 1.1.0

- Editor de exportar figuras con vista grande, herramientas, barra flotante, selección de eje, campos Desde y Hasta con unidad y rejilla elegida con iconos.
- Hoja lateral de aspecto para el osciloscopio y las gráficas.
- Osciloscopio: con el instrumento detenido se recorre y se exporta toda la captura, sin espigas en las crestas de una senoidal.
- Simular, Pausar y Detener en la fila de título.
- Análisis: Cancelar descarta el que se prepara y Detener corta el que corre. Los análisis guardados se ponen al día cuando cambia el circuito.
- Seis transistores de señal ajustados a sus hojas de datos.
- Las plantillas propias conservan las notas de la selección.
- ngspice de Windows compilado del código oficial. Licencias de terceros con su texto completo y su código fuente junto a los instaladores.
- macOS con firma ad hoc y paquete universal. Paquete para la Tienda de Microsoft.

## 1.0.0

Primera versión pública de Kirchi.

- Editor de esquema en rejilla con 58 piezas, cables con enrutado automático, notas, etiquetas y plantillas.
- Simulación en tiempo real con motor analógico y digital propios (Rust compilado a WebAssembly).
- Instrumentos: multímetro, osciloscopio con sondas, generador de funciones y fuente variable.
- Análisis con ngspice: punto de operación, barrido de CD, transitorio, CA / Bode, barrido de parámetro, pasos y Fourier, con gráficas exportables.
- Calculadoras que generan el circuito, series comerciales de valores y editor de valores con unidades.
- Tutorial «Aprende Kirchi» de cinco capítulos.
- Exportación a SVG, PNG y PDF, y archivos `.kir` con respaldos automáticos.
- Instaladores para Windows (NSIS y portátil), macOS y Linux.
