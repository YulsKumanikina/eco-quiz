const CACHE_NAME = 'recycling-quiz-v1';
// Список файлов, которые нужно закэшировать
const FILES_TO_CACHE = [
  '/',
  'index.html',
  'style.css',
  'script.js',
  'assets/recycling_icon.png'
];

// Установка Service Worker и кэширование файлов
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Кэшируем файлы приложения');
        return cache.addAll(FILES_TO_CACHE);
      })
  );
});

// Активация Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    })
  );
});

// Перехват запросов и отдача из кэша
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Если ресурс есть в кэше, отдаем его
        return response || fetch(event.request);
      })
  );
});