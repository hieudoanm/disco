import { act, fireEvent, render, screen } from '@testing-library/react';
import { Music } from '../index';
import { vi, type Mock } from 'vitest';

vi.mock('../useAudio', () => ({
  useAudio: () => {
    let ripple = false;
    return {
      audioRef: { current: null },
      get ripple() {
        return ripple;
      },
      playTone: () => {
        ripple = true;
      },
    };
  },
}));

vi.mock('../useGame', async () => {
  const actual =
    await vi.importActual<typeof import('../useGame')>('../useGame');
  return actual;
});

describe('Music', () => {
  beforeEach(() => {
    localStorage.removeItem('music-high-score');
    vi.spyOn(Math, 'random').mockReturnValue(0);
  });
  afterEach(() => {
    (Math.random as Mock).mockRestore();
  });

  it('renders level, score and piano keys before starting', () => {
    render(<Music />);
    expect(screen.getByText('Level 1')).toBeInTheDocument();
    expect(screen.getByText('Score: 0')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Start/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'C' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'C#' })).toBeInTheDocument();
  });

  it('plays a tone from an idle key press without starting the game', () => {
    render(<Music />);
    fireEvent.click(screen.getByRole('button', { name: 'E' }));
    expect(screen.getByRole('button', { name: /Start/i })).toBeInTheDocument();
  });

  it('starts the game and accepts guesses on the keyboard', () => {
    render(<Music />);
    fireEvent.click(screen.getByRole('button', { name: /Start/i }));
    expect(screen.getByText('Guess the note!')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'C' }));
    expect(screen.getByText('Score: 1')).toBeInTheDocument();
  });

  it('runs practice and twinkle sequences with fake timers', async () => {
    vi.useFakeTimers();
    render(<Music />);
    fireEvent.click(screen.getByRole('button', { name: /Practice/i }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(800);
    });
    expect(screen.getByRole('button', { name: /Twinkle/i })).toBeDisabled();
    await act(async () => {
      await vi.runAllTimersAsync();
    });
    expect(screen.getByRole('button', { name: /Twinkle/i })).not.toBeDisabled();
    vi.useRealTimers();
  });
});
