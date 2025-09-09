import React, { useCallback, useMemo, useRef } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  Controls,
  Background,
  BackgroundVariant,
  NodeChange,
  EdgeChange,
  applyNodeChanges,
  applyEdgeChanges,
  NodeTypes,
  ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { nodeTypeRegistry } from '../utils/NodeTypeRegistry';
import { getReactFlowNodeTypes } from '../utils/nodeTypeSetup';

interface FlowCanvasProps {
  nodes: Node[];
  edges: Edge[];
  onNodesChange: (nodes: Node[]) => void;
  onEdgesChange: (edges: Edge[]) => void;
  onNodeSelect: (nodeId: string | null) => void;
}

/**
 * FlowCanvas component wraps React Flow with custom configuration
 * Handles node and edge creation, deletion, and interactions
 */
const FlowCanvas: React.FC<FlowCanvasProps> = ({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onNodeSelect,
}) => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<ReactFlowInstance | null>(null);

  // Define custom node types from registry
  const nodeTypes: NodeTypes = useMemo(() => getReactFlowNodeTypes(), []);
  // Handle node changes (position, selection, deletion)
  const handleNodesChange = useCallback(
    (changes: NodeChange[]) => {
      const updatedNodes = applyNodeChanges(changes, nodes);
      onNodesChange(updatedNodes);
      
      // Handle selection changes
      const selectionChange = changes.find(change => change.type === 'select');
      if (selectionChange && 'selected' in selectionChange) {
        if (selectionChange.selected) {
          onNodeSelect(selectionChange.id);
        } else {
          // Check if any nodes are still selected
          const hasSelectedNode = updatedNodes.some(node => node.selected);
          if (!hasSelectedNode) {
            onNodeSelect(null);
          }
        }
      }
    },
    [nodes, onNodesChange, onNodeSelect]
  );

  // Handle edge changes (creation, deletion)
  const handleEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      const updatedEdges = applyEdgeChanges(changes, edges);
      onEdgesChange(updatedEdges);
    },
    [edges, onEdgesChange]
  );

  // Handle new edge connections
  const onConnect = useCallback(
    (connection: Connection) => {
      const newEdge = {
        ...connection,
        id: `edge-${connection.source}-${connection.target}-${Date.now()}`,
        type: 'default',
        animated: false,
      };
      const updatedEdges = addEdge(newEdge, edges);
      onEdgesChange(updatedEdges);
    },
    [edges, onEdgesChange]
  );

  // Handle canvas click to deselect nodes
  const onPaneClick = useCallback(() => {
    onNodeSelect(null);
  }, [onNodeSelect]);

  // Handle drag over event for drop zone
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // Handle drop event to create new nodes
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      const nodeType = event.dataTransfer.getData('application/reactflow');

      // Check if the dropped element is a valid node type
      if (typeof nodeType === 'undefined' || !nodeType || !reactFlowBounds) {
        return;
      }

      // Calculate position relative to the ReactFlow canvas
      const position = reactFlowInstance?.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      if (!position) {
        return;
      }

      // Create new node using the registry
      try {
        const newNode = nodeTypeRegistry.createNode(nodeType, position);
        const updatedNodes = [...nodes, newNode];
        onNodesChange(updatedNodes);
      } catch (error) {
        console.error('Failed to create node:', error);
      }
    },
    [reactFlowInstance, nodes, onNodesChange]
  );

  return (
    <div 
      className="flow-canvas" 
      style={{ width: '100%', height: '100%' }}
      ref={reactFlowWrapper}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onPaneClick={onPaneClick}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Controls />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  );
};

export default FlowCanvas;