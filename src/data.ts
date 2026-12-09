export const profile = {
  name: 'Walaa Salah',
  role: 'Full Stack Developer',
  email: 'walaasalah822@gmail.com',
  phone: '01023576216',
  phoneIntl: '+201023576216',
  phoneDisplay: '010 2357 6216',
  linkedIn: 'https://www.linkedin.com/in/walaa-salah-a4720810a?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  github: 'https://github.com/walaasalah',
};

export type SkillGroup = { title: string; note: string; items: string[] };
export type ExperienceItem = { period: string; title: string; org: string; summary?: string; tags: string[] };
export type EducationItem = { period: string; title: string; org: string; tags?: string[] };

export const skills: SkillGroup[] = [
  {
    title: 'Backend',
    note: 'My daily work since 2019',
    items: ['C#', 'ASP.NET Core', 'ASP.NET Web Forms', 'Web API', 'SQL Server', 'Entity Framework'],
  },
  {
    title: 'Frontend',
    note: 'Route Academy diploma',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Bootstrap'],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: 'Sep 2021 – Present',
    title: 'Senior Backend Developer',
    org: 'Informatique for Education Software',
    summary: 'I build APIs with ASP.NET Core and work on ASP.NET Web Forms applications.',
    tags: ['C#', 'ASP.NET Core', 'ASP.NET Web Forms', 'Web API', 'SQL Server'],
  },
  {
    period: 'Oct 2019 – Sep 2021',
    title: '.NET Developer',
    org: 'ITS Geeks Company',
    tags: ['C#', 'ASP.NET', 'SQL Server', 'Web Services'],
  },
];

export const education: EducationItem[] = [
  {
    period: 'Frontend diploma',
    title: 'Frontend Development Diploma',
    org: 'Route Academy',
    tags: ['React', 'Next.js', 'JavaScript', 'Tailwind CSS'],
  },
  {
    period: '2017 – 2018',
    title: 'Professional Diploma in Software Development',
    org: 'Information Technology Institute (ITI), System Development track',
  },
  {
    period: '2013 – 2017',
    title: 'B.Sc. in Computers and Information',
    org: 'Assiut University, Information Systems',
  },
];

export const categories = ['Next.js', 'React', 'JavaScript', 'Bootstrap', 'HTML & CSS'] as const;
export type ProjectCategory = (typeof categories)[number];
export type Project = { slug: string; name: string; category: ProjectCategory; description: string; tech: string[]; url: string };

export const projects: Project[] = [
  {
    slug: 'freshcart', name: 'FreshCart', category: 'Next.js',
    description: 'A grocery e-commerce storefront with search, categories, cart and wishlist.',
    tech: ['Next.js'],
    url: 'https://e-commerce-next-js-psi-kohl.vercel.app/',
  },
  {
    slug: 'route-posts', name: 'Route Posts', category: 'React',
    description: 'A social app with login and registration.',
    tech: ['React', 'Tailwind CSS'],
    url: 'https://social-app-walaa5.vercel.app/',
  },
  {
    slug: 'adasa', name: 'Adasa', category: 'React',
    description: 'An Arabic photography blog with a right-to-left layout.',
    tech: ['React', 'Tailwind CSS'],
    url: 'https://walaa-s-assignment14.vercel.app/',
  },
  
  {
    slug: 'nutriplan', name: 'NutriPlan', category: 'JavaScript',
    description: 'A nutrition app with recipe search, meal and cuisine filters, a product scanner and a food log, powered by APIs.',
    tech: ['JavaScript', 'Tailwind CSS', 'API'],
    url: 'https://walaasalah.github.io/JsExam/',
  },
  {
    slug: 'cosmos', name: 'COSMOS Space Dashboard', category: 'JavaScript',
    description: "A space dashboard with NASA's picture of the day, launches and planets from live APIs.",
    tech: ['JavaScript', 'HTML', 'CSS'],
    url: 'https://walaasalah.github.io/Assign_11/',
  },
  {
    slug: 'portfolio', name: 'Earlier portfolio', category: 'JavaScript',
    description: 'My first portfolio, with an Arabic right-to-left layout and a theme toggle.',
    tech: ['JavaScript', 'jQuery', 'Bootstrap'],
    url: 'https://walaasalah.github.io/Assign_10/',
  },
  {
    slug: 'clarity', name: 'Clarity', category: 'Bootstrap',
    description: 'A responsive landing page for a digital agency.',
    tech: ['Bootstrap', 'HTML', 'CSS'],
    url: 'https://walaasalah.github.io/BootstrapExam/',
  },
  {
    slug: 'gamearena', name: 'GameArena', category: 'Bootstrap',
    description: 'A dark eSports landing page with a neon lime theme.',
    tech: ['Bootstrap', 'HTML', 'CSS'],
    url: 'https://walaasalah.github.io/Assignment6/',
  },
  {
    slug: 'mudabbir', name: 'Mudabbir', category: 'Bootstrap',
    description: 'An Arabic personal finance dashboard with balance, income, expenses and recent transactions.',
    tech: ['Bootstrap', 'HTML', 'CSS', 'Media queries'],
    url: 'https://walaasalah.github.io/Assignment_5/',
  },
  {
    slug: 'ux-review', name: 'The UX Review', category: 'HTML & CSS',
    description: 'A bold, neo-brutalist landing page for a design and tech blog.',
    tech: ['HTML', 'CSS'],
    url: 'https://walaasalah.github.io/Assignment_4/',
  },
];
