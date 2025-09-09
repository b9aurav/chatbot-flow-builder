/**
 * Type definitions for the Chatbot Flow Builder application
 * This file contains all TypeScript interfaces and types used throughout the app
 */

import { Node, Edge } from 'reactflow';

/**
 * Text node data structure for chatbot messages
 */
export interface TextNodeData {
  text: string;
  label?: string;
}

/**
 * Custom text node type extending React Flow's Node
 */
export interface TextNode extends Node {
  type: 'textMessage';
  data: TextNodeData;
}

/**
 * Custom edge interface for flow connections
 */
export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
  type?: string;
  animated?: boolean;
  style?: React.CSSProperties;
  className?: string;
  data?: any;
}

/**
 * Application state interface
 */
export interface AppState {
  nodes: Node[];
  edges: Edge[];
  selectedNodeId: string | null;
  showSettingsPanel: boolean;
  validationErrors: string[];
}

/**
 * Node type configuration for extensible node registry
 */
export interface NodeTypeConfig {
  type: string;
  component: React.ComponentType<any>;
  label: string;
  icon?: React.ComponentType<any>;
  defaultData: any;
}

/**
 * Position interface for node placement
 */
export interface Position {
  x: number;
  y: number;
}

/**
 * Node type registry interface for managing extensible node types
 */
export interface INodeTypeRegistry {
  register(config: NodeTypeConfig): void;
  getNodeTypes(): NodeTypeConfig[];
  getNodeType(type: string): NodeTypeConfig | undefined;
  createNode(type: string, position: Position): Node;
}

/**
 * Validation error interface
 */
export interface ValidationError {
  type: 'error' | 'warning';
  message: string;
  nodeIds?: string[];
}

/**
 * Validation result interface
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// Re-export constants for convenience
export * from '../constants';