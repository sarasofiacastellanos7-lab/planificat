import React, { useEffect } from 'react';
import { NotificationMessage, NotificationType } from '../types';

interface NotificationDisplayProps {
  notification: NotificationMessage | null;
  onClose: () => void;
}

const NotificationDisplay: React.FC<NotificationDisplayProps> = ({ notification, onClose }) => {
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000); // Auto-dismiss after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [notification, onClose]);

  if (!notification) return null;

  // Removed fixed positioning (top-5, right-5, z-[100]) as the parent container in App.tsx handles this.
  // Added w-full to ensure it takes the width of its container in the notification list.
  const baseStyles = 'p-4 rounded-md shadow-lg text-white text-sm transition-all duration-300 ease-in-out transform w-full';
  const typeStyles: Record<NotificationType, string> = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-amber-500', // Added warning style
  };

  // Animation classes for appearance/disappearance
  // Using translate-y for a gentle slide-in from top effect if notifications stack vertically,
  // or translate-x for slide-in from side.
  const animationClass = notification ? 'opacity-100 translate-y-0 sm:translate-x-0' : 'opacity-0 -translate-y-2 sm:translate-x-full';


  return (
    <div
      className={`${baseStyles} ${typeStyles[notification.type]} ${animationClass}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-center justify-between">
        <span>{notification.message}</span>
        <button
          onClick={onClose}
          className="ml-4 text-white hover:text-opacity-80 text-xl font-semibold leading-none align-middle"
          aria-label="Cerrar notificación"
          style={{ lineHeight: '1' }} // Ensure cross button aligns well
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default NotificationDisplay;