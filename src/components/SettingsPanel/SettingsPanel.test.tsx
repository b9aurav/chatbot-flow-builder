import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Node } from 'reactflow';
import SettingsPanel from './SettingsPanel';
import { TextNodeData } from '../../types';

const mockNode: Node<TextNodeData> = {
  id: 'test-node-1',
  type: 'textMessage',
  position: { x: 100, y: 100 },
  data: {
    text: 'Hello World',
  },
};

const mockEmptyNode: Node<TextNodeData> = {
  id: 'test-node-2',
  type: 'textMessage',
  position: { x: 200, y: 200 },
  data: {
    text: '',
  },
};

describe('SettingsPanel', () => {
  const mockOnNodeUpdate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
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
      expect(screen.getByText('Settings')).toBeInTheDocument();
      expect(screen.getByText('Select a node to edit its properties')).toBeInTheDocument();
      expect(screen.getByText('No node selected')).toBeInTheDocument();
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
          selectedNode={mockNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(screen.getByTestId('settings-panel')).toBeInTheDocument();
      expect(screen.getByText('Node Settings')).toBeInTheDocument();
      expect(screen.getByTestId('text-input')).toBeInTheDocument();
    });

    it('should display current node data in form fields', () => {
      render(
        <SettingsPanel
          selectedNode={mockNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;

      expect(textInput.value).toBe('Hello World');
    });

    it('should display node information', () => {
      render(
        <SettingsPanel
          selectedNode={mockNode}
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

      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;

      expect(textInput.value).toBe('');
    });
  });

  describe('real-time updates', () => {
    it('should call onNodeUpdate when text is changed', async () => {
      render(
        <SettingsPanel
          selectedNode={mockNode}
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

    it('should update local state when text is changed', () => {
      render(
        <SettingsPanel
          selectedNode={mockNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;
      
      fireEvent.change(textInput, { target: { value: 'New text' } });

      expect(textInput.value).toBe('New text');
    });
  });

  describe('node selection changes', () => {
    it('should update form fields when selected node changes', () => {
      const { rerender } = render(
        <SettingsPanel
          selectedNode={mockNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Verify initial values
      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;
      expect(textInput.value).toBe('Hello World');

      // Change selected node
      rerender(
        <SettingsPanel
          selectedNode={mockEmptyNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Verify values updated
      expect(textInput.value).toBe('');
    });

    it('should clear form fields when node is deselected', () => {
      const { rerender } = render(
        <SettingsPanel
          selectedNode={mockNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Verify initial values
      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;
      expect(textInput.value).toBe('Hello World');

      // Deselect node
      rerender(
        <SettingsPanel
          selectedNode={null}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Should show empty state instead of form
      expect(screen.queryByTestId('text-input')).not.toBeInTheDocument();
      expect(screen.getByText('No node selected')).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('should have proper labels for form inputs', () => {
      render(
        <SettingsPanel
          selectedNode={mockNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(screen.getByLabelText('Message Text')).toBeInTheDocument();
    });

    it('should have proper placeholder text', () => {
      render(
        <SettingsPanel
          selectedNode={mockEmptyNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const textInput = screen.getByTestId('text-input') as HTMLTextAreaElement;
      expect(textInput.placeholder).toBe('Enter your message...');
    });
  });
});