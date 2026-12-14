const offlinePage = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#127c78">
  <title>Connection unavailable | FreshLedger</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background: #f5f9f8;
      color: #1c2426;
      font: 1rem/1.5 system-ui, sans-serif;
    }
    main {
      width: min(100%, 28rem);
      padding: clamp(24px, 6vw, 40px);
      border: 1px solid #dce5e3;
      border-radius: 16px;
      background: #fff;
    }
    .brand { margin: 0; color: #127c78; font-weight: 800; }
    h1 { margin: 12px 0; font-size: 1.75rem; line-height: 1.2; }
    p { margin: 0 0 24px; }
    button {
      min-height: 44px;
      padding: 8px 16px;
      border: 0;
      border-radius: 8px;
      background: #127c78;
      color: #fff;
      font: inherit;
      font-weight: 650;
      cursor: pointer;
    }
    button:focus-visible { outline: 2px solid #1c2426; outline-offset: 3px; }
  </style>
</head>
<body>
  <main>
    <p class="brand">FreshLedger</p>
    <h1>Connection unavailable</h1>
    <p>Reconnect to the internet to sign in and access your laundry workspace.</p>
    <button type="button" onclick="location.reload()">Try again</button>
  </main>
</body>
</html>`;

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (
    request.mode !== 'navigate' ||
    request.method !== 'GET' ||
    new URL(request.url).origin !== self.location.origin
  ) return;

  event.respondWith(
    fetch(request, { cache: 'no-store' }).catch(() => new Response(offlinePage, {
      status: 503,
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    }))
  );
});
