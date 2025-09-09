/**
 * Node Type Registry for managing extensible node types
 * This class provides a centralized way to register and manage different node types
 */

import { Node } from 'reactflow';
import { NodeTypeConfig, Position, INodeTypeRegistry } from '../types';

/**
 * Registry class for managing node types in an extensible way
 */
export class NodeTypeRegistry implements INodeTypeRegistry {
    private nodeTypes: Map<string, NodeTypeConfig> = new Map();
    private listeners: Set<() => void> = new Set();
    private static instance: NodeTypeRegistry;

    /**
     * Singleton pattern to ensure single registry instance
     */
    public static getInstance(): NodeTypeRegistry {
        if (!NodeTypeRegistry.instance) {
            NodeTypeRegistry.instance = new NodeTypeRegistry();
        }
        return NodeTypeRegistry.instance;
    }

    /**
     * Register a new node type configuration
     * @param config - Node type configuration to register
     */
    public register(config: NodeTypeConfig): void {
        if (!config.type || !config.component || !config.label) {
            throw new Error('Node type configuration must include type, component, and label');
        }

        if (this.nodeTypes.has(config.type)) {
            console.warn(`Node type '${config.type}' is already registered. Overwriting existing configuration.`);
        }

        this.nodeTypes.set(config.type, config);
        this.notifyListeners();
    }

    /**
     * Get all registered node type configurations
     * @returns Array of all registered node type configurations
     */
    public getNodeTypes(): NodeTypeConfig[] {
        return Array.from(this.nodeTypes.values());
    }

    /**
     * Get a specific node type configuration by type
     * @param type - The node type to retrieve
     * @returns Node type configuration or undefined if not found
     */
    public getNodeType(type: string): NodeTypeConfig | undefined {
        return this.nodeTypes.get(type);
    }

    /**
     * Create a new node instance of the specified type
     * @param type - The type of node to create
     * @param position - The position where the node should be placed
     * @returns New node instance with generated ID and default data
     */
    public createNode(type: string, position: Position): Node {
        const nodeConfig = this.nodeTypes.get(type);

        if (!nodeConfig) {
            throw new Error(`Node type '${type}' is not registered`);
        }

        const nodeId = this.generateNodeId(type);

        return {
            id: nodeId,
            type: type,
            position: position,
            data: { ...nodeConfig.defaultData },
        };
    }

    /**
     * Generate a unique node ID
     * @param type - The node type for ID generation
     * @returns Unique node ID string
     */
    private generateNodeId(type: string): string {
        const timestamp = Date.now();
        const random = Math.random().toString(36).substring(2, 11);
        return `${type}_${timestamp}_${random}`;
    }

    /**
     * Check if a node type is registered
     * @param type - The node type to check
     * @returns True if the node type is registered
     */
    public isRegistered(type: string): boolean {
        return this.nodeTypes.has(type);
    }

    /**
     * Unregister a node type
     * @param type - The node type to unregister
     * @returns True if the node type was successfully unregistered
     */
    public unregister(type: string): boolean {
        return this.nodeTypes.delete(type);
    }

    /**
     * Clear all registered node types
     */
    public clear(): void {
        this.nodeTypes.clear();
    }

    /**
     * Get the count of registered node types
     * @returns Number of registered node types
     */
    public getCount(): number {
        return this.nodeTypes.size;
    }

    /**
     * Add a listener for registry changes
     * @param listener - Function to call when registry changes
     * @returns Function to remove the listener
     */
    public addListener(listener: () => void): () => void {
        this.listeners.add(listener);
        return () => {
            this.listeners.delete(listener);
        };
    }

    /**
     * Notify all listeners of registry changes
     */
    private notifyListeners(): void {
        this.listeners.forEach(listener => listener());
    }
}

/**
 * Default registry instance for application use
 */
export const nodeTypeRegistry = NodeTypeRegistry.getInstance();