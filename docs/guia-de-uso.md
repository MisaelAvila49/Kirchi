# Guía de uso

Esta guía recorre lo básico de Kirchi. Dentro de la aplicación, el tutorial «Aprende Kirchi» (menú Ayuda) recorre Kirchi paso a paso, en seis capítulos que se pueden hacer por separado: Conoce Kirchi, Tu primer circuito, Armar y medir, Analizar y exportar, Importar y La placa. En los pasos «Mira» un marco señala una zona y se avanza con «Siguiente»; en los pasos «Haz» la aplicación comprueba lo que hiciste.

## La ventana

Arriba está la fila de título y, debajo, la cinta con cinco pestañas. La fila de título lleva el nombre del archivo, Guardar, Exportar, Deshacer y Rehacer, el buscador de comandos (`Ctrl+K`) y tres bloques con rótulo: **Simular** (Simular y Detener), **Grabar** (Grabar, Pausar y Detener la grabación) y **Mostrar** (Voltajes y Corriente). Así se simula, se graba y se muestran los voltajes con la cinta plegada y desde cualquier pestaña.

- **Inicio** es igual en las tres vistas y trae lo que una práctica usa de principio a fin: Archivo (con **Exportar ▾**), Editar, Colocar (Pieza, Cable con la tecla `W`, Alimentación, Tierra y Nota), Generar (**Generar ▾** y Armar paso a paso), Instrumentos (multímetro, osciloscopio, generador y fuente variable) y Tiempo (velocidad, más lento, más rápido, Avanzar y Retroceder). Su último grupo cambia con lo que esté elegido. Con la Placa al frente, Colocar e Instrumentos dicen en su globo que eso va en el esquema o en la protoboard.
- **La pestaña de la vista**, junto a Inicio y con sus mismos colores, lleva el nombre de la vista con el foco (la del último clic) y trae lo propio de ella. Las tres empiezan con el mismo grupo **Generar** (Generar esquema, Generar protoboard y Generar placa) y siguen el mismo orden de grupos. **Esquema**: Dibujar (Etiqueta de red, Alimentación, Tierra, Nota y Figura ▾), Acomodar (Girar, Reflejar, Llevar al fondo y Restablecer textos), Comprobar (Avisos, Números de pin y Resaltar red) y Exportar (Imagen del esquema y Lista de materiales). **Protoboard**: Protoboards (Protoboard ▾, Cambiar protoboards ▾ y Rieles partidos), Armar (Armar paso a paso, Lo que falta y Diferencias), Cables y piezas (Forma del cable ▾, Color del cable ▾, Girar y Montar parado o acostada), Mostrar (Ver equipos y Encuadrar) y Exportar (Imagen de la protoboard). **Placa**: Toda la placa, Trazar, Acomodar, Comprobar y Fabricar (véase Fabricar una placa). Lo que no aplica sale atenuado y su globo dice por qué; cuando falta ancho, un grupo se pliega en un botón con su nombre. La flecha del extremo derecho de la fila de pestañas pliega la cinta.
- **El clic derecho** del esquema y de la protoboard trae Cortar, Copiar y Pegar (en un lugar vacío, Cortar y Copiar actúan sobre lo elegido y sin nada elegido salen atenuados) y el de un lugar vacío termina siempre con **Generar ▸** (Esquema, Protoboard y Placa). En el de la protoboard están Alimentación, Tierra, Nota y Cable, las protoboards, Armar paso a paso, Lo que falta y Encuadrar. **Resaltar red**, en el clic derecho de un cable o una etiqueta y en Comprobar, marca todo lo que está unido a lo elegido; otro clic o `Esc` lo quita.
- **Analizar** trae los seis análisis como botones, con Ejecutar y Cancelar a su derecha, y los grupos Resultados (Gráficas, Exportar CSV y Cursores), Instrumentos de lectura (Osciloscopio, Mediciones y Avisos) y Panel y calculadoras.
- **Vista** tiene cinco grupos: Zoom, Paneles, Animación, Lienzo y Ventana.
- **Ayuda** tiene cuatro grupos: Aprender (el tutorial «Aprende Kirchi», esta guía y la guía para fabricar una placa), Kirchi (Novedades, Buscar actualización, que abre la página de descarga, y Acerca de), Ayúdanos (enviar una sugerencia o reportar un error: un diálogo permite copiar el correo o abrir el mensaje en Gmail, Outlook web o la app de correo; y «Apoyar a Kirchi», una aportación voluntaria que no desbloquea nada) y Comunidad (YouTube, TikTok y la página de Kirchi). Esta guía y las novedades se abren dentro de Kirchi, sin internet y en el idioma de la aplicación. Los enlaces a sitios externos se abren en el navegador del sistema solo cuando se pulsan; Kirchi no se conecta a internet por su cuenta.

A la izquierda hay un riel para colocar cosas (Librería, Plantillas y Calculadoras). A la derecha hay otro para ver cómo funciona el circuito (Propiedades, Mediciones, Proyecto y Avisos). Abajo, la franja de instrumentos tiene el Osciloscopio y las Gráficas de los análisis. Sobre el lienzo, las pestañas Esquema, Protoboard y Placa cambian la vista y la cinta (véanse las secciones Protoboard y Fabricar una placa), y el menú Distribución acomoda las vistas. Todos los paneles se abren y se pliegan desde Vista › Paneles. `Ctrl+K` busca cualquier comando por nombre.

## Tu primer circuito

1. Abre la **Librería** desde el riel izquierdo, o haz doble clic en el lienzo para buscar una pieza por nombre. El buscador acepta valores: escribir `r 4k7` coloca una resistencia de 4.7 kΩ.
2. Un clic coloca la pieza y la deja seleccionada. Con `Shift` sigues colocando copias. `Esc` o clic derecho cancelan.
3. Para conectar, arrastra desde un pin hasta otro pin o hasta un cable, o pulsa `W` (Cable en Colocar), haz clic en un pin y luego en otro. El cable se enruta solo y no cruza otras piezas.
4. Todo circuito necesita una tierra (`GND`). Sin ella, Avisos marca en rojo que falta una referencia y la simulación no arranca.
5. Pulsa **F5** (o Simular, en la fila de título). Los cables conservan su color de edición y los LED se encienden. `V` muestra los voltajes y `C` (o Corriente, en Mostrar) anima la corriente. `Shift+F5` detiene la simulación.

Mientras se simula, el circuito no se edita. Solo cambian en vivo el valor de las resistencias, la posición de los potenciómetros, el voltaje y la frecuencia de las fuentes, el voltaje de un riel, las perillas en vivo (véase más abajo), los interruptores, que se accionan con el ratón, y todos los ajustes de los instrumentos. Detén la simulación para volver a editar.

