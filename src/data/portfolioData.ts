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
import totemVideo from '../assets/0714.mp4';
import kids2getherVideo from '../assets/kids2getter.mp4';
import weddingSaasImage from '../assets/Weddingsaas.png';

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
  urlLabel?: 'project' | 'site';
  siteUrl?: string;
  repoUrl?: string;
  appUrl?: string;
  videoUrl?: string;
  imageUrl?: string;
  date?: string;
}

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
    title: 'Totem Auto Service',
    tags: ['Python', 'FastAPI', 'CustomTkinter'],
    description: {
      en: 'Self-service POS system developed for an ice cream shop, made up of a touchscreen totem ("DinDin Show") where the customer builds their own order — choosing flavors, quantity and payment method — and a complete admin panel for business management, with a sales dashboard, order and inventory control, and reports with charts and product rankings. The system also integrates automatic receipt printing via a thermal printer (ESC/POS). Built with Python, FastAPI and CustomTkinter.',
      pt: 'Sistema de PDV self-service desenvolvido para uma sorveteria, composto por um totem touchscreen ("DinDin Show") onde o cliente monta o próprio pedido — escolhendo sabores, quantidade e forma de pagamento — e um painel administrativo completo para a gestão do negócio, com dashboard de vendas, controle de pedidos e estoque, relatórios com gráficos e ranking de produtos. O sistema também integra impressão automática de cupom via impressora térmica (ESC/POS). Construído com Python, FastAPI e CustomTkinter.',
    },
    url: 'https://github.com/MarcosRosariodev/PDV_Jamir',
    videoUrl: totemVideo,
  },
  {
    id: 3,
    title: 'Kids2gether',
    tags: ['JavaScript', 'React Native', 'WordPress'],
    description: {
      en: 'Cross-platform mobile app built with JavaScript and React Native, integrated with the client\'s WordPress-powered website to deliver a fully responsive, native-feeling experience on iOS. The app consumes the WordPress content in real time, keeping the mobile experience always in sync with the web platform without duplicating content management. Published and live on the App Store.',
      pt: 'Aplicativo mobile multiplataforma construído com JavaScript e React Native, integrado ao site em WordPress do cliente para entregar uma experiência totalmente responsiva e nativa no iOS. O app consome o conteúdo do WordPress em tempo real, mantendo a experiência mobile sempre sincronizada com a plataforma web sem duplicar a gestão de conteúdo. Publicado e disponível na App Store.',
    },
    url: 'https://www.kids2gether.com.br/',
    urlLabel: 'site',
    appUrl: 'https://apps.apple.com/br/app/kids2gether/id1554942484',
    videoUrl: kids2getherVideo,
  },
  {
    id: 4,
    title: 'Private SaaS (In Development)',
    tags: ['React', 'TypeScript', 'Azure'],
    description: {
      en: 'Multi-tenant SaaS platform for wedding consultants and event planners, built with React, TypeScript and Azure cloud infrastructure. Provides a complete business suite — client and guest management, digital invitations, RSVP tracking, gift registry, financial planning and event timelines — backed by secure authentication & authorization, an admin dashboard with analytics, payment integration and automated email notifications. Designed with scalability, security and cloud-native architecture in mind, with a fully responsive interface. Currently under active development.',
      pt: 'Plataforma SaaS multi-tenant para consultores de casamento e organizadores de eventos, construída com React, TypeScript e infraestrutura em nuvem Azure. Oferece uma suíte completa de gestão do negócio — administração de clientes e convidados, convites digitais, acompanhamento de RSVP, lista de presentes, planejamento financeiro e cronograma dos eventos — com autenticação e autorização seguras, painel administrativo com analytics, integração de pagamentos e notificações automáticas por e-mail. Projetada com foco em escalabilidade, segurança e arquitetura cloud-native, com interface totalmente responsiva. Atualmente em desenvolvimento ativo.',
    },
    url: '#',
    imageUrl: weddingSaasImage,
  },
];
