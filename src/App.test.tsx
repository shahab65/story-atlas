import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';

describe('App', () => {
  it('shows the stories in English by default', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Stories from the past');
    expect(screen.getByText('The square at noon')).toBeInTheDocument();
  });

  it('switches the stories to the chosen language', async () => {
    render(<App />);
    await userEvent.selectOptions(screen.getByRole('combobox'), 'de');
    expect(screen.getByText('Der Platz am Mittag')).toBeInTheDocument();
  });
});
