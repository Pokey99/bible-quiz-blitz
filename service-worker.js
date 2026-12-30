const CACHE_NAME = 'bible-quiz-blitz-v16';
const APP_FILES = [
  './',
  './index.html',
  './quiz.css',
  './app.js',
  './question-files.json',
  './keywords/2027.json',
  './keywords/2027/original/week-1.html',
  './keywords/2027/original/week-2.html',
  './keywords/2027/original/week-3.html',
  './keywords/2027/original/week-4.html',
  './keywords/2027/original/week-5.html',
  './keywords/2027/original/week-6.html',
  './keywords/2027/original/week-7.html',
  './keywords/2027/original/week-8.html',
  './manifest.webmanifest',
  './icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => (key.startsWith('word-recall-') || key.startsWith('bible-quiz-blitz-')) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)));
      }
      return response;
    }).catch(() => caches.match(event.request).then((cached) => cached || Response.error())),
  );
});
