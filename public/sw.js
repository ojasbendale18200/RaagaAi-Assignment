/**
 * RaagaAI Healthcare — Service Worker
 * Handles push notifications for patient assignment alerts.
 */

/// <reference lib="webworker" />
const sw = /** @type {ServiceWorkerGlobalScope} */ (/** @type {unknown} */ (self));

// Install event — activate immediately
sw.addEventListener('install', (event) => {
  console.log('[SW] Service Worker installing...');
  event.waitUntil(sw.skipWaiting());
});

// Activate event — claim clients immediately
sw.addEventListener('activate', (event) => {
  console.log('[SW] Service Worker activated.');
  event.waitUntil(sw.clients.claim());
});

// Push event — show notification
sw.addEventListener('push', (event) => {
  console.log('[SW] Push event received.');

  let data = {
    title: 'New Patient Assigned',
    body: 'A new patient has been assigned to your care.',
    icon: '/vite.svg',
  };

  if (event.data) {
    try {
      data = { ...data, ...event.data.json() };
    } catch {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    icon: data.icon,
    badge: '/vite.svg',
    vibrate: [200, 100, 200],
    data: { url: '/' },
    actions: [
      { action: 'view', title: '👀 View Patient' },
      { action: 'dismiss', title: '✖ Dismiss' },
    ],
  };

  event.waitUntil(sw.registration.showNotification(data.title, options));
});

// Notification click — open the app
sw.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'view') {
    event.waitUntil(sw.clients.openWindow('/patients'));
  } else {
    event.waitUntil(sw.clients.openWindow('/'));
  }
});
