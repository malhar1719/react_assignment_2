import React from 'react';

function Select({ className = '', children, ...rest }) {
  return (
    <select className={['ui-select', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </select>
  );
}

export default Select;
