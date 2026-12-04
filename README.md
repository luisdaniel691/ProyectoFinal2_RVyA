# Museo de Navidad: Taller de los Recuerdos

Micromuseo inmersivo desarrollado con **A-Frame + WebXR** para abrirse desde el navegador de **Meta Quest 2**. No es una exportación WebGL de Unity y no requiere instalar un APK.

## Contenido

- **El Árbol de Navidad** — `assets/models/arbol_navidad.glb`
- **La Esfera Navideña** — `assets/models/esfera_navidad.glb`
- **El Regalo** — `assets/models/regalo_navidad.glb`

- Música ambiental original: `assets/audio/musica_ambiente_navidad.wav`
- Efectos sonoros posicionales: `assets/audio/`
- Partículas ambientales: `assets/models/snowflake.glb`
- Escena: `index.html`
- Interacciones y progreso: `app.js`

## Ejecutar en local

Abre una terminal dentro de esta carpeta y ejecuta:

```bash
python -m http.server 8000
```

En la computadora abre `http://localhost:8000`. Para WebXR en Meta Quest 2, publica el proyecto en una dirección **HTTPS**; no abras el archivo `index.html` directamente con `file://`.

## Uso en Meta Quest 2

1. Conecta el visor a internet y abre el navegador Meta Quest Browser.
2. Introduce la URL HTTPS publicada.
3. Pulsa **Iniciar experiencia** para habilitar la música.
4. Pulsa el icono de realidad virtual de A-Frame para entrar al modo inmersivo.
5. Apunta a cada pieza con el rayo del control y presiona el gatillo.
6. Usa **AUDIO: ON/OFF** para silenciar o reactivar el ambiente. Al explorar las tres piezas se muestra el cierre y el control de reinicio.

La música requiere la acción explícita inicial porque los navegadores bloquean la reproducción automática de audio. Los efectos de cada objeto son posicionales y suenan al seleccionarlo.

## Estructura

```text
museo-navidad-vr/
├── index.html
├── app.js
├── styles.css
├── README.md
├── REPORTE_MEDIUM.md
└── assets/
    ├── audio/
    └── models/
```

## Tecnologías

- HTML5, CSS3 y JavaScript
- A-Frame 1.5.0
- WebXR / WebGL
- glTF Binary (GLB)
- Web Audio mediante el componente `sound` de A-Frame

