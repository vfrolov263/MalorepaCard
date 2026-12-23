import { useState } from 'react';
import { useLang } from '@/content/translations/LangContext';
import styles from './LanguageSwitcher.module.css';

export function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.container}>
      <button
        className={styles.button}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className={styles.current}>{lang === 'en' ? 'EN' : 'RU'}</span>
        <span className={styles.arrow}>▾</span>
      </button>
      {open && (
        <div className={styles.list} role="listbox" aria-label="Language">
          <button
            role="option"
            aria-selected={lang === 'en'}
            className={`${styles.item} ${lang === 'en' ? styles.active : ''}`}
            onClick={() => setLang('en')}
          >
            English
          </button>
          <button
            role="option"
            aria-selected={lang === 'ru'}
            className={`${styles.item} ${lang === 'ru' ? styles.active : ''}`}
            onClick={() => setLang('ru')}
          >
            Русский
          </button>
        </div>
      )}
    </div>
  );
}
