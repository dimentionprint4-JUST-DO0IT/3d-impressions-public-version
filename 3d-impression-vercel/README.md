# 3D IMPRESSION

Llaveros NFC multicolor y arte 3D impresos con Bambu Lab P1S Combo (AMS).

## Desarrollo local

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run typecheck
npm run build && npm start
```

En Windows (PowerShell): usa `Copy-Item .env.example .env.local`.

## Configuración

- Precios, textos y acabados: `data/products.ts`
- Flujo de Instagram y validación de pedidos: `lib/instagram.ts` y `components/OrderDrawer.tsx`
- Fotos reales opcionales: `public/images/<id>.jpg` (`essential`, `signature`, `custom`, `mini-art`, `studio-edition`, `signature-art`). Mientras falte una foto, la UI muestra una pieza geométrica CSS sin errores 404.
- Identidad visual y metadatos: `app/globals.css`, `app/layout.tsx`, `app/opengraph-image.tsx`, `app/icon.svg`, `app/apple-icon.tsx`

## Despliegue en Vercel

1. Sube el proyecto a un repositorio en GitHub.
2. En Vercel, pulsa **Add New → Project** e importa el repositorio.
3. Añade la variable de entorno: `NEXT_PUBLIC_IG_USERNAME=print3dimention`
4. (Opcional) Añade `NEXT_PUBLIC_SITE_URL` con tu dominio final para vistas previas Open Graph.
5. Pulsa **Deploy**.
