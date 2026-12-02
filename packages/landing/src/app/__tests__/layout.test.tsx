import { render, screen } from '@testing-library/react';

vi.mock('@/styles/globals.css', () => ({}));
vi.mock('@/providers/NativeProvider', () => ({
  NativeProvider: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));
vi.mock('@/providers/QueryProvider', () => ({
  QueryProvider: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));
vi.mock('@/providers/SWProvider', () => ({
  SWProvider: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

import RootLayout, { metadata, viewport } from '../layout';
import { vi } from 'vitest';

describe('RootLayout', () => {
  it('renders children', () => {
    render(
      <RootLayout>
        <div>child</div>
      </RootLayout>
    );
    expect(screen.getByText('child')).toBeInTheDocument();
  });

  it('sets html data-theme', () => {
    render(
      <RootLayout>
        <div />
      </RootLayout>
    );
    expect(document.documentElement).toHaveAttribute(
      'data-theme',
      'disco-light'
    );
  });
});

describe('metadata', () => {
  it('has correct title', () => {
    expect(metadata.title).toBe('Disco');
  });

  it('has manifest', () => {
    expect(metadata.manifest).toBe('/manifest.json');
  });

  it('has appleWebApp config', () => {
    const app = metadata.appleWebApp as { capable: boolean; title: string };
    expect(app.capable).toBe(true);
    expect(app.title).toBe('Disco');
  });
});

describe('viewport', () => {
  it('has correct width', () => {
    expect(viewport.width).toBe('device-width');
  });
});
