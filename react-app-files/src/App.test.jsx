import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  // Keep d3.csv from fetching the data file in jsdom
  vi.stubGlobal('fetch', () => new Promise(() => {}));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('renders the R&M DataViz page', () => {
  render(<App />);
  expect(screen.getAllByText(/R&M DataViz/i).length).toBeGreaterThan(0);
});
