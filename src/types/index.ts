export type StatCardData = {
  id: string;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  color: 'primary' | 'accent' | 'warning' | 'danger' | 'success';
};

export type ActivityItem = {
  id: string;
  user: string;
  avatar: string;
  action: string;
  target: string;
  time: string;
  type: 'commit' | 'deploy' | 'review' | 'comment' | 'bug';
};

export type Project = {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'completed';
  progress: number;
  team: string[];
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'online' | 'away' | 'offline';
  email: string;
  projects: number;
  joined: string;
};

export type ChartDataPoint = {
  label: string;
  value: number;
  secondary?: number;
};
