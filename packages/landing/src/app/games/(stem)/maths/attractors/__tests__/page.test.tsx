import { cleanup, render, screen } from '@testing-library/react';

import { mockThree } from '@/games/stem/maths/attractors/three.mock';
import AttractorsPage from '../page';
import { vi } from 'vitest';

vi.mock('three', () => mockThree);
vi.mock('three/addons/controls/OrbitControls.js', () => ({
  OrbitControls: class MockOrbitControls {
    enableDamping = false;
    dampingFactor = 0;
    autoRotate = false;
    autoRotateSpeed = 0;
    update = vi.fn();
  },
}));

describe('AttractorsPage', () => {
  beforeEach(() => {
    window.requestAnimationFrame = vi.fn(() => 1) as never;
    window.cancelAnimationFrame = vi.fn() as never;
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders the attractor page', () => {
    render(<AttractorsPage />);
    expect(
      screen.getByRole('combobox', { name: 'Attractor' })
    ).toBeInTheDocument();
  });
});
