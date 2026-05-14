import { useState } from 'react';
import styles from '@/pages/SettingsPage.module.css';
import { User, Bell, Shield, Palette, Globe } from 'lucide-react';
import clsx from 'clsx';

type Tab = {
  id: string;
  label: string;
  icon: React.ReactNode;
};

const tabs: Tab[] = [
  { id: 'profile', label: 'Profile', icon: <User size={16} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
  { id: 'security', label: 'Security', icon: <Shield size={16} /> },
  { id: 'appearance', label: 'Appearance', icon: <Palette size={16} /> },
  { id: 'integrations', label: 'Integrations', icon: <Globe size={16} /> },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className={styles.page}>
      <div className={styles.sidebar}>
        <h2 className={styles.heading}>Settings</h2>
        <nav className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={clsx(styles.tab, activeTab === tab.id && styles.tabActive)}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className={styles.tabIcon}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className={styles.content}>
        {activeTab === 'profile' && <ProfileSettings />}
        {activeTab === 'notifications' && <NotificationSettings />}
        {activeTab === 'security' && <SecuritySettings />}
        {activeTab === 'appearance' && <AppearanceSettings />}
        {activeTab === 'integrations' && <IntegrationSettings />}
      </div>
    </div>
  );
}

function ProfileSettings() {
  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>Profile Information</h3>
      <p className={styles.sectionDesc}>Update your personal details and public profile.</p>

      <div className={styles.avatarSection}>
        <div className={styles.bigAvatar}>JD</div>
        <div>
          <button className={styles.btnPrimary}>Change Photo</button>
          <p className={styles.hint}>JPG, PNG or GIF. Max 2MB.</p>
        </div>
      </div>

      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>First Name</label>
          <input className={styles.input} type="text" defaultValue="John" />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Last Name</label>
          <input className={styles.input} type="text" defaultValue="Doe" />
        </div>
        <div className={styles.formGroup} style={{ gridColumn: 'span 2' }}>
          <label className={styles.label}>Email Address</label>
          <input className={styles.input} type="email" defaultValue="john.doe@company.com" />
        </div>
        <div className={styles.formGroup} style={{ gridColumn: 'span 2' }}>
          <label className={styles.label}>Bio</label>
          <textarea className={styles.textarea} rows={3} defaultValue="Administrator at Company HQ." />
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.btnSecondary}>Cancel</button>
        <button className={styles.btnPrimary}>Save Changes</button>
      </div>
    </div>
  );
}

function NotificationSettings() {
  const [settings, setSettings] = useState({
    email: true,
    push: true,
    deployments: true,
    mentions: true,
    reviews: false,
    marketing: false,
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const items = [
    { key: 'email' as const, label: 'Email Notifications', desc: 'Get notified via email for important updates' },
    { key: 'push' as const, label: 'Push Notifications', desc: 'Browser push notifications for real-time alerts' },
    { key: 'deployments' as const, label: 'Deployment Alerts', desc: 'Notify when deployments succeed or fail' },
    { key: 'mentions' as const, label: 'Mentions', desc: 'When someone mentions you in a comment' },
    { key: 'reviews' as const, label: 'Code Reviews', desc: 'PR review requests and approvals' },
    { key: 'marketing' as const, label: 'Marketing Emails', desc: 'Product updates and newsletters' },
  ];

  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>Notification Preferences</h3>
      <p className={styles.sectionDesc}>Choose how and when you receive notifications.</p>
      <div className={styles.toggleList}>
        {items.map((item) => (
          <div key={item.key} className={styles.toggleItem}>
            <div>
              <p className={styles.toggleLabel}>{item.label}</p>
              <p className={styles.toggleDesc}>{item.desc}</p>
            </div>
            <button
              className={clsx(styles.toggle, settings[item.key] && styles.toggleOn)}
              onClick={() => toggle(item.key)}
            >
              <span className={styles.toggleThumb} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecuritySettings() {
  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>Security Settings</h3>
      <p className={styles.sectionDesc}>Manage your password and account security.</p>

      <div className={styles.formGrid}>
        <div className={styles.formGroup} style={{ gridColumn: 'span 2' }}>
          <label className={styles.label}>Current Password</label>
          <input className={styles.input} type="password" placeholder="Enter current password" />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>New Password</label>
          <input className={styles.input} type="password" placeholder="Min 8 characters" />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Confirm Password</label>
          <input className={styles.input} type="password" placeholder="Repeat new password" />
        </div>
      </div>

      <div className={styles.securityBlock}>
        <div className={styles.securityInfo}>
          <h4 className={styles.securityTitle}>Two-Factor Authentication</h4>
          <p className={styles.securityDesc}>Add an extra layer of security to your account.</p>
        </div>
        <button className={styles.btnPrimary}>Enable 2FA</button>
      </div>

      <div className={styles.actions}>
        <button className={styles.btnSecondary}>Cancel</button>
        <button className={styles.btnPrimary}>Update Password</button>
      </div>
    </div>
  );
}

function AppearanceSettings() {
  const [theme, setTheme] = useState('dark');
  const themes = [
    { id: 'dark', label: 'Dark', desc: 'Dark background with light text' },
    { id: 'light', label: 'Light', desc: 'Light background with dark text' },
    { id: 'system', label: 'System', desc: 'Follow operating system preference' },
  ];

  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>Appearance</h3>
      <p className={styles.sectionDesc}>Customize how the dashboard looks for you.</p>
      <div className={styles.themeGrid}>
        {themes.map((t) => (
          <button
            key={t.id}
            className={clsx(styles.themeCard, theme === t.id && styles.themeCardActive)}
            onClick={() => setTheme(t.id)}
          >
            <span className={styles.themeLabel}>{t.label}</span>
            <span className={styles.themeDesc}>{t.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function IntegrationSettings() {
  const integrations = [
    { name: 'GitHub', desc: 'Connect your GitHub repositories', connected: true, color: '#6c63ff' },
    { name: 'Slack', desc: 'Get notifications in Slack channels', connected: true, color: '#4A154B' },
    { name: 'Jira', desc: 'Sync issues and project tracking', connected: false, color: '#0052CC' },
    { name: 'Figma', desc: 'Import designs and assets', connected: false, color: '#F24E1E' },
  ];

  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>Integrations</h3>
      <p className={styles.sectionDesc}>Connect third-party tools and services.</p>
      <div className={styles.integrationList}>
        {integrations.map((item) => (
          <div key={item.name} className={styles.integrationItem}>
            <div className={styles.integrationIcon} style={{ background: item.color + '22', color: item.color }}>
              {item.name[0]}
            </div>
            <div className={styles.integrationInfo}>
              <p className={styles.integrationName}>{item.name}</p>
              <p className={styles.integrationDesc}>{item.desc}</p>
            </div>
            <button
              className={clsx(styles.integrationBtn, item.connected ? styles.integrationBtnConnected : styles.integrationBtnDisconnect)}
            >
              {item.connected ? 'Connected' : 'Connect'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
