export type Lang = 'en' | 'ru';

export interface Translations {
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
  };
  langSwitcher: {
    label: string;
    en: string;
    ru: string;
  };
  hero: {
    role: string;
    name: string;
    tagline: string;
    description: string;
    cta: string;
  };
  about: {
    title: string;
    intro: string;
    skillsTitle: string;
    contactTitle: string;
  };
  projects: {
    title: string;
    subtitle: string;
    viewSteam: string;
    roleLabel: string;
    techLabel: string;
  };
  gameJams: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    emailLabel: string;
    follow: string;
  };
  footer: {
    madeBy: string;
  };
}

export const translations: Record<Lang, Translations> = {
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
    },
    langSwitcher: {
      label: 'Language',
      en: 'English',
      ru: 'Русский',
    },
    hero: {
      role: 'GAME DEVELOPER · GAMEPLAY DEVELOPER',
      name: 'VLADIMIR FROLOV',
      tagline: 'I create worlds. I build the systems behind them.',
      description: 'From gameplay mechanics to complex systems — I turn ideas into interactive experiences.',
      cta: 'EXPLORE MY WORK',
    },
    about: {
      title: 'About me',
      intro: '',
      skillsTitle: 'Technical skills',
      contactTitle: 'Get in touch',
    },
    projects: {
      title: 'Selected work',
      subtitle: '',
      viewSteam: 'View on Steam',
      roleLabel: 'Role',
      techLabel: 'Technologies',
    },
    gameJams: {
      title: 'Game Jams',
      subtitle: 'Small projects made in 48–72 hours.',
    },
    contact: {
      title: 'Contact',
      emailLabel: 'Email',
      follow: 'Follow',
    },
    footer: {
      madeBy: 'Made with care.',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      projects: 'Проекты',
      about: 'Обо мне',
      contact: 'Контакты',
    },
    langSwitcher: {
      label: 'Язык',
      en: 'English',
      ru: 'Русский',
    },
    hero: {
      role: 'РАЗРАБОТЧИК ИГР',
      name: 'ВЛАДИМИР ФРОЛОВ',
      tagline: 'Я создаю миры. Я создаю системы, стоящие за ними.',
      description: 'От игровой механики до сложных систем — я превращаю идеи в интерактивный опыт.',
      cta: 'МОИ РАБОТЫ',
    },
    about: {
      title: 'Обо мне',
      intro: '',
      skillsTitle: 'Технические навыки',
      contactTitle: 'Связаться со мной',
    },
    projects: {
      title: 'Избранные работы',
      subtitle: '',
      viewSteam: 'Страница в Steam',
      roleLabel: 'Роль',
      techLabel: 'Технологии',
    },
    gameJams: {
      title: 'Game Jams',
      subtitle: 'Маленькие проекты, созданные за 48–72 часа.',
    },
    contact: {
      title: 'Контакты',
      emailLabel: 'Email',
      follow: 'Подписывайтесь',
    },
    footer: {
      madeBy: 'Сделано с заботой.',
    },
  },
};

export function t(lang: Lang, key: keyof Translations): any {
  return translations[lang][key];
}
