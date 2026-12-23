import { Navigation } from './Navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useLang } from '@/content/translations/LangContext';
import styles from './Header.module.css';

export function Header() {
  const { lang } = useLang();

  return (
    <header className={styles.header}>
      <div className={styles.wrapper}>
        <Navigation lang={lang} />
        <LanguageSwitcher />
      </div>
    </header>
  );
}
