import { Search, Bell, Sun } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import styles from '@/components/layout/Header.module.css';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/analytics': 'Analytics',
  '/projects': 'Projects',
  '/team': 'Team',
  '/settings': 'Settings',
};

export default function Header() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || 'Dashboard';

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>Welcome back, John 👋</p>
      </div>
      <div className={styles.right}>
        <div className={styles.search}>
          <Search size={15} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search..."
            className={styles.searchInput}
          />
        </div>
        <button className={styles.iconBtn}>
          <Bell size={18} />
          <span className={styles.badge}>3</span>
        </button>
        <button className={styles.iconBtn}>
          <Sun size={18} />
        </button>
      </div>
    </header>
  );
}
