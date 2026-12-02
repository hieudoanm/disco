import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';

describe('HomePage', () => {
  it('renders the hero and calls to action', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Every subject is a game.',
      })
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: 'Browse the games' })[0]
    ).toHaveAttribute('href', '/games');
    expect(
      screen.getByRole('link', { name: 'Open the games hub' })
    ).toHaveAttribute('href', '/games');
  });

  it('renders features, steps and the open-source card', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', { name: 'What it does' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'How it works' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Open source, hackable' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Start learning in seconds.' })
    ).toBeInTheDocument();
  });
});
