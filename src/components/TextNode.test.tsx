import React from 'react';
import { render, screen } from '@testing-library/react';
import { ReactFlowProvider } from 'reactflow';
import TextNode from './TextNode';
import { TextNodeData } from '../types';

// Mock React Flow's Handle component
jest.mock('reactflow', () => ({
  ...jest.requireActual('reactflow'),
  Handle: ({ children, ...props }: any) => (
    <div data-testid={`handle-${props.type}-${props.id}`} {...props}>
      {children}
    </div>
  ),
  Position: {
    Left: 'left',
    Right: 'right',
  },
}));

const mockNodeProps = {
  id: 'test-node-1',
  type: 'textMessage',
  position: { x: 0, y: 0 },
  data: {
    text: 'Hello, World!',
  } as TextNodeData,
  selected: false,
  dragging: false,
  zIndex: 1,
  isConnectable: true,
  xPos: 0,
  yPos: 0,
};

describe('TextNode Component', () => {
  const renderTextNode = (props = {}) => {
    return render(
      <ReactFlowProvider>
        <TextNode {...mockNodeProps} {...props} />
      </ReactFlowProvider>
    );
  };

  it('renders text node with correct content', () => {
    renderTextNode();
    
    expect(screen.getByText('Send Message')).toBeInTheDocument();
    expect(screen.getByText('Hello, World!')).toBeInTheDocument();
    expect(screen.getByTestId('text-node-test-node-1')).toBeInTheDocument();
  });

  it('always renders "Send Message" title', () => {
    const propsWithoutLabel = {
      ...mockNodeProps,
      data: { text: 'Hello, World!' } as TextNodeData,
    };
    
    renderTextNode(propsWithoutLabel);
    
    expect(screen.getByText('Send Message')).toBeInTheDocument();
  });

  it('renders placeholder text when no text provided', () => {
    const propsWithoutText = {
      ...mockNodeProps,
      data: {} as TextNodeData,
    };
    
    renderTextNode(propsWithoutText);
    
    expect(screen.getByText('Enter your message...')).toBeInTheDocument();
  });

  it('applies selected class when node is selected', () => {
    renderTextNode({ selected: true });
    
    const nodeElement = screen.getByTestId('text-node-test-node-1');
    expect(nodeElement).toHaveClass('selected');
  });

  it('does not apply selected class when node is not selected', () => {
    renderTextNode({ selected: false });
    
    const nodeElement = screen.getByTestId('text-node-test-node-1');
    expect(nodeElement).not.toHaveClass('selected');
  });

  it('renders both source and target handles', () => {
    renderTextNode();
    
    expect(screen.getByTestId('handle-target-target')).toBeInTheDocument();
    expect(screen.getByTestId('handle-source-source')).toBeInTheDocument();
  });

  it('handles empty data gracefully', () => {
    const propsWithEmptyData = {
      ...mockNodeProps,
      data: {} as TextNodeData,
    };
    
    renderTextNode(propsWithEmptyData);
    
    expect(screen.getByText('Send Message')).toBeInTheDocument();
    expect(screen.getByText('Enter your message...')).toBeInTheDocument();
  });
});