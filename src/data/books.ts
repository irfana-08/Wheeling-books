export type BookCategory =
  | 'Harry Potter'
  | 'Fantasy'
  | 'Sci-Fi & Classics'
  | 'Self-Growth';

export interface BookSection {
  title: string;
  readMinutes: number;
  paragraphs: string[];
}

export interface BookItem {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  category: BookCategory;
  year: number;
  pages: number;
  rating: string;
  palette: {
    coverBg: string;
    coverAccent: string;
    spineColor: string;
    inkColor: string;
  };
  coverMotif:
    | 'lightning'
    | 'chamber'
    | 'stag'
    | 'goblet'
    | 'ring'
    | 'dune'
    | 'habits'
    | 'alchemist'
    | 'clock'
    | 'trident';
  synopsis: string;
  sections: BookSection[];
}

export interface UserAccount {
  name: string;
  username: string;
  email: string;
  password: string;
  favoriteGenres: string[];
  dailyGoalMinutes: number;
  savedBookIds: string[];
  readingProgress: Record<string, number>;
}

export const DEFAULT_TEST_USER: UserAccount = {
  name: 'Irfan',
  username: 'irfan08',
  email: 'irfan08@wheelingbooks.app',
  password: 'hello123*',
  favoriteGenres: ['Harry Potter', 'Fantasy', 'Sci-Fi & Classics'],
  dailyGoalMinutes: 30,
  savedBookIds: ['hp-1', 'hp-3', 'dune', 'atomic-habits'],
  readingProgress: {
    'hp-1': 65,
    'hp-3': 30,
    dune: 45,
  },
};

export const GENRE_OPTIONS = [
  'Harry Potter',
  'Fantasy & Magic',
  'Sci-Fi & Classics',
  'Mystery & Adventure',
  'Self-Growth',
  'Literary Fiction',
];

export const DAILY_GOAL_OPTIONS = [
  { minutes: 15, label: '15 min / day', subtitle: 'Steady morning habit' },
  { minutes: 30, label: '30 min / day', subtitle: 'Recommended pace' },
  { minutes: 60, label: '60 min / day', subtitle: 'Deep reading immersion' },
];

