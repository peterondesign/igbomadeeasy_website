export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  date: string;
  readTime: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-practice-igbo-daily',
    title: 'How To Practice Igbo Daily Without Burnout',
    excerpt:
      'Build an effective 15-minute routine that helps you retain phrases and speak naturally every day.',
    cover: '/images/feature-conversation.svg',
    date: '2026-05-10',
    readTime: '5 min read',
    content: [
      'Consistency matters more than long sessions. You can make real progress with just 15 focused minutes every day.',
      'Start with one phrase cluster: greetings, directions, food, or family. Repeat out loud, then use each phrase in a short self-made sentence.',
      'Use spaced repetition for review days. A simple cycle is Day 1, Day 3, Day 7, then weekly refreshers.',
      'Finish each session with one speaking challenge. For example: introduce yourself fully in Igbo without reading notes.',
      'Small, repeatable habits create fluency. Keep your sessions light and intentional.'
    ]
  },
  {
    slug: 'speak-in-phrases-not-just-words',
    title: 'Speak In Phrases, Not Just Words',
    excerpt:
      'Why phrase-based learning beats isolated vocabulary for real conversations in Igbo.',
    cover: '/images/feature-voice.svg',
    date: '2026-05-18',
    readTime: '4 min read',
    content: [
      'Memorizing single words feels productive, but conversation requires chunks of meaning.',
      'Phrase-based practice helps your brain retrieve structure and rhythm together, not one word at a time.',
      'Examples like "Kedu ka i mere?" and "Afa m bu..." should be practiced in context with responses.',
      'When learning a new word, immediately pair it with at least two usable phrases.',
      'Your speaking confidence grows when your first instinct is a sentence, not a dictionary search.'
    ]
  },
  {
    slug: 'learn-through-real-conversations',
    title: 'Learn Through Real Conversations',
    excerpt:
      'A practical strategy for turning everyday situations into Igbo speaking practice.',
    cover: '/images/feature-offline.svg',
    date: '2026-05-25',
    readTime: '6 min read',
    content: [
      'Language is social. The fastest gains happen when you connect what you learn to real people and real situations.',
      'Choose one daily context: greeting neighbors, ordering food, or talking about your day.',
      'Prepare three phrases before the moment happens, then use them even if imperfect.',
      'Review after each conversation: what worked, what felt hard, and one phrase to improve tomorrow.',
      'Progress is not perfection. If you can communicate clearly, you are already speaking better.'
    ]
  }
];
