import styles from '@/components/ui/ProgressBar.module.css';

type ProgressBarProps = {
  value: number;
  color?: string;
};

export default function ProgressBar({ value, color = 'var(--color-primary)' }: ProgressBarProps) {
  return (
    <div className={styles.track}>
      <div
        className={styles.fill}
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }}
      />
    </div>
  );
}