## Controlar el tiempo

En Inicio › Tiempo, **Avanzar** y **Retroceder** recorren la simulación por pasos del tamaño que se elija en el menú de Avanzar, y la velocidad va desde ×0.001 hasta sin límite. En Vista › Animación se pausan las animaciones o el sonido. El bloque **Grabar** de la fila de título guarda un video de la ventana de Kirchi, con botones para pausar y detener la grabación.

## Medir

- **Voltajes de red.** Al simular, los cables, las tiras y los rieles conservan su color de edición. La tecla `V` (o el botón Voltajes) avanza por tres pasos: colores por voltaje, colores con el valor de cada red y todo apagado. Con el ratón sobre una red aparece su valor en cualquiera de los pasos.
- **Instrumentos.** El multímetro, el osciloscopio, el generador de funciones y la fuente variable están en la Librería (categoría Instrumentos) y en Medir, y `Ctrl+K` los coloca por nombre. Se ajustan en el panel Propiedades.
- **Medir desde un cable.** Con clic derecho sobre un cable o una etiqueta, «Medir» ofrece tres submenús: «Sonda» (voltaje o corriente), «Multímetro» (medidor rápido, multímetro completo o una terminal de uno del circuito) y «Osciloscopio» (cada entrada).
- **Mover una sonda.** El punto de la sonda se arrastra por su red y la bandera lo sigue. La bandera se acomoda sola una vez, al colocar la sonda o al mover su punto, en un lugar libre, y ahí queda: ningún texto, nota o pieza que pongas después la mueve. Se arrastra aparte: el punto se queda y ella salta al lugar más cercano de los que la rodean, aunque haya algo debajo. Con Alt se mueve libre, hasta 10 unidades del punto. Si arrastras el punto a donde no puede medir, la sonda se dibuja en rojo siguiendo al puntero y al soltar regresa.
- **Osciloscopio.** La franja inferior se abre sola al simular. La rueda del ratón sobre un eje cambia su escala.
- **Mediciones.** El panel Mediciones, a la derecha, muestra la lectura del multímetro.

## Análisis

La pestaña **Analizar** ofrece seis análisis que usan ngspice, cada uno con su botón.

| Análisis | Para qué sirve |
|---|---|
| Punto de operación | Voltajes y corrientes en continua. |
| Barrido de CD | Curvas al variar una fuente. |
| CA / Bode | Ganancia y fase contra frecuencia. |
| Transitorio | Señales en el tiempo. |
| Fourier | Armónicos de una señal. |
| Barrido de parámetro | El resultado al variar un valor de una pieza. |

Si no se puede elegir ninguno (la vista previa no está detenida o el archivo es de solo lectura), la pestaña Análisis lo dice arriba de la lista.

Se elige el análisis, se ajustan sus campos en su ficha y se pulsa **Ejecutar**. Los resultados quedan en la pestaña **Gráficas** de la franja inferior, con cursores, zoom y exportación. Las redes con nombre (etiquetas) y las sondas indican qué curvas dibujar.

## Avisos

La pestaña **Avisos**, en el riel derecho, lista lo que pasa con el circuito ahora mismo y lleva un número del color del aviso más grave. Un aviso rojo impide simular, como la falta de una tierra: al pulsar F5 se abre la pestaña. Uno amarillo avisa sin impedir nada, como una pieza que pasa su máximo. Uno gris señala una diferencia entre la protoboard y el esquema, o una pieza que solo está en la protoboard. Con la protoboard como fuente de simulación, los avisos rojos son los de lo armado. Pasar el ratón por una tarjeta resalta su lugar en el lienzo y un clic lo encuadra. Solo se muestra el estado actual: al corregir la causa, el aviso desaparece.

## Protoboard

El esquema es el plano del circuito y la protoboard es ese circuito armado. Las pestañas **Esquema**, **Protoboard** y **Placa** (sobre el lienzo) eligen qué ver, y el menú **Distribución** muestra dos o tres a la vez. Cada vista trabaja por separado con las mismas piezas: se puede dibujar en una y editar en la otra, y una se genera a partir de la otra con los comandos del botón **Generar ▾**, en Inicio › Generar (con el esquema al frente trae Generar protoboard y Generar placa). Con dos vistas a la vez, cada vista tiene su propia selección: elegir una pieza en un lado no la elige en el otro. La primera vez que abres la pestaña Protoboard aparece una protoboard de 830 puntos; **Protoboard ▾** (en la pestaña Protoboard de la cinta) y el clic derecho en un lugar vacío agregan otras de 830, 400 o 170 puntos (esta última sin rieles de alimentación). Cada protoboard se mueve por separado y sus rieles no se unen solos: hace falta un cable.

**Colocar piezas.** Las piezas del esquema esperan dibujadas en la mesa «Por colocar», con su referencia y valor. Arrástralas a la protoboard: los agujeros donde caerán sus pines se marcan en verde si cabe, en rojo si no cabe (por ejemplo, un agujero ocupado) y en amarillo si cabe pero deja pines en cortocircuito, como un integrado que no cruza el canal central. Supr sobre una pieza que también está en el esquema la regresa a la mesa; si solo existe en la protoboard, la borra. Las resistencias llevan sus bandas: cuatro en cuerpo beige para la serie E24, cinco en cuerpo azul para la E96, y un cuerpo gris con el valor escrito cuando el valor no tiene código de colores.

**Pines y cables.** Arrastra la punta de un pin a otro agujero y se dobla; si no alcanza, lo dice. Un cable se coloca de agujero a agujero y puede ser recto o curvo. La herramienta Cable (tecla `W` o el botón de Colocar) lo tiende con un clic en un agujero y otro clic en el siguiente, y `Esc` la cancela. La tecla `A` cambia la forma del siguiente y el clic derecho cambia la de uno ya puesto. Un cable recto se dobla arrastrando un punto de su recorrido. Lo que está más abajo en la pantalla tapa a lo de arriba, pieza por pieza y cable por cable según su punto más bajo; Traer al frente y Enviar atrás (clic derecho) cambian el orden. Su color depende de su función (rojo al positivo, negro a tierra, azul al negativo) y se cambia con clic derecho › Color. Con el ratón sobre un agujero en uso, un globo dice qué hay conectado a esa tira.

**Editar en la protoboard.** La herramienta Pieza, la Librería y el buscador colocan piezas directamente en la protoboard, y la cinta y el clic derecho ofrecen Alimentación, Tierra, Nota y Cable. Una pieza colocada así existe solo en la protoboard hasta que se pide Generar esquema. Se puede seleccionar con un rectángulo o con `Shift`, cortar, copiar, pegar, duplicar y girar en grupo; arrastrar una de las piezas elegidas (o usar las flechas) mueve toda la selección junta, también a otra protoboard, y `Esc` o el clic derecho cancelan la herramienta activa. Borrar una pieza en el esquema la deja en la protoboard si ya estaba armada, y `Ctrl+Z` lo deshace.

