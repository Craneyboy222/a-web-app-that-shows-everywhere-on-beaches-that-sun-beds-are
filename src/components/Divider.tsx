import React from 'react';
import classNames from 'classnames';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal', className }) => {
  return (
    <div className={classNames(
      orientation === 'horizontal' ? 'border-t border-gray-300' : 'border-l border-gray-300',
      className
    )} role="separator" aria-orientation={orientation} />
  );
};

export default Divider;