import { AboutSectionType } from '@/lib/types/sections';

export const aboutSection: AboutSectionType = {
  title: 'about me',
  // Paragraphs need to be changed from `/containers/About.tsx`
  // Because it wasn't possible to insert anchor tags like this
  list: {
    title: 'Here are a few technologies I’ve been working with recently:',
    items: [
      'Java & Spring Boot',
      'Next.js & React.js',
      'TypeScript & Node.js',
      'Express & MongoDB',
      'PostgreSQL & MySQL',
      'TailwindCSS & Framer Motion',
    ],
  },
  img: '/nirmal.JPG', // Set to the correctly cased filename from the public directory
};
