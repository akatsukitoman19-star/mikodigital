export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'briefcase' | 'shoppingBag' | 'layout' | 'penTool' | 'userCheck' | 'refreshCw';
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  conceptUrl: string;
  deliverables: string[];
  palette: string[];
}

export interface FreelancerProfile {
  id: string;
  name: string;
  role: string;
  skill: string;
  initials: string;
  avatarBg: string;
  accentColor: string;
  portraitVariant: 'shreya' | 'purvi' | 'kashish' | 'prashant' | 'jimmy' | 'mikey';
  imageUrl?: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: 'sparkles' | 'monitorSmartphone' | 'heartHandshake' | 'messageSquare';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const AGENCY_INFO = {
  name: 'Miko Digital',
  tagline: 'We Turn Ideas Into Digital Experiences.',
  phoneDisplay: '+91 7891772709',
  phoneHref: 'tel:+917891772709',
  whatsappBaseUrl: 'https://wa.me/917891772709',
  email: 'mikeykhan768@gmail.com',
  emailHref: 'mailto:mikeykhan768@gmail.com',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'freelancers', label: 'Freelancers' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    title: 'Business Websites',
    description: 'Professional websites for businesses and brands.',
    iconName: 'briefcase',
  },
  {
    id: 'ecommerce-websites',
    title: 'E-commerce Websites',
    description: 'Online stores designed for modern shopping experiences.',
    iconName: 'shoppingBag',
  },
  {
    id: 'landing-pages',
    title: 'Landing Pages',
    description: 'Focused pages for products, services, and campaigns.',
    iconName: 'layout',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Clean and user-friendly digital experiences.',
    iconName: 'penTool',
  },
  {
    id: 'portfolio-websites',
    title: 'Portfolio Websites',
    description: 'Personal and professional online portfolios.',
    iconName: 'userCheck',
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    description: 'Modernise outdated websites.',
    iconName: 'refreshCw',
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'beauty-salon',
    category: 'Beauty & Salon',
    title: 'Botanical Skincare & Spa Experience',
    summary:
      'A calm, editorial booking showcase built with soft mineral tones, structured treatment menus, and mobile-first appointment flow.',
    imageUrl: '/src/assets/images/project_beauty_salon_1796531038612.jpg',
    imageAlt: 'Botanical beauty salon interior concept website preview',
    conceptUrl: 'concept-salon.mikodigital.studio',
    deliverables: ['Responsive Booking UI', 'Treatment Catalogue', 'Mobile Navigation'],
    palette: ['#FFFEFC', '#F6DDD3', '#C98773', '#35312F'],
  },
  {
    id: 'interior-design',
    category: 'Interior Design',
    title: 'Architectural Living & Spatial Studio',
    summary:
      'An image-led studio website highlighting residential spaces, material boards, and clean inquiry pathways.',
    imageUrl: '/src/assets/images/project_interior_design_1796531040776.jpg',
    imageAlt: 'Modern interior design residential showcase concept preview',
    conceptUrl: 'concept-interiors.mikodigital.studio',
    deliverables: ['Visual Project Gallery', 'Editorial Typography', 'Inquiry Flow'],
    palette: ['#FFFEFC', '#F4EEE8', '#EBC1B2', '#35312F'],
  },
  {
    id: 'fitness-gym',
    category: 'Fitness & Gym',
    title: 'Boutique Pilates & Movement Club',
    summary:
      'An airy wellness studio layout featuring weekly class timetables, trainer introductions, and quick trial sign-ups.',
    imageUrl: '/src/assets/images/project_fitness_gym_1796531039703.jpg',
    imageAlt: 'Sunlit boutique pilates and fitness studio concept preview',
    conceptUrl: 'concept-wellness.mikodigital.studio',
    deliverables: ['Class Schedule Grid', 'Membership Overview', 'Fast Mobile Load'],
    palette: ['#FFFEFC', '#F4EEE8', '#C98773', '#35312F'],
  },
  {
    id: 'bridal-makeup',
    category: 'Bridal Makeup',
    title: 'Bridal Beauty & Artistry Showcase',
    summary:
      'A delicate gallery-first portfolio designed for bridal artists to display lookbooks, packages, and WhatsApp consultations.',
    imageUrl: '/src/assets/images/project_bridal_makeup_1796531039814.jpg',
    imageAlt: 'Bridal makeup artistry and cosmetic palette concept preview',
    conceptUrl: 'concept-bridal.mikodigital.studio',
    deliverables: ['Lookbook Showcase', 'Package Comparison', 'Direct Consultation'],
    palette: ['#FFFEFC', '#F6DDD3', '#EBC1B2', '#35312F'],
  },
  {
    id: 'business-websites',
    category: 'Business Websites',
    title: 'Modern Advisory & Brand Presence',
    summary:
      'A structured corporate presence crafted for clarity, credible service presentation, and effortless client outreach.',
    imageUrl: '/src/assets/images/project_business_website_1796531040011.jpg',
    imageAlt: 'Modern business website studio workspace concept preview',
    conceptUrl: 'concept-business.mikodigital.studio',
    deliverables: ['Service Architecture', 'Brand Storytelling', 'Contact Conversion'],
    palette: ['#FFFEFC', '#F4EEE8', '#C98773', '#35312F'],
  },
  {
    id: 'personal-portfolios',
    category: 'Personal Portfolios',
    title: 'Independent Creative Direction Folio',
    summary:
      'A refined editorial portfolio layout balancing generous whitespace, clear typography, and curated case presentation.',
    imageUrl: '/src/assets/images/project_personal_portfolio_1796531040937.jpg',
    imageAlt: 'Minimalist creative director personal portfolio concept preview',
    conceptUrl: 'concept-portfolio.mikodigital.studio',
    deliverables: ['Editorial Grid', 'Interactive Preview', 'Lightweight Build'],
    palette: ['#FFFEFC', '#F6DDD3', '#C98773', '#35312F'],
  },
];

