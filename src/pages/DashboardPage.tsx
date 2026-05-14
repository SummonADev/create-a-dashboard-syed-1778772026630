import { statsData, revenueData, trafficData, activityData, categoryData } from '@/lib/data';
import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import BarChart from '@/components/ui/BarChart';
import LineChart from '@/components/ui/LineChart';
import DonutChart from '@/components/ui/DonutChart';
import { ActivityItem } from '@/types';
import { GitCommitHorizontal, Rocket, MessageSquare, Bug, Star } from 'lucide-react';
import styles from '@/pages/DashboardPage.module.css';

const activityIcons: Record<ActivityItem['type'], React.ReactNode> = {
  commit: <GitCommitHorizontal size={14} />,
  deploy: <Rocket size={14} />,
  review: <Star size={14} />,
  comment: <MessageSquare size={14} />,
  bug: <Bug size={14} />,
};

const activityColors: Record<ActivityItem['type'], string> = {
  commit: 'var(--color-primary)',
  deploy: 'var(--color-accent)',
  review: 'var(--color-warning)',
  comment: 'var(--color-success)',
  bug: 'var(--color-danger)',
};

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      {/* Stats Row */}
      <div className={styles.statsGrid}>
        {statsData.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className={styles.chartsRow}>
        <Card
          title="Revenue Overview"
          subtitle="Monthly revenue vs previous period"
          action={<span className={styles.periodTag}>Last 7 months</span>}
        >
          <BarChart data={revenueData} showSecondary height={180} />
        </Card>
        <Card
          title="Weekly Traffic"
          subtitle="Unique visitors this week"
        >
          <LineChart data={trafficData} color="var(--color-accent)" height={180} />
        </Card>
      </div>

      {/* Bottom Row */}
      <div className={styles.bottomRow}>
        <Card
          title="Recent Activity"
          subtitle="Latest team actions"
        >
          <div className={styles.activityList}>
            {activityData.map((item) => (
              <div key={item.id} className={styles.activityItem}>
                <div
                  className={styles.activityIcon}
                  style={{ background: activityColors[item.type] + '22', color: activityColors[item.type] }}
                >
                  {activityIcons[item.type]}
                </div>
                <div className={styles.activityBody}>
                  <p className={styles.activityText}>
                    <span className={styles.activityUser}>{item.user}</span>
                    {' '}{item.action}{' '}
                    <span className={styles.activityTarget}>{item.target}</span>
                  </p>
                  <span className={styles.activityTime}>{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Sales by Category"
          subtitle="Distribution this month"
        >
          <DonutChart data={categoryData} />
        </Card>
      </div>
    </div>
  );
}
