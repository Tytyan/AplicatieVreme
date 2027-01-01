"use strict";

// Versiunea memoriei cache. Când modifici fișierele aplicației, schimbă numărul
// (de exemplu v2), ca telefoanele să descarce versiunea nouă.
const CACHE_NAME = 'vremea-v2.1';

// Fișierele aplicației, salvate pentru funcționarea offline
const APP_FILES = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './sw-register.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-180.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Datele meteo nu se salvează: se cer mereu de la server
  if (url.origin !== self.location.origin) {
    return; // browserul le tratează normal
  }

  // Fișierele aplicației: din cache, iar dacă lipsesc, de pe internet
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
