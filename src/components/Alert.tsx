import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClass = classNames('px-4 py-3 rounded relative', {
    'bg-green-100 border-green-400 text-green-700': type === 'success',
    'bg-blue-100 border-blue-400 text-blue-700': type === 'info',
    'bg-yellow-100 border-yellow-400 text-yellow-700': type === 'warning',
    'bg-red-100 border-red-400 text-red-700': type === 'error',
  });

  return (
    <div role="alert" className={alertClass} aria-live="assertive">
      <span className="block sm:inline">{message}</span>
      {onClose && (
        <span
          role="button"
          aria-label="Close alert"
          className="absolute top-0 bottom-0 right-0 px-4 py-3"
          onClick={onClose}
        >
          <svg className="fill-current h-6 w-6 text-black" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <title>Close</title>
            <path d="M14.348 14.849a1 1 0 0 1-1.414 0L10 11.414l-2.934 2.935a1 1 0 0 1-1.414-1.414l2.935-2.934-2.935-2.934a1 1 0 1 1 1.414-1.414L10 8.586l2.934-2.935a1 1 0 0 1 1.414 1.415L11.414 10l2.935 2.934a1 1 0 0 1 0 1.415z"/>
          </svg>
        </span>
      )}
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(['success', 'info', 'warning', 'error']).isRequired,
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func,
};

export default Alert;