**Fuentes y puntas.** Las fuentes, la tierra y las puntas de los instrumentos no se insertan en la protoboard: cada una se ve como una etiqueta pequeña junto a su agujero o su riel. Con Ver equipos (Protoboard › Mostrar, en la cinta) se dibujan como equipos de laboratorio fuera de la protoboard (fuente, generador, osciloscopio), en el lado más cercano a lo que conectan, y cada cable de un equipo va al agujero libre más cercano de su red.

**Lo que falta y las diferencias.** Líneas punteadas grises unen lo que el esquema conecta y la protoboard todavía no. Las diferencias con el esquema se marcan en amarillo y se listan en Avisos. Las casillas «Lo que falta» y «Diferencias» de Mostrar ▾ las ocultan, y su estado se guarda en el archivo.

**Generar protoboard y Generar esquema.** Generar ▾ › Generar protoboard coloca las piezas, los conectores y los cables que faltan, y agrega protoboards si no caben. Generar esquema hace lo contrario: lleva al esquema las piezas que solo existen en la protoboard y las une con cables o etiquetas de red según lo que la protoboard conecta. El clic derecho de una selección ofrece Generar esquema con lo seleccionado, y el de un lugar vacío del esquema, de la protoboard o de la placa ofrece, en este orden, Generar esquema, Generar protoboard y Generar placa (abrir el menú no arma nada: solo elegir la opción). Los dos muestran antes un resumen de lo que harán, y al aplicar pasan a mostrar las dos vistas juntas para ver el resultado junto a su origen. `Ctrl+Z` deshace la generación de una vez, también cuando el archivo todavía no tenía protoboard: vuelve a estar sin ella. Cancelar el resumen deja el archivo exactamente como estaba.

**Armar paso a paso.** Con la protoboard ya armada, el botón «Armar paso a paso» de Inicio › Generar (o el clic derecho en la protoboard o en un lugar vacío) muestra cómo armarla en la mesa. Cada paso junta una clase de cosa: todos los integrados iguales, las resistencias del mismo valor, la alimentación en tres pasos (fuentes y tierra a los rieles, rieles entre sí y rieles a los pines) y los cables de señal por etapa; así un circuito grande queda en unos 10 a 20 pasos. Van primero los integrados, luego la alimentación, las resistencias y capacitores, los potenciómetros y piezas grandes, los cables de señal y los equipos. Lo ya armado se ve normal, lo del paso se marca en azul y lo que falta no se dibuja. El panel de abajo dice «Paso 3 de 14», la indicación con el nombre y el valor de cada pieza («Coloca las 4 resistencias de 1 kΩ») y una lista con una línea por pieza o cable, con su referencia del esquema y su lugar exacto (fila y columna, color del cable, lado de la muesca). Al pasar el ratón o el foco por una línea, solo esa pieza o cable queda marcada en la protoboard. Las flechas del teclado o los botones Anterior y Siguiente cambian de paso, Tab recorre la lista; Esc o Salir terminan. Mientras está activo no se edita ni se simula, y nada de esto se guarda en el archivo.

**Medir en la protoboard.** Con clic derecho sobre una pieza de la protoboard, Medir › Multímetro u Osciloscopio clava las puntas en agujeros libres de la red de sus pines. Una pieza que sigue en la mesa no se puede medir. También se puede arrastrar una punta a un agujero.

**Simular y analizar.** F5 simula el circuito de la pestaña abierta: el esquema en Esquema y lo realmente armado en Protoboard. Con esquema y protoboard a la vez, la flecha junto al botón Simular (arriba a la derecha) deja elegir uno, y la elección no cambia mientras corre. En la pestaña Protoboard, «Ver equipos» dibuja los instrumentos como equipos de laboratorio, y al apagarlo vuelven a ser etiquetas. Si el esquema y la protoboard son el mismo circuito, las dos vistas muestran el resultado, simule la que simule, y las perillas, los interruptores y los botones se accionan desde cualquiera. Si no coinciden, la otra vista queda atenuada con un aviso que dice cuántas diferencias hay y lleva a Avisos. Los análisis (punto de operación, CC, CA, transitorio y los demás) usan la misma fuente; con la protoboard, las trazas llevan el nombre de la red del esquema si coincide, y si no el de la tira o el riel (por ejemplo «tira C5»). Al simular la protoboard, las tiras y los rieles se tiñen según su voltaje, la tecla `V` pone en cada tira usada una etiqueta con su valor, y los LED y los displays de siete segmentos se encienden. Un pin que no está en ninguna tira se simula como abierto. Si falta un cable en el camino del LED, la protoboard simula y el LED no enciende, mientras que el esquema sigue funcionando.

**Archivos, plantillas y exportar.** Un archivo con protoboard guarda las protoboards, la posición de cada pieza, los cables, las etiquetas y los equipos; uno sin protoboard se guarda como siempre. Al guardar una plantilla puedes marcar «Guardar también cómo está armado en la protoboard»; al colocarla, llega armada. Con la protoboard al frente, Exportar ▾ › PNG, SVG o PDF exporta la protoboard.

## Datos de la pieza

Al seleccionar una pieza, el panel Propiedades muestra una sección «Datos de la pieza» con el encapsulado, una tabla con el número, el nombre y la nota de cada pin, la huella, la parte y el enlace a la hoja de datos. Cambian al elegir otro modelo u otra presentación (un 2N3904 y un TIP31 traen encapsulados distintos). Un dato que todavía no se cotejó con una fuente lleva la marca «sin verificar».

«Copiar» deja la huella en el portapapeles. «Abrir» lleva la hoja de datos o la página del número LCSC al navegador del sistema, solo al pulsarlo y nunca por su cuenta. Con la vista previa corriendo la sección sigue disponible.

El asistente consulta lo mismo con la herramienta `datos_pieza`: encapsulado, pines, número LCSC con su marca, hoja y equivalencias.

Un circuito guarda la lista de lo que necesita. Si lo abres en una versión de Kirchi que no tiene una pieza o un modelo, un aviso lo nombra, se conserva al guardar y se puede simular al actualizar.

### Piezas

Hay 161 piezas en nueve categorías. La Librería agrupa en grupos plegables, con su conteo, las categorías Pasivos, Fuentes, Semiconductores, Interruptores, Digitales, Circuitos integrados y Electromecánicos (donde están los conectores), y recuerda cuáles dejaste cerrados. Indicadores e Instrumentos son listas planas.

