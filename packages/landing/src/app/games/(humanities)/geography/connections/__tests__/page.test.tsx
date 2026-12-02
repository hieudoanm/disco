import { render, screen } from '@testing-library/react';
import ConnectionsPage from '../page';
import { vi } from 'vitest';

vi.mock('@/games/humanities/geography/nyt-connections', () => ({
  Connections: () => <div data-testid="connections-mock" />,
}));

describe('ConnectionsPage', () => {
  it('renders the connections game', () => {
    render(<ConnectionsPage />);
    expect(screen.getByTestId('connections-mock')).toBeInTheDocument();
  });
});
