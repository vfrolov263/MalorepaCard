import { useEffect, useState } from 'react';
import { LangProvider, useLang } from '@/content/translations/LangContext';
import type { Lang } from '@/content/translations/LangContext';
import { Header } from './components/Header';
import { translations } from '@/content/translations';
import styles from './App.module.css';

type Route = 'home' | 'projects' | 'about' | 'contact';

function parseRoute(pathname: string): { lang: Lang; route: Route } {
  const parts = pathname.split('/').filter(Boolean);
  const lang: Lang = parts[0] === 'ru' ? 'ru' : 'en';
  const route = (parts[1] as Route) || 'home';
  return { lang, route };
}

function AppShell() {
  const [route, setRoute] = useState<Route>('home');

  useEffect(() => {
    const { route: initialRoute } = parseRoute(window.location.pathname);
    setRoute(initialRoute);
  }, []);

  return (
    <div className={styles.shell}>
      <Header />
      <main className={styles.main} role="main">
        {route === 'home' && <HomeSection />}
        {route === 'projects' && <ProjectsSection />}
        {route === 'about' && <AboutSection />}
        {route === 'contact' && <ContactSection />}
      </main>
    </div>
  );
}

function HomeSection() {
  const { lang } = useLang();
  return (
    <section className={styles.section} id="home">
      <div className={styles.hero}>
        <h1>{translations[lang].hero.title}</h1>
        <p className={styles.heroSub}>{translations[lang].hero.role}</p>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const { lang } = useLang();
  return (
    <section className={styles.section} id="projects">
      <h2>{translations[lang].projects.title}</h2>
      <p>{translations[lang].projects.subtitle}</p>
    </section>
  );
}

function AboutSection() {
  const { lang } = useLang();
  return (
    <section className={styles.section} id="about">
      <h2>{translations[lang].about.title}</h2>
      <p>{translations[lang].about.intro}</p>
    </section>
  );
}

function ContactSection() {
  const { lang } = useLang();
  return (
    <section className={styles.section} id="contact">
      <h2>{translations[lang].contact.title}</h2>
    </section>
  );
}

export default function App() {
  return (
    <LangProvider>
      <AppShell />
    </LangProvider>
  );
}
