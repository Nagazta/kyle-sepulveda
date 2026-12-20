export const projects = [
  {
    id: 1,
    title: 'BisaQuest',
    category: 'Capstone',
    role: 'Team Lead',
    description: 'Grade 3 readers explore a village, forest and castle in English and Cebuano. Characters guide them through story quests that build vocabulary and reading comprehension.',
    tech: { frontend: 'React', backend: 'Node.js, Express, Supabase' },
    github: 'https://github.com/Nagazta/BisaQuest',
    images: [['bisa', 'Game welcome screen'], ['characters', 'Choosing a character']],
  },
  {
    id: 5,
    title: 'TechnoServe',
    category: 'Campus volunteering',
    role: 'Lead Developer',
    description: 'CIT-U students can find volunteer events and track service hours in one place. Organizers manage attendance, and administrators verify hours for campus programs.',
    tech: { frontend: 'Django templates', backend: 'Python, Supabase' },
    images: [['techno', 'CIT-U volunteer landing page'], ['volunteer', 'Overview of campus volunteer services']],
  },
  {
    id: 9,
    title: 'Gymora',
    category: 'Gym management',
    role: 'Personal project',
    description: 'An offline-first Android pilot for independent gyms. Staff can check members in, record payments and track rewards from a phone or tablet.',
    tech: { frontend: 'Android, TypeScript' },
    demo: 'https://nagazta.github.io/gymora-website/',
    images: [['gymora', 'Gymora Android pilot homepage'], ['gym-demo', 'Staff attendance demo with sample members']],
  },
  {
    id: 10,
    title: 'Sukli POS',
    aliases: ['Sukli'],
    category: 'Point of sale',
    role: 'Personal project',
    description: 'Small shops can ring up sales and update stock even when the internet goes out. Owners can review cashier transactions, track expenses and export sales records.',
    tech: { frontend: 'JavaScript, CSS', tools: 'Service workers' },
    github: 'https://github.com/Nagazta/sukli-pos',
    demo: 'https://nagazta.github.io/sukli-pos/',
    images: [['sukli', 'Checkout preview with a sample order'], ['register', 'Sukli POS welcome screen']],
  },
  {
    id: 7,
    title: 'Testigo',
    category: 'Quality engineering',
    role: 'Personal project',
    description: 'A local workspace for planning releases, running repeatable tests and reviewing evidence. The dashboard shows which cases passed and which need investigation.',
    tech: { frontend: 'React', backend: 'Node.js', tools: 'Playwright' },
    github: 'https://github.com/Nagazta/testigo',
    demo: 'https://nagazta.github.io/testigo/',
    images: [['workspace', 'Test results for a sample booking app'], ['planning', 'Release planning and test coverage']],
  },
  {
    id: 8,
    title: 'MotoLakbay',
    category: 'Rental prototype',
    role: 'Personal project',
    description: 'A motorcycle rental prototype for Cebu. Riders compare bikes and request bookings, while staff manage the fleet and reservations through a separate admin view.',
    tech: { frontend: 'React, Vite, React Router' },
    github: 'https://github.com/Nagazta/motolakbay',
    demo: 'https://nagazta.github.io/motolakbay/',
    images: [['moto', 'Motorcycle rental homepage'], ['fleet', 'Motorcycle selection']],
  },
  {
    id: 2,
    title: 'Hacktoberfest 2025 Project',
    description: 'A collaborative open-source project created for Hacktoberfest, emphasizing teamwork, contribution flow, and project coordination.',
    role: 'Team Lead',
    tech: {
      tools: 'Hardhat, Lisk, Python'
    },
    github: 'https://github.com/Edrian496/Hacktoberfest-2025',
    demo: null,
  },
  {
    id: 3,
    title: 'RoadWatch',
    description: 'A web-based reporting platform designed to help users submit and track road-related incidents with role-based access control, structured data handling, and team-driven development.',
    role: 'Dev Lead',
    tech: {
      frontend: 'React, Vite',
      backend: 'Java Spring Boot, Supabase'
    },
    github: 'https://github.com/Nagazta/RoadWatch-IT342-G01-Group10',
  },
  {
    id: 4,
    title: 'Patuti',
    description: 'A solo project built to explore modern frontend workflows and deployment using a clean and responsive UI.',
    role: 'Solo Developer',
    tech: {
      frontend: 'React, Vite',
      tools: 'Vercel'
    },
    github: 'https://github.com/Nagazta/patuti',
  },
  {
    id: 6,
    title: 'Freedom Wall',
    description: 'A side project that allows anonymous expression through a simple and clean interface, emphasizing accessibility and user interaction.',
    role: 'Solo Developer',
    tech: {
      frontend: 'React',
      tools: 'Netlify'
    },
    github: 'https://github.com/Nagazta/freedom-wall',
    demo: 'https://soft-rebirth.netlify.app/',
  }
];

export const screenshots = project => project.images.map(([file, caption]) => ({
  src: '/projects/' + file + '.webp', caption,
}));
