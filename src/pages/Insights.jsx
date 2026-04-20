import React from 'react';
import { BarChart3, PieChart, TrendingUp, Activity, FileText, Image, Video, Music, MoreHorizontal } from 'lucide-react';
import { useFiles } from '../context/FileContext';

const Insights = () => {
  const { currentItems: files = [], storageUsage } = useFiles();

  const fileStats = [
    { label: 'Documents', count: files.filter(f => f.type?.startsWith('text') || f.name.endsWith('.pdf') || f.name.endsWith('.docx')).length, icon: FileText, color: '#3b82f6' },
    { label: 'Images', count: files.filter(f => f.type?.startsWith('image')).length, icon: Image, color: '#ec4899' },
    { label: 'Videos', count: files.filter(f => f.type?.startsWith('video')).length, icon: Video, color: '#f59e0b' },
    { label: 'Audio', count: files.filter(f => f.type?.startsWith('audio')).length, icon: Music, color: '#10b981' },
    { label: 'Others', count: files.filter(f => !f.type?.startsWith('image') && !f.type?.startsWith('video') && !f.type?.startsWith('audio') && !f.type?.startsWith('text')).length, icon: MoreHorizontal, color: '#6b7280' },
  ];

  const totalFiles = files.length;

  return (
    <div className="page-wrapper">
      <div className="page-title-section">
        <h2>Intelligence Lab</h2>
        <p>Advanced metrics and storage distribution analytics.</p>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon-wrap" style={{ background: 'var(--primary-light)' }}>
            <Activity size={20} color="var(--primary)" />
          </div>
          <div className="stat-info">
            <span className="stat-value">{totalFiles}</span>
            <span className="stat-label">Total Items</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-wrap" style={{ background: '#fef3c7' }}>
            <TrendingUp size={20} color="#d97706" />
          </div>
          <div className="stat-info">
            <span className="stat-value">{((storageUsage?.totalBytes || 0) / (1024 * 1024)).toFixed(1)} MB</span>
            <span className="stat-label">Total Weight</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-wrap" style={{ background: '#ecfdf5' }}>
            <PieChart size={20} color="#059669" />
          </div>
          <div className="stat-info">
            <span className="stat-value">{(((storageUsage?.totalBytes || 0) / (storageUsage?.limitBytes || 1)) * 100).toFixed(1)}%</span>
            <span className="stat-label">Utilization</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon-wrap" style={{ background: '#fef2f2' }}>
            <BarChart3 size={20} color="#dc2626" />
          </div>
          <div className="stat-info">
            <span className="stat-value">84%</span>
            <span className="stat-label">Health Score</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
        {/* Distribution Card */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>File Type Distribution</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {fileStats.map((stat, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: stat.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <stat.icon size={16} color={stat.color} />
                    </div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{stat.label}</span>
                  </div>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)' }}>{stat.count} items</span>
                </div>
                <div style={{ height: '8px', background: 'var(--hover-bg)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${totalFiles > 0 ? (stat.count / totalFiles) * 100 : 0}%`, 
                    height: '100%', 
                    background: stat.color,
                    borderRadius: '99px' 
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security / Health Card */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Cloud Sync Status</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Real-time synchronization efficiency across devices.</p>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem 0' }}>
            <div style={{ 
              width: '140px', height: '140px', borderRadius: '50%', 
              border: '10px solid var(--hover-bg)', borderTopColor: 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', position: 'relative'
            }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>98.2%</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>SYNCED</span>
            </div>
          </div>

          <button className="quick-action-btn primary" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
            Run Optimization Scan
          </button>
        </div>
      </div>
    </div>
  );
};

export default Insights;
