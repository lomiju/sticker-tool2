// 這裡是最簡易的寫法，只為了讓瀏覽器允許安裝
self.addEventListener('install', (e) => {
  console.log('[Service Worker] Install');
});

self.addEventListener('fetch', (e) => {
  // 這裡通常處理離線緩存，我們先留空，讓它正常連線
  e.respondWith(fetch(e.request));
});