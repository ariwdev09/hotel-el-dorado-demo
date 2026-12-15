# Hotel El Dorado + Queens Restaurante — página web (demo)

Sitio estático: `index.html`, `styles.css`, `main.js`, `img/` y `video/`. No necesita instalar nada.
Local: `python -m http.server 5540 --directory hotel-el-dorado/sitio` (o "hotel-el-dorado" en `.claude/launch.json`).

## Diseño (versión 2, inspirada en la estructura de la web del gym)
- Fondo negro cálido y **oro metálico de verdad**: degradados con brillo que se mueve (clase `.foil`), botones dorados con destello, marcos dorados en las fotos.
- Granate del letrero real solo como acento (emblema) y rojo Queens en su piso.
- Tipografías: Cinzel (letras grabadas, como una placa de hotel), Cormorant Garamond (cursivas) y Outfit (texto).
- Efectos como en el gym: pantalla de carga con porcentaje, cortina entre secciones, grano de película, cursor dorado, botones magnéticos, cinta que se inclina al bajar, video que se abre al hacer scroll, cuadros con luz que sigue al mouse. GSAP + ScrollTrigger + Lenis (si no cargan, la página funciona igual).

## Detalles temáticos
- Carga: el emblema de laurel se dibuja y se **llena de oro fundido**, con polvo de oro flotando.
- Portada: polvo de oro sobre el video y un sello giratorio con el emblema.
- Habitaciones: cada cuarto es una **llave con llavero de bronce** con la D del hotel y el precio va en un **lingote**.
- Empresas: video de una mina con la **luz del casco minero** que sigue al mouse; descuentos en **monedas de oro**; **calendario de guardia**.
- Queens: corona, letrero de neón, ecualizador y marcador con la promo del viernes y sábado.
- Pie: "El Dorado" en letras doradas grandes.

## Extras para el hotel
- **Clima real de La Oroya** (Open-Meteo, sin clave): termómetro "afuera / dentro de tu cuarto".
- **Queens abierto o cerrado** según su horario de Google, y el día de hoy marcado en la tabla.
- **Bandeja de Queens**: el cliente arma su pedido con + y lo manda por WhatsApp: a su habitación, para comer ahí, para llevar o para reservar mesa.
- **Calendario de guardia**: muestra qué días duerme en el hotel y cuándo vuelve.
- **Llave Dorada**: tarjeta dorada de cliente frecuente con código, nombre y noches acumuladas (sin premio hasta que el hotel defina uno).

## Reservas
- El formulario arma el mensaje y abre WhatsApp al **976 000 529** (`WA` en `main.js`).
- "Reservar como siempre": con permiso del cliente guarda sus datos **solo en ese celular** (`localStorage`, clave `eldorado.cliente.v1`), le da un código `ED-XXXX` y le propone la fecha de su próxima guardia (14×7 → 21 días, 20×10 → 30, 7×7 → 14, 10×4 → 14, mes → 30).
- Un solo botón de reserva por pantalla: en Recepción, Habitaciones, Empresas y Reservar el botón de la cabecera se oculta porque la sección ya tiene el suyo.

## Datos reales (de Google Maps y Facebook, revisados el 14/12/2026)
Dirección, teléfono, correos, recepción 24 h, 4,2 ★ con 294 reseñas y su reparto, servicios (wifi, desayuno incluido, cochera, servicio a la habitación, restaurante), horario de Queens, promoción de Queens de 2025, fotos del hotel y de Queens, logo (redibujado como SVG desde el letrero).
Fuentes y detalles: `../recursos/investigacion.md`.

## Lo que no se muestra hasta que el hotel lo confirme
La página no tiene notas internas ni etiquetas de "ejemplo" o "por confirmar": se quitó lo que no estaba verificado.
- Fuera: premio de la Dircetur, "30 min a Toromocho", premio de la Llave Dorada, hora de entrada y salida, formas de pago, mascotas, cancelaciones, crédito a empresas, números de cuarto y platos que no salen en reseñas ni publicaciones.
- Se mantienen como **referenciales** (dicho así en la página): tipos de cuarto, fotos de cuartos y platos (Unsplash) y precios. Recepción confirma la tarifa por WhatsApp.
- La carta solo tiene platos mencionados en reseñas o en las publicaciones de Queens: lomo saltado, tallarines, carne, alitas, hamburguesa, sopa, desayuno, caliente y jugo de mango.
- Las reseñas son reales (Google, compartidas por el hotel en Facebook). Conviene avisar al hotel que se usan.
- Distancias a Lima, Huancayo y Tarma: aproximadas.
Cuando el hotel responda `../recursos/preguntas-cliente.md`, se agregan los datos reales.

## Créditos
- Fotos de habitaciones y platos: Unsplash (enlazadas).
- Videos (licencia gratuita de Mixkit), guardados en `video/`: `habitacion-*` (portada), `oro-fundido-*` (Mixkit 2861), `parrilla-*` (Queens) y `mina-oro-*` (cueva con minerales dorados, Mixkit 32990, Empresas).
- Fotos del hotel y de Queens: sus páginas de Facebook (`img/`).
- Clima: Open-Meteo. Tipografías: Google Fonts.

## Siguiente paso (necesita servidor)
Panel con Supabase como el del gym: lista de reservas y pedidos, convenios por empresa con tarifa fija, Llave Dorada validada por el hotel, aviso de "tu guardia se acerca" y reporte mensual para facturar.
