import { render, screen, fireEvent, act } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.matchMedia = window.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {} }));
  HTMLCanvasElement.prototype.getContext = () => null;
});

afterEach(() => {
  window.location.hash = '';
});

test('renders the intro, boots, and enters the editor', async () => {
  jest.useFakeTimers();
  render(<App />);
  expect(screen.getByLabelText('Adeboye Bello')).toBeInTheDocument();
  await act(async () => {
    fireEvent.click(screen.getByText(/enter the editor/));
  });
  expect(screen.getByLabelText('Loading the editor')).toBeInTheDocument();
  await act(async () => {
    fireEvent.keyDown(window, { key: 'Enter' });
    jest.advanceTimersByTime(500);
  });
  expect(window.location.hash).toBe('#/README.md');
  expect(screen.getAllByText('whoami').length).toBeGreaterThan(0);
  jest.useRealTimers();
});

test('opens a project buffer from the hash', async () => {
  window.location.hash = '#/projects/ura.md';
  render(<App />);
  expect(screen.getAllByText(/URA — Secure Nigerian Marketplace/).length).toBeGreaterThan(0);
});
