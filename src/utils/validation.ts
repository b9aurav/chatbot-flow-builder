/**
 * Validation utilities for chatbot flow validation
 * This file contains functions to validate flow structure and node content
 */

import { Node, Edge } from 'reactflow';
import { ValidationResult, ValidationError, TextNodeData } from '../types';
import { VALIDATION_RULES, VALIDATION_MESSAGES, ERROR_TYPES, NODE_TYPES } from '../constants';

/**
 * Validates the entire chatbot flow structure
 * @param nodes - Array of nodes in the flow
 * @param edges - Array of edges in the flow
 * @returns Validation result with errors and warnings
 */
export const validateFlow = (nodes: Node[], edges: Edge[]): ValidationResult => {
  const errors: ValidationError[] = [];

  // Validate multiple nodes with empty target handles
  const emptyTargetErrors = validateEmptyTargetHandles(nodes, edges);
  errors.push(...emptyTargetErrors);

  // Validate text content in text nodes
  const textContentErrors = validateTextContent(nodes);
  errors.push(...textContentErrors);

  // Check if there are any blocking errors
  const hasBlockingErrors = errors.some(error => error.type === ERROR_TYPES.VALIDATION_ERROR);

  return {
    isValid: !hasBlockingErrors,
    errors: errors,
  };
};

/**
 * Validates that only one node has empty target handles when there are multiple nodes
 * @param nodes - Array of nodes in the flow
 * @param edges - Array of edges in the flow
 * @returns Array of validation errors
 */
export const validateEmptyTargetHandles = (nodes: Node[], edges: Edge[]): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Only validate if there are multiple nodes
  if (nodes.length < VALIDATION_RULES.MIN_NODES_FOR_MULTIPLE_EMPTY_TARGETS) {
    return errors;
  }

  // Find nodes with no incoming edges
  const nodesWithEmptyTargets = nodes.filter(node => {
    return !edges.some(edge => edge.target === node.id);
  });

  // If more than one node has empty targets, it's an error
  if (nodesWithEmptyTargets.length > VALIDATION_RULES.MAX_EMPTY_TARGET_NODES_ALLOWED) {
    errors.push({
      type: ERROR_TYPES.VALIDATION_ERROR,
      message: VALIDATION_MESSAGES.MULTIPLE_EMPTY_TARGETS,
      nodeIds: nodesWithEmptyTargets.map(node => node.id),
    });
  }

  return errors;
};

/**
 * Validates text content in text message nodes
 * @param nodes - Array of nodes in the flow
 * @returns Array of validation errors
 */
export const validateTextContent = (nodes: Node[]): ValidationError[] => {
  const errors: ValidationError[] = [];

  nodes.forEach(node => {
    if (node.type === NODE_TYPES.TEXT_MESSAGE) {
      const textData = node.data as TextNodeData;
      
      // Check for empty text content
      if (!textData.text || textData.text.trim().length < VALIDATION_RULES.MIN_TEXT_LENGTH) {
        errors.push({
          type: ERROR_TYPES.VALIDATION_WARNING,
          message: VALIDATION_MESSAGES.EMPTY_TEXT_CONTENT,
          nodeIds: [node.id],
        });
      }

      // Check for text that's too long
      if (textData.text && textData.text.length > VALIDATION_RULES.MAX_TEXT_LENGTH) {
        errors.push({
          type: ERROR_TYPES.VALIDATION_ERROR,
          message: VALIDATION_MESSAGES.TEXT_TOO_LONG,
          nodeIds: [node.id],
        });
      }
    }
  });

  return errors;
};

/**
 * Validates if a node has incoming connections
 * @param nodeId - ID of the node to check
 * @param edges - Array of edges in the flow
 * @returns True if the node has incoming connections
 */
export const hasIncomingConnections = (nodeId: string, edges: Edge[]): boolean => {
  return edges.some(edge => edge.target === nodeId);
};

/**
 * Validates if a node has outgoing connections
 * @param nodeId - ID of the node to check
 * @param edges - Array of edges in the flow
 * @returns True if the node has outgoing connections
 */
export const hasOutgoingConnections = (nodeId: string, edges: Edge[]): boolean => {
  return edges.some(edge => edge.source === nodeId);
};

/**
 * Gets all nodes that are not connected to any other nodes
 * @param nodes - Array of nodes in the flow
 * @param edges - Array of edges in the flow
 * @returns Array of disconnected node IDs
 */
export const getDisconnectedNodes = (nodes: Node[], edges: Edge[]): string[] => {
  return nodes
    .filter(node => {
      const hasIncoming = hasIncomingConnections(node.id, edges);
      const hasOutgoing = hasOutgoingConnections(node.id, edges);
      return !hasIncoming && !hasOutgoing;
    })
    .map(node => node.id);
};

/**
 * Validates if the flow has a clear starting point (single node with no incoming edges)
 * @param nodes - Array of nodes in the flow
 * @param edges - Array of edges in the flow
 * @returns True if there's exactly one starting node
 */
export const hasValidStartingPoint = (nodes: Node[], edges: Edge[]): boolean => {
  const startingNodes = nodes.filter(node => !hasIncomingConnections(node.id, edges));
  return startingNodes.length === 1;
};