import React from 'react';
import classNames from 'classnames';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={classNames('fixed bottom-0 right-0 m-4 bg-gray-800 text-white p-4 rounded shadow-lg')}
         role="status"
         aria-live="polite">
      {message}
    </div>
  );
};

export default Toast;