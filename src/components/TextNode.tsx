import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { TextNodeData } from '../types';
import './TextNode.css';

/**
 * TextNode component - Custom React Flow node for text messages
 * Displays text content with source and target handles for connections
 * Supports selection state visualization and proper handle constraints
 */
const TextNode: React.FC<NodeProps<TextNodeData>> = ({ 
  data, 
  selected, 
  id 
}) => {
  return (
    <div 
      className={`text-node ${selected ? 'selected' : ''}`}
      data-testid={`text-node-${id}`}
    >
      {/* Target handle - allows multiple incoming connections */}
      <Handle
        type="target"
        position={Position.Top}
        id="target"
        className="text-node-handle text-node-handle-target"
        style={{
          background: '#555',
          width: '12px',
          height: '12px',
          border: '2px solid #fff',
        }}
      />
      
      {/* Node content */}
      <div className="text-node-content">
        <div className="text-node-label">
          {data.label || 'Text Message'}
        </div>
        <div className="text-node-text">
          {data.text || 'Enter your message...'}
        </div>
      </div>
      
      {/* Source handle - allows single outgoing connection */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="source"
        className="text-node-handle text-node-handle-source"
        style={{
          background: '#555',
          width: '12px',
          height: '12px',
          border: '2px solid #fff',
        }}
      />
    </div>
  );
};

export default TextNode;