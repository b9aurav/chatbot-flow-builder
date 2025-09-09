import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ErrorDisplay from './ErrorDisplay';
import { ValidationResult } from '../../types';

describe('ErrorDisplay', () => {
  const mockOnDismiss = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders nothing when validationResult is null', () => {
    const { container } = render(
      <ErrorDisplay validationResult={null} onDismiss={mockOnDismiss} />
    );
    
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing when validation is valid', () => {
    const validationResult: ValidationResult = {
      isValid: true,
      errors: [],
    };

    const { container } = render(
      <ErrorDisplay validationResult={validationResult} onDismiss={mockOnDismiss} />
    );
    
    expect(container.firstChild).toBeNull();
  });

  it('renders error messages when validation fails', () => {
    const validationResult: ValidationResult = {
      isValid: false,
      errors: [
        {
          type: 'error',
          message: 'Multiple nodes have no incoming connections.',
          nodeIds: ['node1', 'node2'],
        },
      ],
    };

    render(
      <ErrorDisplay validationResult={validationResult} onDismiss={mockOnDismiss} />
    );
    
    expect(screen.getByText('Cannot Save Flow')).toBeInTheDocument();
    expect(screen.getByText('Multiple nodes have no incoming connections.')).toBeInTheDocument();
    expect(screen.getByText('(Nodes: node1, node2)')).toBeInTheDocument();
  });

  it('renders warning messages', () => {
    const validationResult: ValidationResult = {
      isValid: false,
      errors: [
        {
          type: 'warning',
          message: 'Some nodes have empty text content.',
          nodeIds: ['node3'],
        },
      ],
    };

    render(
      <ErrorDisplay validationResult={validationResult} onDismiss={mockOnDismiss} />
    );
    
    expect(screen.getByText('Warnings')).toBeInTheDocument();
    expect(screen.getByText('Some nodes have empty text content.')).toBeInTheDocument();
    expect(screen.getByText('(Nodes: node3)')).toBeInTheDocument();
  });

  it('renders both errors and warnings', () => {
    const validationResult: ValidationResult = {
      isValid: false,
      errors: [
        {
          type: 'error',
          message: 'Multiple nodes have no incoming connections.',
          nodeIds: ['node1', 'node2'],
        },
        {
          type: 'warning',
          message: 'Some nodes have empty text content.',
          nodeIds: ['node3'],
        },
      ],
    };

    render(
      <ErrorDisplay validationResult={validationResult} onDismiss={mockOnDismiss} />
    );
    
    expect(screen.getByText('Cannot Save Flow')).toBeInTheDocument();
    expect(screen.getByText('Warnings')).toBeInTheDocument();
    expect(screen.getByText('Multiple nodes have no incoming connections.')).toBeInTheDocument();
    expect(screen.getByText('Some nodes have empty text content.')).toBeInTheDocument();
  });

  it('calls onDismiss when dismiss button is clicked', () => {
    const validationResult: ValidationResult = {
      isValid: false,
      errors: [
        {
          type: 'error',
          message: 'Multiple nodes have no incoming connections.',
        },
      ],
    };

    render(
      <ErrorDisplay validationResult={validationResult} onDismiss={mockOnDismiss} />
    );
    
    const dismissButton = screen.getByRole('button', { name: /dismiss errors/i });
    fireEvent.click(dismissButton);

    expect(mockOnDismiss).toHaveBeenCalled();
  });

  it('does not render dismiss button when onDismiss is not provided', () => {
    const validationResult: ValidationResult = {
      isValid: false,
      errors: [
        {
          type: 'error',
          message: 'Multiple nodes have no incoming connections.',
        },
      ],
    };

    render(<ErrorDisplay validationResult={validationResult} />);
    
    expect(screen.queryByRole('button', { name: /dismiss errors/i })).not.toBeInTheDocument();
  });

  it('renders error without nodeIds', () => {
    const validationResult: ValidationResult = {
      isValid: false,
      errors: [
        {
          type: 'error',
          message: 'General validation error.',
        },
      ],
    };

    render(
      <ErrorDisplay validationResult={validationResult} onDismiss={mockOnDismiss} />
    );
    
    expect(screen.getByText('General validation error.')).toBeInTheDocument();
    expect(screen.queryByText(/Nodes:/)).not.toBeInTheDocument();
  });

  it('renders multiple errors of the same type', () => {
    const validationResult: ValidationResult = {
      isValid: false,
      errors: [
        {
          type: 'error',
          message: 'First error message.',
          nodeIds: ['node1'],
        },
        {
          type: 'error',
          message: 'Second error message.',
          nodeIds: ['node2'],
        },
      ],
    };

    render(
      <ErrorDisplay validationResult={validationResult} onDismiss={mockOnDismiss} />
    );
    
    expect(screen.getByText('First error message.')).toBeInTheDocument();
    expect(screen.getByText('Second error message.')).toBeInTheDocument();
    expect(screen.getByText('(Nodes: node1)')).toBeInTheDocument();
    expect(screen.getByText('(Nodes: node2)')).toBeInTheDocument();
  });
});