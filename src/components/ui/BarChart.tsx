import { ChartDataPoint } from '@/types';
import styles from '@/components/ui/BarChart.module.css';

type BarChartProps = {
  data: ChartDataPoint[];
  color?: string;
  secondaryColor?: string;
  showSecondary?: boolean;
  height?: number;
};

export default function BarChart({
  data,
  color = 'var(--color-primary)',
  secondaryColor = 'var(--color-accent)',
  showSecondary = false,
  height = 160,
}: BarChartProps) {
  const maxValue = Math.max(...data.map((d) => Math.max(d.value, d.secondary || 0)));

  return (
    <div className={styles.chart} style={{ height }}>
      <div className={styles.bars}>
        {data.map((point, i) => {
          const primaryHeight = (point.value / maxValue) * 100;
          const secondaryHeight = ((point.secondary || 0) / maxValue) * 100;
          return (
            <div key={i} className={styles.group}>
              <div className={styles.barWrap}>
                {showSecondary && (
                  <div
                    className={styles.bar}
                    style={{
                      height: `${secondaryHeight}%`,
                      background: secondaryColor,
                      opacity: 0.5,
                    }}
                    title={`${point.label}: ${point.secondary}`}
                  />
                )}
                <div
                  className={styles.bar}
                  style={{
                    height: `${primaryHeight}%`,
                    background: color,
                  }}
                  title={`${point.label}: ${point.value}`}
                />
              </div>
              <span className={styles.label}>{point.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
