# Casa Nogal · Showroom 3D

Demo de un showroom 3D para tiendas de muebles: girar cada mueble, cambiar acabados, ver medidas, cambiar la luz, 3 idiomas (ES/EN/DE) y colocarlo en casa con realidad aumentada desde el móvil.

**Ver online:** https://jaumepol.github.io/visor-muebles/

"Casa Nogal" es una tienda inventada; los precios son de ejemplo.

## Abrir en el ordenador
Doble clic en `abrir-demo.bat` (o `node server.js`) y abrir http://localhost:5174

## Archivos
- `app.js`: catálogo (nombres, precios, textos en 3 idiomas) y funcionamiento.
- `styles.css`: colores y letras.
- `modelos/`, `img/miniaturas/`, `luz/`: muebles 3D, fotos del catálogo e iluminación.
- `lib/`: model-viewer (Google, BSD-3) y qrcode-generator (MIT).

## Créditos
- Poly Haven (CC0): butaca, sillón, puf, aparador, mesas e iluminación HDRI.
- Khronos Group glTF Sample Assets (CC BY 4.0, donados por Wayfair): sofá de terciopelo y silla.
