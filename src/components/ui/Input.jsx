import React from 'react';

function Input({ className = '', ...rest }) {
  return <input className={['ui-input', className].filter(Boolean).join(' ')} {...rest} />;
}

export default Input;
