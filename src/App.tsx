import React, { useState, useCallback, useEffect } from 'react';
import { Node, Edge } from 'reactflow';
import { FlowCanvas, NodesPanel } from './components';
import { initializeNodeTypes } from './utils';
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

  // Initialize node types on component mount
  useEffect(() => {
    initializeNodeTypes();
  }, []);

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
        <div className="app-layout">
          <aside className="app-sidebar">
            <NodesPanel />
          </aside>
          <div className="flow-container">
            <FlowCanvas
              nodes={nodes}
              edges={edges}
              onNodesChange={handleNodesChange}
              onEdgesChange={handleEdgesChange}
              onNodeSelect={handleNodeSelect}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;