# Un museo navideño en realidad virtual para Meta Quest 2 con A-Frame y WebXR

## Introducción

Este proyecto presenta un micromuseo navideño accesible desde el navegador y pensado para Meta Quest 2. La escena recrea un taller invernal con nieve en movimiento y tres piezas interactivas: un árbol decorado, una esfera y un regalo. Al seleccionar una pieza se reproduce un efecto de sonido y aparece su ficha en un panel dentro del entorno.

## Tecnologías utilizadas

- **HTML5:** estructura del micromuseo y carga de los recursos.
- **CSS3:** pantalla de inicio, presentación de cierre y adaptación a diferentes tamaños de pantalla.
- **JavaScript:** selección de piezas, fichas informativas, registro de progreso, audio, partículas y reinicio.
- **A-Frame 1.5.0:** creación declarativa de la escena tridimensional, cámara, iluminación, modelos, materiales y controles.
- **WebXR:** acceso al modo inmersivo desde el navegador compatible del Meta Quest 2.
- **glTF Binary (GLB):** formato de los modelos 3D, con materiales y geometría empaquetados para la web.

## Proceso de desarrollo

Primero se definió una colección breve de tres símbolos navideños y se redactaron fichas informativas para acompañarlos. Los modelos se construyeron de forma procedural y se exportaron a GLB para su uso en la web. A continuación se diseñó la sala con A-Frame, incorporando iluminación cálida, guirnaldas, decoración de fondo, pedestales y partículas de nieve que caen continuamente. JavaScript conecta los eventos de selección del cursor y de los controles VR con las fichas, los sonidos posicionales y el registro único de objetos visitados. La música ambiental original se habilita mediante el botón «Iniciar experiencia» y puede silenciarse durante el recorrido.

### Diseño de interacción

La experiencia inicia con una pantalla que contiene el botón **Iniciar experiencia**. Esta acción permite iniciar la música de fondo, ya que el navegador necesita una interacción explícita antes de reproducir audio. Durante el recorrido, las piezas pueden seleccionarse con el cursor en escritorio o con el apuntador de los controles VR. La ficha correspondiente se muestra en un panel integrado en la escena y se reproduce un efecto sonoro posicional.

El progreso se registra mediante un conjunto de identificadores únicos. Por eso, seleccionar varias veces el mismo elemento no aumenta el contador. Al descubrir los tres objetos, aparece el mensaje de cierre y se habilita la opción de reiniciar el recorrido.

## Resultado final

El producto final es un micromuseo WebXR compuesto por una escena 3D, tres modelos intercambiables GLB, nieve animada, música ambiental, efectos de sonido, panel informativo, contador de progreso y pantalla de cierre con reinicio. Al estar construido como sitio web estático, puede alojarse en una plataforma HTTPS y abrirse desde el navegador del Meta Quest 2 sin instalar un APK ni conectar el visor por cable. La comprobación definitiva de compatibilidad y rendimiento se realiza directamente en el dispositivo.

## Conclusión

El proyecto demuestra que es posible construir un micromuseo inmersivo para un visor autónomo utilizando tecnologías web abiertas, sin empaquetarlo como APK ni depender de una exportación de Unity. A-Frame simplifica la composición de la escena y WebXR permite acceder a la experiencia desde el navegador del Quest 2. La arquitectura modular facilita ampliar la colección, cambiar modelos y adaptar la ambientación a otras temáticas.
