import { HeroSectionType } from '@/lib/types/sections';
import { resumeFileName } from '@/lib/utils/config';

export const heroSection: HeroSectionType = {
  subtitle: 'Hi, my name is',
  title: 'Nirmal GC.',
  tagline: 'I build robust enterprise backends and modern web interfaces.',
  description:
    "I'm a Full-Stack Software Engineer specializing in building secure, high-performance enterprise Java backends and scalable MERN applications. With a focus on Next.js, React, Spring Boot, and database design, I engineer seamless end-to-end digital solutions from concept to deployment.",
  specialText: 'Currently available for freelance & full-time opportunities',
  cta: {
    title: 'see my resume',
    url: `/${resumeFileName}`,
    hideInDesktop: true,
  },
};
