import { render, screen } from '@testing-library/react';
import WordlePage from '../page';
import { vi } from 'vitest';

vi.mock('@/games/humanities/geography/nyt-wordle', () => ({
  Wordle: () => <div data-testid="wordle-mock" />,
}));

describe('WordlePage', () => {
  it('renders the wordle game', () => {
    render(<WordlePage />);
    expect(screen.getByTestId('wordle-mock')).toBeInTheDocument();
  });
});
