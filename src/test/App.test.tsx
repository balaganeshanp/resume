import { render, screen } from '@testing-library/react';
import { App } from '@/App';

describe('App scaffold', () => {
  it('renders developer name heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /balaganeshan p/i })).toBeInTheDocument();
  });
});
