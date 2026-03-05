import React from 'react';

function Grid({ className = '', children }) {
  return <div className={['grid', className].filter(Boolean).join(' ')}>{children}</div>;
}

export default Grid;
