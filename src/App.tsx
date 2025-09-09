import React, { useState, useCallback } from 'react';
import { Node, Edge } from 'reactflow';
import { FlowCanvas } from './components';
import './App.css';

/**
 * Main App component for the Chatbot Flow Builder
 * Manages global application state and coordinates between components
 */
function App() {
  // Flow state management
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Handle node changes from FlowCanvas
  const handleNodesChange = useCallback((newNodes: Node[]) => {
    setNodes(newNodes);
  }, []);

  // Handle edge changes from FlowCanvas
  const handleEdgesChange = useCallback((newEdges: Edge[]) => {
    setEdges(newEdges);
  }, []);

  // Handle node selection
  const handleNodeSelect = useCallback((nodeId: string | null) => {
    setSelectedNodeId(nodeId);
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <h1>Chatbot Flow Builder</h1>
      </header>
      <main className="app-main">
        <div className="flow-container">
          <FlowCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={handleNodesChange}
            onEdgesChange={handleEdgesChange}
            onNodeSelect={handleNodeSelect}
          />
        </div>
      </main>
    </div>
  );
}

export default App;