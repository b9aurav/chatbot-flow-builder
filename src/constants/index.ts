/**
 * Constants for the Chatbot Flow Builder application
 * This file contains all constant values used throughout the app
 */

/**
 * Node type constants
 */
export const NODE_TYPES = {
  TEXT_MESSAGE: 'textMessage',
} as const;

/**
 * Node type labels for UI display
 */
export const NODE_TYPE_LABELS = {
  [NODE_TYPES.TEXT_MESSAGE]: 'Text Message',
} as const;

/**
 * Default node dimensions
 */
export const NODE_DIMENSIONS = {
  WIDTH: 200,
  HEIGHT: 80,
  MIN_WIDTH: 150,
  MIN_HEIGHT: 60,
} as const;

/**
 * Handle configuration constants
 */
export const HANDLE_CONFIG = {
  SOURCE: {
    TYPE: 'source',
    POSITION: 'right',
    MAX_CONNECTIONS: 1,
  },
  TARGET: {
    TYPE: 'target',
    POSITION: 'left',
    MAX_CONNECTIONS: -1, // unlimited
  },
} as const;

/**
 * Validation rule constants
 */
export const VALIDATION_RULES = {
  MIN_NODES_FOR_MULTIPLE_EMPTY_TARGETS: 2,
  MAX_EMPTY_TARGET_NODES_ALLOWED: 1,
  MIN_TEXT_LENGTH: 1,
  MAX_TEXT_LENGTH: 1000,
} as const;

/**
 * Validation error messages
 */
export const VALIDATION_MESSAGES = {
  MULTIPLE_EMPTY_TARGETS: 'Multiple nodes have no incoming connections. Only one node should be without incoming edges.',
  EMPTY_TEXT_CONTENT: 'Text nodes cannot have empty content.',
  TEXT_TOO_LONG: `Text content exceeds maximum length of ${VALIDATION_RULES.MAX_TEXT_LENGTH} characters.`,
  DISCONNECTED_NODES: 'Some nodes are not connected to the flow.',
} as const;

/**
 * Default values for new nodes
 */
export const DEFAULT_VALUES = {
  TEXT_NODE: {
    text: 'New message',
    label: 'Text Message',
  },
  POSITION_OFFSET: {
    x: 50,
    y: 50,
  },
} as const;

/**
 * UI constants
 */
export const UI_CONSTANTS = {
  SIDEBAR_WIDTH: 300,
  PANEL_PADDING: 16,
  NODE_SPACING: 20,
  DRAG_THRESHOLD: 5,
} as const;

/**
 * Error types for validation
 */
export const ERROR_TYPES = {
  VALIDATION_ERROR: 'error',
  VALIDATION_WARNING: 'warning',
} as const;