- **Compuertas.** AND, OR, NAND, NOR, XOR y XNOR de 2 a 8 entradas (el ajuste Entradas está en el panel Propiedades y en el editor del doble clic), inversor Schmitt 74HC14 y búfer de tres estados 74HC125, cuyas salidas pueden compartir una red.
- **Lógica MSI** (74HC y 74LS): decodificadores 138, 139, 7447 y CD4028, multiplexores 151, 153 y 157, codificador de prioridad 148, sumador 283, comparador de magnitud 85, búfer 244, transceptor 245, contadores 161, 163, 190 y 193, contador Johnson CD4017 y registros de desplazamiento 74164 (entrada serie, salida paralela), 74165 (carga paralela), 74LS194 (universal de cuatro modos), 7495 (con carga paralela) y 74595 (con almacenamiento y salidas de tres estados).
- **Semiconductores.** JFET de canal N y P, IGBT, UJT 2N2646, y los modelos BC337, BC327, 2N5551, 2N5401 y 2N3055.
- **Fuentes.** Controladas de voltaje y de corriente (E, G, H y F) y fuente de voltaje por tramos (PWL), que dibuja su forma de onda en miniatura.
- **Sensores.** Termistores NTC y PTC, fotorresistencias, LM35 y TMP36.
- **Integrados.** Optoacopladores 4N25 y PC817, referencias TL431 y LM4040, amplificador de instrumentación INA128, amplificador de audio LM386, reguladores 7809, 7815, 7912 y 7915, amplificadores MCP6002 y OP27, comparador LM339, puente H L298 y cuatro semipuentes L293D.
- **Convertidores.** ADC0804 (A/D de 8 bits por aproximaciones sucesivas) y DAC0808 (D/A de 8 bits con salida en corriente). Avisos lo marca si una entrada del DAC lleva más de un microsegundo sin nivel definido.
- **Interruptores y teclados.** Interruptores DIP de 4 y de 8 posiciones, y teclados matriciales de 4x4 y de 4x3. Con la vista previa corriendo, un clic en la palanca de un DIP o en una tecla del teclado mueve sus contactos, y las teclas de la computadora accionan el teclado seleccionado (cada clic es un paso de deshacer).
- **Motores.** Motores a pasos 28BYJ-48 (unipolar) y 17HS4401 (bipolar), con el ángulo y los pasos en Mediciones.
- **Instrumentos.** Punta lógica, que enciende sus luces de alto y bajo según el nivel que toca.

En el buscador, `bc` propone BC337 y BC547.

### De KiCad

Con KiCad instalado, la Librería tiene una segunda pestaña, **De KiCad**, con los 22,802 símbolos de la librería de KiCad que hay en tu computadora, con el mismo diseño que la de Kirchi: seis categorías con su color y su cuenta (Pasivos, Semiconductores, Circuitos integrados, Alimentación, Conectores y Otros) y, dentro de cada una, las bibliotecas de KiCad (Device, Transistor BJT, Amplifier Operational…) como grupos plegables. Todo abre plegado, como un índice. Cada fila lleva el dibujo del símbolo, su encapsulado y una marca: **Simula en Kirchi** (o «aproximado») si Kirchi tiene la pieza, y un clic en la marca la coloca, lista para simular, o **Solo dibujo para PCB**, que se coloca con su dibujo, sus pines y su huella para la Placa, sin simular. Escribir en el campo busca en toda la librería por nombre, descripción y palabras clave, también en español (`amplificador`, `regulador`). La lista se lee la primera vez que abres la pestaña, en uno o dos segundos.

El doble clic en el lienzo también busca en KiCad. Bajo el campo, el selector **Kirchi · KiCad · Las dos** elige dónde: en Las dos salen primero las piezas de Kirchi y después los símbolos de KiCad con su marca, y el detalle de un símbolo que Kirchi simula ofrece dos botones, **Usar modelo Kirchi (simula)** y **Usar modelo KiCad (dibujo, no simula)**. Kirchi recuerda la última elección. Con el selector en Kirchi, la última fila, «Buscar en KiCad», abre De KiCad con lo escrito.

## Perillas en vivo

El potenciómetro, el reóstato, los termistores, la fotorresistencia y los sensores de temperatura tienen una perilla que se mueve mientras se simula: desde el panel Propiedades, desde el panel Mediciones, con la rueda del ratón sobre la pieza o con las teclas. Algunas llevan escala logarítmica y un campo para escribir el valor. El ajuste se lee en un recuadro propio junto a la pieza, que se mueve y se deshace como la Referencia y el Valor. La opción Mostrar del panel Propiedades elige qué dice: «Como en Configuración» (la opción por omisión), «Ajuste», «Valores» (la resistencia de cada lado o de la parte), «Ambos» o «Nada». El ajuste general se elige en Configuración › General › «Texto de las piezas ajustables». Si el motor rechaza un valor, la perilla vuelve al anterior y Avisos lo dice.

## Chips de varias unidades

Un circuito integrado con varias unidades, como un 74HC00, se coloca por unidades: la primera pieza toma el primer paquete libre (U1A), la siguiente se acomoda en la unidad que sigue (U1B) y así hasta llenarlo. En el panel Propiedades, el selector Unidad cambia a cuál corresponde la pieza y deshabilita las ocupadas. Cambiar el nombre del paquete lo cambia en todas sus unidades.

El panel Proyecto lista los encapsulados. Los pines de alimentación que comparten las unidades de un paquete se unen solos, y si quedan en redes distintas la simulación avisa.

En la protoboard y en la placa, las unidades de un mismo paquete van en un solo chip: las cuatro compuertas de un 74HC00 ocupan un DIP de 14 pines. Se selecciona, se mueve, se gira y se borra entero, y los pines de una unidad que no está en el esquema quedan al aire. Si agregas otra unidad del paquete con la protoboard ya armada, entra en el mismo chip si sus agujeros están libres. Si no lo están, queda en «Por colocar». Al cambiar una pieza a otro paquete sale del chip. Un archivo hecho antes, con un chip por compuerta, se abre como estaba. Para juntarlos en uno, borra esos chips de la protoboard y usa Generar protoboard.

## Números de pin

Vista › Números de pin dibuja el número de cada pin de los chips, según su unidad y su familia. Viene visible. El archivo que se exporta los lleva solo si están visibles.

## Mediciones de lógica

Mediciones tiene una sección «Lógica y convertidores». Para los chips MSI muestra el valor como cifra grande, los bits con su nivel, el estado y el reloj. El motor a pasos muestra su ángulo y los pasos dados, y el JFET su voltaje, corriente, potencia y región.

## Plantillas y calculadoras

