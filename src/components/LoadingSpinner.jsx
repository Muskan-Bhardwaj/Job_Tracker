import React from 'react';

function LoadingSpinner({ size = 'md', text = 'Loading...' }) {
  const sizeClass = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : '';

  return (
    <div className="loading-container">
      <div className={`loading-spinner ${sizeClass}`} />
      {text && <p className="loading-text">{text}</p>}
    </div>
  );
}

export default LoadingSpinner;
