import { FeaturedProjectsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

const featuredProjectsSection: FeaturedProjectsSectionType = {
  title: "Projects I've Worked On",
  projects: [
    {
      id: getId(),
      name: 'Prayassh SaaS POS & Business Management System',
      description: 'A multi-tenant SaaS Point of Sale (POS) and Enterprise Resource Planning (ERP) application featuring fast split billing, real-time inventory management, cashier permission controls, and multi-branch database synchronization.',
      tasks: 'Designed and built the full-stack architecture using Next.js, React, and TypeScript for the frontend, with a robust backend API layer. Integrated Prisma and PostgreSQL for data modeling, configured authorization guardrails, set up real-time branch state updates, and optimized page speed performance.',
      url: 'https://pos.prayassh.com/',
      img: '/pos.png',
      tags: [
        'Next.js',
        'React',
        'TypeScript',
        'TailwindCSS',
        'Prisma',
        'PostgreSQL',
        'SaaS',
      ],
    },
    {
      id: getId(),
      name: 'Prayassh POS & ERP Landing Page',
      description: 'The marketing and product demonstration portal for the Prayassh POS & ERP software, highlighting key features, customer testimonials, and pricing tiers.',
      tasks: 'Designed and developed the landing page with high-fidelity custom CSS animations. Implemented responsive layout structures for desktop, tablet, and mobile viewing, integrated Lucide icons, and optimized the page for search engines (SEO) and fast initial load speeds.',
      url: 'https://prayassh.com/',
      img: '/prayassh.png',
      tags: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Responsive Design',
        'SEO Optimization',
      ],
    },
    {
      id: getId(),
      name: 'New Pittam Deurali Guest House',
      description: 'A custom booking and showcase website for the New Pittam Deurali Guest House and Restaurant, a popular lodging spot along the Mardi Himal Trek in Nepal.',
      tasks: 'Designed the user experience showing rustic mountain rooms and local dining options. Developed the frontend layout using semantic HTML, custom CSS variables, and interactive elements. Integrated a reservation/inquiry system to streamline booking requests.',
      url: 'https://pittamdeuraliguesthouse.com/',
      img: '/guesthouse.png',
      tags: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'UI/UX Design',
        'Booking Inquiry',
      ],
    },
    {
      id: getId(),
      name: 'Hayabusa Nepal',
      description: 'A responsive web platform developed for a Japanese language learning institute to streamline course information and student engagement.',
      tasks: "Led the frontend development by collaborating closely with clients to gather requirements and feedback. Designed and implemented user-friendly interfaces, integrated real-time data fetching, and built dynamic filtering functionalities for an enhanced user experience.",
      url: 'https://hayabusanepal.com/',
      img: '/image.png',
      tags: [
        'HTML5',
        'Bootstrap',
        'JavaScript',
        'jQuery',
        'CSS3',
      ],
    },
  ],
};

export default featuredProjectsSection;
