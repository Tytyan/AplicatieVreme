"use strict";

// Înregistrează service worker-ul, ca aplicația să funcționeze offline și să poată fi instalată
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Aplicația funcționează și fără service worker, doar fără offline
    });
  });
}
