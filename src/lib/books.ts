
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
  summary: string;
  keyTakeaways: string[];
  chapters: Chapter[];
};

export const books: Book[] = [
  {
    id: 'the-alchemist',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    coverImageId: 'cover-the-alchemist',
    summary: 'A philosophical book that tells the story of Santiago, an Andalusian shepherd boy who dreams of finding treasure at the Egyptian pyramids. The story is a metaphor for following one\'s dreams and discovering one\'s own Personal Legend.',
    keyTakeaways: [
      "Follow your Personal Legend (your life's purpose).",
      'The fear of suffering is worse than suffering itself.',
      'The universe conspires to help you achieve your dreams.',
      'Embrace the present moment.',
    ],
    chapters: [
        {
            id: 'part1',
            title: 'Part One',
            summary: "Introduces Santiago, an Andalusian shepherd boy, who has a recurring dream about treasure in Egypt. He seeks guidance from a Romani woman and meets Melchizedek, the King of Salem, who encourages him to sell his flock and pursue his 'Personal Legend.'",
            keyTakeaways: [
                'Recurring dreams can be messages about one\'s destiny.',
                'Making the decision to pursue your Personal Legend is the first and most crucial step.',
                'Omens and signs guide those who are on their true path.'
            ]
        },
        {
            id: 'part2',
            title: 'Part Two',
            summary: "Santiago travels to Tangier, where he is robbed. He takes a job with a crystal merchant, helping him prosper by applying fresh ideas. After a year, he earns enough money to either return home or continue his journey to the pyramids.",
            keyTakeaways: [
                'Setbacks are part of the journey and offer learning opportunities.',
                'Improving the lives of others can bring prosperity.',
                'One must choose between comfort/familiarity and the pursuit of their Personal Legend.'
            ]
        }
    ],
  },
  {
    id: 'sapiens',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    coverImageId: 'cover-sapiens',
    summary: "A sweeping overview of human history, from the Stone Age to the present day. It explores how Homo sapiens came to dominate the planet and examines the major revolutions – Cognitive, Agricultural, and Scientific – that have shaped our societies and our world.",
    keyTakeaways: [
      'The Cognitive Revolution allowed humans to cooperate in large numbers.',
      'Shared myths (money, religion, nations) are the glue of society.',
      'The Agricultural Revolution was "history\'s biggest fraud."',
      'The Scientific Revolution was built on the willingness to admit ignorance.',
    ],
    chapters: [
         {
            id: 'ch1',
            title: 'An Animal of No Significance',
            summary: "Explores the state of the world millions of years ago, when several human species coexisted. It discusses the timeline of human evolution and how Homo sapiens were initially an insignificant species in the middle of the food chain.",
            keyTakeaways: [
                'For most of history, multiple human species existed simultaneously.',
                'Homo sapiens\' initial impact on the ecosystem was minimal.',
                'Mastery of fire was a key turning point, providing light, warmth, and a way to cook food.'
            ]
        },
        {
            id: 'ch5',
            title: 'History\'s Biggest Fraud',
            summary: "Argues that the Agricultural Revolution, while enabling population growth, was a trap. It led to harder work, a less nutritious diet, more disease, and social hierarchies for the average person compared to their forager ancestors.",
            keyTakeaways: [
                'The shift to agriculture led to a worse quality of life for most individuals.',
                'Population growth became an imperative that could not be reversed.',
                'The concept of private property and a future-oriented mindset emerged from agriculture.'
            ]
        }
    ],
  },
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverImageId: 'cover-atomic-habits',
    summary: 'A practical guide to building good habits and breaking bad ones. The author presents a framework called the Four Laws of Behavior Change, offering simple strategies to make incremental improvements that compound into remarkable results over time.',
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
    summary: "A book about the strange ways people think about money and teaches you how to make better sense of one of life's most important topics. It explores the idea that financial success is less about what you know and more about how you behave.",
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
    summary: 'A science fiction epic set in the distant future on the desert planet Arrakis. It follows the story of Paul Atreides as his family accepts control of the desert planet Arrakis, the only source of the most valuable substance in the universe, "the spice".',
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
    summary: 'A lone astronaut, Ryland Grace, wakes up on a mission deep in space with no memory of who he is or his mission. He must piece together his past and complete his interstellar mission to save Earth from an extinction-level event.',
    keyTakeaways: [
      'Problem-solving through science is a universal language.',
      'Collaboration can overcome seemingly insurmountable challenges.',
      'Sacrifice is often necessary for the greater good.',
      'The importance of ingenuity and perseverance in the face of the unknown.',
    ],
    chapters: [],
  },
];
