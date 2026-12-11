import { DateValuesOneBased } from '@/lib/utils/parsedAndFormateDate';
import githubIcon from '@/public/assets/icons/github.svg';
import googleIcon from '@/public/assets/icons/google.svg';
import linkedinIcon from '@/public/assets/icons/linkedin.svg';
import telegramIcon from '@/public/assets/icons/telegram.svg';
import { AppRoutesLabelsEnum } from '@/types/enums';
interface IHomeDataElement {
  title: string;
  subtitle: string;
  text: string;
  buttonText: string;
}
type TLinksDataElement = Record<AppRoutesLabelsEnum, string>;
export interface IWorkPlace {
  title: string;
  term: DateValuesOneBased;
  description: string;
  technologies: string[];
  achievements: {
    text: string;
    keywords: string[];
  }[];
}
export interface IProject {
  title: string;
  description: string;
  technologies: string[];
  link: string;
  bgName: string;
}
export interface IContact {
  title: string;
  link: string;
  img: string;
}
export interface IExperienceDataElement {
  title: string;
  workPlaces: IWorkPlace[];
}
export interface IProjectDataElement {
  title: string;
  projects: IProject[];
}
export interface ISkillsDataElement {
  title: string;
  skills: string[];
}
export interface IContactDataElement {
  title: string;
  contacts: IContact[];
}
export const homeData: IHomeDataElement = {
  title: 'Vladyslav Bondarchuk',
  subtitle: 'Frontend Engineer',
  text: `<span className="text-white">Frontend Engineer</span> specializing in React, Next.js, and TypeScript, with
		<span className="text-white"><span id="exp"></span></span> of experience building production web applications across FinTech, InsurTech, and EdTech.
		<br>
		Strong in complex, data-driven interfaces, frontend architecture, API integrations, and performance optimization.
		<br>
		Experienced in owning frontend features end-to-end, from implementation and testing to production release.
		<br>
		Actively use <span className="text-white">AI-native development tools</span> such as OpenAI Codex, Claude Code, Cursor, and GitHub Copilot for code exploration, refactoring support, debugging, documentation lookup, test-case ideation, and faster UI iteration while keeping final implementation decisions and code review under my ownership.`,
  buttonText: 'CHECK MY CV',
};
export const experienceData: IExperienceDataElement = {
  title: 'Experience',
  workPlaces: [
    {
      title: 'Cogitize Solutions - Frontend Engineer',
      term: { startDate: { month: 7, year: 2026 } },
      description: `Developed and maintained FinTech web applications using React, Next.js, and TypeScript, working across multiple product areas`,
      achievements: [
        {
          text: `Built interfaces for financial operations, integrating transaction and account data to support customer workflows and operational visibility`,
          keywords: [],
        },
        {
          text: `Implemented authentication and account security features, including active-session management, to give users greater control over account access`,
          keywords: [],
        },
        {
          text: `Introduced service-status messaging and notification workflows to keep users informed about service availability`,
          keywords: [],
        },
      ],
      technologies: [
        'React',
        'Next.js',
        'TypeScript',
        'HTML5',
        'CSS3',
        'REST',
        'Axios',
        'App Router',
        'Server Components',
        'SSR',
        'React Hook Form',
        'Zod',
        'Tailwind CSS',
        'Zustand',
        'TanStack Query',
        'Redux Toolkit',
        'RTK Query',
        'WebSockets',
        'OpenAPI',
        'shadcn/ui',
        'Radix UI',
        'Playwright',
        'Vitest',
        'Git',
      ],
    },
    {
      title: 'Radity - Frontend Developer',
      term: { startDate: { month: 3, year: 2024 }, endDate: { month: 6, year: 2026 } },
      description: `Built and enhanced InsurTech web applications using React, Next.js, and TypeScript, taking frontend functionality from implementation to production release`,
      achievements: [
        {
          text: `Implemented a complex, data-driven form workflow from scratch using Formik, Yup, and TanStack Query, featuring dynamic rendering, conditional logic, and asynchronous API integrations`,
          keywords: [],
        },
        {
          text: `Improved application completion and user experience by implementing flexible input handling and fallback mechanisms, eliminating critical blockers in customer workflows`,
          keywords: [],
        },
        {
          text: `Optimized CI/CD pipelines by introducing parallel Playwright E2E test sharding in GitHub Actions, reducing test execution time by ~33% and accelerating regression feedback before release`,
          keywords: ['by ~33%'],
        },
      ],
      technologies: [
        'React',
        'Next.js',
        'TypeScript',
        'HTML5',
        'CSS3',
        'Redux',
        'Redux-Thunk',
        'App Router',
        'SSR',
        'SSG',
        'Server Components',
        'Formik',
        'Yup',
        'TanStack Query',
        'Playwright',
        'Material UI',
        'Vitest',
        'Axios',
        'OpenAPI',
        'Storybook',
        'Sentry',
        'Datadog',
        'Azure DevOps',
        'GitHub Actions',
        'Vite',
      ],
    },
    {
      title: 'Upwork - Frontend Developer',
      term: { startDate: { month: 11, year: 2022 }, endDate: { month: 3, year: 2024 } },
      description: `Developed interactive learning experiences for an EdTech platform using React and TypeScript, including content summaries, user discussions, and audio playback, enhancing content accessibility and user engagement`,
      achievements: [
        {
          text: `Migrated Sendbird Chat SDK from v3 to v4, refactoring legacy integrations and removing unused functionality to improve chat initialization performance by ~25%`,
          keywords: ['by ~25%'],
        },
        {
          text: `Implemented client-side media workflows for image uploading, cropping, and drag-and-drop interactions, simplifying content creation and sharing across the platform`,
          keywords: [],
        },
        {
          text: `Built site-wide content search, improving content discoverability and reducing the time users spent navigating educational materials by up to 30%`,
          keywords: ['up to 30%'],
        },
      ],
      technologies: [
        'HTML5',
        'CSS3',
        'JS',
        'SCSS',
        'Bootstrap',
        'React',
        'TypeScript',
        'Sendbird SDK',
        'React-Cropper',
        'React-Drag-Drop-Files',
        'Webpack',
      ],
    },
  ],
};
// Repeat the three established illustrations in their current first-project order.
const projectBackgrounds = ['projectThird', 'projectOne', 'projectTwo'] as const;

