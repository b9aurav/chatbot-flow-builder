import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import NodesPanel from './NodesPanel';
import { nodeTypeRegistry } from '../../utils/NodeTypeRegistry';
import { NODE_TYPES, DEFAULT_VALUES } from '../../constants';
import TextNode from '../TextNode/TextNode';

// Mock the NodeTypeRegistry
jest.mock('../../utils/NodeTypeRegistry');

describe('NodesPanel', () => {
  beforeEach(() => {
    // Clear any existing registrations
    jest.clearAllMocks();
    
    // Mock the registry methods
    (nodeTypeRegistry.getNodeTypes as jest.Mock).mockReturnValue([
      {
        type: NODE_TYPES.TEXT_MESSAGE,
        component: TextNode,
        label: 'Text Message',
        defaultData: DEFAULT_VALUES.TEXT_NODE,
      },
    ]);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders the nodes panel with header', () => {
    render(<NodesPanel />);
    
    expect(screen.getByTestId('nodes-panel')).toBeInTheDocument();
    expect(screen.getByText('Nodes')).toBeInTheDocument();
    expect(screen.getByText('Drag nodes to the canvas to build your flow')).toBeInTheDocument();
  });

  it('displays registered node types', () => {
    render(<NodesPanel />);
    
    expect(screen.getByTestId(`draggable-node-${NODE_TYPES.TEXT_MESSAGE}`)).toBeInTheDocument();
    expect(screen.getByText('Text Message')).toBeInTheDocument();
    expect(screen.getByText('Drag to add to canvas')).toBeInTheDocument();
  });

  it('shows empty state when no node types are registered', () => {
    (nodeTypeRegistry.getNodeTypes as jest.Mock).mockReturnValue([]);
    
    render(<NodesPanel />);
    
    expect(screen.getByText('No node types available')).toBeInTheDocument();
    expect(screen.getByText('Node types need to be registered with the NodeTypeRegistry')).toBeInTheDocument();
  });

  it('handles drag start event correctly', () => {
    render(<NodesPanel />);
    
    const draggableNode = screen.getByTestId(`draggable-node-${NODE_TYPES.TEXT_MESSAGE}`);
    
    // Mock DataTransfer
    const mockDataTransfer = {
      setData: jest.fn(),
      effectAllowed: '',
    };
    
    // Use fireEvent.dragStart with mock dataTransfer
    fireEvent.dragStart(draggableNode, {
      dataTransfer: mockDataTransfer,
    });
    
    expect(mockDataTransfer.setData).toHaveBeenCalledWith(
      'application/reactflow',
      NODE_TYPES.TEXT_MESSAGE
    );
    expect(mockDataTransfer.effectAllowed).toBe('move');
  });

  it('adds dragging class on drag start', () => {
    render(<NodesPanel />);
    
    const draggableNode = screen.getByTestId(`draggable-node-${NODE_TYPES.TEXT_MESSAGE}`);
    
    // Use fireEvent.dragStart with mock dataTransfer
    fireEvent.dragStart(draggableNode, {
      dataTransfer: {
        setData: jest.fn(),
        effectAllowed: '',
      },
    });
    
    expect(draggableNode).toHaveClass('dragging');
  });

  it('removes dragging class on drag end', () => {
    render(<NodesPanel />);
    
    const draggableNode = screen.getByTestId(`draggable-node-${NODE_TYPES.TEXT_MESSAGE}`);
    
    // First add the dragging class
    draggableNode.classList.add('dragging');
    expect(draggableNode).toHaveClass('dragging');
    
    // Then fire drag end event
    fireEvent.dragEnd(draggableNode);
    
    expect(draggableNode).not.toHaveClass('dragging');
  });

  it('applies custom className when provided', () => {
    const customClass = 'custom-nodes-panel';
    render(<NodesPanel className={customClass} />);
    
    const nodesPanel = screen.getByTestId('nodes-panel');
    expect(nodesPanel).toHaveClass(customClass);
  });

  it('renders default icon when no custom icon is provided', () => {
    render(<NodesPanel />);
    
    const defaultIcon = screen.getByText('💬');
    expect(defaultIcon).toBeInTheDocument();
  });

  it('renders multiple node types when available', () => {
    const mockNodeTypes = [
      {
        type: NODE_TYPES.TEXT_MESSAGE,
        component: TextNode,
        label: 'Text Message',
        defaultData: DEFAULT_VALUES.TEXT_NODE,
      },
      {
        type: 'customType',
        component: TextNode,
        label: 'Custom Node',
        defaultData: { text: 'Custom' },
      },
    ];
    
    (nodeTypeRegistry.getNodeTypes as jest.Mock).mockReturnValue(mockNodeTypes);
    
    render(<NodesPanel />);
    
    expect(screen.getByTestId(`draggable-node-${NODE_TYPES.TEXT_MESSAGE}`)).toBeInTheDocument();
    expect(screen.getByTestId('draggable-node-customType')).toBeInTheDocument();
    expect(screen.getByText('Text Message')).toBeInTheDocument();
    expect(screen.getByText('Custom Node')).toBeInTheDocument();
  });

  it('has proper accessibility attributes', () => {
    render(<NodesPanel />);
    
    const draggableNode = screen.getByTestId(`draggable-node-${NODE_TYPES.TEXT_MESSAGE}`);
    expect(draggableNode).toHaveAttribute('draggable', 'true');
  });
});