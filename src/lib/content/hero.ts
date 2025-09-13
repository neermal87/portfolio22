import { HeroSectionType } from '@/lib/types/sections';
import { resumeFileName } from '@/lib/utils/config';

export const heroSection: HeroSectionType = {
  subtitle: 'Hi, my name is',
  title: 'Nirmal GC.',
  tagline: 'I create visually pleasing interfaces for the web.',
  description:
    "I'm a dedicated web developer with experience in building responsive and user-friendly applications using HTML, CSS, JavaScript, and Java. I have hands-on experience with modern frameworks like Next.js and React, focusing on creating seamless and efficient digital solutions.",
  specialText: 'Currently available for freelance',
  cta: {
    title: 'see my resume',
    url: `/${resumeFileName}`,
    hideInDesktop: true,
  },
};
