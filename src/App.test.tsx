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

  test('renders flow canvas container', () => {
    render(<App />);
    const flowContainer = document.querySelector('.flow-container');
    expect(flowContainer).toBeInTheDocument();
  });
});