- **Plantillas.** Selecciona una parte del circuito y elige «Guardar como plantilla» en Inicio › Archivo. Para colocarla, abre el panel Plantillas y haz clic en el lienzo. Kirchi incluye quince, como el divisor, el LED con resistencia, el 555 astable, filtros, el puente H discreto y un contador de 0 a 99 con displays.
- **Calculadoras.** Seis calculadoras (divisor de voltaje, LED con resistencia, filtros, 555 astable, 555 monoestable y amplificador) dan valores comerciales y muestran la ecuación con la sustitución. **Generar circuito** deja el circuito listo para colocar con un clic.

## Texto y tamaños

El tamaño de letra de una nota o etiqueta se elige de una lista (5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 36 y 48 pt) o se escribe en puntos, enteros o con medio punto (10.5). Por omisión es 6 pt y el rango va de 3 a 56 pt. Ctrl+Shift+. y Ctrl+Shift+, recorren la lista. El campo «Tamaño del texto» de los diálogos de exportar, el de cada texto del editor de la figura y el de las anotaciones sobre el 3D usan la misma lista y cambian el texto de la figura en pt.

Los diálogos de exportar una gráfica o una captura recuerdan lo que ajustaste mientras los datos sean los mismos. «Restablecer» los devuelve a sus valores por omisión.

## Atajos

| Acción | Atajo |
|---|---|
| Simular o pausar | `F5` |
| Detener | `Shift+F5` |
| Mostrar voltajes | `V` |
| Buscar un comando | `Ctrl+K` |
| Deshacer y rehacer | `Ctrl+Z`, `Ctrl+Shift+Z` |
| Cortar, copiar, pegar | `Ctrl+X`, `Ctrl+C`, `Ctrl+V` |
| Girar la selección | `R` (`Shift+R` en sentido contrario) |
| Reflejar | `X` e `Y` |
| Mover la selección | Flechas (2.5 mm), con `Shift` 12.5 mm |
| Encuadrar el circuito (con varias vistas a la vez, cada una en su espacio) | `F` |
| Lienzo limpio (sin paneles) | `Ctrl+Shift+L` o `Ctrl+\` |
| Plegar la cinta | `Ctrl+F1` |
| Hoja de atajos | `?` |
| Configuración | `Ctrl+,` |

Configuración (`Ctrl+,`) tiene las secciones General, Apariencia, Simulación, Asistente y Atajos en una columna a la izquierda, con una tarjeta por grupo. Los cambios se guardan solos. La opción Idioma de General cambia Kirchi entre español e inglés (Automático sigue el del sistema), y `Ctrl+K` también la encuentra como «Cambiar idioma». El buscador de arriba de la columna encuentra ajustes y atajos de todas las secciones, en español o en inglés: cada resultado dice de qué sección viene y lleva al ajuste, resaltado un momento.

La hoja completa de atajos se abre con el icono Atajos, a la derecha de la fila de título. Los atajos se cambian en Configuración › Atajos, y un conflicto entre dos atajos se pregunta antes de aplicarse. `F1` lleva el foco al globo del tutorial en marcha.

## Asistente

Un asistente de IA (Claude Desktop, Claude Code o cualquier cliente MCP) puede trabajar sobre el circuito que tienes abierto. Está apagado hasta que lo actives y Kirchi no se conecta a internet.

1. Abre Configuración › Asistente y activa «Permitir que un asistente controle Kirchi».
2. En «Conectar un asistente» elige tu programa y sigue sus pasos (más abajo, en «Conectar tu programa»). Cuando conecta, el Estado dice «Conectado: …». Con el instalador de Windows la configuración lleva la ruta completa de Kirchi y con la Microsoft Store el alias `kirchi`.
3. Escríbele directo en tu cliente, en palabras. Puede colocar piezas, cablear, leer el estado de la protoboard y armarla, cambiar valores, simular, leer mediciones, usar plantillas y calculadoras, importar un circuito de Falstad, LTspice, SPICE, KiCad o Proteus que dejes en su carpeta, correr y guardar análisis con trazas por pin (y limpiar los guardados), y exportar la imagen o la gráfica. En la protoboard, además de armarla puede elegir su medida (830, 400 o 170) y repartir el circuito en varias protoboards. Con un archivo de modelos SPICE (.lib o .subckt) en su carpeta lista los subcircuitos y le da uno a una pieza, o coloca una pieza genérica con modelo SPICE, con el mismo saneado que usa ngspice. En la Placa genera la placa con el perfil JLCPCB o Casero, dice cuántas piezas lleva y cuántas conexiones faltan por trazar, la traza con Freerouting si ya está descargado, la revisa con KiCad y saca los Gerber en un zip dentro de su carpeta. Lo de la Placa pide la ventana de Kirchi con el circuito abierto y KiCad 9 o 10; sin KiCad el asistente recibe el aviso que explica qué falta.

### Conectar tu programa

Elige tu programa en Configuración › Asistente › Conectar un asistente. Kirchi no cambia archivos de otros programas: tú pegas el texto. Si mueves Kirchi de carpeta, repite los pasos.

**Claude Desktop, de un clic.**

1. Pulsa «Guardar paquete para Claude Desktop…».
2. Abre `kirchi.mcpb` con doble clic, o arrástralo a Configuración › Aplicación de escritorio › Extensiones.
3. Deja la ruta de Kirchi como viene.

El paquete pesa unos 9 KB, no incluye a Kirchi y no usa la red: arranca el Kirchi que ya tienes.

**Claude Desktop, a mano.**

1. Configuración › Aplicación de escritorio › Extensiones › Administrar › Servidores MCP locales › Editar configuración. Abre `claude_desktop_config.json` con el Bloc de notas. Si no lo ves, escribe «Servidores MCP locales» en el buscador de Configuración.
2. Elige qué tiene tu archivo, copia el bloque y pégalo.
3. Guarda, cierra Claude Desktop del todo y ábrelo otra vez.
4. En «Servidores MCP locales», kirchi dice «En ejecución». En Kirchi, el Estado dice «Conectado».

**Claude Code.**

1. Abre una terminal.
2. Pega el comando y pulsa Enter: `claude mcp add --transport stdio --scope user kirchi -- "C:\Program Files\Kirchi\Kirchi.exe" --mcp`
3. Cierra Claude Code y ábrelo otra vez.
4. Escribe `/mcp`: kirchi está en la lista.

Para un solo proyecto, pon un archivo `.mcp.json` en su carpeta.

**VS Code, de un clic.** Pulsa «Agregar a VS Code» y confirma ahí con Instalar.

**VS Code, a mano.**

1. Pulsa Ctrl+Mayús+P (Cmd+Mayús+P en Mac) y elige «MCP: Open User Configuration».
2. Elige qué tiene tu archivo, copia el bloque y pégalo. Aquí la llave es `servers`.
3. Guarda. Si kirchi ya estaba en la lista, usa Restart Server en su menú «…».
4. Ejecuta «MCP: List Servers»: kirchi está en la lista.

**Cursor.**

1. Abre `~/.cursor/mcp.json`. Si no existe, créalo.
2. Elige qué tiene tu archivo, copia el bloque y pégalo.
3. Guarda, cierra Cursor del todo y ábrelo otra vez.
4. En Kirchi, el Estado dice «Conectado».

**Codex.**

1. Abre una terminal.
2. Pega el comando y pulsa Enter: `codex mcp add kirchi -- "C:\Program Files\Kirchi\Kirchi.exe" --mcp`
3. Pulsa Restart en ChatGPT, o Restart extension en la extensión.
4. Escribe `/mcp`: kirchi está en la lista.

También puedes pegar la tabla al final de `~/.codex/config.toml`:

```toml
[mcp_servers.otro]
command = "npx"
args = ["otro"]

