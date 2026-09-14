import { Opportunity } from '@/types';

export const opportunities: Opportunity[] = [
  {
    id: 'opp-1',
    title: 'Google Step Internship',
    organization: 'Google',
    deadline: 'Varies by region',
    eligibility: 'First and second-year undergraduate students',
    category: 'Internship',
    url: 'https://buildyourfuture.withgoogle.com/programs/step',
    featured: true,
  },
  {
    id: 'opp-2',
    title: 'Major League Hacking (MLH) Fellowships',
    organization: 'MLH',
    deadline: 'Quarterly',
    eligibility: 'Students pursuing a CS degree or equivalent',
    category: 'Fellowship',
    url: 'https://fellowship.mlh.io/',
    featured: true,
  },
  {
    id: 'opp-3',
    title: "NASA L'SPACE Academy",
    organization: 'NASA',
    deadline: 'Seasonal',
    eligibility: 'Undergraduates interested in space missions',
    category: 'Program',
    url: 'https://www.nasa.gov/learning-resources',
    featured: false,
  },
  {
    id: 'opp-4',
    title: 'Imagine Cup',
    organization: 'Microsoft',
    deadline: 'Annual',
    eligibility: 'Students aged 16+ with a tech project',
    category: 'Competition',
    url: 'https://imaginecup.microsoft.com/',
    featured: true,
  },
];
