import React from 'react';
import Icon from './Icon';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => {
  return (
    <div
      className="bg-white rounded-lg shadow-lg p-4 flex items-start space-x-4"
      role="alert"
      aria-live="assertive"
    >
      <Icon name="notification" size={24} color="blue" />
      <div className="flex-1">
        <h4 className="font-bold text-lg">{title}</h4>
        <p>{message}</p>
      </div>
      <button
        onClick={onClose}
        className="text-gray-500 hover:text-gray-700"
        aria-label="Close notification"
      >
        <Icon name="close" size={20} />
      </button>
    </div>
  );
};

export default Notification;