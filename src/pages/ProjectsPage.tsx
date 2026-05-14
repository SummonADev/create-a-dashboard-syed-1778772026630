import { projectsData } from '@/lib/data';
import { Project } from '@/types';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { Plus, Calendar } from 'lucide-react';
import styles from '@/pages/ProjectsPage.module.css';

function getStatusVariant(status: Project['status']): 'success' | 'warning' | 'neutral' {
  if (status === 'active') return 'success';
  if (status === 'paused') return 'warning';
  return 'neutral';
}

function getPriorityVariant(priority: Project['priority']): 'danger' | 'warning' | 'neutral' {
  if (priority === 'high') return 'danger';
  if (priority === 'medium') return 'warning';
  return 'neutral';
}

function getProgressColor(status: Project['status']): string {
  if (status === 'completed') return 'var(--color-success)';
  if (status === 'paused') return 'var(--color-warning)';
  return 'var(--color-primary)';
}

export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div>
          <h2 className={styles.heading}>All Projects</h2>
          <p className={styles.subheading}>{projectsData.length} projects total</p>
        </div>
        <button className={styles.addBtn}>
          <Plus size={16} />
          New Project
        </button>
      </div>

      <div className={styles.grid}>
        {projectsData.map((project) => (
          <div key={project.id} className={styles.card}>
            <div className={styles.cardTop}>
              <h3 className={styles.projectName}>{project.name}</h3>
              <div className={styles.badges}>
                <Badge variant={getPriorityVariant(project.priority)}>{project.priority}</Badge>
                <Badge variant={getStatusVariant(project.status)}>{project.status}</Badge>
              </div>
            </div>
            <p className={styles.description}>{project.description}</p>
            <div className={styles.progressSection}>
              <div className={styles.progressHeader}>
                <span className={styles.progressLabel}>Progress</span>
                <span className={styles.progressValue}>{project.progress}%</span>
              </div>
              <ProgressBar value={project.progress} color={getProgressColor(project.status)} />
            </div>
            <div className={styles.cardFooter}>
              <div className={styles.team}>
                {project.team.map((avatar, i) => (
                  <div key={i} className={styles.avatar} style={{ zIndex: project.team.length - i }}>
                    {avatar}
                  </div>
                ))}
              </div>
              <div className={styles.dueDate}>
                <Calendar size={12} />
                <span>{project.dueDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
