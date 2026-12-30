# 3D IMPRESSION

Llaveros NFC multicolor y arte 3D impresos con Bambu Lab P1S (AMS). Entrega local en Odessa, TX y envíos disponibles.

## Desarrollo local

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run typecheck
npm run build && npm start
```

En Windows (PowerShell): usa `Copy-Item .env.example .env.local`.

## Fotos reales en `public/images/`

Sube estos archivos `.webp` (proporción **4:3**, recomendado **1200 × 900 px**, peso < 180 KB) y vuelve a desplegar:

- `public/images/nfc-essential.webp`
- `public/images/nfc-signature.webp`
- `public/images/nfc-custom.webp`
- `public/images/art-mini.webp`
- `public/images/art-studio.webp`
- `public/images/art-signature.webp`

Mientras falte algún archivo, la UI muestra un espacio fotográfico limpio sin errores 404.

## Configuración

- Número de WhatsApp: edita `WHATSAPP_NUMBER` en `lib/whatsapp.ts` (solo dígitos con código de país, ej. `"14325550199"`).
- Precios, textos y acabados: `data/products.ts`
- Flujo de Instagram y validación de pedidos: `lib/instagram.ts` y `components/OrderDrawer.tsx`
- Identidad visual y metadatos: `app/globals.css`, `app/layout.tsx`, `app/opengraph-image.tsx`, `app/icon.svg`, `app/apple-icon.tsx`

## Despliegue en Vercel

1. Sube los cambios a tu repositorio en GitHub.
2. Verifica la variable de entorno `NEXT_PUBLIC_IG_USERNAME=print3dimention`.
3. (Opcional) Añade `NEXT_PUBLIC_SITE_URL` con tu dominio final para vistas previas Open Graph.
4. Vercel re-desplegará automáticamente con cada `git push` (o pulsa **Redeploy** en el panel de Vercel).
