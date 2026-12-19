export const user = {
  name: 'Himanshu Suthar',
  title: 'Full Stack Developer',
  email: 'himanshuforpro@gmail.com',
  phone: '+918320330695',
  github: 'https://github.com/humansooo',
  linkedin: 'https://www.linkedin.com/in/kitchens-on-fire/',
}

export const summary =
  'Full Stack and Mobile Developer with 3+ years of experience building scalable web and mobile applications across healthtech, mobility, and SaaS domains. Proficient in React, React Native, NestJS, and TypeScript with a track record of improving performance, reducing deployment friction, and delivering production-grade features end-to-end.'

export const experiences = [
  {
    year: 'JUN 2025 - PRESENT',
    title: 'Software Engineer',
    company: 'FAE Bikes',
    description:
      '<ul> <li>Architected and deployed a 10-module internal dashboard using Builder, Factory, and Strategy design patterns, integrated with a CI/CD pipeline that reduced deployment time by 54% (11 min → 6 min)</li> <li>Refactored the core CRM serving 100+ internal users across Tickets, Clients, Users, Leads, and Rentals — maintaining ~99% uptime while significantly improving UI/UX and boosting Lighthouse performance score from 72 → 91 (+26%)</li> <li>Contributing to a Python (FastAPI) mono-repo rewrite across 3 sub-apps (Retail, Hub, Dashboard), delivering 10+ modules and improving backend modularity and long-term scalability</li> <li>Upgraded FAE mobile apps from Expo v50 to v54 and migrated to React Native&apos;s new architecture, cutting crash rate by 12%</li> <li>Rescued the FAE App from a long-neglected state — resolved compatibility issues, implemented edge-to-edge UI and 16KB page size support, and successfully shipped an updated release to the Play Store</li> </ul>',
    link: 'https://play.google.com/store/apps/details?id=com.faebikes.faeapp&hl=en_IN/',
  },
  {
    year: 'DEC 2024 - MAR 2025',
    title: 'Full Stack Developer Intern',
    company: 'Placeaa',
    description:
      '<ul> <li>Built and owned the admin dashboard for an AI-powered Travel Companion product as part of a 5-person team, using Next.js, Node.js, and TypeScript</li> <li>Revamped the company website, improving performance metrics and aligning the UI with modern design standards</li> <li>Collaborated with backend engineers to streamline API integration and deployment workflows</li> </ul>',
    link: 'https://placeaa.com/',
  },
  {
    year: 'SEP 2023 - DEC 2024',
    title: 'Full-Stack Developer (Contract)',
    company: 'Ignition Nest Labs',
    description:
      '<ul> <li>Delivered full-stack features across 3 live products: a real-time chat app, a delivery service platform, and a training portal</li> <li>Built real-time WebSocket features, REST APIs with NestJS + Prisma, and cross-platform UIs with React Native and Next.js</li> <li>Designed and maintained PostgreSQL schemas across 3 products, ensuring secure, low-latency API responses and consistent data integrity at scale</li> </ul>',
    link: 'https://ignition-nest-labs.vercel.app/',
  },
  {
    year: 'MAY 2023 - DEC 2023',
    title: 'Mobile Developer Intern',
    company: 'MedRef',
    description:
      '<ul> <li>Led end-to-end design and development of a healthcare mobile app in React Native as the sole mobile developer</li> <li>Shipped 3 core features — appointment scheduling, patient records, and telehealth — with a focus on intuitive UX and seamless API integration</li> </ul>',
  },
]

/** What I'm working on right now. Shown in the "Now" section. */
export const building = [
  {
    title: 'Bridge',
    status: 'Working prototype',
    description:
      'See and control your Android phone from a Mac or PC over any network, even when it is locked, with a shared clipboard and notifications.',
    skills: ['Kotlin', 'Swift', 'Rust', 'iroh'],
    link: 'https://github.com/humansooo/Bridge',
  },
  {
    title: 'FAE platform rewrite',
    status: 'In progress',
    description:
      'Rebuilding the FAE Bikes backend as a Python (FastAPI) mono-repo across three apps: Retail, Hub and Dashboard.',
    skills: ['Python', 'FastAPI', 'Mono-repo'],
  },
]

export const projects = [
  {
    title: 'Training Portal – Parul Sevashram Hospital',
    description:
      'Training and staff management portal for 1,500+ users with real-time chat and role-based access control.',
    skills: [
      'React.js',
      'NestJS',
      'PostgreSQL',
      'Prisma ORM',
      'WebSocket',
      'Redux',
    ],
    image: '/placeholder.svg',
  },
  {
    title: 'Apgyc - Campus Delivery',
    skills: [
      'React Native',
      'NestJS',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Stripe',
      'Firebase',
    ],
    image: '/apgyc.svg',
    link: 'https://play.google.com/store/apps/details?id=com.igntionnest.apgyc&hl=en_IN',
  },
  {
    title: 'ApesType - Speed Typing',
    skills: ['Next.js', 'Tailwind', 'TypeScript'],
    image: '/apestype.svg',
    link: 'https://apestype.vercel.app/',
  },
  {
    title: 'FormBot - Flow Form Builder',
    skills: ['Next.js', 'TypeScript', 'Tailwind', 'Zustand'],
    image: '/formbot.png',
    link: 'https://gaurangmernproject.vercel.app/',
  },
  {
    title: 'Rental Bnb - Airbnb Clone',
    skills: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Firebase'],
    image: '/bnb.png',
    link: 'https://rental-bnb-aqb3.vercel.app/',
  },
  {
    title: 'Apshelf - App Curator',
    skills: ['React Native'],
    image: '/apshelf.svg',
    link: 'https://github.com/alternativehimanshu/apshelf',
  },
  {
    title: 'Expo Toastee',
    skills: ['Open Source', 'React Native', 'TypeScript', 'Redux'],
    image: '/placeholder.svg',
    link: 'https://github.com/alternativehimanshu/expo-toastee',
  },
  {
    title: 'Portfolio Website',
    skills: ['React.js', 'Tailwind'],
    image: '/portfolio1.svg',
    link: 'https://github.com/alternativehimanshu/portfolio',
  },
]

export const skills = {
  frontend: ['React.js', 'Next.js', 'React Native (Expo)', 'Zustand', 'Redux'],
  backend: ['NestJS', 'FastAPI', 'Bun.js', 'WebSocket', 'REST APIs'],
  databaseAndCloud: ['PostgreSQL', 'Prisma ORM', 'AWS', 'Vercel'],
  languages: ['TypeScript', 'JavaScript', 'Python'],
  devops: ['Git', 'GitHub Actions', 'Docker', 'CI/CD Pipelines', 'Linux'],
}

export const education = [
  {
    year: '2021 - 2025',
    degree: 'BTech - Computer Science & Engineering',
    institution: 'Parul University',
    location: 'Vadodara, India',
  },
]

export const extras = [
  {
    role: 'Web Developer',
    organization: 'Google Developer Student Club (GDSC)',
    institution: 'Parul University',
  },
]

export const site = {
  url: 'https://hmnsu.in',
  title: 'Himanshu Suthar | Full Stack Developer',
  description:
    'Full Stack and Mobile Developer with 3+ years building scalable web and mobile applications across healthtech, mobility, and SaaS. React, React Native, NestJS, TypeScript.',
}
