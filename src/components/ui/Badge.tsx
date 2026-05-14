import clsx from 'clsx';
import styles from '@/components/ui/Badge.module.css';

type BadgeProps = {
  variant?: 'primary' | 'accent' | 'warning' | 'danger' | 'success' | 'neutral';
  children: React.ReactNode;
};

export default function Badge({ variant = 'neutral', children }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[variant])}>{children}</span>
  );
}
