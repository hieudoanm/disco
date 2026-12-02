import { fireEvent, render, screen } from '@testing-library/react';
import { OverUnderSeven } from '../index';
import { playRound } from '../utils';
import { vi, type Mock } from 'vitest';

vi.mock('../utils', async () => {
  const actual = await vi.importActual<typeof import('../utils')>('../utils');
  return { ...actual, playRound: vi.fn(actual.playRound) };
});

const { playRound: mockedPlay } = (await vi.importMock<
  typeof import('../utils')
>('../utils')) as {
  playRound: Mock;
};

describe('OverUnderSeven', () => {
  it('renders bet options and a disabled roll button', () => {
    render(<OverUnderSeven />);
    expect(screen.getByTestId('dice-credits')).toHaveTextContent('200');
    expect(screen.getByTestId('dice-roll')).toBeDisabled();
    expect(screen.getByText(/Bet on under 7/)).toBeInTheDocument();
  });

  it('rolls dice and shows the total', () => {
    mockedPlay.mockReturnValueOnce({ dice: [3, 4], won: 50, result: 'win' });
    render(<OverUnderSeven />);
    fireEvent.click(screen.getByTestId('dice-bet-seven'));
    fireEvent.click(screen.getByTestId('dice-roll'));
    expect(screen.getByTestId('dice-total')).toHaveTextContent('7');
    expect(screen.getByTestId('dice-message')).toHaveTextContent('You win');
    fireEvent.click(screen.getByTestId('dice-next'));
    expect(screen.getByTestId('dice-roll')).toBeInTheDocument();
  });
});
