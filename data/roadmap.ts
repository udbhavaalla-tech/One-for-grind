export interface RoadmapStage {
  id: string;
  title: string;
  description: string;
  skills: string[];
  resources: { title: string; url: string }[];
  recommendedProject: { title: string; id: string };
  status: 'beginner' | 'intermediate' | 'advanced';
}

export const roadmap: RoadmapStage[] = [
  {
    id: 'fundamentals',
    title: 'Fundamentals',
    description: 'Build a strong foundation in logic, mathematics, and basic programming concepts.',
    skills: ['Logic', 'Basic Algebra', 'Algorithm Thinking', 'Markdown'],
    resources: [
      { title: 'CS50: Introduction to Computer Science', url: 'https://pll.harvard.edu/course/cs50-introduction-computer-science' },
      { title: 'Khan Academy: Algebra', url: 'https://www.khanacademy.org' },
    ],
    recommendedProject: { title: 'Calculator App', id: 'proj-calc' },
    status: 'beginner',
  },
  {
    id: 'build',
    title: 'Build',
    description: 'Transition from theory to practice by building small, functional utilities.',
    skills: ['Python/JS', 'Git/GitHub', 'Basic APIs', 'HTML/CSS'],
    resources: [
      { title: 'FreeCodeCamp', url: 'https://www.freecodecamp.org' },
      { title: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
    ],
    recommendedProject: { title: 'Projectile Motion Simulator', id: 'proj-1' },
    status: 'beginner',
  },
  {
    id: 'advanced',
    title: 'Advanced',
    description: 'Dive deep into specialized domains like AI, Electronics, or Cloud Architecture.',
    skills: ['React/Next.js', 'Embedded C', 'Machine Learning', 'System Design'],
    resources: [
      { title: 'Andrew Ng: Machine Learning', url: 'https://www.coursera.org/learn/machine-learning' },
      { title: 'Arduino Official Guide', url: 'https://docs.arduino.cc' },
    ],
    recommendedProject: { title: 'Smart Plant Monitoring System', id: 'proj-2' },
    status: 'intermediate',
  },
  {
    id: 'projects',
    title: 'Complex Projects',
    description: 'Create high-impact projects that solve real-world problems and showcase your expertise.',
    skills: ['Full-Stack Dev', 'Hardware-Software Integration', 'Optimization'],
    resources: [
      { title: 'Build Your Own X', url: 'https://github.com/codecrafters-io/build-your-own-x' },
    ],
    recommendedProject: { title: 'AI Study Assistant', id: 'proj-3' },
    status: 'advanced',
  },
  {
    id: 'career',
    title: 'Career',
    description: 'Translate your portfolio into professional opportunities and industry contributions.',
    skills: ['Networking', 'Open Source Contribution', 'Portfolio Building', 'Interviewing'],
    resources: [
      { title: 'Y Combinator Startup School', url: 'https://startupschool.org' },
    ],
    recommendedProject: { title: 'Professional Portfolio', id: 'proj-port' },
    status: 'advanced',
  },
];
