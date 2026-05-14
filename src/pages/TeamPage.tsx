import { teamData } from '@/lib/data';
import { TeamMember } from '@/types';
import Badge from '@/components/ui/Badge';
import { Mail, Briefcase } from 'lucide-react';
import styles from '@/pages/TeamPage.module.css';
import clsx from 'clsx';

function getStatusVariant(status: TeamMember['status']): 'success' | 'warning' | 'neutral' {
  if (status === 'online') return 'success';
  if (status === 'away') return 'warning';
  return 'neutral';
}

export default function TeamPage() {
  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div>
          <h2 className={styles.heading}>Team Members</h2>
          <p className={styles.subheading}>{teamData.length} members</p>
        </div>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{teamData.filter(m => m.status === 'online').length}</span>
            <span className={styles.statLabel}>Online</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statValue}>{teamData.filter(m => m.status === 'away').length}</span>
            <span className={styles.statLabel}>Away</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statValue}>{teamData.filter(m => m.status === 'offline').length}</span>
            <span className={styles.statLabel}>Offline</span>
          </div>
        </div>
      </div>

      <div className={styles.grid}>
        {teamData.map((member) => (
          <div key={member.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.avatarWrap}>
                <div className={styles.avatar}>{member.avatar}</div>
                <div className={clsx(styles.statusDot, styles[member.status])} />
              </div>
              <div className={styles.memberInfo}>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberRole}>{member.role}</p>
              </div>
              <Badge variant={getStatusVariant(member.status)}>{member.status}</Badge>
            </div>

            <div className={styles.details}>
              <div className={styles.detailItem}>
                <Mail size={13} className={styles.detailIcon} />
                <span className={styles.detailText}>{member.email}</span>
              </div>
              <div className={styles.detailItem}>
                <Briefcase size={13} className={styles.detailIcon} />
                <span className={styles.detailText}>{member.projects} active projects</span>
              </div>
            </div>

            <div className={styles.footer}>
              <span className={styles.joinedText}>Joined {member.joined}</span>
              <button className={styles.messageBtn}>Message</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
