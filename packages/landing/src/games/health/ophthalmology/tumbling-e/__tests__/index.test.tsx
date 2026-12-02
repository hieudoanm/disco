import { fireEvent, render, screen } from '@testing-library/react';
import { TumblingEChart } from '../index';
import { vi } from 'vitest';

vi.mock('../utils', () => ({
  generateChart: vi.fn().mockReturnValue([
    { size: 'text-[9rem]', count: 1, label: '20/200', directions: ['up'] },
    {
      size: 'text-[6rem]',
      count: 2,
      label: '20/100',
      directions: ['right', 'down'],
    },
    {
      size: 'text-[4.5rem]',
      count: 3,
      label: '20/70',
      directions: ['left', 'up', 'down'],
    },
  ]),
}));

describe('TumblingEChart', () => {
  it('should render the chart component', () => {
    render(<TumblingEChart />);
    expect(screen.getByText(/Tumbling E Visual Acuity/)).toBeInTheDocument();
  });

  it('should display the current line label', () => {
    render(<TumblingEChart />);
    expect(screen.getByText('20/200')).toBeInTheDocument();
  });

  it('should display E character', () => {
    render(<TumblingEChart />);
    const es = screen.getAllByText('E');
    expect(es.length).toBeGreaterThanOrEqual(1);
  });

  it('should navigate to next line', () => {
    render(<TumblingEChart />);
    fireEvent.click(screen.getByText('Next'));
    expect(screen.getByText('20/100')).toBeInTheDocument();
  });

  it('should navigate to previous line', () => {
    render(<TumblingEChart />);
    fireEvent.click(screen.getByText('Next'));
    fireEvent.click(screen.getByText('Next'));
    fireEvent.click(screen.getByText('Next'));
    fireEvent.click(screen.getByText('Prev'));
    expect(screen.getByText('20/100')).toBeInTheDocument();
  });

  it('should toggle reveal', () => {
    render(<TumblingEChart />);
    const btn = screen.getByText('Reveal Answer');
    fireEvent.click(btn);
    expect(screen.getByText('Hide Answer')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Hide Answer'));
    expect(screen.getByText('Reveal Answer')).toBeInTheDocument();
  });

  it('should show rotation direction when revealed', () => {
    render(<TumblingEChart />);
    fireEvent.click(screen.getByText('Reveal Answer'));
    expect(screen.getByText('↑')).toBeInTheDocument();
  });

  it('should score direction correctly on single-E line', () => {
    render(<TumblingEChart />);
    const upBtn = screen.getByText('↑');
    fireEvent.click(upBtn);
    expect(screen.getByText('✓')).toBeInTheDocument();
  });

  it('should navigate with ArrowDown key when not revealed', () => {
    render(<TumblingEChart />);
    fireEvent.keyDown(window, { key: 'ArrowDown' });
    expect(screen.getByText('20/100')).toBeInTheDocument();
  });

  it('should answer with ArrowUp key for single-E line', () => {
    render(<TumblingEChart />);
    fireEvent.keyDown(window, { key: 'ArrowUp' });
    expect(screen.getByText('✓')).toBeInTheDocument();
  });

  it('should not go below first line', () => {
    render(<TumblingEChart />);
    const prevBtn = screen.getByText('Prev');
    expect(prevBtn).toBeDisabled();
  });

  it('should not go beyond last line', () => {
    render(<TumblingEChart />);
    fireEvent.click(screen.getByText('Next'));
    fireEvent.click(screen.getByText('Next'));
    fireEvent.click(screen.getByText('Next'));
    expect(screen.getByText('Next')).toBeDisabled();
  });

  it('should reset scores', () => {
    render(<TumblingEChart />);
    fireEvent.click(screen.getByText('↑'));
    fireEvent.click(screen.getByText('Reset'));
    expect(screen.queryByText(/correct/)).not.toBeInTheDocument();
  });

  it('should answer with left direction button on single-E line', () => {
    render(<TumblingEChart />);
    fireEvent.click(screen.getByText('←'));
    expect(screen.getByText('✗')).toBeInTheDocument();
  });

  it('should answer with ArrowRight key for single-E line', () => {
    render(<TumblingEChart />);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByText('✗')).toBeInTheDocument();
  });

  it('should answer with ArrowLeft key for single-E line', () => {
    render(<TumblingEChart />);
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(screen.getByText('✗')).toBeInTheDocument();
  });

  it('should answer with right direction button', () => {
    render(<TumblingEChart />);
    fireEvent.click(screen.getByText('→'));
    expect(screen.getByText('✗')).toBeInTheDocument();
  });

  it('should answer with down direction button', () => {
    render(<TumblingEChart />);
    fireEvent.click(screen.getByText('↓'));
    expect(screen.getByText('✗')).toBeInTheDocument();
  });

  it('should not navigate on ArrowDown when revealed', () => {
    render(<TumblingEChart />);
    fireEvent.click(screen.getByText('Reveal Answer'));
    fireEvent.keyDown(window, { key: 'ArrowDown' });
    expect(screen.getByText('20/200')).toBeInTheDocument();
  });

  it('should navigate with ArrowDown key on multi-E line', () => {
    render(<TumblingEChart />);
    fireEvent.keyDown(window, { key: 'ArrowDown' });
    expect(screen.getByText('20/100')).toBeInTheDocument();
  });
});
