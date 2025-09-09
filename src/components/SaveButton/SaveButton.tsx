import React from 'react';
import { Node, Edge } from 'reactflow';
import { ValidationResult } from '../../types';
import { validateFlow } from '../../utils';
import './SaveButton.css';

interface SaveButtonProps {
  nodes: Node[];
  edges: Edge[];
  onValidationError: (errors: ValidationResult) => void;
  onSaveSuccess: () => void;
}

/**
 * SaveButton component handles flow validation and save functionality
 * Validates the flow structure before allowing save operations
 */
const SaveButton: React.FC<SaveButtonProps> = ({
  nodes,
  edges,
  onValidationError,
  onSaveSuccess
}) => {
  const handleSave = () => {
    // Validate the current flow
    const validationResult = validateFlow(nodes, edges);
    
    if (!validationResult.isValid) {
      // Show validation errors
      onValidationError(validationResult);
      return;
    }
    
    // If validation passes, perform save operation
    try {
      // For now, we'll just log the flow data
      // In a real application, this would save to a backend or local storage
      console.log('Saving flow:', { nodes, edges });
      
      // Clear any previous validation errors
      onValidationError({ isValid: true, errors: [] });
      
      // Notify parent of successful save
      onSaveSuccess();
    } catch (error) {
      console.error('Error saving flow:', error);
      onValidationError({
        isValid: false,
        errors: [{
          type: 'error',
          message: 'Failed to save flow. Please try again.'
        }]
      });
    }
  };

  return (
    <button 
      className="save-button"
      onClick={handleSave}
      type="button"
    >
      Save Flow
    </button>
  );
};

export default SaveButton;