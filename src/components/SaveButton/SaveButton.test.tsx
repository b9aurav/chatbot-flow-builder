import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Node, Edge } from 'reactflow';
import SaveButton from './SaveButton';
import { ValidationResult } from '../../types';

// Mock the validation utility
jest.mock('../../utils', () => ({
  validateFlow: jest.fn(),
}));

import { validateFlow } from '../../utils';
const mockValidateFlow = validateFlow as jest.MockedFunction<typeof validateFlow>;

describe('SaveButton', () => {
  const mockOnValidationError = jest.fn();
  const mockOnSaveSuccess = jest.fn();

  const defaultProps = {
    nodes: [] as Node[],
    edges: [] as Edge[],
    onValidationError: mockOnValidationError,
    onSaveSuccess: mockOnSaveSuccess,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders save button', () => {
    render(<SaveButton {...defaultProps} />);
    
    const saveButton = screen.getByRole('button', { name: /save flow/i });
    expect(saveButton).toBeInTheDocument();
  });

  it('calls validation when save button is clicked', () => {
    const mockValidationResult: ValidationResult = {
      isValid: true,
      errors: [],
    };
    mockValidateFlow.mockReturnValue(mockValidationResult);

    render(<SaveButton {...defaultProps} />);
    
    const saveButton = screen.getByRole('button', { name: /save flow/i });
    fireEvent.click(saveButton);

    expect(mockValidateFlow).toHaveBeenCalledWith([], []);
  });

  it('calls onSaveSuccess when validation passes', () => {
    const mockValidationResult: ValidationResult = {
      isValid: true,
      errors: [],
    };
    mockValidateFlow.mockReturnValue(mockValidationResult);

    render(<SaveButton {...defaultProps} />);
    
    const saveButton = screen.getByRole('button', { name: /save flow/i });
    fireEvent.click(saveButton);

    expect(mockOnSaveSuccess).toHaveBeenCalled();
    expect(mockOnValidationError).toHaveBeenCalledWith({ isValid: true, errors: [] });
  });

  it('calls onValidationError when validation fails', () => {
    const mockValidationResult: ValidationResult = {
      isValid: false,
      errors: [
        {
          type: 'error',
          message: 'Multiple nodes have no incoming connections.',
          nodeIds: ['node1', 'node2'],
        },
      ],
    };
    mockValidateFlow.mockReturnValue(mockValidationResult);

    render(<SaveButton {...defaultProps} />);
    
    const saveButton = screen.getByRole('button', { name: /save flow/i });
    fireEvent.click(saveButton);

    expect(mockOnValidationError).toHaveBeenCalledWith(mockValidationResult);
    expect(mockOnSaveSuccess).not.toHaveBeenCalled();
  });

  it('validates with correct nodes and edges', () => {
    const nodes: Node[] = [
      {
        id: 'node1',
        type: 'textMessage',
        position: { x: 0, y: 0 },
        data: { text: 'Hello' },
      },
    ];
    const edges: Edge[] = [
      {
        id: 'edge1',
        source: 'node1',
        target: 'node2',
      },
    ];

    const mockValidationResult: ValidationResult = {
      isValid: true,
      errors: [],
    };
    mockValidateFlow.mockReturnValue(mockValidationResult);

    render(<SaveButton {...defaultProps} nodes={nodes} edges={edges} />);
    
    const saveButton = screen.getByRole('button', { name: /save flow/i });
    fireEvent.click(saveButton);

    expect(mockValidateFlow).toHaveBeenCalledWith(nodes, edges);
  });

  it('logs flow data when save is successful', () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    
    const nodes: Node[] = [
      {
        id: 'node1',
        type: 'textMessage',
        position: { x: 0, y: 0 },
        data: { text: 'Hello' },
      },
    ];
    const edges: Edge[] = [];

    const mockValidationResult: ValidationResult = {
      isValid: true,
      errors: [],
    };
    mockValidateFlow.mockReturnValue(mockValidationResult);

    render(<SaveButton {...defaultProps} nodes={nodes} edges={edges} />);
    
    const saveButton = screen.getByRole('button', { name: /save flow/i });
    fireEvent.click(saveButton);

    expect(consoleSpy).toHaveBeenCalledWith('Saving flow:', { nodes, edges });
    
    consoleSpy.mockRestore();
  });
});