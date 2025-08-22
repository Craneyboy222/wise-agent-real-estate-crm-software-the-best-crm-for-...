import { useState } from 'react';

export const useNotification = () => {
  const [notification, setNotification] = useState<Notification | null>(null);

  const showNotification = (title: string, options?: NotificationOptions) => {
    if (!('Notification' in window)) {
      console.error('This browser does not support notifications.');
      return;
    }

    if (Notification.permission === 'granted') {
      const notificationInstance = new Notification(title, options);
      setNotification(notificationInstance);
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          const notificationInstance = new Notification(title, options);
          setNotification(notificationInstance);
        }
      });
    }
  };

  return { notification, showNotification };
};