import { act, renderHook } from '@testing-library/react';
import { whiteKeys } from '../constants';
import { useSequence } from '../useSequence';
import { vi } from 'vitest';

describe('useSequence', () => {
  it('walks through the practice scale highlighting each key', async () => {
    vi.useFakeTimers();
    const playTone = vi.fn();
    const { result } = renderHook(() => useSequence(playTone));
    expect(result.current.isPracticing).toBe(false);

    let done = false;
    act(() => {
      result.current.playPractice().then(() => {
        done = true;
      });
    });
    expect(result.current.isPracticing).toBe(true);

    for (const { id } of whiteKeys) {
      await act(async () => {
        await vi.advanceTimersByTimeAsync(800);
      });
      expect(playTone).toHaveBeenCalledWith(id);
    }
    await act(async () => {
      await vi.runAllTimersAsync();
    });
    expect(done).toBe(true);
    expect(result.current.highlightedKey).toBeNull();
    expect(result.current.isPracticing).toBe(false);
    vi.useRealTimers();
  });

  it('ignores overlapping sequences', async () => {
    vi.useFakeTimers();
    const playTone = vi.fn();
    const { result } = renderHook(() => useSequence(playTone));

    act(() => {
      result.current.playPractice();
    });
    act(() => {
      result.current.playTwinkle();
    });

    await act(async () => {
      await vi.runAllTimersAsync();
    });
    expect(result.current.isPracticing).toBe(false);
    vi.useRealTimers();
  });
});
