import { act, renderHook } from '@testing-library/react';
import { INITIAL_CREDITS, STAKE } from '../types';
import { MIN_DECK } from '../utils';
import { useWar } from '../useWar';

describe('useWar', () => {
  it('starts with a full deck and initial credits', () => {
    const { result } = renderHook(() => useWar());
    expect(result.current.deckLeft).toBe(52);
    expect(result.current.credits).toBe(INITIAL_CREDITS);
    expect(result.current.round).toBeNull();
  });

  it('flips cards and settles the stake', () => {
    const { result } = renderHook(() => useWar());
    act(() => result.current.play());
    expect(result.current.round).not.toBeNull();
    expect(result.current.credits).toBe(
      result.current.round!.result === 'player'
        ? INITIAL_CREDITS - STAKE + STAKE * result.current.round!.multiplier
        : INITIAL_CREDITS - STAKE
    );
  });

  it('tracks the win streak', () => {
    const { result } = renderHook(() => useWar());
    act(() => result.current.play());
    const won = result.current.round!.result === 'player';
    expect(result.current.streak).toBe(won ? 1 : 0);
  });

  it('reshuffles once the deck runs low', () => {
    const { result } = renderHook(() => useWar());
    let sawLowDeck = false;
    let refilled = false;
    for (let index = 0; index < 200 && !refilled; index += 1) {
      act(() => result.current.play());
      if (result.current.deckLeft < MIN_DECK) sawLowDeck = true;
      else if (sawLowDeck) refilled = true;
    }
    // deck dropped below MIN_DECK and was refilled — still playable
    expect(sawLowDeck).toBe(true);
    expect(refilled).toBe(true);
    expect(result.current.credits).toBeGreaterThanOrEqual(0);
  });
});
