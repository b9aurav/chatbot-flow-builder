import React, { useState, useEffect } from 'react';
import { NodeTypeConfig } from '../../types';
import { nodeTypeRegistry } from '../../utils/NodeTypeRegistry';
import './NodesPanel.css';

/**
 * NodesPanel component - Displays available node types for drag-and-drop creation
 * Provides extensible structure for future node types through the registry system
 */
interface NodesPanelProps {
  className?: string;
}

/**
 * Individual draggable node item component
 */
interface DraggableNodeProps {
  nodeType: NodeTypeConfig;
}

const DraggableNode: React.FC<DraggableNodeProps> = ({ nodeType }) => {
  /**
   * Handle drag start event - sets the node type data for drop handling
   */
  const handleDragStart = (event: React.DragEvent<HTMLDivElement>) => {
    // Set the node type data for the drop handler
    event.dataTransfer.setData('application/reactflow', nodeType.type);
    event.dataTransfer.effectAllowed = 'move';
    
    // Add visual feedback class
    event.currentTarget.classList.add('dragging');
  };

  /**
   * Handle drag end event - cleanup visual feedback
   */
  const handleDragEnd = (event: React.DragEvent<HTMLDivElement>) => {
    // Remove visual feedback class
    event.currentTarget.classList.remove('dragging');
  };

  return (
    <div
      className="draggable-node"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      data-testid={`draggable-node-${nodeType.type}`}
    >
      <div className="draggable-node-icon">
        {nodeType.icon ? (
          <nodeType.icon />
        ) : (
          <div className="default-node-icon">
            <span>💬</span>
          </div>
        )}
      </div>
      <div className="draggable-node-label">
        {nodeType.label}
      </div>
      <div className="draggable-node-description">
        Drag to add to canvas
      </div>
    </div>
  );
};

/**
 * NodesPanel component - Main panel containing all draggable node types
 */
const NodesPanel: React.FC<NodesPanelProps> = ({ className = '' }) => {
  // State to track registered node types
  const [nodeTypes, setNodeTypes] = useState<NodeTypeConfig[]>([]);

  // Update node types when component mounts and when registry changes
  useEffect(() => {
    const updateNodeTypes = () => {
      setNodeTypes(nodeTypeRegistry.getNodeTypes());
    };

    // Initial load
    updateNodeTypes();

    // Listen for registry changes
    const removeListener = nodeTypeRegistry.addListener(updateNodeTypes);

    // Cleanup
    return removeListener;
  }, []);

  return (
    <div className={`nodes-panel ${className}`} data-testid="nodes-panel">
      <div className="nodes-panel-header">
        <h3>Nodes</h3>
        <p>Drag nodes to the canvas to build your flow</p>
      </div>
      
      <div className="nodes-panel-content">
        {nodeTypes.length === 0 ? (
          <div className="nodes-panel-empty">
            <p>No node types available</p>
            <p className="nodes-panel-empty-hint">
              Node types need to be registered with the NodeTypeRegistry
            </p>
          </div>
        ) : (
          <div className="draggable-nodes-list">
            {nodeTypes.map((nodeType) => (
              <DraggableNode
                key={nodeType.type}
                nodeType={nodeType}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NodesPanel;