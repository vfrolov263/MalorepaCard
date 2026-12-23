import { translations } from '@/content/translations';
import { useLang } from '@/content/translations/LangContext';
import styles from './HeroSection.module.css';

export function HeroSection() {
  const { lang } = useLang();
  const hero = translations[lang].hero;

  return (
    <section className={styles.section} id="home">
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.role}>{hero.role}</span>
          <h1 className={styles.name}>{hero.name}</h1>
          <p className={styles.tagline}>{hero.tagline}</p>
          <p className={styles.description}>{hero.description}</p>
          <div className={styles.cta}>
            {hero.cta}
            <span className={styles.arrow}>▼</span>
          </div>
        </div>
        <div className={styles.photo}>
          <span className={styles.photoPlaceholder}>Фото</span>
        </div>
      </div>
    </section>
  );
}
