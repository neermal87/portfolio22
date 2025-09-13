import { ProjectsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

export const projectsSection: ProjectsSectionType = {
  title: 'my projects',
  projects: [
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
