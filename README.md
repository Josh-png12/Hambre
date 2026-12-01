# Hambre: arepas rellenas

Sitio de pedidos para **Hambre**. Next.js 16 + Tailwind 4 + Motion. No necesita backend: los pedidos llegan por WhatsApp a la sede que escoja el cliente.

## Qué tiene

- **Hero**: el rótulo HAMBRE con textura de pintura gastada y sombra roja, como letrero pintado a mano, más una estrella de precio "desde $8.000".
- **Arepas dibujadas**: cada una de las 8 arepas está ilustrada con su relleno real (cerdo, pollo, chivo o res, con maíz, tajada, champiñones, salsas que chorrean, verduras, chorizo, pico e gallo). Las genera el código en `src/components/Arepa.tsx`, así que no hacen falta fotos.
- **La carta**: igual que el tablero del local, numerada y con los precios reales. En escritorio, la arepa grande cambia según el producto que señales. En móvil, cada fila trae su miniatura. Con el **+** se agrega directo, y tocando la arepa se abre una ficha con cantidad e indicaciones.
- **Hambrómetro**: una barra de 5 niveles, de "Antojito" a "Me como la calle". Recomienda qué pedir con precios reales y las arepas se van apilando. Se agrega todo con un botón.
- **Comanda**: el carrito, con estilo de comanda de papel. Pide sede, nombre, si recoge o es domicilio y una nota, y manda el pedido al **WhatsApp de esa sede**.
- **SEO**: datos estructurados `Restaurant` con el menú y las sedes, imagen Open Graph, sitemap, robots y manifest.

## Antes de publicar: reemplazar los placeholders

Todo está en `src/lib/config.ts`:

1. **Sedes**: nombre, dirección y WhatsApp de cada una (formato `57300...`, sin +). Puedes agregar o quitar sedes del arreglo.
2. **Ciudad** (`brand.city`): se usa en el SEO y en los enlaces de Google Maps.
3. **Instagram** (`brand.instagram`): si queda vacío, no aparece.
4. **Domicilios**: si no hacen, pon `delivery: false`.
5. `NEXT_PUBLIC_SITE_URL` con el dominio real (ver `.env.example`).

Los precios y las descripciones están en `src/lib/menu.ts`, igual que las recomendaciones del hambrómetro.

## Correr y desplegar

```bash
npm install
npm run dev                 # http://localhost:3000
npm run build && npm start  # producción
```

- **Vercel**: importa el repo y agrega `NEXT_PUBLIC_SITE_URL`.
- **VPS**: `npm ci && npm run build && pm2 start ecosystem.config.cjs`, con Nginx como proxy a `127.0.0.1:3000` y `certbot --nginx` para el HTTPS.

Las fuentes (Bowlby One, Bangers y Barlow) vienen incluidas con `@fontsource`, sin peticiones externas.
