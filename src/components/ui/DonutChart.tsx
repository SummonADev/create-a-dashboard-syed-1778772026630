import { ChartDataPoint } from '@/types';
import styles from '@/components/ui/DonutChart.module.css';

type DonutChartProps = {
  data: ChartDataPoint[];
};

const COLORS = [
  'var(--color-primary)',
  'var(--color-accent)',
  'var(--color-warning)',
  'var(--color-danger)',
  'var(--color-success)',
];

export default function DonutChart({ data }: DonutChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const radius = 60;
  const cx = 80;
  const cy = 80;
  const strokeWidth = 18;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  const segments = data.map((d, i) => {
    const fraction = d.value / total;
    const seg = {
      dasharray: `${fraction * circumference} ${circumference}`,
      dashoffset: -offset * circumference,
      color: COLORS[i % COLORS.length],
      label: d.label,
      value: d.value,
      percent: Math.round(fraction * 100),
    };
    offset += fraction;
    return seg;
  });

  return (
    <div className={styles.wrapper}>
      <div className={styles.chart}>
        <svg viewBox="0 0 160 160" className={styles.svg}>
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="var(--color-surface-2)"
            strokeWidth={strokeWidth}
          />
          {segments.map((seg, i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeDasharray={seg.dasharray}
              strokeDashoffset={seg.dashoffset}
              style={{ transform: 'rotate(-90deg)', transformOrigin: `${cx}px ${cy}px` }}
            />
          ))}
          <text x={cx} y={cy - 6} textAnchor="middle" className={styles.totalValue}>{total}%</text>
          <text x={cx} y={cy + 14} textAnchor="middle" className={styles.totalLabel}>Total</text>
        </svg>
      </div>
      <div className={styles.legend}>
        {segments.map((seg, i) => (
          <div key={i} className={styles.legendItem}>
            <span className={styles.dot} style={{ background: seg.color }} />
            <span className={styles.legendLabel}>{seg.label}</span>
            <span className={styles.legendValue}>{seg.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
