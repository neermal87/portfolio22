import { author } from '@/lib/content/portfolio';
import { ContactSectionType } from '@/lib/types/sections';

const defaultEmail = 'cnirmal811@gmail.com';
const email = author.email || defaultEmail; 

const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

console.log('Gmail compose URL:', gmailComposeUrl);

export const contactSection: ContactSectionType = {
  title: 'get in touch',
  subtitle: "what's next",
  paragraphs: [
    'I am currently searching jobs in upwork to boost my skills.',
  ],
  link: gmailComposeUrl, 
};
