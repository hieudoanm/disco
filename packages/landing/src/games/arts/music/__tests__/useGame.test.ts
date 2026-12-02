import { act, renderHook } from '@testing-library/react';
import { useGame } from '../useGame';
import { vi, type Mock } from 'vitest';

const playTone = vi.fn();

describe('useGame', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.removeItem('music-high-score');
    vi.spyOn(Math, 'random').mockReturnValue(0);
  });
  afterEach(() => {
    (Math.random as Mock).mockRestore();
  });

  it('restores a saved high score on mount', () => {
    localStorage.setItem('music-high-score', '42');
    const { result } = renderHook(() => useGame(playTone));
    expect(result.current.highScore).toBe(42);
  });

  it('starts a game and plays the first note', () => {
    const { result } = renderHook(() => useGame(playTone));
    act(() => {
      result.current.startGame();
    });
    expect(result.current.started).toBe(true);
    expect(result.current.score).toBe(0);
    expect(result.current.target).toBe('c');
    expect(playTone).toHaveBeenCalledWith('c');
  });

  it('advances to a new round after a correct guess', async () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useGame(playTone));
    act(() => {
      result.current.startGame();
    });

    act(() => {
      result.current.handleGuess('c');
    });
    expect(result.current.feedback).toEqual({ correctId: 'c' });
    expect(result.current.score).toBe(1);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(700);
    });
    expect(result.current.feedback).toBeNull();
    expect(playTone).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
  });

  it('levels up every ten correct answers', () => {
    const { result } = renderHook(() => useGame(playTone));
    act(() => {
      result.current.startGame();
    });
    for (let i = 0; i < 10; i++) {
      act(() => {
        result.current.handleGuess('c');
      });
    }
    expect(result.current.level).toBe(2);
  });

  it('ends the game and saves the high score after a wrong guess', async () => {
    vi.useFakeTimers();
    localStorage.setItem('music-high-score', '1');
    const { result } = renderHook(() => useGame(playTone));
    act(() => {
      result.current.startGame();
    });
    for (let i = 0; i < 3; i++) {
      act(() => {
        result.current.handleGuess('c');
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(700);
      });
    }
    expect(result.current.score).toBe(3);

    act(() => {
      result.current.handleGuess('d');
    });
    expect(result.current.feedback).toEqual({
      correctId: 'c',
      wrongId: 'd',
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(900);
    });
    expect(result.current.started).toBe(false);
    expect(result.current.target).toBeNull();
    expect(result.current.highScore).toBe(3);
    expect(localStorage.getItem('music-high-score')).toBe('3');
    vi.useRealTimers();
  });

  it('ignores guesses before starting', () => {
    const { result } = renderHook(() => useGame(playTone));
    act(() => {
      result.current.handleGuess('c');
    });
    expect(result.current.score).toBe(0);
  });
});
