import Card from '@/components/ui/Card';
import BarChart from '@/components/ui/BarChart';
import LineChart from '@/components/ui/LineChart';
import { revenueData, trafficData } from '@/lib/data';
import styles from '@/pages/AnalyticsPage.module.css';

const weeklyConversions = [
  { label: 'Mon', value: 320 },
  { label: 'Tue', value: 450 },
  { label: 'Wed', value: 380 },
  { label: 'Thu', value: 520 },
  { label: 'Fri', value: 490 },
  { label: 'Sat', value: 230 },
  { label: 'Sun', value: 180 },
];

const metricCards = [
  { label: 'Page Views', value: '1.2M', change: '+14%', color: 'var(--color-primary)' },
  { label: 'Sessions', value: '842K', change: '+9%', color: 'var(--color-accent)' },
  { label: 'Bounce Rate', value: '32.4%', change: '-5%', color: 'var(--color-warning)' },
  { label: 'Avg. Duration', value: '4m 12s', change: '+7%', color: 'var(--color-success)' },
];

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.metricsRow}>
        {metricCards.map((m) => (
          <div key={m.label} className={styles.metricCard}>
            <div className={styles.metricTop}>
              <span className={styles.metricLabel}>{m.label}</span>
              <span className={styles.metricChange} style={{ color: m.change.startsWith('+') ? 'var(--color-success)' : 'var(--color-danger)' }}>
                {m.change}
              </span>
            </div>
            <p className={styles.metricValue} style={{ color: m.color }}>{m.value}</p>
          </div>
        ))}
      </div>

      <div className={styles.chartsRow}>
        <Card title="Revenue Trend" subtitle="Monthly breakdown">
          <LineChart data={revenueData} height={200} />
        </Card>
        <Card title="Daily Conversions" subtitle="This week">
          <BarChart data={weeklyConversions} color="var(--color-warning)" height={200} />
        </Card>
      </div>

      <Card title="Weekly Traffic" subtitle="Unique visitors per day">
        <BarChart data={trafficData} color="var(--color-accent)" height={200} />
      </Card>
    </div>
  );
}
