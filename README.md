# 🚀 Misión: Maestros de las Tablas (PWA v2.0.3)

Aplicación web progresiva (**PWA**) espacial diseñada para dominar las tablas de multiplicar del **1 al 10** sin desplazamiento (*zero-scroll*) en iPhone, Android y PC.

## ✨ Características principales
- **Diseño 100% sin scroll** con teclado numérico integrado (evita que el teclado nativo de iOS tape la pantalla) y soporte completo para teclado físico en PC.
- **Instalable como App real (PWA)** en iPhone (Safari) y Android (Chrome), con funcionamiento **sin internet (offline)**.
- **Personalizable:** cambia el nombre del jugador y elige entre 6 avatares espaciales.
- **3 Modos de juego (Tablas del 1 al 10):**
  - 🔀 **Aleatorio (Reto inteligente):** repite automáticamente las multiplicaciones falladas.
  - ⛰️ **La Montaña (En orden):** sube del 1 al 10 y baja del 10 al 1.
  - ⚡ **Contrarreloj (60s):** reto de velocidad con tabla de récords por tabla.
- **✨ Truco Maestro:** corrección visual tachada + truco pedagógico animado para cada multiplicación.
- **📊 Progreso y Panel para Papás:** mapa de medallas (tablas 1 al 10), multiplicaciones más difíciles, resumen diario, botón *"Practicar sus difíciles"* y reinicio protegido con verificación para papás.
- **🔄 Comprobador de actualizaciones:** aviso automático con botón **"Actualizar"** cuando subes una nueva versión a GitHub.

---

## 📦 Cómo subirla a GitHub Pages (Paso a paso)

1. Crea un repositorio público en GitHub (por ejemplo: `mision-tablas`).
2. Descomprime este archivo `.zip` en tu computadora.
3. Sube **todo el contenido** (manteniendo la carpeta `icons/` con sus imágenes) a la raíz de tu repositorio:
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `version.json`
   - `icons/icon-192.png`
   - `icons/icon-512.png`
   - `icons/apple-touch-icon.png`
   - `icons/favicon.png`
   - `icons/icon.svg`
4. En tu repositorio de GitHub ve a **Settings → Pages**.
5. En **Source** selecciona `Deploy from a branch`, elige la rama `main` y carpeta `/ (root)`, y pulsa **Save**.
6. Espera 1–2 minutos y abre tu enlace `https://TU-USUARIO.github.io/mision-tablas/`.

---

## 📲 Cómo instalarla como App en iPhone (incluyendo iPhone 17 Pro Max)

> ⚠️ **Importante:** Cuando compartas el enlace por WhatsApp, toca el enlace y luego toca el ícono de **Safari (brújula 🧭)** para abrirlo en Safari real (no en el visor interno de WhatsApp).

1. Abre el enlace en **Safari**.
2. Toca el botón **Compartir** (cuadro con flecha hacia arriba ⬆️) en la barra inferior.
3. Desliza y toca **“Agregar a inicio”** ➕.
4. Toca **“Agregar”**. ¡Listo! Tendrá su ícono de cohete 🚀, abrirá en pantalla completa y funcionará sin internet.

---

## 🔄 Cómo publicar futuras actualizaciones (para que los celulares se actualicen solos)

Cada vez que hagas cambios en `index.html` y los subas a GitHub, solo cambia el número de versión (por ejemplo de `2.0.0` a `2.1.0`) en estos **3 lugares**:

1. `version.json` → `"version": "2.1.0"` (y opcionalmente actualiza `"notes"`).
2. `sw.js` → `const CACHE_VERSION = '2.1.0';`
3. `index.html` → `const APP_VERSION = '2.1.0';`

Sube los archivos a GitHub y, en cuanto abran la app en el iPhone o Android (o toquen **⚙️ Ajustes → 🔄 Buscar actualización**), aparecerá el banner **“✨ ¡Nueva actualización disponible! [Actualizar]”** para cargar los cambios sin borrar ningún progreso guardado.
