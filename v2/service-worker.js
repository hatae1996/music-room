// 예전 버전이 저장해 둔 화면을 지우고, 늘 새 화면을 받게 한다
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.map(x => caches.delete(x)))).then(() => self.clients.claim())));
