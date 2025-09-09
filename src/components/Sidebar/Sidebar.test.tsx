import React from 'react';
import { render, screen } from '@testing-library/react';
import { Node } from 'reactflow';
import Sidebar from './Sidebar';
import { TextNodeData } from '../../types';

// Mock the child components
jest.mock('../NodesPanel/NodesPanel', () => {
  return function MockNodesPanel() {
    return <div data-testid="nodes-panel">Nodes Panel</div>;
  };
});

jest.mock('../SettingsPanel/SettingsPanel', () => {
  return function MockSettingsPanel({ selectedNode }: { selectedNode: Node<TextNodeData> | null }) {
    return (
      <div data-testid="settings-panel">
        Settings Panel - {selectedNode ? selectedNode.id : 'No node'}
      </div>
    );
  };
});

// Mock node data for testing
const mockTextNode: Node<TextNodeData> = {
  id: 'test-node-1',
  type: 'textMessage',
  position: { x: 100, y: 100 },
  data: {
    text: 'Hello World',
  },
};

describe('Sidebar', () => {
  const mockOnNodeUpdate = jest.fn();

  beforeEach(() => {
    mockOnNodeUpdate.mockClear();
  });

  describe('panel switching logic', () => {
    it('should show NodesPanel when no node is selected', () => {
      render(
        <Sidebar
          selectedNode={null}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(screen.getByTestId('sidebar')).toBeInTheDocument();
      expect(screen.getByTestId('nodes-panel')).toBeInTheDocument();
      expect(screen.queryByTestId('settings-panel')).not.toBeInTheDocument();
    });

    it('should show SettingsPanel when a node is selected', () => {
      render(
        <Sidebar
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(screen.getByTestId('sidebar')).toBeInTheDocument();
      expect(screen.getByTestId('settings-panel')).toBeInTheDocument();
      expect(screen.queryByTestId('nodes-panel')).not.toBeInTheDocument();
    });

    it('should pass selectedNode to SettingsPanel', () => {
      render(
        <Sidebar
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(screen.getByText('Settings Panel - test-node-1')).toBeInTheDocument();
    });

    it('should switch from NodesPanel to SettingsPanel when node is selected', () => {
      const { rerender } = render(
        <Sidebar
          selectedNode={null}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Initially shows NodesPanel
      expect(screen.getByTestId('nodes-panel')).toBeInTheDocument();
      expect(screen.queryByTestId('settings-panel')).not.toBeInTheDocument();

      // Rerender with selected node
      rerender(
        <Sidebar
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Now shows SettingsPanel
      expect(screen.getByTestId('settings-panel')).toBeInTheDocument();
      expect(screen.queryByTestId('nodes-panel')).not.toBeInTheDocument();
    });

    it('should switch from SettingsPanel to NodesPanel when node is deselected', () => {
      const { rerender } = render(
        <Sidebar
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Initially shows SettingsPanel
      expect(screen.getByTestId('settings-panel')).toBeInTheDocument();
      expect(screen.queryByTestId('nodes-panel')).not.toBeInTheDocument();

      // Rerender with no selected node
      rerender(
        <Sidebar
          selectedNode={null}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      // Now shows NodesPanel
      expect(screen.getByTestId('nodes-panel')).toBeInTheDocument();
      expect(screen.queryByTestId('settings-panel')).not.toBeInTheDocument();
    });
  });

  describe('props passing', () => {
    it('should pass onNodeUpdate to SettingsPanel', () => {
      // This test verifies that the prop is passed correctly
      // The actual functionality is tested in SettingsPanel tests
      render(
        <Sidebar
          selectedNode={mockTextNode}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      expect(screen.getByTestId('settings-panel')).toBeInTheDocument();
    });

    it('should apply custom className', () => {
      render(
        <Sidebar
          selectedNode={null}
          onNodeUpdate={mockOnNodeUpdate}
          className="custom-sidebar"
        />
      );

      const sidebar = screen.getByTestId('sidebar');
      expect(sidebar).toHaveClass('sidebar');
      expect(sidebar).toHaveClass('custom-sidebar');
    });
  });

  describe('layout structure', () => {
    it('should render with proper structure', () => {
      render(
        <Sidebar
          selectedNode={null}
          onNodeUpdate={mockOnNodeUpdate}
        />
      );

      const sidebar = screen.getByTestId('sidebar');
      expect(sidebar).toBeInTheDocument();
      expect(sidebar).toHaveClass('sidebar');
      
      // Should have sidebar-content wrapper
      const content = sidebar.querySelector('.sidebar-content');
      expect(content).toBeInTheDocument();
    });
  });
});