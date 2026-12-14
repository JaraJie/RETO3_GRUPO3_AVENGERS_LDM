# KACHOW

## Introducción

Este apartado del proyecto consiste en el diseño y desarrollo de una página web, formada por diferentes apartados, con el objetivo de presentar nuestro trabajo de forma visual y organizada.

## Investigación complementaria

Además del desarrollo de la página web, hemos realizado una investigación sobre motores WebGL.

En este apartado se recoge la investigación realizada sobre WebGL, Three.js y otras alternativas para la visualización de modelos 3D.

### Página principal - **`kachow.html`**

La página principal incluye:

- **Pantalla de carga:** muestra una rueda girando mientras se carga la página.

- **Encabezado:** contiene el logotipo y el menú de navegación para acceder a las diferentes secciones.

- **Portada:** muestra una imagen principal acompañada del nombre KACHOW y su eslogan.

- **Sección de servicios:** presenta tres características principales: gestión de datos, producción eficiente y compromiso sostenible.

### Simulación - **`simulation.html`**

Esta página está dedicada a mostrar el proceso de fabricación y montaje del vehículo.

Incluye dos apartados:

- **Animación 2D:** cada uno de los cuatro integrantes del grupo debía realizar una animación que representase el proceso de montaje del vehículo. Una vez finalizadas todas las propuestas, se elegiría la que mejor representase dicho proceso, justificando la decisión. Finalmente, hemos seleccionado la animación realizada por Martín, ya que consideramos que es la más adecuada, puesto que muestra de forma clara y precisa las diferentes etapas del montaje del vehículo. Las animaciones descartadas se conservarán en las ramas de Git en las que fueron desarrolladas.

- **Modelo 3D:** incorpora un modelo interactivo de un Alfa Romeo GT mediante Three.js. Permite visualizar el vehículo desde diferentes ángulos utilizando controles de cámara.

Para visualizar correctamente el modelo 3D es necesario abrir la página mediante Live Server en VS Code.

### Formulario de necesidades - **`form.html`**

Contiene un formulario de evaluación de necesidades digitales.

Permite al usuario introducir:

- Nombre completo.

- Dirección de correo electrónico.

- Tipo de solicitud: consulta general o solicitud de soporte.

- Descripción de sus necesidades.

El formulario incluye un botón para enviar la información, aunque actualmente no está conectado a ningún sistema de envío, por lo que los datos introducidos no se envían ni se almacenan en ningún sitio.

### FAQ - **`faq.html`**

Esta sección recoge las preguntas frecuentes sobre KACHOW.

Incluye diez preguntas relacionadas con:

- La empresa y sus características.
- El control de calidad.
- La navegación por la página web.
- La simulación del proceso de producción.
- La disponibilidad de vehículos y componentes.
- El formulario de contacto.
- La sostenibilidad.
- La atención a clientes internacionales.
- Los problemas con productos.
- La presentación de reclamaciones.

Las preguntas permiten desplegar y ocultar las respuestas.

Al final de la página también hay una sección de contacto que dirige al formulario.

### QUEJAS - **`complaints.html`**

Esta página permite preparar una carta formal de reclamación.

Incluye campos editables para completar:

- Datos del remitente.
- Datos del destinatario.
- Fecha.
- Motivo de la reclamación.
- Descripción de los problemas.
- Consecuencias ocasionadas.
- Solución solicitada.
- Datos de contacto del reclamante.

## Investigación de motores WebGL para mejorar las animaciones en entornos industriales

### 1. ¿Qué es WebGL?

WebGL es una tecnología que permite mostrar gráficos 2D y 3D directamente desde un navegador web, sin necesidad de instalar programas adicionales.

Su principal utilidad es permitir que una página web muestre elementos tridimensionales, animaciones y escenarios interactivos. Por ejemplo, permite visualizar un objeto desde diferentes ángulos, simular el movimiento de una máquina o representar un espacio industrial.

Para ello utiliza la GPU que se encarga de procesar y mostrar los gráficos.

### 2. ¿Qué es Three.js y para que se utiliza?

Three.js es una biblioteca de javascript que facilita el uso de WebGL. En lugar de tener que programar desde cero todos los elementos necesarios para mostrar gráficos 3D, Three.js proporciona herramientas que simplifican este proceso.

Con ella es posible incorporar modelos tridimensionales, iluminación, materiales, cámaras y animaciones dentro de una página web.

### 3. Aplicación en nuestra página web: modelo 3D del Alfa Romeo GT

En nuestro proyecto, decidimos aprovechar un modelo 3D de un Alfa Romeo GT que había hecho Jara para incorporarlo al apartado de simulaciones de nuestra página web. De esta forma, pudimos probar cómo integrar y mostrar un modelo tridimensional en nuestra propia página.

Como Jara ya tenía experiencia previa con el modelado 3D, contábamos con un modelo que podíamos utilizar para realizar esta prueba. Sin embargo, ninguno de nosotros había trabajado anteriormente con Three.js ni con WebGL, por lo que recurrimos a la IA para ayudarnos con su integración y visualización en la página web.

Durante este proceso se trabajó con dos versiones del vehículo:

- **Versión Low Poly:** Es una versión simplificada del modelo original, con una cantidad menor de polígonos (35k triangles). Su objetivo es reducir el peso del archivo y facilitar su visualización en el navegador. Sin embargo, durante su preparación encontramos algunos problemas que provocan sombreados irregulares en determinadas zonas del vehículo y al no tener conocimientos suficientes sobre el uso de Three.js, no conseguimos corregir este error.

- **Versión High Poly:** También tenemos una versión del vehículo con un nivel de detalle mucho mayor, que alcanza aproximadamente los 11 millones de triángulos. Hemos dejado un enlace de Google Drive para quien quiera descargarla y echarle un vistazo. Eso sí, el archivo ocupa unos 500 MB, por lo que su descarga puede llevar un rato y requerir bastantes recursos.

### 3.1. Otras alternativas: Marmoset Toolbag 5

Durante la investigación también descubrimos que existen otras formas de mostrar modelos 3D en una página web, como por ejemplo Marmoset Toolbag 5.

Es una aplicación que Jara conocía el cual permite preparar modelos 3D para visualizarlos de forma interactiva. Además, ofrece la posibilidad de generar los archivos necesarios para incorporarlos directamente a una página web, sin tener que programar toda la visualización desde cero.

Aunque podría haber sido una alternativa interesante para nuestro proyecto, finalmente optamos por Three.js, ya que nos llamaba más la atención probar su funcionamiento y ver cómo podíamos integrar el modelo directamente mediante javascript.

Código HTML generado automáticamente por Marmoset Toolbag 5 para integrar y visualizar el modelo 3D en una página web.

![Captura código](media/codigo_html_marmo.png)

### 3.2. Resultado y pruebas de visualización

A continuación, mostramos cómo se ve actualmente el modelo Low Poly en nuestra página web. Como se puede apreciar en la imagen, presenta algunos problemas de sombreado que hacen que no se visualice exactamente como esperábamos.

![Modelo 3d en la página web](media/ejemplo_web_3d.png)

Este sería el aspecto que debería tener el modelo, sin los problemas de sombreado que hemos encontrado.

![Captura Low Poly con bakes](media/coche_substance.png)

Por último, también mostramos el modelo High Poly, en el que se puede apreciar un nivel de detalle bastante mayor en comparación con la versión Low Poly.

![Captura High Poly Zbrush](media/coche_zbrush.png)