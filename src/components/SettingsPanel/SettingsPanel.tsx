import React, { useState, useEffect } from 'react';
import { Node } from 'reactflow';
import { TextNodeData } from '../../types';
import './SettingsPanel.css';

interface SettingsPanelProps {
  selectedNode: Node<TextNodeData> | null;
  onNodeUpdate: (nodeId: string, data: Partial<TextNodeData>) => void;
  className?: string;
}

/**
 * SettingsPanel component - Provides text editing interface for selected nodes
 * Updates node data in real-time and handles form validation
 */
const SettingsPanel: React.FC<SettingsPanelProps> = ({
  selectedNode,
  onNodeUpdate,
  className = '',
}) => {
  const [text, setText] = useState<string>('');

  // Update local state when selected node changes
  useEffect(() => {
    if (selectedNode) {
      setText(selectedNode.data.text || '');
    } else {
      setText('');
    }
  }, [selectedNode]);

  // Handle text input changes with real-time updates
  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = event.target.value;
    setText(newText);
    
    if (selectedNode) {
      onNodeUpdate(selectedNode.id, { text: newText });
    }
  };



  // If no node is selected, show empty state
  if (!selectedNode) {
    return (
      <div className={`settings-panel ${className}`} data-testid="settings-panel">
        <div className="settings-panel-header">
          <h3>Settings</h3>
          <p>Select a node to edit its properties</p>
        </div>
        <div className="settings-panel-empty">
          <p>No node selected</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`settings-panel ${className}`} data-testid="settings-panel">
      <div className="settings-panel-header">
        <h3>Node Settings</h3>
        <p>Edit the selected node properties</p>
      </div>
      
      <div className="settings-panel-content">


        <div className="settings-panel-section">
          <label htmlFor="node-text" className="settings-label">
            Message Text
          </label>
          <textarea
            id="node-text"
            value={text}
            onChange={handleTextChange}
            placeholder="Enter your message..."
            className="settings-textarea"
            rows={4}
            data-testid="text-input"
          />
          <p className="settings-help">
            The text content that will be displayed in the chatbot
          </p>
        </div>

        <div className="settings-panel-info">
          <div className="settings-info-item">
            <span className="settings-info-label">Node ID:</span>
            <span className="settings-info-value">{selectedNode.id}</span>
          </div>
          <div className="settings-info-item">
            <span className="settings-info-label">Node Type:</span>
            <span className="settings-info-value">{selectedNode.type}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;