export const BOOKS_CATALOG: BookItem[] = [
  {
    id: 'hp-1',
    title: "Harry Potter and the Philosopher's Stone",
    subtitle: 'Book 1 in the Wizarding Series',
    author: 'J.K. Rowling',
    category: 'Harry Potter',
    year: 1997,
    pages: 223,
    rating: '4.9',
    palette: {
      coverBg: '#7A1C1C',
      coverAccent: '#EAB308',
      spineColor: '#541212',
      inkColor: '#FFF7ED',
    },
    coverMotif: 'lightning',
    synopsis:
      'An eleven-year-old boy discovers a hidden invitation to a boarding school of magic, stepping away from an ordinary suburban cupboard into a world of moving staircases, loyal friendships, and an ancient stone guarded beneath the castle.',
    sections: [
      {
        title: 'Reader Overview: Stepping Across Platform Nine and Three-Quarters',
        readMinutes: 3,
        paragraphs: [
          'Every enduring fantasy begins with a threshold between two worlds. In the opening chapters, quiet domestic frustration gives way to owl-delivered letters, vaulted cobblestones in Diagon Alley, and the unmistakable hum of steam rising along a hidden railway platform.',
          'What anchors the wonder is not merely spells or broomsticks, but the emotional warmth of belonging for the first time. Shared sweets on a train carriage and late-night whispers in a tower dormitory make the castle feel lived-in and tactile.',
        ],
      },
      {
        title: 'Key Themes & Symbolism: The Mirror and the Stone',
        readMinutes: 4,
        paragraphs: [
          'The central mystery revolves around desire versus selfless intent. Unlike relics sought for power or endless wealth, the stone yields only to someone who wishes to protect it rather than exploit its gold or elixir.',
          'As readers follow the trio past enchanted chessboards and potion riddles, each trial rewards a different virtue: bravery, logic, and quiet loyalty.',
        ],
      },
    ],
  },
  {
    id: 'hp-2',
    title: 'Harry Potter and the Chamber of Secrets',
    subtitle: 'Book 2 in the Wizarding Series',
    author: 'J.K. Rowling',
    category: 'Harry Potter',
    year: 1998,
    pages: 251,
    rating: '4.8',
    palette: {
      coverBg: '#164E3F',
      coverAccent: '#D9A74A',
      spineColor: '#0E352B',
      inkColor: '#ECFDF5',
    },
    coverMotif: 'chamber',
    synopsis:
      'Second year begins with warnings at a bedroom window, a flying turquoise car, and eerie messages painted across castle corridors as an ancient underground chamber is unsealed.',
    sections: [
      {
        title: 'Reader Overview: Whispers Inside the Castle Walls',
        readMinutes: 3,
        paragraphs: [
          'While the first year celebrated discovery, the second year introduces mystery and rumor. Ancient school history resurfaces through an enchanted diary whose ink absorbs questions and writes back.',
          'Beneath the suspense, the story deepens the bond among the friends as they piece together library clues, brew complicated potions in secret, and confront prejudice rooted in family lineage.',
        ],
      },
      {
        title: 'Key Themes: Choice Over Inheritance',
        readMinutes: 3,
        paragraphs: [
          'A recurring question echoes throughout the story: do our abilities define us, or do our decisions? When doubts creep in about shared traits with a dark legacy, actions inside the subterranean hall settle the truth.',
        ],
      },
    ],
  },
  {
    id: 'hp-3',
    title: 'Harry Potter and the Prisoner of Azkaban',
    subtitle: 'Book 3 in the Wizarding Series',
    author: 'J.K. Rowling',
    category: 'Harry Potter',
    year: 1999,
    pages: 317,
    rating: '4.9',
    palette: {
      coverBg: '#272957',
      coverAccent: '#93C5FD',
      spineColor: '#191A3B',
      inkColor: '#EFF6FF',
    },
    coverMotif: 'stag',
    synopsis:
      'A famed fugitive breaks free from a coastal fortress, bringing frost-tipped guards to the school gates while a silver guardian charm and a parchment map reveal long-buried family truths.',
    sections: [
      {
        title: 'Reader Overview: Moonlit Paths and Time Turned Back',
        readMinutes: 4,
        paragraphs: [
          'The third installment shifts the tone toward richer atmosphere: rain-lashed Quidditch matches, snowy weekend visits to Hogsmeade, and midnight walks beneath a sprawling willow tree.',
          'Instead of a single distant villain, the emotional weight comes from memory, grief, and the power of conjuring one bright memory strong enough to push back creeping cold.',
        ],
      },
      {
        title: 'Story Craft: The Clockwork Climax',
        readMinutes: 3,
        paragraphs: [
          'Small details planted early in the autumn term—a missed class, a glint of silver across a dark lake, an unexpected chime—lock together seamlessly during the final three-hour loop.',
        ],
      },
    ],
  },
  {
    id: 'hp-4',
    title: 'Harry Potter and the Goblet of Fire',
    subtitle: 'Book 4 in the Wizarding Series',
    author: 'J.K. Rowling',
    category: 'Harry Potter',
    year: 2000,
    pages: 636,
    rating: '4.9',
    palette: {
      coverBg: '#8B3A14',
      coverAccent: '#FBBF24',
      spineColor: '#5E240A',
      inkColor: '#FFFBEB',
    },
    coverMotif: 'goblet',
    synopsis:
      'Visiting delegations arrive by winged carriage and submerged ship for a century-old tournament of three daring tasks, testing courage underwater, against dragons, and inside a shifting hedge maze.',
    sections: [
      {
        title: 'Reader Overview: Expanding Beyond the Castle',
        readMinutes: 4,
        paragraphs: [
          'Opening at a bustling international campsite, the story widens the lens to wizarding ministries, rival academies, and the excitement of a grand sporting final.',
          'Each tournament challenge raises the stakes while the winter Yule Ball captures the awkward, charming realities of growing up.',
        ],
      },
      {
        title: 'Turning Point of the Saga',
        readMinutes: 3,
        paragraphs: [
          'The closing maze marks a decisive shift from childhood mystery to a wider conflict, reminding readers that courage often means standing together when truth becomes inconvenient.',
        ],
      },
    ],
  },
  {
    id: 'hobbit',
    title: 'The Hobbit',
    subtitle: 'There and Back Again',
    author: 'J.R.R. Tolkien',
    category: 'Fantasy',
    year: 1937,
    pages: 310,
    rating: '4.8',
    palette: {
      coverBg: '#2D4F2E',
      coverAccent: '#E2B857',
      spineColor: '#1B331C',
      inkColor: '#F7FEE7',
    },
    coverMotif: 'ring',
    synopsis:
      'A comfort-loving hobbit with a taste for seed cakes and maps is swept from his round green door into a company of thirteen dwarves bound for a lonely mountain guarded by a dragon.',
    sections: [
      {
        title: 'Reader Overview: An Unexpected Departure',
        readMinutes: 3,
        paragraphs: [
          'Few openings balance cozy warmth and grand adventure as gracefully as Bag End. Within pages, quiet afternoon tea turns into lantern-lit songs about misty mountains and lost treasure.',
          'Bilbo grows not through swordsmanship, but through wit, courtesy, and small acts of mercy in dark places beneath the stone.',
        ],
      },
    ],
  },
  {
    id: 'dune',
    title: 'Dune',
    subtitle: 'Chronicles of Arrakis',
    author: 'Frank Herbert',
    category: 'Sci-Fi & Classics',
    year: 1965,
    pages: 412,
    rating: '4.8',
    palette: {
      coverBg: '#A6541D',
      coverAccent: '#FDE68A',
      spineColor: '#733710',
      inkColor: '#FFFBEB',
    },
    coverMotif: 'dune',
    synopsis:
      'On a desert world where every drop of moisture is sacred and giant sandworms patrol golden dunes, a young noble must learn the ways of the desert dwellers to survive political betrayal.',
    sections: [
      {
        title: 'Reader Overview: Ecology, Strategy, and Desert Wind',
        readMinutes: 4,
        paragraphs: [
          'Arrakis is not merely a backdrop—it is a living system of wind-traps, stillsuits, and scarce water that shapes every custom and alliance.',
          'Across vast spice plains, patience and ecological awareness prove stronger than imperial fleets.',
        ],
      },
    ],
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    subtitle: 'Tiny Changes, Remarkable Results',
    author: 'James Clear',
    category: 'Self-Growth',
    year: 2018,
    pages: 320,
    rating: '4.8',
    palette: {
      coverBg: '#1F3A52',
      coverAccent: '#F59E0B',
      spineColor: '#132433',
      inkColor: '#F8FAFC',
    },
    coverMotif: 'habits',
    synopsis:
      'A practical guide to reshaping daily routines through one-percent improvements, cue design, and identity-based consistency rather than short-lived willpower.',
    sections: [
      {
        title: 'Core Framework: Systems Over Goals',
        readMinutes: 3,
        paragraphs: [
          'Goals set a direction, but daily systems determine progress. Making a good habit obvious, attractive, easy, and satisfying turns intention into automatic rhythm.',
          'Even ten quiet pages before sleep compounds into dozens of finished books over a single year.',
        ],
      },
    ],
  },
  {
    id: 'alchemist',
    title: 'The Alchemist',
    subtitle: 'A Fable About Following Your Dream',
    author: 'Paulo Coelho',
    category: 'Self-Growth',
    year: 1988,
    pages: 197,
    rating: '4.7',
    palette: {
      coverBg: '#B45309',
      coverAccent: '#FEF08A',
      spineColor: '#78350F',
      inkColor: '#FFFBEB',
    },
    coverMotif: 'alchemist',
    synopsis:
      'An Andalusian shepherd journeys across markets, sea crossings, and desert oases in search of buried treasure, discovering that the journey itself transforms what he seeks.',
    sections: [
      {
        title: 'Reader Overview: Listening to Omens Along the Road',
        readMinutes: 3,
        paragraphs: [
          'Written with luminous simplicity, Santiago’s travels celebrate curiosity, courage in unfamiliar lands, and the patience needed to read subtle signs in everyday life.',
        ],
      },
    ],
  },
  {
    id: '1984',
    title: 'Nineteen Eighty-Four',
    subtitle: 'A Classic Speculative Novel',
    author: 'George Orwell',
    category: 'Sci-Fi & Classics',
    year: 1949,
    pages: 328,
    rating: '4.8',
    palette: {
      coverBg: '#2E2B29',
      coverAccent: '#EF4444',
      spineColor: '#1A1817',
      inkColor: '#FAF5F0',
    },
    coverMotif: 'clock',
    synopsis:
      'In a gray metropolis governed by surveillance and rewritten archives, a clerk keeps a hidden cream-paper diary to preserve private memory and independent thought.',
    sections: [
      {
        title: 'Reader Overview: Memory, Language, and Resistance',
        readMinutes: 3,
        paragraphs: [
          'Orwell’s enduring warning focuses on how shrinking language narrows what people can even imagine. A physical notebook and pen become quiet acts of defiance.',
        ],
      },
    ],
  },
  {
    id: 'percy-jackson',
    title: 'Percy Jackson & The Lightning Thief',
    subtitle: 'Olympians Book 1',
    author: 'Rick Riordan',
    category: 'Fantasy',
    year: 2005,
    pages: 377,
    rating: '4.8',
    palette: {
      coverBg: '#0F4C5C',
      coverAccent: '#FACC15',
      spineColor: '#09303B',
      inkColor: '#F0FDFA',
    },
    coverMotif: 'trident',
    synopsis:
      'A twelve-year-old New Yorker learns that ancient Greek myths walk modern highways—and sets off across the country with two friends to return a stolen thunderbolt.',
    sections: [
      {
        title: 'Reader Overview: Myth Meets Modern Wit',
        readMinutes: 3,
        paragraphs: [
          'Fast-paced humor meets classic quest storytelling as museum field trips, summer cabins, and cross-country buses turn into unforgettable mythic encounters.',
        ],
      },
    ],
  },
];