// Single editable array storing all freelancer profiles.
// Add an `imageUrl` property to any entry to replace the vector portrait with a photo.
export const FREELANCERS: FreelancerProfile[] = [
  {
    id: 'shreya',
    name: 'Shreya',
    role: 'UI/UX Designer',
    skill: 'User Flows & Interface Systems',
    initials: 'SH',
    avatarBg: '#F6DDD3',
    accentColor: '#C98773',
    portraitVariant: 'shreya',
    imageUrl: 'https://drive.google.com/thumbnail?id=1OQ3qX2AgEmC5PbrnlCBZMY6ZKpTQbojN&sz=w1000',
  },
  {
    id: 'purvi',
    name: 'Purvi',
    role: 'Frontend Developer',
    skill: 'Responsive React & Modern CSS',
    initials: 'PU',
    avatarBg: '#F4EEE8',
    accentColor: '#B5735F',
    portraitVariant: 'purvi',
    imageUrl: 'https://drive.google.com/thumbnail?id=1YUcA26nov_aV5ZwcScSj2C4-zwGxgxtM&sz=w1000',
  },
  {
    id: 'kashish',
    name: 'Kashish',
    role: 'Website Designer',
    skill: 'Visual Layouts & Brand Aesthetics',
    initials: 'KA',
    avatarBg: '#EBC1B2',
    accentColor: '#35312F',
    portraitVariant: 'kashish',
    imageUrl: 'https://drive.google.com/thumbnail?id=1THn4pdpX50E_tV7DYl-_xrTATXVP1J6Z&sz=w1000',
  },
  {
    id: 'prashant',
    name: 'Prashant',
    role: 'Full-Stack Developer',
    skill: 'Web Applications & Architecture',
    initials: 'PR',
    avatarBg: '#F6DDD3',
    accentColor: '#35312F',
    portraitVariant: 'prashant',
    imageUrl: 'https://drive.google.com/thumbnail?id=1WEPf4ZY_u-5eMiEOiVN3Vppt2SVs7YFt&sz=w1000',
  },
  {
    id: 'jimmy',
    name: 'Jimmy',
    role: 'Web Developer',
    skill: 'Clean Code & Interactive Builds',
    initials: 'JI',
    avatarBg: '#F4EEE8',
    accentColor: '#C98773',
    portraitVariant: 'jimmy',
    imageUrl: 'https://drive.google.com/thumbnail?id=1fPGSoQbLFeMp3iM4GeKODvyK-H3hV7yA&sz=w1000',
  },
  {
    id: 'mikey',
    name: 'Mikey',
    role: 'Creative Director',
    skill: 'Concept Direction & Client Strategy',
    initials: 'MI',
    avatarBg: '#EBC1B2',
    accentColor: '#B5735F',
    portraitVariant: 'mikey',
  },
];

export const WHY_CHOOSE_ITEMS: BenefitItem[] = [
  {
    id: 'creative-design',
    title: 'Creative Design',
    description: 'Thoughtful visual direction tailored to your brand personality.',
    iconName: 'sparkles',
  },
  {
    id: 'responsive-development',
    title: 'Responsive Development',
    description: 'Clean layouts crafted to look sharp on mobile, tablet, and desktop.',
    iconName: 'monitorSmartphone',
  },
  {
    id: 'user-friendly',
    title: 'User-Friendly Experience',
    description: 'Intuitive navigation and clear structure that guide visitors smoothly.',
    iconName: 'heartHandshake',
  },
  {
    id: 'direct-support',
    title: 'Direct Project Support',
    description: 'Clear communication directly with the creative team building your site.',
    iconName: 'messageSquare',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand your business and goals.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Create the visual direction.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build your website.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Test and publish your project.',
  },
];
