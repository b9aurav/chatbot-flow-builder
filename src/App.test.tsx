import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

/**
 * Basic test suite for the App component
 */
describe('App Component', () => {
  test('renders chatbot flow builder title', () => {
    render(<App />);
    const titleElement = screen.getByText(/chatbot flow builder/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders description text', () => {
    render(<App />);
    const descriptionElement = screen.getByText(/visual chatbot conversation flow designer/i);
    expect(descriptionElement).toBeInTheDocument();
  });
});