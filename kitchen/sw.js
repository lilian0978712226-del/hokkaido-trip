/* 兩人小廚房：不做離線快取，只負責不讓上層網站的快取接管這一頁 */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
