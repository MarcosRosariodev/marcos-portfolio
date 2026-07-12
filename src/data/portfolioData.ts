import type { IconType } from 'react-icons';
import {
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiPython,
  SiFastapi,
  SiDjango, 

  
} from 'react-icons/si';
import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaXTwitter,
  FaEnvelope,
} from 'react-icons/fa6';
import weddingVideo from '../assets/Gravaçãosite.mp4';

export interface Skill {
  name: string;
  years: number;
  icon: IconType;
  color: string;
}

export const skills: Skill[] = [
  { name: 'Django', years: 1, icon: SiDjango, color: '#45dc1b' },
  { name: 'TypeScript', years: 1, icon: SiTypescript, color: '#3178c6' },
  { name: 'React', years: 1, icon: SiReact, color: '#61dafb' },
  { name: 'Node.js', years: 1, icon: SiNodedotjs, color: '#3c873a' },
  { name: 'Python', years: 2, icon: SiPython, color: '#b8b32c' },
  { name: 'FastAPI', years: 2, icon: SiFastapi, color: '#5bea1d' },
];

export interface SocialLink {
  name: string;
  url: string;
  icon: IconType;
}

export const socialLinks: SocialLink[] = [
  { name: 'Instagram', url: 'https://www.instagram.com/paullo.rosario/', icon: FaInstagram },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/marcos-paulo-ros%C3%A1rio-5103102a3/', icon: FaLinkedin },
  { name: 'GitHub', url: 'https://github.com/MarcosRosariodev', icon: FaGithub },
  { name: 'X (Twitter)', url: 'https://x.com/11Esdeath51930', icon: FaXTwitter },
];

export const contactEmail = 'marcosrosariodev11@gmail.com';
export const ContactIcon = FaEnvelope;

export interface Project {
  id: number;
  title: string;
  tags: string[];
  description: { en: string; pt: string };
  url: string;
  siteUrl?: string;
  repoUrl?: string;
  videoUrl?: string;
  date?: string;
}

const placeholderDescription = {
  en: 'A short description of this project, the problem it solves and the technologies used to build it.',
  pt: 'Uma breve descrição deste projeto, o problema que ele resolve e as tecnologias usadas para construí-lo.',
};

export const projects: Project[] = [
  {
    id: 1,
    title: 'Digital Wedding Invitation',
    tags: ['JavaScript', 'HTML', 'Node JS'],
    description: {
      en: 'Web application for a digital wedding invitation. Generates a PIX QR Code for gift payments, integrates with an email dispatch service, and records RSVP confirmations in a custom spreadsheet.',
      pt: 'Aplicação Web para convite de casamento. Gera QR code para pagamento do presente, integração com disparo de email e recebimento da confirmação de presença em planilha personalizada.',
    },
    url: 'https://github.com/MarcosRosariodev/Adrielle-e-Adriel',
    siteUrl: 'https://adrielle-psi.vercel.app/',
    videoUrl: weddingVideo,
  },
  {
    id: 2,
    title: 'Project Two',
    tags: ['JavaScript', 'HTML', 'CSS'],
    description: placeholderDescription,
    url: '#',
  },
  {
    id: 3,
    title: 'Project Three',
    tags: ['React', 'Node.js', 'Git'],
    description: placeholderDescription,
    url: '#',
  },
  {
    id: 4,
    title: 'Project Four',
    tags: ['TypeScript', 'React', 'CSS'],
    description: placeholderDescription,
    url: '#',
  },
];
