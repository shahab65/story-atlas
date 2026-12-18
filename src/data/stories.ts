import type { Lang } from './languages';

export interface Story {
  id: string;
  place: string;
  year: number;
  /** Not every story is translated into every language yet. */
  text: Partial<Record<Lang, { title: string; body: string }>>;
}

export const STORIES: Story[] = [
  {
    id: 'naqsh-e-jahan',
    place: 'Isfahan',
    year: 1630,
    text: {
      en: {
        title: 'The square at noon',
        body: 'Merchants fold their awnings as the call to prayer drifts across the square.',
      },
      de: {
        title: 'Der Platz am Mittag',
        body: 'Händler rollen ihre Markisen ein, während der Gebetsruf über den Platz zieht.',
      },
      fr: {
        title: 'La place à midi',
        body: "Les marchands replient leurs auvents tandis que l'appel à la prière traverse la place.",
      },
    },
  },
  {
    id: 'berlin-1989',
    place: 'Berlin',
    year: 1989,
    text: {
      en: {
        title: 'A night at the wall',
        body: 'Strangers pass a hammer from hand to hand under the floodlights.',
      },
      de: {
        title: 'Eine Nacht an der Mauer',
        body: 'Fremde reichen sich unter den Scheinwerfern einen Hammer weiter.',
      },
    },
  },
  {
    id: 'kyoto-1600',
    place: 'Kyoto',
    year: 1600,
    text: {
      en: {
        title: 'Lanterns on the river',
        body: 'A ferryman counts the lanterns floating past and names each family.',
      },
      ja: {
        title: '川の灯籠',
        body: '渡し守は流れていく灯籠を数え、ひとつひとつの家の名を呼ぶ。',
      },
    },
  },
];
