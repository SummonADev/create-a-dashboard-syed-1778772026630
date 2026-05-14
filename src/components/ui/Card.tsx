import { ReactNode } from 'react';
import styles from '@/components/ui/Card.module.css';

type CardProps = {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
};

export default function Card({ title, subtitle, children, action }: CardProps) {
  return (
    <div className={styles.card}>
      {(title || action) && (
        <div className={styles.header}>
          <div>
            {title && <h3 className={styles.title}>{title}</h3>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {action && <div className={styles.action}>{action}</div>}
        </div>
      )}
      <div className={styles.body}>{children}</div>
    </div>
  );
}