+[mcp_servers.kirchi]
+command = "C:\\Program Files\\Kirchi\\Kirchi.exe"
+args = ["--mcp"]
```

**Otro cliente MCP.** Abre el archivo donde tu programa guarda sus servidores MCP y pega el bloque.

| Programa | Dónde se agrega | Llave raíz |
| --- | --- | --- |
| Gemini CLI | Comando `gemini mcp add` o el archivo `~/.gemini/settings.json` | `mcpServers` |
| Antigravity | MCP Servers › Manage MCP Servers › View raw config, o el archivo `~/.gemini/config/mcp_config.json` | `mcpServers` |
| Devin Desktop (antes Windsurf) | Customize › MCPs, o el archivo `~/.config/devin/mcp_config.json` | No la indica su documentación |
| Zed | Settings › AI › MCP Servers, o la acción `zed: open settings file` | `context_servers` |
| JetBrains AI Assistant | Settings › Tools › AI Assistant › Model Context Protocol (MCP) › Add | `mcpServers` |
| JetBrains Junie | Comando `/mcp` en Junie CLI, o el archivo `~/.junie/mcp/mcp.json` | `mcpServers` |
| Cline | Icono MCP Servers › Configure › Configure MCP Servers, que abre `cline_mcp_settings.json` | `mcpServers` |
| LM Studio | Program › Install › Edit mcp.json | `mcpServers` |
| GitHub Copilot CLI | Comando `copilot mcp add` o el archivo `~/.copilot/mcp-config.json` | `mcpServers`, y la entrada lleva `"type": "local"` |

Si tu programa usa otra llave raíz, cámbiala en el bloque. ChatGPT y las versiones web no pueden usar un programa de tu computadora.

**Dónde se pega.** Las líneas con `+` son lo nuevo. El `+` no se escribe.

Nada, o solo `{ }`: borra lo que haya y pega.

```json
{
+  "mcpServers": {
+    "kirchi": {
+      "command": "C:\\Program Files\\Kirchi\\Kirchi.exe",
+      "args": ["--mcp"]
+    }
+  }
}
```

Otros ajustes, sin `mcpServers`: pega después de la primera `{`.

```json
{
+  "mcpServers": {
+    "kirchi": {
+      "command": "C:\\Program Files\\Kirchi\\Kirchi.exe",
+      "args": ["--mcp"]
+    }
+  },
  "preferences": {
    "tema": "oscuro"
  }
}
```

`mcpServers` vacío: pega entre sus llaves.

```json
{
  "mcpServers": {
+    "kirchi": {
+      "command": "C:\\Program Files\\Kirchi\\Kirchi.exe",
+      "args": ["--mcp"]
+    }
  },
  "preferences": {
    "tema": "oscuro"
  }
}
```

`mcpServers` con otro servidor: pega después de su `{`. Si ya hay un bloque `kirchi`, bórralo antes.

```json
{
  "mcpServers": {
+    "kirchi": {
+      "command": "C:\\Program Files\\Kirchi\\Kirchi.exe",
+      "args": ["--mcp"]
+    },
    "otro-servidor": {
      "command": "npx",
      "args": ["otro"]
    }
  }
}
```

**Si no se conecta.**

- Enciende el permiso y deja Kirchi abierto.
- Cierra el programa del todo y ábrelo otra vez.
- Revisa que la ruta sea la de este Kirchi.
- Revisa el JSON: comillas rectas y una coma entre bloques.
- Si kirchi dice «Fallido», pulsa «Ver registros».

Mientras trabaja, la fila de título muestra qué asistente está conectado y un botón para desconectarlo. Cada paso suyo se deshace con Ctrl+Z y queda en el historial de deshacer. Un circuito nuevo del asistente se abre en su propia ventana, y lo que tengas abierto se edita ahí a la vista. Sus archivos están en la carpeta del asistente (Documentos\Kirchi\Asistente), que puedes cambiar o restablecer en la misma pestaña, y se guardan solos después de cada cambio. Si un archivo abierto cambia fuera de Kirchi, un aviso ofrece «Recargar» o «Conservar el mío». Si desconectas, el asistente no vuelve hasta que apagues y enciendas el permiso.

## Archivos

Los circuitos se guardan como `.kir`, que se abren con doble clic desde el explorador. Kirchi mantiene respaldos y un diario para recuperar el trabajo tras un cierre inesperado. **Exportar ▾** (en Inicio › Archivo y en la fila de título) junta todo lo que sale de Kirchi: la imagen de la vista con el foco (esquema, protoboard o placa) en PNG, SVG o PDF, o la placa en 3D en PNG, con fondo blanco por omisión y la opción de exportar solo la selección del esquema, y, para fabricar, los Gerber para JLCPCB, el proyecto de KiCad y la lista de materiales.

## Fabricar una placa

Kirchi arma la placa en su pestaña **Placa** y usa KiCad (9 o 10, gratuito en kicad.org) por detrás, sin que lo abras, para las huellas, la revisión de reglas y los Gerber. Hay dos caminos: la pestaña Placa llega hasta el zip de Gerber para la fábrica, y **Exportar para fabricar…** (en **Exportar ▾** y en **Placa › Fabricar**) escribe un proyecto de KiCad, la lista de materiales para JLCPCB o solo la netlist, útil para seguir en KiCad o para pedir el ensamblado.

Con la Placa al frente, la pestaña Placa de la cinta trae sus grupos en el orden de los pasos: **Generar**, **Toda la placa** (Acomodar todo, Ajustar al borde y Girar la placa ▾), **Trazar** (Trazar pista, Poner vía, que actúa mientras se traza, el ancho de pista dibujado a escala con su valor debajo y la cara en que se traza, Cara de arriba o Cara de abajo; lo elegido lleva fondo y borde azules), **Acomodar** (Girar, Otra cara y Fijar), **Comprobar** (Revisar reglas, Resaltar red, Ver en el esquema, Capas visibles, Encuadrar la placa, Ver en 3D y Ver desde abajo) y **Fabricar** (Exportar Gerber, Lista de materiales y Abrir en KiCad). Generar placa, Acomodar todo y Ajustar al borde también están en Inicio › Generar ▾. El clic derecho en un lugar vacío de la placa trae Trazar ▸, Cara ▸ y Ancho de pista ▸, Revisar reglas, Capas visibles ▸, Ver desde abajo, Encuadrar la placa y Ver en 3D, Acomodar todo, Ajustar al borde y Girar la placa ▸, Exportar Gerber y Abrir en KiCad, y Generar ▸. El de una pieza suma Ver en el esquema, que la elige y la muestra en el esquema, y Resaltar red; el de una pista suma Seleccionar la red, que elige todo su cobre para borrarlo con `Supr`. Con una pieza elegida, el último grupo de Inicio trae Girar, Otra cara y Fijar. Sobre el lienzo solo queda, abajo, un renglón con los cuatro pasos, lo que falta, el contador de errores y avisos y el botón **Siguiente** que hace el que toca. **Generar placa** coloca las piezas del esquema con su huella, juntas y con una línea amarilla por cada conexión que falta, y las acomoda en orden: parte de los pines de los integrados, alinea cada pieza a las columnas de la rejilla de 2.54 mm, deja las resistencias y los capacitores en hileras parejas y pone cada referencia fuera del cuerpo de su pieza. Si el esquema perdió piezas, antes quita las pistas y vías que quedaron sin ninguna pieza y dice cuántas; acomodar y trazar se deshacen juntos con un solo `Ctrl+Z`. **Acomodar y trazar** es arrastrar y girar las piezas (`R` a la derecha y `Shift+R` a la izquierda) y trazar las pistas con **Trazar pista** (tecla `X`; `V` pone una vía y pasa a la otra cara, `Esc` sale): arrastrar desde un pad mueve la pieza, la pista empieza solo con `X` o con el botón. En este paso **Siguiente: Trazar automático** traza todas las conexiones con Freerouting, un programa gratis (licencia GPL-3) que corre aparte y sin ventana, y **Trazar a mano**, junto a él, toma Trazar pista. La primera vez Kirchi pide permiso para descargar Freerouting de su página oficial (unos 22 MB); desde entonces **Generar placa** también traza. Sus pistas llevan los anchos de Automático y las reglas del perfil, se editan como las hechas a mano y un `Ctrl+Z` las quita, y **Quitar pistas** (en Trazar, en el clic derecho y en el renglón de pasos) vuelve a la placa sin el trazado automático, con las piezas y lo trazado a mano en su lugar. Si ya hay pistas a mano Kirchi pregunta si traza solo lo que falta o todo otra vez. Mientras traza, el renglón dice en qué pasada va, con **Cancelar** (o `Esc`). La fila Freerouting de **Configuración › General › Placa de circuito** dice qué versión se usa, con Descargar y Elegir la carpeta. **Revisar reglas** hace que KiCad revise la placa por detrás y abre el panel de la derecha, que lista lo que falta; un clic lleva a su lugar, y el contador del renglón lo vuelve a abrir. **Exportar Gerber** guarda un zip con las siete capas y los taladros, con las opciones que pide JLCPCB; si la última revisión tiene errores, Kirchi pide confirmar antes. Sin KiCad instalado, la pestaña muestra una tarjeta con Descargar KiCad, buscar otra vez y Elegir la carpeta de KiCad.

**Abrir en KiCad** escribe la placa, con los modelos 3D de cada huella, en una carpeta junto al archivo del circuito que se llama como él (`Astable555-kicad` para `Astable555.kir`) y abre el editor de PCB de KiCad, sin preguntar dónde. Si el circuito no está guardado, pide guardarlo primero. Si la carpeta ya existe, Kirchi solo reescribe los archivos que escribió él y deja los demás; si la placa cambió en KiCad después, pregunta antes de reemplazarla. En KiCad, `Alt+3` muestra la placa en 3D.

**Girar la placa ▾** (en Toda la placa, en el clic derecho del borde y del vacío y en `Ctrl+K`) gira la placa completa 90° a la derecha o 180°: piezas, pistas, vías, referencias y borde giran juntos alrededor del centro, las conexiones no cambian y un `Ctrl+Z` lo deshace. Los Gerber, Abrir en KiCad y Ver en 3D salen con la placa girada. **Ver desde abajo**, junto a Capas visibles, es un interruptor que muestra la placa en espejo, como se ve por debajo, con la cara de abajo encima. La placa no cambia, el botón queda marcado mientras está activo y se traza y se elige donde se ve. Al encenderlo se traza en la cara de abajo. Para mover un tramo de pista, elígelo y arrástralo: se corre en paralelo, en la rejilla (con `Alt`, libre), y los tramos vecinos se estiran o se acortan sin perder sus 45° o 90°, como el arrastre de tramos de KiCad. Si el tramo termina en un pad, ese extremo se queda y se une con un tramo nuevo a 45°. El tramo no pasa más cerca del cobre de otra red de lo que pide la revisión rápida, y al soltar Kirchi dice por qué se quedó. `Esc` lo devuelve a medio arrastre y `Ctrl+Z` después.

Sin salir de Kirchi, **Ver en 3D** (en Placa › Comprobar, en el clic derecho del vacío y en `Ctrl+K`) abre un visor con la placa en 3D: KiCad la arma con los modelos de su librería, con pistas, pads, serigrafía, máscara y plano de tierra, y Kirchi la dibuja con los pads dorados y la serigrafía blanca sobre la máscara. Arrastra con el botón izquierdo o el derecho para girarla, con el central para moverla, y usa la rueda para acercarla. «Abrir en ventana aparte» la saca a su propia ventana, y el botón de la esquina del marco oculta los controles para que la imagen llene todo el espacio. Las seis vistas fijas (Arriba, Abajo, Perspectiva frente, Perspectiva atrás, Lado izquierdo y Lado derecho, con las teclas `1` a `6`) y el giro de 45 grados (`←` y `→`, en cualquier vista) son atajos de la cámara, y Ajustar (`0`), Acercar (`+`) y Alejar (`-`) cambian el zoom. La primera vez KiCad tarda unos segundos en armarla (unos 4 s con 24 piezas) y después abre al momento, hasta que la placa cambia. Si la computadora no tiene aceleración 3D, o la placa no se pudo armar, el panel lo avisa y muestra imágenes que dibuja KiCad desde las seis vistas. **Exportar ▾** también saca la imagen de la placa en PNG, SVG o PDF, entera, a escala real y con las capas que se ven, y la **Placa en 3D** en PNG. Exportar imagen… del visor la abre con la misma cámara, así que lo que ves es lo que se exporta, y ahí se eligen el fondo y un tamaño de 1,600 × 1,000 a 4,800 × 3,000 px. SVG y PDF no aplican al 3D. Sin KiCad, Ver en 3D sale atenuado con su razón y abre el mismo aviso que Exportar Gerber.

El botón de ancho de pista elige también el perfil: **JLCPCB** (los mínimos de la fábrica) o **Casero**, para planchado o fresado, con pistas y separaciones de 0.5 mm, taladro de 0.8 mm y vías de 1.6 mm.

En **Toda la placa**, junto a Acomodar todo, están el **Plano de tierra** (sin plano, en la cara de abajo o en las dos) y **Una cara** (cobre solo abajo). El plano cubre la placa con cobre unido a la red de tierra, con la separación del perfil alrededor de los pads, pistas y vías de otras redes y alivios térmicos (cuatro puentes) en los pads de tierra; se ve en la Placa (Capas visibles lo enciende y lo apaga), sale en el Gerber y en Abrir en KiCad. Con plano, Generar placa y Trazar automático no trazan la tierra en esa cara: sus pads se unen por el plano, la revisión cuenta esas conexiones como hechas y avisa de un pad de tierra que queda aislado. «Una cara» es para planchado o fresadora: el cobre va solo abajo, la cara de arriba y las vías se desactivan (`V` lo dice), Freerouting traza en esa capa y lo que no alcanza queda como **puente** de cable por arriba, listado en la revisión; el Gerber sale solo con el cobre y la máscara de abajo, la serigrafía y el contorno. Para pasar a una cara hay que quitar antes las pistas de arriba y las vías.

El diálogo de Proyecto de KiCad lista cada pieza con su huella de KiCad, la forma física que tendrá en la placa. Puedes cambiar la huella de una pieza, marcarla como conector (una fuente o una batería no se sueldan: llegan por una bornera) u omitirla. Una pieza sin huella bloquea la exportación y dice qué le falta. Al abrir una fila se ve el mapa de pines, que numera cada pin de la huella con su nombre en Kirchi. Los transistores en encapsulado TO-92, TO-220 o SOT-23 llevan un aviso: el orden de sus pines cambia con el modelo, y conviene compararlo con la hoja de datos.

Después eliges qué escribir, cada opción con los archivos que deja: el proyecto de KiCad (esquema, placa y biblioteca de símbolos), la lista de materiales para JLCPCB (`.csv`) o solo la netlist. Si ya generaste la placa en Kirchi, el proyecto la lleva tal como está, con sus piezas y pistas, y el diálogo lo dice arriba; si no, lleva las piezas por acomodar, unidas por sus conexiones. Kirchi crea dentro de la carpeta que elijas una subcarpeta con el nombre del proyecto y escribe ahí los archivos; si ya existe una con ese nombre, la nueva se llama «nombre (2)» y nunca se sobrescribe nada. El nombre sale del archivo del circuito. Si el circuito aún no está guardado, el paso 2 del diálogo pide el nombre (propone «circuito») y acepta letras, números, espacios, guion y guion bajo, hasta 60 caracteres, sin nombres que Windows reserve como `CON` o `NUL`. El aviso final ofrece abrir la subcarpeta.

La guía **Ayuda › Aprender › Fabricar una placa** (también el botón «Ver la guía» del aviso final) se abre como esta guía, en un diálogo sobre el lienzo que pasa a su propia ventana con «Abrir en ventana aparte». Trae ocho pasos con una captura de Kirchi cada uno, en el orden del renglón de la Placa: instalar KiCad, Generar placa, Acomodar y trazar, Revisar reglas, Exportar Gerber, Abrir en KiCad, pedirla a JLCPCB con las tres tarjetas de Exportar para fabricar y el perfil Casero. Cada paso tiene una lista corta de acciones y un bloque «Deberías ver», y la guía recuerda el último que viste. El capítulo **La placa** de Aprende Kirchi recorre la pestaña con el 555: genera la placa sin trazar aunque Freerouting esté instalado, enseña las líneas amarillas y a trazar una pista a mano, y al final usa Trazar automático para el resto (sin Freerouting, ese paso se salta).

## Importar circuitos de otros programas

Kirchi abre circuitos hechos en otros programas. Los formatos aceptados son el texto que exportan Falstad y CircuitJS (`.txt`), los esquemas de LTspice (`.asc`), los netlists SPICE (`.cir`, `.net`, `.sp`), los esquemas de KiCad 7 a 9 (`.kicad_sch`) y los proyectos de Proteus 8 y 9 (`.pdsprj`, también sus copias automáticas). El programa de origen se reconoce por el contenido del archivo, no por su extensión.

Para importar, usa Abrir (`Ctrl+O`) o arrastra el archivo a la ventana. El circuito se abre como un documento nuevo sin guardar y el archivo original no se modifica. Los esquemas de KiCad con varias hojas se leen completos: Kirchi busca las hojas en la carpeta del archivo principal.

Al abrir aparece el informe de importación, que después queda en Proyecto. Sus tarjetas separan lo aproximado (una pieza parecida con otro modelo), lo que no tiene equivalencia, las redes unidas con etiqueta y los análisis convertidos. Al pasar el ratón por una tarjeta, o darle el foco con el teclado, se resaltan sus piezas en el lienzo, y un clic las encuadra. El informe se guarda con el archivo hasta que lo ocultas.

Lo que no tiene una pieza equivalente queda como una caja gris con los pines del original. Para cambiarla, haz clic derecho sobre ella y elige «Reemplazar por…»: la pieza nueva conserva los cables de la caja.

Se conservan los instrumentos y los análisis del original: sondas de voltaje y de corriente, generadores de pulso y senoidales, fuentes de CD, multímetros y osciloscopios virtuales, y los análisis de punto de operación, barrido de CD, transitorio, CA y Fourier. En Proteus, las gráficas analógicas pasan a un análisis transitorio con sus trazas, y los potenciómetros conservan la posición de su cursor. Los cables conservan el recorrido del original, llevado a la rejilla; solo lo que falta se une con el enrutador de Kirchi o con una etiqueta junto al pin. Todo lo que no se pudo convertir queda anotado en el informe.

El asistente también puede importar: la herramienta `importar` convierte un circuito de su carpeta y devuelve el informe (véase la sección Asistente).
