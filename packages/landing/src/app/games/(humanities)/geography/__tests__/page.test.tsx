import { render, screen } from '@testing-library/react';
import GeographyPage from '../page';

describe('GeographyPage', () => {
  it('renders a hub linking to all geography games', () => {
    render(<GeographyPage />);
    expect(
      screen.getByRole('heading', { name: 'Geography games' })
    ).toBeInTheDocument();

    const games = [
      ['guess', 'Guess the Country', '/games/geography/guess'],
      ['higher-or-lower', 'Higher or Lower', '/games/geography/higher-or-lower'],
      ['wordle', 'Country Wordle', '/games/geography/wordle'],
      ['connections', 'Country Connections', '/games/geography/connections'],
      ['sort-continents', 'Sort by Continent', '/games/geography/sort-continents'],
    ] as const;

    for (const [testId, label, href] of games) {
      const card = screen.getByTestId(`geography-${testId}`);
      expect(card).toHaveTextContent(label);
      expect(card.getAttribute('href')).toContain(href);
    }
  });
});
