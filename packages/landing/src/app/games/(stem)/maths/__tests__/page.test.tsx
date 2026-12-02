import { render, screen } from '@testing-library/react';
import MathsPage from '@/app/games/(stem)/maths/page';

describe('MathsPage', () => {
  it('renders a hub with a link to each maths game', () => {
    render(<MathsPage />);
    expect(
      screen.getByRole('heading', { name: 'Maths games' })
    ).toBeInTheDocument();
    expect(screen.getByTestId('maths-attractors')).toHaveAttribute(
      'href',
      '/games/maths/attractors'
    );
    expect(screen.getByTestId('maths-cyclic')).toHaveAttribute(
      'href',
      '/games/maths/cyclic'
    );
    expect(screen.getByTestId('maths-fibonacci-sequence')).toHaveAttribute(
      'href',
      '/games/maths/fibonacci-sequence'
    );
    expect(screen.getByTestId('maths-prime-numbers')).toHaveAttribute(
      'href',
      '/games/maths/prime-numbers'
    );
    expect(screen.getByTestId('maths-kaprekar-constant')).toHaveAttribute(
      'href',
      '/games/maths/kaprekar-constant'
    );
    expect(screen.getByTestId('maths-probability')).toHaveAttribute(
      'href',
      '/games/maths/probability'
    );
  });
});
