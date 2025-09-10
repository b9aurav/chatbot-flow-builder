## Extending with New Node Types

### Step 1: Define the Node Data Interface

Create a new interface for your node's data in `src/types/index.ts`:

```typescript
// Add your new node data interface
export interface YourNodeData {
  // Define the properties your node needs
  title: string;
  description?: string;
  // Add any other properties specific to your node type
}
```

### Step 2: Add Node Type Constants

Add your new node type to the constants in `src/constants/index.ts`:

```typescript
export const NODE_TYPES = {
  TEXT_MESSAGE: 'textMessage',
  YOUR_NODE_TYPE: 'yourNodeType', // Add your new node type
} as const;

export const NODE_TYPE_LABELS = {
  [NODE_TYPES.TEXT_MESSAGE]: 'Text Message',
  [NODE_TYPES.YOUR_NODE_TYPE]: 'Your Node Type', // Add the display label
} as const;

export const DEFAULT_VALUES = {
  TEXT_NODE: {
    text: 'New message',
  },
  YOUR_NODE: { // Add default values for your node
    title: 'New Node',
    description: '',
  },
} as const;
```

### Step 3: Create the Node Component

Create a new component file `src/components/YourNode/YourNode.tsx`:

```typescript
import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { YourNodeData } from '../../types';
import './YourNode.css';

const YourNode: React.FC<NodeProps<YourNodeData>> = ({
  data,
  selected,
  id
}) => {
  return (
    <div 
      className={`your-node ${selected ? 'selected' : ''}`}
      data-testid={`your-node-${id}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        id="target"
        className="your-node-handle your-node-handle-target"
      />
      
      <div className="your-node-header">
        <div className="your-node-icon">
          {/* Add your custom icon here */}
          <span>🔧</span>
        </div>
        <span className="your-node-title">{data?.title || 'Your Node'}</span>
      </div>
      
      <div className="your-node-content">
        <div className="your-node-description">
          {data?.description || 'Enter description...'}
        </div>
      </div>
      
      <Handle
        type="source"
        position={Position.Right}
        id="source"
        className="your-node-handle your-node-handle-source"
      />
    </div>
  );
};

export default YourNode;
```

### Step 4: Create Node Styles

Create a CSS file `src/components/YourNode/YourNode.css` and add styles here.

### Step 5: Register the Node Type

Add your node to the registration in `src/utils/nodeTypeSetup.ts`:

```typescript
import YourNode from '../components/YourNode/YourNode';

export function initializeNodeTypes(): void {
  if (initialized) return;
  
  // Register Text Message node type
  nodeTypeRegistry.register({
    type: NODE_TYPES.TEXT_MESSAGE,
    component: TextNode,
    label: 'Text Message',
    defaultData: DEFAULT_VALUES.TEXT_NODE,
  });

  // Register your new node type
  nodeTypeRegistry.register({
    type: NODE_TYPES.YOUR_NODE_TYPE,
    component: YourNode,
    label: 'Your Node Label',
    defaultData: DEFAULT_VALUES.YOUR_NODE,
  });
  
  initialized = true;
}
```

### Step 6: Export the Component

Add your component to `src/components/index.ts`:

```typescript
export { default as YourNode } from './YourNode/YourNode';
```

### Step 7: Update Settings Panel (Optional)

If your node needs custom settings, update `src/components/SettingsPanel/SettingsPanel.tsx` to handle your node type:

```typescript
// Add handling for your node type in the SettingsPanel component
// You can add custom form fields based on the node type
```

### Step 8: Add Validation (Optional)

If your node needs custom validation, update `src/utils/validation.ts`:

```typescript
export const validateYourNode = (nodes: Node[]): ValidationError[] => {
  const errors: ValidationError[] = [];
  
  nodes.forEach(node => {
    if (node.type === NODE_TYPES.YOUR_NODE_TYPE) {
      const yourData = node.data as YourNodeData;
      
      // Add your validation logic here
      if (!yourData.title || yourData.title.trim().length === 0) {
        errors.push({
          type: ERROR_TYPES.VALIDATION_WARNING,
          message: 'Your node should have a title.',
          nodeIds: [node.id],
        });
      }
    }
  });

  return errors;
};

// Update the main validateFlow function to include your validation
export const validateFlow = (nodes: Node[], edges: Edge[]): ValidationResult => {
  const errors: ValidationError[] = [];

  // Existing validations...
  const emptyTargetErrors = validateEmptyTargetHandles(nodes, edges);
  errors.push(...emptyTargetErrors);

  const textContentErrors = validateTextContent(nodes);
  errors.push(...textContentErrors);

  // Add your node validation
  const yourNodeErrors = validateYourNode(nodes);
  errors.push(...yourNodeErrors);

  const hasBlockingErrors = errors.some(error => error.type === ERROR_TYPES.VALIDATION_ERROR);

  return {
    isValid: !hasBlockingErrors,
    errors: errors,
  };
};
```

### Step 9: Write Tests

Create test files for your new node:

- `src/components/YourNode/YourNode.test.tsx`
- Add test cases for validation if you added custom validation
