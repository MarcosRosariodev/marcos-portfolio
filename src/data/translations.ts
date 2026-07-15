export type Language = 'en' | 'pt';

export interface Translation {
  greetingName: string;
  role: string;
  aboutTitle: string;
  aboutText: string;
  contactMe: string;
  experienceTitle: string;
  experienceText: string;
  languagesTitle: string;
  languageEnglish: string;
  languagePortuguese: string;
  fluencyFluent: string;
  fluencyNative: string;
  educationTitle: string;
  educationText: string;
  yearSingular: string;
  yearPlural: string;
  projectsTitle: string;
  projectDescription: string;
  viewAllProjects: string;
  themeToggleLabel: string;
  languageToggleLabel: string;
  accessProject: string;
  accessSite: string;
  accessRepository: string;
  accessApp: string;
  closeModal: string;
  videoComingSoon: string;
}

export const translations: Record<Language, Translation> = {
  en: {
    greetingName: "Hi, I'm Marcos! 👋",
    role: 'Software Developer',
    aboutTitle: 'About me',
    aboutText:
      "I'm an ambitious software developer who loves learning something new every day. " +
      "I like learning new technologies, solving problems, and building things that are " +
      "When I'm not programming, I'm probably exploring a new tool or creating a new personal project. " +
      "I love the feeling of each day being better than the last.",
    contactMe: 'Contact me',
    experienceTitle: 'Experience',
    experienceText: '1 Years Working as a Software Developer  / 2 Years Working as a Dev Support Specialist, in companys such as Kommo CRM .',
    languagesTitle: 'Languages',
    languageEnglish: 'EN',
    languagePortuguese: 'PT-BR',
    fluencyFluent: 'Fluent',
    fluencyNative: 'Native Speaker',
    educationTitle: 'Education',
    educationText: 'Technologist in Systems Analysis and Development',
    yearSingular: 'year',
    yearPlural: 'years',
    projectsTitle: 'Projects',
    projectDescription:
      'A short description of this project, the problem it solves and the technologies used to build it.',
    viewAllProjects: 'View all projects',
    themeToggleLabel: 'Toggle dark / light mode',
    languageToggleLabel: 'Switch language',
    accessProject: 'Access project',
    accessSite: 'Access site',
    accessRepository: 'Access repository',
    accessApp: 'View on App Store',
    closeModal: 'Close',
    videoComingSoon: 'Video coming soon',
  },
  pt: {
    greetingName: 'Olá, eu sou o Marcos! 👋',
    role: 'Desenvolvedor de Software',
    aboutTitle: 'Sobre mim',
    aboutText:
      'Sou desenvolvedor de software ambicioso que adora aprender algo novo todo dia. ' +
      'Gosto de aprender novas tecnologias, resolver problemas e construir coisas que sejam ' +
      'Quando não estou programando, provavelmente estou explorando uma nova ferramenta ou criando um novo projeto pessoal. ' +
      'Adoro a sensação de cada dia ser melhor que o anterior.',
    contactMe: 'Fale comigo',
    experienceTitle: 'Experiência',
    experienceText: '1 Ano Trabalhando como Desenvolvedor de Software  / 2 Anos Trabalhando como Especialista de Suporte de Desenvolvimento, em empresas como Kommo CRM .',
    languagesTitle: 'Idiomas',
    languageEnglish: 'EN',
    languagePortuguese: 'PT-BR',
    fluencyFluent: 'Fluente',
    fluencyNative: 'Nativo',
    educationTitle: 'Formação',
    educationText: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    yearSingular: 'ano',
    yearPlural: 'anos',
    projectsTitle: 'Projetos',
    projectDescription:
      'Uma breve descrição deste projeto, o problema que ele resolve e as tecnologias usadas para construí-lo.',
    viewAllProjects: 'Ver todos os projetos',
    themeToggleLabel: 'Alternar modo claro / escuro',
    languageToggleLabel: 'Alternar idioma',
    accessProject: 'Acessar projeto',
    accessSite: 'Acesse o Site',
    accessRepository: 'Acessar repositório',
    accessApp: 'Ver na App Store',
    closeModal: 'Fechar',
    videoComingSoon: 'Vídeo em breve',
  },
};
