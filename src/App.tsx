import React, { useState, useCallback, useEffect } from 'react';
import { Node, Edge } from 'reactflow';
import { FlowCanvas, Sidebar } from './components';
import { TextNodeData } from './types';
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

  // Handle node data updates from SettingsPanel
  const handleNodeUpdate = useCallback((nodeId: string, data: Partial<TextNodeData>) => {
    setNodes(currentNodes => 
      currentNodes.map(node => 
        node.id === nodeId 
          ? { ...node, data: { ...node.data, ...data } }
          : node
      )
    );
  }, []);

  // Get the currently selected node
  const selectedNode = selectedNodeId 
    ? nodes.find(node => node.id === selectedNodeId) as Node<TextNodeData> | undefined
    : null;

  return (
    <div className="App">
      <header className="app-header">
        <h1>Chatbot Flow Builder</h1>
      </header>
      <main className="app-main">
        <div className="app-layout">
          <aside className="app-sidebar">
            <Sidebar
              selectedNode={selectedNode || null}
              onNodeUpdate={handleNodeUpdate}
            />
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