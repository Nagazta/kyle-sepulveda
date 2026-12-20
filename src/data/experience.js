import { profile } from './profile.js';

export const experiences = [
    { id: 9, ...profile.employment },
    {
      id: 1,
      title: 'Bachelor of Science in Information Technology',
      organization: 'Asian College of Technology - Cebu',
      date: '2022 - 2023',
      description: '1st year student, transferred to Cebu Institute of Technology - University.',
      type: 'education'
    },
    {
      id: 2,
      title: 'Bachelor of Science in Information Technology',
      organization: 'Cebu Institute of Technology - University',
      date: '2024 – Present',
      description: 'Expected graduation · ' + profile.graduation,
      type: 'education'
    },
    {
      id: 3,
      title: 'Core Volunteer',
      organization: 'PizzaPy',
      date: '2025 - Present',
      description: 'Speaker coordination and event support. PizzaPy is a volunteer-run Cebu Python community.',
      type: 'volunteer'
    },
    {
      id: 4,
      title: 'Core Member · Technical and Production',
      organization: 'Google Developer Groups Cebu',
      date: '2025 - Present',
      description: 'Technical and production support for GDG Cebu.',
      type: 'volunteer'
    },
    {
      id: 5,
      title: 'Technical Volunteer',
      organization: 'DOHE Philippines',
      date: '2024 - Present',
      description: 'Handled technical operations for the event tech booth.',
      type: 'volunteer'
    },
    {
      id: 6,
      title: 'Website Team Member',
      organization: 'SEDS Philippines',
      date: '2024 - Present',
      description: 'Contributed to website development tasks.',
      type: 'volunteer'
    },
    {
      id: 7,
      title: 'Volunteer',
      organization: 'AI Pilipinas Cebu',
      date: '2024',
      description: 'Ushering, documentation, and registration support.',
      type: 'volunteer'
    },
    {
      id: 8,
      title: 'Volunteer',
      organization: 'JavaScript Cebu',
      date: '2024',
      description: 'Documentation and registration support.',
      type: 'volunteer'
    }
  ];
