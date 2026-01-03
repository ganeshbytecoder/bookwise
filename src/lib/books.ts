export type Book = {
  id: string;
  title: string;
  author: string;
  coverImageId: string;
  keyTakeaways: string[];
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
  },
  {
    id: 'psychology-of-money',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    coverImageId: 'cover-psychology-of-money',
    keyTakeaways: [
      'Wealth is what you don\'t see.',
      'Getting wealthy and staying wealthy are two different skills.',
      'Recognize the role of luck and risk in financial outcomes.',
      'The most valuable financial asset is flexibility and control over your time.',
    ],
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
  },
];
