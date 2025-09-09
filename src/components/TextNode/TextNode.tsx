import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { TextNodeData } from '../../types';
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
      <Handle
        type="target"
        position={Position.Left}
        id="target"
        className="text-node-handle text-node-handle-target"
      />

      <div className="text-node-header">
        <div className="text-node-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" fill="currentColor" />
          </svg>
        </div>
        <span className="text-node-title">Send Message</span>
      </div>

      <div className="text-node-content">
        <div className="text-node-text">
          {data?.text || 'Enter your message...'}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id="source"
        className="text-node-handle text-node-handle-source"
      />
    </div>
  );
};

export default TextNode;