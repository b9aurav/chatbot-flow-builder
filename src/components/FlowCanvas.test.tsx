import { render, screen } from '@testing-library/react';
import { Node, Edge } from 'reactflow';
import FlowCanvas from './FlowCanvas';

/**
 * Test suite for FlowCanvas component
 */
describe('FlowCanvas Component', () => {
  const mockProps = {
    nodes: [] as Node[],
    edges: [] as Edge[],
    onNodesChange: jest.fn(),
    onEdgesChange: jest.fn(),
    onNodeSelect: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders React Flow container', () => {
    render(<FlowCanvas {...mockProps} />);
    
    // Check if the flow canvas container is rendered
    const flowCanvas = document.querySelector('.flow-canvas');
    expect(flowCanvas).toBeInTheDocument();
  });

  test('renders React Flow controls', () => {
    render(<FlowCanvas {...mockProps} />);
    
    // Check if React Flow controls are rendered
    const controls = document.querySelector('.react-flow__controls');
    expect(controls).toBeInTheDocument();
  });

  test('renders React Flow background', () => {
    render(<FlowCanvas {...mockProps} />);
    
    // Check if React Flow background is rendered
    const background = document.querySelector('.react-flow__background');
    expect(background).toBeInTheDocument();
  });

  test('renders with provided nodes and edges', () => {
    const testNodes: Node[] = [
      {
        id: '1',
        type: 'textMessage',
        position: { x: 100, y: 100 },
        data: { text: 'Test node' },
      },
    ];

    const testEdges: Edge[] = [
      {
        id: 'e1-2',
        source: '1',
        target: '2',
      },
    ];

    render(
      <FlowCanvas
        {...mockProps}
        nodes={testNodes}
        edges={testEdges}
      />
    );

    // The component should render without errors
    const flowCanvas = document.querySelector('.flow-canvas');
    expect(flowCanvas).toBeInTheDocument();
  });
});