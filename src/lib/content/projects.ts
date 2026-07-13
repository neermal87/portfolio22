import { ProjectsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

export const projectsSection: ProjectsSectionType = {
  title: 'my projects',
  projects: [
    {
      id: getId(),
      name: 'Skillhub Academy Desktop App',
      url: '#',
      repo: '#',
      img: '/skillhub.jpg',
      year: 2024,
      tags: ['Java', 'Swing', 'JavaFX', 'OOP'],
    },
    {
      id: getId(),
      name: 'Kaamsansar',
      url: 'https://kaamsansar.com/',
      repo: '#',
      img: '/kaamsansar.jpg',
      year: 2024,
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    },
    {
      id: getId(),
      name: 'LB Tourism',
      url: 'https://meek-brioche-9a9253.netlify.app/',
      repo: 'https://github.com/neermal87/LBTourism',
      img: '/favicons/lb.png',
      year: 2023,
      tags: ['HTML', 'CSS', 'Javascript'],
    },
    {
      id: getId(),
      name: 'Simple Brick game',
      url: 'https://joyful-marshmallow-3132ad.netlify.app/',
      repo: 'https://joyful-marshmallow-3132ad.netlify.app',
      img: '/favicons/bricks.png',
      year: 2023,
      tags: ['HTML', 'CSS', 'Javascript'],
    },
  ],
};
