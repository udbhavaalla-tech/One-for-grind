import { Metadata } from 'next';
import LearnClient from './LearnClient';

export const metadata: Metadata = {
  title: 'Learn | One for Grind',
  description: 'Explore curated resources in Programming, AI, Electronics, and more to build your capability.',
};

export default function LearnPage() {
  return <LearnClient />;
}
