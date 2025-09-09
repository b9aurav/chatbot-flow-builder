import React from 'react';
import { Node } from 'reactflow';
import { TextNodeData } from '../../types';
import NodesPanel from '../NodesPanel/NodesPanel';
import SettingsPanel from '../SettingsPanel/SettingsPanel';
import './Sidebar.css';

interface SidebarProps {
  selectedNode: Node<TextNodeData> | null;
  onNodeUpdate: (nodeId: string, data: Partial<TextNodeData>) => void;
  className?: string;
}

/**
 * Sidebar component - Container for NodesPanel and SettingsPanel
 * Manages panel switching based on selection state and provides consistent layout
 */
const Sidebar: React.FC<SidebarProps> = ({
  selectedNode,
  onNodeUpdate,
  className = '',
}) => {
  // Determine which panel to show based on selection state
  const showSettingsPanel = selectedNode !== null;

  return (
    <div className={`sidebar ${className}`} data-testid="sidebar">
      <div className="sidebar-content">
        {showSettingsPanel ? (
          <SettingsPanel
            selectedNode={selectedNode}
            onNodeUpdate={onNodeUpdate}
          />
        ) : (
          <NodesPanel />
        )}
      </div>
    </div>
  );
};

export default Sidebar;