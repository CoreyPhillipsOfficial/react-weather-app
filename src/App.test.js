import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the city search field', () => {
  render(<App />);
  expect(screen.getByPlaceholderText(/search a city/i)).toBeInTheDocument();
});
