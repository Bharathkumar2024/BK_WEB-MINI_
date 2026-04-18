import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useFiles } from '../context/FileContext';

const fmtBytes = (b) => {
  if (!b || b === 0) return '0 Bytes';
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(b) / Math.log(1024));
  return parseFloat((b / Math.pow(1024, i)).toFixed(2)) + ' ' + sizes[i];
};

const Settings = () => {
  const { user } = useAuth();
  const { storageUsage } = useFiles();
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState(user?.name || '');

  const usedPct = storageUsage.limitBytes
    ? Math.min((storageUsage.totalBytes / storageUsage.limitBytes) * 100, 100)
    : 0;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const cardStyle = {
    background: 'white',
    border: '1px solid var(--border-color)',
    borderRadius: '10px',
    overflow: 'hidden',
  };

  const cardHeadStyle = {
    padding: '0.875rem 1.25rem',
    borderBottom: '1px solid var(--border-color)',
    background: '#fafafa',
    fontWeight: 600,
    fontSize: '0.9rem',
    color: 'var(--text-main)',
  };

  const cardBodyStyle = {
    padding: '1.25rem',
  };

  return (
    <div className="page-wrapper">
      <div className="page-title-section">
        <h2>Settings</h2>
        <p>Account and storage</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '580px' }}>

        {/* Profile */}
        <div style={cardStyle}>
          <div style={cardHeadStyle}>Profile</div>
          <div style={cardBodyStyle}>
            {/* Avatar row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%',
                background: 'var(--primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontSize: '1rem', fontWeight: 700, flexShrink: 0,
              }}>
                {(user?.name || 'U').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
              </div>
              <div>
                <p style={{ fontWeight: 600, color: 'var(--text-main)', margin: 0, fontSize: '0.95rem' }}>{user?.name}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: 0 }}>{user?.email}</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#374151', marginBottom: '0.3rem' }}>
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  style={{
                    width: '100%', padding: '0.6rem 0.75rem',
                    border: '1px solid var(--border-color)', borderRadius: '7px',
                    background: '#fafafa', color: 'var(--text-main)',
                    fontSize: '0.875rem', outline: 'none', fontFamily: 'inherit',
                    boxSizing: 'border-box', maxWidth: '340px',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#374151', marginBottom: '0.3rem' }}>
                  Email
                </label>
                <input
                  type="text"
                  defaultValue={user?.email || ''}
                  readOnly
                  style={{
                    width: '100%', padding: '0.6rem 0.75rem',
                    border: '1px solid var(--border-color)', borderRadius: '7px',
                    background: '#f3f4f6', color: 'var(--text-muted)',
                    fontSize: '0.875rem', outline: 'none', fontFamily: 'inherit',
                    boxSizing: 'border-box', maxWidth: '340px', cursor: 'not-allowed',
                  }}
                />
                <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>Email cannot be changed.</p>
              </div>
            </div>

            <button
              onClick={handleSave}
              style={{
                marginTop: '1rem',
                padding: '0.55rem 1.1rem',
                background: saved ? '#059669' : 'var(--primary)',
                color: 'white', border: 'none', borderRadius: '7px',
                fontWeight: 600, fontSize: '0.855rem', cursor: 'pointer',
                fontFamily: 'inherit', transition: 'background 0.15s',
              }}
            >
              {saved ? 'Saved' : 'Save Changes'}
            </button>
          </div>
        </div>

        {/* Storage */}
        <div style={cardStyle}>
          <div style={cardHeadStyle}>Storage</div>
          <div style={cardBodyStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                {fmtBytes(storageUsage.totalBytes)} used of {fmtBytes(storageUsage.limitBytes)}
              </span>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-main)' }}>
                {usedPct.toFixed(1)}%
              </span>
            </div>
            <div style={{ height: '8px', background: 'var(--hover-bg)', borderRadius: '99px', overflow: 'hidden' }}>
              <div style={{
                width: `${usedPct}%`,
                height: '100%',
                background: usedPct > 90 ? '#ef4444' : usedPct > 70 ? '#f59e0b' : 'var(--primary)',
                borderRadius: '99px',
              }} />
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '0.625rem' }}>
              {fmtBytes(Math.max(0, storageUsage.limitBytes - storageUsage.totalBytes))} free
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;
