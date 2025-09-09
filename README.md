# Chatbot Flow Builder

A visual chatbot conversation flow designer built with React and React Flow.

## Features

- Visual drag-and-drop interface for creating chatbot flows
- Text message nodes with real-time editing
- Node connection system with validation
- Extensible architecture for future node types
- TypeScript support for type safety

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

### Testing

Run the test suite:
```bash
npm test
```

### Building

Build the application for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/     # React components
├── types/         # TypeScript type definitions
├── utils/         # Utility functions and helpers
├── App.tsx        # Main application component
├── App.css        # Application styles
├── index.tsx      # Application entry point
└── index.css      # Global styles
```

## Architecture

The application follows a modular architecture with:

- **Components**: Reusable UI components
- **Types**: TypeScript interfaces and type definitions
- **Utils**: Helper functions and utilities
- **State Management**: React hooks for state management
- **Testing**: Comprehensive test coverage with Jest and React Testing Library

## Contributing

1. Follow the existing code style and patterns
2. Add tests for new functionality
3. Update documentation as needed
4. Ensure all tests pass before submitting changes