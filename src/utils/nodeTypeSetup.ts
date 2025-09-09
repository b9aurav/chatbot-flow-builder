/**
 * Node type setup and registration
 * This file registers all available node types with the NodeTypeRegistry
 */

import { nodeTypeRegistry } from './NodeTypeRegistry';
import { TextNode } from '../components';
import { NODE_TYPES, DEFAULT_VALUES } from '../constants';

/**
 * Initialize and register all node types
 * This function should be called once during application startup
 */
export function initializeNodeTypes(): void {
  // Register Text Message node type
  nodeTypeRegistry.register({
    type: NODE_TYPES.TEXT_MESSAGE,
    component: TextNode,
    label: 'Text Message',
    defaultData: DEFAULT_VALUES.TEXT_NODE,
  });
}

/**
 * Get all registered node types for React Flow
 * Returns an object mapping node types to their components
 */
export function getReactFlowNodeTypes() {
  const nodeTypes = nodeTypeRegistry.getNodeTypes();
  const reactFlowNodeTypes: Record<string, React.ComponentType<any>> = {};
  
  nodeTypes.forEach((nodeType) => {
    reactFlowNodeTypes[nodeType.type] = nodeType.component;
  });
  
  return reactFlowNodeTypes;
}