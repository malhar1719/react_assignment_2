import React from 'react';

function Button({ type = 'button', variant = 'primary', className = '', children, ...rest }) {
  const variantClass = variant !== 'primary' ? `btn-${variant}` : '';
  const composedClassName = ['btn', variantClass, className].filter(Boolean).join(' ');

  return (
    <button type={type} className={composedClassName} {...rest}>
      {children}
    </button>
  );
}

export default Button;
