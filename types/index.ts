export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type ResourceFormat = 'Course' | 'Book' | 'Tutorial' | 'Documentation' | 'Video' | 'Article';
export type ResourceType = 'Technical' | 'Academic' | 'Practical' | 'Guide';

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  difficulty: Difficulty;
  format: ResourceFormat;
  type: ResourceType;
  provider: string;
  url: string;
  affiliate: boolean;
  affiliateUrl?: string;
  featured: boolean;
  tags: string[];
  price?: string;
}

export interface Project {
  id: string;
  title: string;
  difficulty: Difficulty;
  estimatedTime: string;
  skillsRequired: string[];
  requirements: {
    hardware?: string[];
    software?: string[];
  };
  description: string;
  problemStatement: string;
  learningOutcomes: string[];
  steps: {
    step: number;
    title: string;
    description: string;
  }[];
  resources: {
    title: string;
    url: string;
  }[];
  expectedResult: string;
  furtherImprovements: string[];
  category: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  bestFor: string;
  pricing: 'Free' | 'Paid' | 'Freemium';
  url: string;
  category: string;
  featured: boolean;
}

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  deadline: string;
  eligibility: string;
  category: 'Internship' | 'Hackathon' | 'Competition' | 'Scholarship' | 'Research' | 'Fellowship' | 'Program';
  url: string;
  featured: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon?: string;
}
