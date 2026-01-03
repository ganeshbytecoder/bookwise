export type Chapter = {
  id: string;
  title: string;
  summary: string;
  keyTakeaways: string[];
};

export type Book = {
  id: string;
  title: string;
  author: string;
  coverImageId: string;
  keyTakeaways: string[];
  chapters: Chapter[];
};

export const books: Book[] = [
  {
    id: 'the-alchemist',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    coverImageId: 'cover-the-alchemist',
    keyTakeaways: [
      "Follow your Personal Legend (your life's purpose).",
      'The fear of suffering is worse than suffering itself.',
      'The universe conspires to help you achieve your dreams.',
      'Embrace the present moment.',
    ],
    chapters: [],
  },
  {
    id: 'sapiens',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    coverImageId: 'cover-sapiens',
    keyTakeaways: [
      'The Cognitive Revolution allowed humans to cooperate in large numbers.',
      'Shared myths (money, religion, nations) are the glue of society.',
      'The Agricultural Revolution was "history\'s biggest fraud."',
      'The Scientific Revolution was built on the willingness to admit ignorance.',
    ],
    chapters: [],
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverImageId: 'cover-atomic-habits',
    keyTakeaways: [
      'Focus on 1% improvements; they compound over time.',
      'Habits are the compound interest of self-improvement.',
      'The Four Laws of Behavior Change: Make it Obvious, Attractive, Easy, and Satisfying.',
      'Identity change is the North Star of habit change.',
    ],
    chapters: [
      {
        id: 'ch1',
        title: 'The Surprising Power of Atomic Habits',
        summary: "Introduces the core concept of 'atomic habits' – tiny changes that lead to remarkable results. It emphasizes that improving by 1% every day results in significant progress over time and argues against focusing on goals in favor of building better systems.",
        keyTakeaways: [
          'Small habits make a big difference over time due to compounding.',
          'Forget about goals, focus on your systems instead.',
          'You do not rise to the level of your goals. You fall to the level of your systems.',
        ],
      },
      {
        id: 'ch2',
        title: 'How Your Habits Shape Your Identity (and Vice Versa)',
        summary: 'Explores the deep connection between habits and personal identity. The most effective way to change your habits is to focus on who you wish to become. The goal is not to read a book, but to become a reader.',
        keyTakeaways: [
          'The most effective way to change your habits is to change your identity.',
          'Your habits are how you embody a particular identity.',
          'The process of behavior change is a feedback loop: your habits shape your identity, and your identity shapes your habits.',
        ],
      },
      {
        id: 'ch3',
        title: 'How to Build Better Habits in 4 Simple Steps',
        summary: 'Presents the Four-Step framework for habit formation: Cue, Craving, Response, and Reward. This loop is the backbone of every habit, and understanding it is the key to changing behavior.',
        keyTakeaways: [
          'All habits proceed through four stages in the same order: cue, craving, response, and reward.',
          'This four-step pattern is the backbone of every habit.',
          'To create a good habit, make the cue obvious, the craving attractive, the response easy, and the reward satisfying.',
        ],
      },
    ],
  },
  {
    id: 'psychology-of-money',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    coverImageId: 'cover-psychology-of-money',
    keyTakeaways: [
      "Wealth is what you don't see.",
      'Getting wealthy and staying wealthy are two different skills.',
      'Recognize the role of luck and risk in financial outcomes.',
      'The most valuable financial asset is flexibility and control over your time.',
    ],
    chapters: [],
  },
  {
    id: 'dune',
    title: 'Dune',
    author: 'Frank Herbert',
    coverImageId: 'cover-dune',
    keyTakeaways: [
      'Power, religion, and ecology are intricately linked.',
      'Fear is the mind-killer; mastering fear is essential for survival and growth.',
      'Long-term planning and prescience have profound consequences.',
      'Dependence on a single resource can lead to conflict and manipulation.',
    ],
    chapters: [],
  },
  {
    id: 'project-hail-mary',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    coverImageId: 'cover-project-hail-mary',
    keyTakeaways: [
      'Problem-solving through science is a universal language.',
      'Collaboration can overcome seemingly insurmountable challenges.',
      'Sacrifice is often necessary for the greater good.',
      'The importance of ingenuity and perseverance in the face of the unknown.',
    ],
    chapters: [],
  },
];
