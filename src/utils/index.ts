/**
 * Utility functions for the Chatbot Flow Builder application
 * This file contains helper functions and utilities used throughout the app
 */

// Export the NodeTypeRegistry
export { NodeTypeRegistry, nodeTypeRegistry } from './NodeTypeRegistry';

// Export node type setup utilities
export * from './nodeTypeSetup';

// Export validation utilities
export * from './validation';

/**
 * Generates a unique identifier for nodes and edges
 * @returns A unique string identifier
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
};

/**
 * Validates if a string is not empty or whitespace only
 * @param text - The text to validate
 * @returns True if text is valid, false otherwise
 */
export const isValidText = (text: string): boolean => {
  return text.trim().length > 0;
};

/**
 * Creates a default position for new nodes
 * @param offset - Optional offset for positioning
 * @returns Position object with x and y coordinates
 */
export const getDefaultPosition = (offset: number = 0) => ({
  x: 100 + offset * 20,
  y: 100 + offset * 20,
});