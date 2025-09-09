import React from 'react';
import { ValidationResult } from '../../types';
import './ErrorDisplay.css';

interface ErrorDisplayProps {
  validationResult: ValidationResult | null;
  onDismiss?: () => void;
}

/**
 * ErrorDisplay component shows validation errors and warnings to the user
 * Provides clear feedback about flow validation issues
 */
const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  validationResult,
  onDismiss
}) => {
  if (!validationResult || validationResult.isValid) {
    return null;
  }

  const errors = validationResult.errors.filter(error => error.type === 'error');
  const warnings = validationResult.errors.filter(error => error.type === 'warning');

  return (
    <div className="error-display">
      {errors.length > 0 && (
        <div className="error-section">
          <div className="error-header">
            <span className="error-icon">⚠️</span>
            <h3>Cannot Save Flow</h3>
            {onDismiss && (
              <button 
                className="dismiss-button"
                onClick={onDismiss}
                aria-label="Dismiss errors"
              >
                ×
              </button>
            )}
          </div>
          <ul className="error-list">
            {errors.map((error, index) => (
              <li key={index} className="error-item">
                {error.message}
                {error.nodeIds && error.nodeIds.length > 0 && (
                  <span className="error-nodes">
                    {' '}(Nodes: {error.nodeIds.join(', ')})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {warnings.length > 0 && (
        <div className="warning-section">
          <div className="warning-header">
            <span className="warning-icon">⚠️</span>
            <h3>Warnings</h3>
          </div>
          <ul className="warning-list">
            {warnings.map((warning, index) => (
              <li key={index} className="warning-item">
                {warning.message}
                {warning.nodeIds && warning.nodeIds.length > 0 && (
                  <span className="warning-nodes">
                    {' '}(Nodes: {warning.nodeIds.join(', ')})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ErrorDisplay;