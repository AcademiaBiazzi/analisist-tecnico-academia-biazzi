# Trading View Clone

## Descripción

Este proyecto es una **clon ligera de TradingView** implementada con **React**, **Vite**, **Tailwind CSS** y el motor de gráficos **lightweight‑charts**. Incluye:

- Tema oscuro con colores premium.
- Barra lateral izquierda con herramientas de dibujo (puntero, regla, imán, línea horizontal, tendencia, posición larga/corta, Fibonacci, y botón para agregar más herramientas en el futuro).
- Panel inferior con controles de indicadores (EMA, RSI, MACD, Volumen) y detección automática de soportes/resistencias.
- Gestor de watchlists guardado en `localStorage` (CRUD, cantidad de activos).
- API gratuitas: **Yahoo Finance** para acciones y **CoinGecko** para criptomonedas.
- **Despliegue listo para Netlify** (archivo `netlify.toml`).

## Requisitos

- Node ≥ 18
- npm ≥ 9

## Scripts de npm

| Script | Acción |
|--------|--------|
| `dev` | Inicia el servidor de desarrollo (`vite`). |
| `build` | Genera la versión de producción en la carpeta `dist/`. |
| `preview` | Sirve la build localmente para pruebas. |

## Cómo probar en local

```bash
cd C:/Users/fabri/.antigravity/trading-view
npm install          # solo la primera vez
npm run dev          # abre http://localhost:3000
```

## Preparación para Netlify

1. **Commit del proyecto**
   ```bash
   git init
   git add .
   git commit -m "Initial commit – Trading View clone"
   ```
2. **Crear repositorio remoto** (GitHub, GitLab, Bitbucket, etc.) y push.
3. **Conectar con Netlify**
   - En Netlify, crea un nuevo *Site from Git* y selecciona el repositorio.
   - Netlify detectará automáticamente que es un proyecto Vite.
   - Configura:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - El archivo `netlify.toml` ya contiene la configuración necesaria y los redirects para SPA.
4. **Despliegue**
   - Netlify ejecutará `npm install && npm run build` y publicará la carpeta `dist/`.
   - Obtendrás una URL pública donde podrás usar tu Trading View.

## Notas importantes

- Todas las dependencias están declaradas en `package.json`.
- No hay rutas hard‑coded; Vite usa rutas relativas, por lo que funciona en cualquier dominio.
- Si deseas agregar más indicadores o herramientas de dibujo, basta con crear componentes nuevos y registrarlos en `Toolbar.jsx` o en `indicators.js`.
- Los datos de la watchlist se guardan en `localStorage`, así que persisten entre sesiones en el mismo navegador.

---

¡Listo! Solo queda subir el código a un repositorio y conectar Netlify. Si necesitas ayuda con algún paso adicional, avísame.
