import { NavLink } from './NavLink';
import { translations } from '@/content/translations';
import styles from './Navigation.module.css';

interface NavigationProps {
  lang: 'en' | 'ru';
}

export function Navigation({ lang }: NavigationProps) {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <div className={styles.wrapper}>
        <NavLink to="/" active>
          {translations[lang].nav.home}
        </NavLink>
        <NavLink to="/projects">
          {translations[lang].nav.projects}
        </NavLink>
        <NavLink to="/about">
          {translations[lang].nav.about}
        </NavLink>
        <NavLink to="/contact">
          {translations[lang].nav.contact}
        </NavLink>
      </div>
    </nav>
  );
}
