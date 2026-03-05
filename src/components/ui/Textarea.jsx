import React from 'react';

function Textarea({ className = '', ...rest }) {
  return <textarea className={['ui-textarea', className].filter(Boolean).join(' ')} {...rest} />;
}

export default Textarea;
