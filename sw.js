// Service worker minimal : rend l'appli installable. Les notifs push viendront ici plus tard.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
