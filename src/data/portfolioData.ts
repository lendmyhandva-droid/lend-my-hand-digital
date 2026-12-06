export type ServiceOption =
  | 'Customer Support'
  | 'Administrative Assistance'
  | 'Data Entry'
  | 'Online Research'
  | 'A combination of services';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface BrandValue {
  id: string;
  title: string;
  description: string;
  icon: 'handshake' | 'shield' | 'heart';
}

export interface ServiceItem {
  id: string;
  title: ServiceOption;
  description: string;
  icon: 'support' | 'clipboard' | 'database' | 'search';
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  category: string;
}

export interface ToolCredential {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: 'forum' | 'school';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBDh5A0JJ7Pov1XcD3-nicp1OXMEhf69JOXTNYWoxj0y8PEK71q0m801aGgokXrGANIW06BkoP4ZFvX5Hje4x-EVTsLFtDKNDuE4XpWtiHf7XQhM7s08b1K07RSf4hIn7xiekIH7kdsa24CF4zRUtMlNCAlt5Op0bApprcGwHb7Fab2DpbpSYrr6ACQ6c2N0aTAOVksZ2rGh5YXIKzEFLDuU2uOQJe1h0_0LQuF738Xlb6X-YJzQDPYUA';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'tools', label: 'Tools', href: '#tools' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const BRAND_VALUES: BrandValue[] = [
  {
    id: 'client-focused',
    title: 'Client Focused',
    description: 'Prioritizing your brand voice, customers, and operational goals.',
    icon: 'handshake',
  },
  {
    id: 'reliable',
    title: 'Reliable',
    description: 'Consistent, dependable follow-through on every task and inquiry.',
    icon: 'shield',
  },
  {
    id: 'supportive',
    title: 'Supportive',
    description: 'A calm, proactive partner helping lighten your daily workload.',
    icon: 'heart',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'customer-support',
    title: 'Customer Support',
    description:
      'Help businesses handle customer inquiries and provide dependable customer assistance.',
    icon: 'support',
  },
  {
    id: 'administrative-assistance',
    title: 'Administrative Assistance',
    description:
      'Support day-to-day administrative tasks, organization, and business operations.',
    icon: 'clipboard',
  },
  {
    id: 'data-entry',
    title: 'Data Entry',
    description:
      'Assist with accurate data input, updating, and organizing information.',
    icon: 'database',
  },
  {
    id: 'online-research',
    title: 'Online Research',
    description:
      'Help gather, organize, and summarize relevant information for business tasks.',
    icon: 'search',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'customs-admin',
    period: '2013 to 2017',
    degree: 'Bachelor of Science in Customs Administration',
    category: 'Education',
  },
];

export const CERTIFICATIONS: string[] = [
  'Gorgias Certified Agent',
  'Google Technical Support Fundamentals',
  'Customer Service Foundations',
  'Digital Marketing Foundations',
  'Prepare for the CompTIA A+ Core 1 (220-1001) Certification Exam',
];

export const TOOLS_AND_LEARNING: ToolCredential[] = [
  {
    id: 'gorgias',
    name: 'Gorgias',
    category: 'Certification',
    description: 'Gorgias Certified Agent credential',
    icon: 'forum',
  },
  {
    id: 'google-tech-support',
    name: 'Google Technical Support Fundamentals',
    category: 'Training',
    description: 'Learning credential',
    icon: 'school',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 0,
    question: 'What type of support do you need most?',
    options: [
      'Customer Support',
      'Administrative Assistance',
      'Data Entry',
      'Online Research',
      'A combination of services',
    ],
  },
  {
    id: 1,
    question: 'What is your biggest current challenge?',
    options: [
      'Managing customer inquiries.',
      'Keeping administrative tasks organized.',
      'Handling data and information.',
      'Finding and organizing useful information.',
      'Managing several support tasks at once.',
    ],
  },
  {
    id: 2,
    question: 'What kind of support are you looking for?',
    options: [
      'Occasional task support.',
      'Ongoing assistance.',
      'Not sure yet.',
    ],
  },
];

export const CONTACT_LINKS = {
  email: 'lendmyhand.va@gmail.com',
  websiteUrl: 'https://lendmyhandfrlnc.wordpress.com/',
  websiteLabel: 'lendmyhandfrlnc.wordpress.com',
  facebookUrl: 'https://www.facebook.com/lendmyhandfreelancingservices',
  instagramUrl: 'https://www.instagram.com/lmh.digital/',
};
