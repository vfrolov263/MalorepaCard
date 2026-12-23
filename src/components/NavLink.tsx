import { useLang } from '@/content/translations/LangContext';
import styles from './Link.module.css';

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}

export function NavLink({ to, children, active, className }: NavLinkProps) {
  const { lang } = useLang();
  const href = `/${lang}/${to.replace(/^\//, '')}`;

  return (
    <a
      href={href}
      className={`${styles.link} ${className || ''}`}
      style={{ ...(active ? { color: 'var(--accent)' } : {}) }}
    >
      {children}
    </a>
  );
}
