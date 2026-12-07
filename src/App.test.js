import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the starter status message', () => {
  render(<App />);
  expect(screen.getByText('Working').textContent).toBe('Working');
});
