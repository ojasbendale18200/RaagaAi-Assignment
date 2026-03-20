// NOTE: This file is in public/ and is NOT processed by Vite, so import.meta.env is unavailable.
// Firebase Web API keys are public-safe (they only identify the project, not grant access).
// Security is enforced via Firebase Security Rules and Authorized Domains.
//
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js');

// Initialize Firebase with your exact config
firebase.initializeApp({
  apiKey: "AIzaSyBFNoMAm45bcP2YFrR1ueqDKqXp6aEgus8",
  authDomain: "raagaai-assignment.firebaseapp.com",
  projectId: "raagaai-assignment",
  storageBucket: "raagaai-assignment.firebasestorage.app",
  messagingSenderId: "572734476346",
  appId: "1:572734476346:web:0626025c6c9fab6e366503"
});

const messaging = firebase.messaging();

// This logic runs when the browser tab is CLOSED or in the BACKGROUND
messaging.onBackgroundMessage((payload) => {
  console.log('Received background FCM message ', payload);

  const notificationTitle = payload.notification.title || 'Healthcare Alert';
  const notificationOptions = {
    body: payload.notification.body || 'You have a new important notification.',
    icon: '/vite.svg', 
    badge: '/vite.svg'
  };

  // Trigger the native OS popup!
  self.registration.showNotification(notificationTitle, notificationOptions);
});
