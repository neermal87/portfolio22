import { SkillsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

export const skillsSection: SkillsSectionType = {
  title: 'what i do',
  skills: [
    {
      id: getId(),
      title: 'full stack development (MERN & Next.js)',
      lottie: {
        light: '/lotties/frontend.json',
        dark: '/lotties/frontend-dark.json',
      },
      points: [
        'Build responsive, server-side rendered, and statically generated web applications using Next.js, React, and TypeScript.',
        'Develop structured, scalable RESTful APIs and middleware architectures using Node.js, Express, and MongoDB.',
        'Implement efficient state management patterns with Redux Toolkit and React Context API for seamless user experiences.',
        'Apply modern styling systems using Tailwind CSS and design fluid interactive micro-animations with Framer Motion.',
      ],
      softwareSkills: [
        { name: 'HTML-5', icon: 'vscode-icons:file-type-html' },
        { name: 'CSS-3', icon: 'vscode-icons:file-type-css' },
        { name: 'JavaScript', icon: 'vscode-icons:file-type-js-official' },
        { name: 'TypeScript', icon: 'vscode-icons:file-type-typescript-official' },
        { name: 'React', icon: 'logos:react' },
        { name: 'Next.js', icon: 'logos:nextjs-icon' },
        { name: 'Node.js', icon: 'logos:nodejs-icon' },
        { name: 'Express', icon: 'skill-icons:expressjs-dark' },
        { name: 'MongoDB', icon: 'logos:mongodb-icon' },
        { name: 'TailwindCSS', icon: 'logos:tailwindcss-icon' },
      ],
    },
    {
      id: getId(),
      title: 'backend & database engineering (Java)',
      lottie: {
        light: '/lotties/designing.json',
        dark: '/lotties/designing-dark.json',
      },
      points: [
        'Develop secure, high-performance web APIs and enterprise microservices using Java and the Spring Boot framework.',
        'Implement relational database schemas, write optimized SQL queries, and configure ORM layers with Hibernate and Spring Data JPA.',
        'Integrate transactional databases like PostgreSQL and MySQL, implementing proper indexing and relationship logic.',
        'Adhere to SOLID design principles, structural design patterns, and maintain robust version control systems with Git.',
      ],
      softwareSkills: [
        { name: 'Java', icon: 'logos:java' },
        { name: 'Spring Boot', icon: 'logos:spring-icon' },
        { name: 'PostgreSQL', icon: 'logos:postgresql' },
        { name: 'MySQL', icon: 'logos:mysql-icon' },
        { name: 'Git', icon: 'logos:git-icon' },
      ],
    },
  ],
};
