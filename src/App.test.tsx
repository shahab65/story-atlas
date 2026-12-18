import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';

function setBrowserLanguages(languages: string[]) {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages);
}

function heading() {
  return screen.getByRole('heading', { level: 1 });
}

/** The language assistive tech uses for an element: its nearest `lang`, up to `<html>`. */
function spokenLang(el: Element) {
  return el.closest('[lang]')?.getAttribute('lang');
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.lang = 'en'; // as served by index.html
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App', () => {
  it('shows the stories in English by default', () => {
    render(<App />);
    expect(heading()).toHaveTextContent('Stories from the past');
    expect(screen.getByText('The square at noon')).toBeInTheDocument();
  });

  it('switches the stories to the chosen language', async () => {
    render(<App />);
    await userEvent.selectOptions(screen.getByRole('combobox'), 'de');
    expect(screen.getByText('Der Platz am Mittag')).toBeInTheDocument();
  });
});

describe('App · remembers the language (T-101)', () => {
  it('opens in the language the reader picked on the next visit', async () => {
    const first = render(<App />);
    await userEvent.selectOptions(screen.getByRole('combobox'), 'de');
    first.unmount();

    render(<App />);
    expect(heading()).toHaveTextContent('Geschichten aus der Vergangenheit');
    expect(screen.getByText('Der Platz am Mittag')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveValue('de');
  });

  it('uses a supported browser language when nothing is saved', () => {
    setBrowserLanguages(['fr-FR', 'en']);
    render(<App />);
    expect(heading()).toHaveTextContent('Histoires du passé');
    expect(screen.getByRole('combobox')).toHaveValue('fr');
  });

  it('uses the first supported language in the browser order', () => {
    setBrowserLanguages(['pt-BR', 'de-AT', 'fr']);
    render(<App />);
    expect(heading()).toHaveTextContent('Geschichten aus der Vergangenheit');
  });

  it('falls back to English when no browser language is supported', () => {
    setBrowserLanguages(['pt-BR', 'nl']);
    render(<App />);
    expect(heading()).toHaveTextContent('Stories from the past');
    expect(screen.getByRole('combobox')).toHaveValue('en');
  });

  it('does not save a language detected from the browser', () => {
    setBrowserLanguages(['fr-FR']);
    render(<App />).unmount();

    setBrowserLanguages(['de-DE']);
    render(<App />);
    expect(heading()).toHaveTextContent('Geschichten aus der Vergangenheit');
  });

  it.each(['xx', 'pt', '"de"', '', '{"lang":"de"}', 'constructor', '__proto__', 'toString'])(
    'ignores the unsupported saved value %j and falls back to the browser language',
    (saved) => {
      localStorage.setItem('story-atlas.lang', saved);
      setBrowserLanguages(['fr-FR']);
      render(<App />);
      expect(heading()).toHaveTextContent('Histoires du passé');
    },
  );

  it('ignores an unsupported saved value and falls back to English', () => {
    localStorage.setItem('story-atlas.lang', 'klingon');
    setBrowserLanguages(['pt-BR']);
    render(<App />);
    expect(heading()).toHaveTextContent('Stories from the past');
  });

  it('keeps working when storage is blocked', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    setBrowserLanguages(['fr-FR']);

    render(<App />);
    expect(heading()).toHaveTextContent('Histoires du passé');
    await userEvent.selectOptions(screen.getByRole('combobox'), 'de');
    expect(heading()).toHaveTextContent('Geschichten aus der Vergangenheit');
  });
});

describe('App · tells screen readers the language (T-101, QA round 1)', () => {
  it('marks the page with the saved language after a reload', () => {
    localStorage.setItem('story-atlas.lang', 'de');
    render(<App />);
    expect(document.documentElement.lang).toBe('de');
    expect(spokenLang(screen.getByText('Der Platz am Mittag'))).toBe('de');
  });

  it('marks the page with the browser language when nothing is saved', () => {
    setBrowserLanguages(['fr-FR']);
    render(<App />);
    expect(document.documentElement.lang).toBe('fr');
  });

  it('updates the page language when the reader switches, without a reload', async () => {
    render(<App />);
    await userEvent.selectOptions(screen.getByRole('combobox'), 'de');
    expect(document.documentElement.lang).toBe('de');
    expect(spokenLang(screen.getByText('Der Platz am Mittag'))).toBe('de');

    await userEvent.selectOptions(screen.getByRole('combobox'), 'ja');
    expect(document.documentElement.lang).toBe('ja');
  });

  it('marks untranslated UI text that falls back to English as English', () => {
    localStorage.setItem('story-atlas.lang', 'ja');
    render(<App />);
    expect(document.documentElement.lang).toBe('ja');
    expect(spokenLang(screen.getByText('Stories from the past'))).toBe('en');
    expect(spokenLang(screen.getByText('Language'))).toBe('en');
    for (const note of screen.getAllByRole('note')) {
      expect(spokenLang(note)).toBe('en');
    }
  });

  it('marks the "not translated" note as English when only that string is missing (fr)', () => {
    localStorage.setItem('story-atlas.lang', 'fr');
    render(<App />);
    expect(spokenLang(heading())).toBe('fr');
    const notes = screen.getAllByRole('note');
    expect(notes.length).toBeGreaterThan(0);
    for (const note of notes) {
      expect(spokenLang(note)).toBe('en');
    }
  });

  it('does not mark translated UI text with a different language', () => {
    localStorage.setItem('story-atlas.lang', 'de');
    render(<App />);
    expect(spokenLang(heading())).toBe('de');
    expect(spokenLang(screen.getByText('Sprache'))).toBe('de');
  });

  it('marks each language name in the switcher with its own language', () => {
    render(<App />);
    for (const option of screen.getAllByRole('option')) {
      expect(spokenLang(option)).toBe((option as HTMLOptionElement).value);
    }
  });
});
