import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
  NodeChange,
  EdgeChange,
  applyNodeChanges,
  applyEdgeChanges,
  NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';
import TextNode from './TextNode';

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
  // Define custom node types
  const nodeTypes: NodeTypes = useMemo(
    () => ({
      textMessage: TextNode,
    }),
    []
  );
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

  return (
    <div className="flow-canvas" style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onPaneClick={onPaneClick}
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