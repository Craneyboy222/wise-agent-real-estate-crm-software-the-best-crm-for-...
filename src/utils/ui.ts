import React from 'react';

export const LoadingSpinner = () => (
  <div className="spinner">
    <div className="double-bounce1"></div>
    <div className="double-bounce2"></div>
  </div>
);

export const ErrorMessage = ({ message }: { message: string }) => (
  <div className="error-message">
    <p>{message}</p>
  </div>
);