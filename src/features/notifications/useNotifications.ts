import { useEffect, useState } from 'react';
import { getToken, onMessage } from 'firebase/messaging';
import { messaging } from '../auth/firebase';
import { useNotificationStore } from './notificationStore';

// VAPID key is read from .env for security best practices
const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY || '';

/**
 * useNotifications — custom hook for Firebase Cloud Messaging (FCM)
 * and the in-app notification system.
 */
export function useNotifications() {
  const { addNotification, notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotificationStore();
    
  const [fcmToken, setFcmToken] = useState<string | null>(null);

  /**
   * Request browser notification permission and get FCM Token
   */
  const requestFCMToken = async () => {
    try {
      if (!('Notification' in window)) {
        console.warn('Notifications are not supported in this browser.');
        return null;
      }

      const permission = await Notification.requestPermission();
      
      if (permission === 'granted') {
        // Gets the unique token for this specific browser
        // NOTE: Without a valid VAPID_KEY, this might fail or fallback to a default sender.
        // It's highly recommended to replace VAPID_KEY with the one from your Firebase Console.
        const currentToken = await getToken(messaging, { vapidKey: VAPID_KEY });
        
        if (currentToken) {
          console.log('Firebase Device Token:', currentToken);
          setFcmToken(currentToken);
          return currentToken;
        } else {
          console.log('No registration token available.');
          return null;
        }
      } else {
        console.warn('Notification permission denied.');
        return null;
      }
    } catch (error) {
      console.error('An error occurred while retrieving token:', error);
      return null;
    }
  };

  /**
   * Listen for FOREGROUND messages (when the React App is open)
   * Background messages are handled by public/firebase-messaging-sw.js
   */
  useEffect(() => {
    const unsubscribe = onMessage(messaging, (payload) => {
      console.log('Foreground message received!', payload);
      
      // Extract title and body from the payload
      const title = payload.notification?.title || 'New Notification';
      const body = payload.notification?.body || 'You have a new alert.';
      
      // Add it to our in-app Zustand store (the bell icon)
      addNotification({ 
        title, 
        message: body, 
        type: 'info' 
      });
      
      // Optionally, you can also trigger a browser notification here
      // if you want the native OS popup even while the app is open:
      // new Notification(title, { body, icon: '/vite.svg' });
    });

    return () => unsubscribe();
  }, [addNotification]);

  /**
   * Send a local notification (For testing UI purposes).
   * This is NOT a real push notification via Firebase.
   */
  const sendLocalNotification = (
    title: string = 'Test Alert',
    message: string = 'This is a local test notification.'
  ) => {
    addNotification({ title, message, type: 'info' });
    if (Notification.permission === 'granted') {
      new Notification(title, { body: message, icon: '/vite.svg' });
    }
  };

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    fcmToken,
    requestFCMToken,
    sendLocalNotification,
  };
}
