import { act, renderHook, waitFor } from '@testing-library/react';
import { useUpdater } from '../useUpdater';
import { vi } from 'vitest';

const check = vi.fn();
const downloadAndInstall = vi.fn();
const ask = vi.fn();
const message = vi.fn();

vi.mock('@tauri-apps/plugin-updater', () => ({
  check: (...args: unknown[]) => check(...args),
}));

vi.mock('@tauri-apps/plugin-dialog', () => ({
  ask: (...args: unknown[]) => ask(...args),
  message: (...args: unknown[]) => message(...args),
}));

describe('useUpdater', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    downloadAndInstall.mockResolvedValue(undefined);
    delete (window as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__;
  });

  const withTauri = (): void => {
    (window as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__ = {};
  };

  it('does nothing outside Tauri', async () => {
    renderHook(() => useUpdater());
    await act(async () => {
      await Promise.resolve();
    });
    expect(check).not.toHaveBeenCalled();
  });

  it('installs an update when the user accepts', async () => {
    withTauri();
    check.mockResolvedValue({ version: '1.2.3', downloadAndInstall });
    ask.mockResolvedValue(true);

    renderHook(() => useUpdater());

    await waitFor(
      () => {
        expect(downloadAndInstall).toHaveBeenCalled();
      },
      { timeout: 5000 }
    );
    await waitFor(() => {
      expect(message).toHaveBeenCalled();
    });
  });

  it('skips install when the user declines', async () => {
    withTauri();
    check.mockResolvedValue({ version: '1.2.3' });
    ask.mockResolvedValue(false);

    renderHook(() => useUpdater());

    await waitFor(
      () => {
        expect(ask).toHaveBeenCalled();
      },
      { timeout: 5000 }
    );
    expect(downloadAndInstall).not.toHaveBeenCalled();
  });

  it('does nothing when no update is available', async () => {
    withTauri();
    check.mockResolvedValue(null);

    renderHook(() => useUpdater());

    await waitFor(
      () => {
        expect(check).toHaveBeenCalled();
      },
      { timeout: 5000 }
    );
    expect(ask).not.toHaveBeenCalled();
  });
});
