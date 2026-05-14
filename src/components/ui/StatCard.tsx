import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Ticket } from 'lucide-react';
import { StatCardData } from '@/types';
import styles from '@/components/ui/StatCard.module.css';
import clsx from 'clsx';

type StatCardProps = {
  data: StatCardData;
};

const iconMap: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign size={20} />,
  Users: <Users size={20} />,
  ShoppingCart: <ShoppingCart size={20} />,
  Ticket: <Ticket size={20} />,
};

export default function StatCard({ data }: StatCardProps) {
  const isPositive = data.change >= 0;

  return (
    <div className={clsx(styles.card, styles[data.color])}>
      <div className={styles.top}>
        <div className={clsx(styles.iconWrap, styles[`icon_${data.color}`])}>
          {iconMap[data.icon]}
        </div>
        <div className={clsx(styles.trend, isPositive ? styles.trendUp : styles.trendDown)}>
          {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          <span>{Math.abs(data.change)}%</span>
        </div>
      </div>
      <div className={styles.body}>
        <p className={styles.value}>{data.value}</p>
        <p className={styles.label}>{data.label}</p>
      </div>
      <p className={styles.footer}>{data.changeLabel}</p>
    </div>
  );
}