export const projectsData: IProjectDataElement = {
  title: 'Projects',
  projects: [
    {
      title: 'SplitParty',
      description:
        'SplitParty is a mobile-first app for splitting expenses with friends. Create a room, invite friends with a link or code, and log shared expenses to see who owes whom and how much.',
      technologies: [
        'React',
        'TS',
        'Vite',
        'TanStack Query',
        'Cloudflare Workers',
        'D1',
        'Durable Objects',
      ],
      link: 'https://app.splitparty.workers.dev/',
    },
    {
      title: 'Farang E-Commerce',
      description:
        'This is a Farang e-commerce website. This website was created as a pet-project, as reference was using the original website of Team Farang. The website has a convenient and clear design, which will allow you to feel the experience of buying goods more easily.',
      technologies: ['React', 'TS', 'SCSS', 'React-Router'],
      link: 'https://farang-e-commerce.netlify.app/',
    },
    {
      title: 'Currency Exchanger App',
      description:
        'Currency Exchanger App is SPA which converts currency and shows latest currencies values. It allows users to convert currency by the query noted in the template. Also users can check latest currency values, and compare 1 to 1 currency that they need.',
      technologies: ['React', 'JS', 'Redux', 'React-Router', 'REST API (ExchangerRate)'],
      link: 'https://altperson.github.io/Currency-Exchanger/',
    },
    {
      title: 'Orders-n-Products',
      description:
        "Orders & Products is a simple website which was made as a test-task. It has simple functional and design. Website allows the user to view products in his order, delete his orders on Orders page, and also view, filter products on Products page. Website has a visitor's counter and language switcher.",
      technologies: [
        'React',
        'TS',
        'Redux Toolkit',
        'React-Router',
        'Socket.io',
        'i18n',
        'Bootstrap(SCSS)',
      ],
      link: 'https://orders-n-products.netlify.app/',
    },
    {
      title: 'Note-App',
      description:
        'Note App is a SPA that simulates a simplified notepad from MacOs. It allows users to write a note by using markdown text or simple text. Users can save, delete or edit notes that are saved in indexDB of the browser.',
      technologies: ['React', 'JS', 'React-Icons', 'IndexDB'],
      link: 'https://altperson.github.io/Note-App/',
    },
    {
      title: 'Music Search App',
      description:
        'Website for searching for music with simple and user-friendly interface which will allow you to feel the experience of searching and listening to music more easily.',
      technologies: ['React', 'JS', 'React-Router', 'REST API(Deezer)'],
      link: 'https://altperson.github.io/Music-Search-App/',
    },
    {
      title: 'Todo-List-App',
      description:
        'Todo List App is a SPA which represents a simple todo list app. Users can add, delete or edit a note in the todo list. Deployed version of website using a simple backend server on express.js for state management. The Github version has the Frontend and Backend part.',
      technologies: ['React', 'TS', 'React-Query', 'Tailwind', 'Node.js', 'Express.js'],
      link: 'https://test-pet-todolist.netlify.app',
    },
  ].map((project, index) => ({
    ...project,
    bgName: projectBackgrounds[index % projectBackgrounds.length],
  })),
};
export const skillsData: ISkillsDataElement = {
  title: 'Skills',
  skills: [
    'JavaScript ES6+',
    'TypeScript',
    'React',
    'Next.js',
    'React Router',
    'HTML5',
    'CSS3',
    'SCSS',
    'Hooks',
    'Context API',
    'App Router',
    'Pages Router',
    'SSR',
    'SSG',
    'CSR',
    'Server Components',
    'Server Actions',
    'Redux Toolkit',
    'RTK Query',
    'Redux Thunk',
    'Zustand',
    'TanStack Query',
    'REST',
    'GraphQL',
    'Apollo Client',
    'Axios',
    'OpenAPI',
    'WebSockets',
    'React Hook Form',
    'Formik',
    'Yup',
    'Zod',
    'Dynamic Forms',
    'Conditional Validation',
    'Tailwind CSS',
    'Material UI (MUI)',
    'CSS Modules',
    'Styled Components',
    'Bootstrap',
    'shadcn/ui',
    'Radix UI',
    'Storybook',
    'Responsive Design',
    'Accessibility',
    'Frontend Architecture',
    'Reusable Components',
    'Custom Hooks',
    'Code Splitting',
    'Lazy Loading',
    'Core Web Vitals',
    'SEO',
    'Jest',
    'React Testing Library',
    'Playwright',
    'Vitest',
    'Mocha',
    'Chai',
    'Unit & E2E Testing',
    'Git',
    'Vite',
    'Webpack',
    'GitHub Actions',
    'Azure DevOps',
    'CI/CD',
    'Sentry',
    'Datadog',
    'Figma',
    'Jira',
    'OpenAI Codex',
    'Claude Code',
    'Cursor',
    'GitHub Copilot',
  ],
};
export const contactData: IContactDataElement = {
  title: 'Contact',
  contacts: [
    { title: 'email', link: 'nothinghardforyou@gmail.com', img: googleIcon },
    { title: 'linkedin', link: 'https://www.linkedin.com/in/altperson/', img: linkedinIcon },
    { title: 'GitHub', link: 'https://github.com/AltPerson', img: githubIcon },
    { title: 'telegram', link: 'https://t.me/alt_person', img: telegramIcon },
  ],
};
export const linksData: TLinksDataElement = {
  [AppRoutesLabelsEnum.HOME]: AppRoutesLabelsEnum.HOME,
  [AppRoutesLabelsEnum.EXPERIENCE]: AppRoutesLabelsEnum.EXPERIENCE,
  [AppRoutesLabelsEnum.PROJECTS]: AppRoutesLabelsEnum.PROJECTS,
  [AppRoutesLabelsEnum.SKILLS]: AppRoutesLabelsEnum.SKILLS,
  [AppRoutesLabelsEnum.CONTACT]: AppRoutesLabelsEnum.CONTACT,
};
