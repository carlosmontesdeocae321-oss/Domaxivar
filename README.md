# Domaxivar — Landing Page

Domaxivar es una landing page sencilla y moderna que presenta la app para descubrir tiendas cercanas. El objetivo es mostrar, en una sola vista, el valor de la app, sus secciones básicas y un área de mapa ilustrativa.

## Características
- **HTML/CSS/JS puro:** sin frameworks ni dependencias externas.
- **Diseño moderno:** tema oscuro con acentos azules, botones con efecto glow y layout tipo “newspaper grid”.
- **Secciones claras:** héroe, creación de tienda, productos, mapa, sistema y contacto.
- **Mapa ilustrativo:** se muestra una imagen de mapa en la sección correspondiente; los marcadores han sido retirados a solicitud.
- **Accesible y responsive:** tipografías del sistema, buen contraste y adaptación a pantallas móviles.

## Estructura del proyecto
- [index.html](index.html): estructura principal y contenido.
- [css/styles.css](css/styles.css): estilos globales y de componentes.
- [js/app.js](js/app.js): interacciones básicas (animaciones al hacer scroll y lógica de mapa ilustrativo sin marcadores).
- [assets/](assets): imágenes del sitio y logotipo.

## Uso local
1. Abre [index.html](index.html) en tu navegador.
2. Para servirlo con un servidor simple (Python):
	```bash
	python -m http.server 8000
	```
	Luego visita `http://localhost:8000/`.

## Personalización
- Edita [css/styles.css](css/styles.css) para colores, espaciados y efectos.
- Modifica contenido y secciones en [index.html](index.html).
- Ajusta comportamientos en [js/app.js](js/app.js). Actualmente el mapa usa una imagen de fondo y no genera marcadores.

## Notas
- Este repositorio es estático y no incluye backend ni APIs.
- Si deseas volver a un mapa interactivo (Leaflet), habría que reintroducir la dependencia y los marcadores.
