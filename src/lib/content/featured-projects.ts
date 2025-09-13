import { FeaturedProjectsSectionType } from '@/lib/types/sections';
import { getId } from '@/lib/utils/helper';

const featuredProjectsSection: FeaturedProjectsSectionType = {
  title: "Projects I've Worked On",
  projects: [
    {
      id: getId(),
      name: 'Hayabusa Nepal',
      description: 'A responsive web platform developed for a Japanese language learning institute to streamline course information and student engagement.',
      tasks:
        "Led the frontend development by collaborating closely with clients to gather requirements and feedback. Designed and implemented user-friendly interfaces, integrated real-time data fetching, and built dynamic filtering functionalities for an enhanced user experience.",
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

    {
      id: getId(),
      name: 'Skillhub Academy Desktop App',
      description: 'A secure Java-based desktop application designed to manage learning resources and deliver educational content efficiently.',
      tasks:
        "Developed the application using Java Swing and JavaFX, focusing on secure file handling and efficient data management. Oversaw the entire development cycle, including requirement analysis, core feature implementation, and performance optimization to ensure seamless functionality.",
      url: '', // No live URL for a desktop application
      img: '/skillhub.jpg', // Place your image inside the public/images folder
      tags: [
        'Java',
        'Swing',
        'JavaFX',
        'OOP',
        'File Handling',
      ],
    },

    {
      id: getId(),
      name: 'Kaamsansar',
      description: 'A modern job-seeking platform designed to connect employers and job seekers with real-time data integration.',
      tasks:
        "Contributed to the frontend development by building interactive and responsive UI components. Implemented data-driven features such as real-time filtering and search functionalities, while ensuring optimal performance and scalability through modern frameworks and libraries.",
      url: 'https://kaamsansar.com/',
      img: '/kaamsansar.jpg',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'BootStrap'],
    },
  ],
};

export default featuredProjectsSection;
