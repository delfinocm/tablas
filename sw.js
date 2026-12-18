// ============================================================
// Misión: Maestros de las Tablas — Service Worker Resiliente
// ============================================================
const CACHE_VERSION = '2.0.3';
const CACHE_NAME = 'mision-tablas-v' + CACHE_VERSION;

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon.png',
  './icons/icon.svg'
];

const OFFLINE_FALLBACK_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Misión: Maestros de las Tablas</title>
  <style>
    body { margin:0; min-height:100vh; display:grid; place-items:center; background:#0b1128; color:#f8fafc; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; text-align:center; padding:24px; }
    .box { max-width:340px; background:#151e45; border:1px solid rgba(148,163,255,.3); border-radius:20px; padding:24px; }
    h1 { font-size:1.3rem; margin:0 0 8px; }
    p { font-size:.92rem; color:#a5b4fc; margin:0 0 18px; line-height:1.4; }
    button { width:100%; padding:12px; border:none; border-radius:12px; background:#38bdf8; color:#0f172a; font-weight:800; font-size:1rem; cursor:pointer; }
  </style>
</head>
<body>
  <div class="box">
    <h1>🚀 Sin conexión momentánea</h1>
    <p>La señal se interrumpió mientras se preparaba la app. Toca el botón cuando vuelva la conexión.</p>
    <button onclick="location.reload()">🔄 Reintentar</button>
  </div>
</body>
</html>`;

async function cleanResponse(response) {
  if (!response || !response.redirected) return response;
  const body = await response.blob();
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map(async (asset) => {
          try {
            const res = await fetch(asset, { cache: 'no-store' });
            if (res && res.ok) {
              const cleaned = await cleanResponse(res);
              await cache.put(asset, cleaned);
            }
          } catch (e) {}
        })
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key.startsWith('mision-tablas-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // 1. version.json siempre directo de red
  if (url.pathname.endsWith('version.json')) {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).catch(() => new Response('{}', {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // 2. Navegación principal (index.html)
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const isForceUpdate = url.searchParams.has('force_update');
      const cache = await caches.open(CACHE_NAME);

      if (isForceUpdate) {
        try {
          const fresh = await fetch('./index.html?t=' + Date.now(), { cache: 'no-store' });
          if (fresh && fresh.ok) {
            const cleaned = await cleanResponse(fresh);
            await cache.put('./index.html', cleaned.clone());
            await cache.put('./', cleaned.clone());
            return cleaned;
          }
        } catch (e) {}
      }

      try {
        const cached =
          (await cache.match('./index.html', { ignoreSearch: true })) ||
          (await cache.match('./', { ignoreSearch: true })) ||
          (await caches.match('./index.html', { ignoreSearch: true }));

        if (cached && !cached.redirected) {
          return cached;
        }

        const networkRes = await fetch('./index.html', { cache: 'reload' });
        if (networkRes && networkRes.ok) {
          const cleaned = await cleanResponse(networkRes);
          cache.put('./index.html', cleaned.clone()).catch(() => {});
          cache.put('./', cleaned.clone()).catch(() => {});
          return cleaned;
        }
        return networkRes;
      } catch (err) {
        const emergency = await caches.match('./index.html', { ignoreSearch: true });
        if (emergency && !emergency.redirected) return emergency;

        return new Response(OFFLINE_FALLBACK_HTML, {
          status: 200,
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        });
      }
    })());
    return;
  }

  // 3. Resto de archivos (íconos, manifest)
  event.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) return cached;

    try {
      const networkRes = await fetch(req);
      if (networkRes && networkRes.ok && networkRes.type === 'basic') {
        const cleaned = await cleanResponse(networkRes);
        const cache = await caches.open(CACHE_NAME);
        cache.put(req, cleaned.clone()).catch(() => {});
        return cleaned;
      }
      return networkRes;
    } catch (err) {
      return new Response('', { status: 503, statusText: 'Offline' });
    }
  })());
});
