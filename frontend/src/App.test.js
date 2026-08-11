import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the landing page wordmark', () => {
  render(<App />);
  const wordmark = screen.getAllByText(/MeetSphere/i)[0];
  expect(wordmark).toBeInTheDocument();
});
