import { act, renderHook } from '@testing-library/react';
import { useTheme } from '../useTheme';

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = '';
  });

  it('defaults to the dark theme', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('disco-dark');
  });

  it('applies theme to document and toggles to light', () => {
    const { result } = renderHook(() => useTheme());

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe('disco-light');
    expect(document.documentElement.dataset.theme).toBe('disco-light');
    expect(localStorage.getItem('disco:theme')).toBe('disco-light');
  });

  it('toggles back to dark', () => {
    const { result } = renderHook(() => useTheme());
    act(() => {
      result.current.toggleTheme();
    });
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).toBe('disco-dark');
    expect(localStorage.getItem('disco:theme')).toBe('disco-dark');
  });

  it('restores stored theme on mount', async () => {
    localStorage.setItem('disco:theme', 'disco-light');
    const { result } = renderHook(() => useTheme());
    await act(async () => {
      await Promise.resolve();
    });
    expect(result.current.theme).toBe('disco-light');
    expect(document.documentElement.dataset.theme).toBe('disco-light');
  });
});
