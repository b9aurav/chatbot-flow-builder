import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Node } from 'reactflow';
import SettingsPanel from './SettingsPanel';
import { TextNodeData } from '../types';

// Mock node data for testing
const mockTextNode: Node<TextNodeData> = {
  id: 'test-node-1',
  type: 'textMessage',
  position: { x: 100, y: 100 },
  data: {
    text: 'Hello World',
    label: 'Test Label',
  },
};

const mockEmptyNode: Node<TextNodeData> = {
  id: 'test-node-2',
  type: 'textMessage',
  position: { x: 200, y: 200 },
  data: {
    text: '',
    label: '',
  },
};

describe('SettingsPanel', () => {
  const mockOnNodeUpdate = jest.fn();

  beforeEach(() => {
    mockOnNodeUpdate.mockClear();
  });

  describe('when no node is selected', () => {
    it('should render empty state', () => {
      render(
        <SettingsPanel
          selectedNode={null}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(screen.getByTestId('settings-panel')).toBeInTheDocument();
      expect(screen.getByText('No node selected')).toBeInTheDocument();
      expect(screen.getByText('Select a node to edit its properties')).toBeInTheDocument();
    });

    it('should not call onNodeUpdate when no node is selected', () => {
      render(
        <SettingsPanel
          selectedNode={null}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(mockOnNodeUpdate).not.toHaveBeenCalled();
    });
  });

  describe('when a node is selected', () => {
    it('should render node settings form', () => {
      render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(screen.getByTestId('settings-panel')).toBeInTheDocument();
      expect(screen.getByText('Node Settings')).toBeInTheDocument();
      expect(screen.getByTestId('label-input')).toBeInTheDocument();
      expect(screen.getByTestId('text-input')).toBeInTheDocument();
    });

    it('should display current node data in form fields', () => {
      render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const labelInput = screen.getByTestId('label-input') as HTMLInputElement;
      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;

      expect(labelInput.value).toBe('Test Label');
      expect(textInput.value).toBe('Hello World');
    });

    it('should display node information', () => {
      render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(screen.getByText('test-node-1')).toBeInTheDocument();
      expect(screen.getByText('textMessage')).toBeInTheDocument();
    });

    it('should handle empty node data gracefully', () => {
      render(
        <SettingsPanel
          selectedNode={mockEmptyNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const labelInput = screen.getByTestId('label-input') as HTMLInputElement;
      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;

      expect(labelInput.value).toBe('');
      expect(textInput.value).toBe('');
    });
  });

  describe('real-time updates', () => {
    it('should call onNodeUpdate when text is changed', async () => {
      render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const textInput = screen.getByTestId('text-input');
      
      fireEvent.change(textInput, { target: { value: 'Updated text' } });

      await waitFor(() => {
        expect(mockOnNodeUpdate).toHaveBeenCalledWith('test-node-1', {
          text: 'Updated text',
        });
      });
    });

    it('should call onNodeUpdate when label is changed', async () => {
      render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const labelInput = screen.getByTestId('label-input');
      
      fireEvent.change(labelInput, { target: { value: 'Updated label' } });

      await waitFor(() => {
        expect(mockOnNodeUpdate).toHaveBeenCalledWith('test-node-1', {
          label: 'Updated label',
        });
      });
    });

    it('should update local state when text is changed', () => {
      render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;
      
      fireEvent.change(textInput, { target: { value: 'New text content' } });

      expect(textInput.value).toBe('New text content');
    });

    it('should update local state when label is changed', () => {
      render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const labelInput = screen.getByTestId('label-input') as HTMLInputElement;
      
      fireEvent.change(labelInput, { target: { value: 'New label' } });

      expect(labelInput.value).toBe('New label');
    });
  });

  describe('node selection changes', () => {
    it('should update form fields when selected node changes', () => {
      const { rerender } = render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Verify initial values
      const labelInput = screen.getByTestId('label-input') as HTMLInputElement;
      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;
      expect(labelInput.value).toBe('Test Label');
      expect(textInput.value).toBe('Hello World');

      // Change to different node
      rerender(
        <SettingsPanel
          selectedNode={mockEmptyNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Verify values updated
      expect(labelInput.value).toBe('');
      expect(textInput.value).toBe('');
    });

    it('should clear form fields when node is deselected', () => {
      const { rerender } = render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Verify initial values
      const labelInput = screen.getByTestId('label-input') as HTMLInputElement;
      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;
      expect(labelInput.value).toBe('Test Label');
      expect(textInput.value).toBe('Hello World');

      // Deselect node
      rerender(
        <SettingsPanel
          selectedNode={null}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Should show empty state instead of form
      expect(screen.queryByTestId('label-input')).not.toBeInTheDocument();
      expect(screen.queryByTestId('text-input')).not.toBeInTheDocument();
      expect(screen.getByText('No node selected')).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('should have proper labels for form inputs', () => {
      render(
        <SettingsPanel
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const labelInput = screen.getByLabelText('Label');
      const textInput = screen.getByLabelText('Message Text');

      expect(labelInput).toBeInTheDocument();
      expect(textInput).toBeInTheDocument();
    });

    it('should have proper placeholder text', () => {
      render(
        <SettingsPanel
          selectedNode={mockEmptyNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const labelInput = screen.getByPlaceholderText('Text Message');
      const textInput = screen.getByPlaceholderText('Enter your message...');

      expect(labelInput).toBeInTheDocument();
      expect(textInput).toBeInTheDocument();
    });
  });
});