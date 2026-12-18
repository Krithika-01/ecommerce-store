import React from 'react';
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status-message error-message">
      <p>{message || 'Something went wrong while loading data.'}</p>
      {onRetry && <button className="button button-dark" onClick={onRetry}>Try again</button>}
    </div>
  );
}