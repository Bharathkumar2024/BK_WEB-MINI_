import { NavLink } from 'react-router-dom';
import { Home, Clock, Star, WifiOff, Image, Trash2, Settings, Folder, X, HardDrive, BarChart3, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { useFiles } from '../context/FileContext';

const navItems = [
  { to: '/dashboard',           label: 'Home',           icon: Home,    end: true },
  { to: '/dashboard/recent',    label: 'Recent',         icon: Clock           },
  { to: '/dashboard/favorites', label: 'Favorites',      icon: Star            },
  { to: '/dashboard/media',     label: 'Media',          icon: Image           },
  { to: '/dashboard/insights',  label: 'Insights',       icon: BarChart3       },
  { to: '/dashboard/vault',     label: 'Quantum Vault', icon: ShieldCheck     },
  { to: '/dashboard/ai',         label: 'AI Workspace',   icon: Sparkles        },
  { to: '/dashboard/transfer',   label: 'Transfer Hub',   icon: Send            },
  { to: '/dashboard/offline',   label: 'Offline',        icon: WifiOff         },
  { to: '/dashboard/trash',     label: 'Trash',          icon: Trash2          },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { storageUsage } = useFiles();

  const fmtBytes = (b) => {
    if (!b) return '0 B';
    if (b < 1073741824) return (b / 1048576).toFixed(1) + ' MB';
    return (b / 1073741824).toFixed(2) + ' GB';
  };

  const usedPct = storageUsage?.limitBytes
    ? Math.min(((storageUsage?.totalBytes || 0) / storageUsage.limitBytes) * 100, 100)
    : 0;

  return (
    <aside className={`sidebar${isOpen ? ' sidebar--open' : ''}`}>

      {/* Logo */}
      <div className="sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Folder size={18} color="var(--primary)" />
          <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>File Hub</span>
        </div>
        <button
          className="sidebar-close-btn"
          onClick={onClose}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', color: 'var(--text-muted)' }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Nav */}
      <nav style={{ padding: '0.5rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '1px' }}>
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              padding: '0.6rem 0.75rem',
              borderRadius: '7px',
              textDecoration: 'none',
              fontWeight: isActive ? 600 : 400,
              fontSize: '0.875rem',
              color: isActive ? 'var(--primary)' : 'var(--text-main)',
              background: isActive ? 'var(--primary-light)' : 'transparent',
            })}
          >
            {({ isActive }) => (
              <>
                <Icon size={16} color={isActive ? 'var(--primary)' : 'var(--text-muted)'} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div style={{ height: '1px', background: 'var(--border-color)', margin: '0.5rem 0.75rem' }} />

      {/* Settings */}
      <nav style={{ padding: '0 0.75rem' }}>
        <NavLink
          to="/dashboard/settings"
          onClick={onClose}
          style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: '0.65rem',
            padding: '0.6rem 0.75rem', borderRadius: '7px',
            textDecoration: 'none',
            fontWeight: isActive ? 600 : 400,
            fontSize: '0.875rem',
            color: isActive ? 'var(--primary)' : 'var(--text-main)',
            background: isActive ? 'var(--primary-light)' : 'transparent',
          })}
        >
          {({ isActive }) => (
            <>
              <Settings size={16} color={isActive ? 'var(--primary)' : 'var(--text-muted)'} />
              <span>Settings</span>
            </>
          )}
        </NavLink>
      </nav>

      {/* Storage footer */}
      <div style={{ marginTop: 'auto', padding: '1rem 0.75rem 1.25rem' }}>
        <div style={{ padding: '0.875rem', background: 'var(--hover-bg)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
            <HardDrive size={13} color="var(--text-muted)" />
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Storage</span>
          </div>
          <div style={{ height: '5px', background: '#e5e7eb', borderRadius: '99px', overflow: 'hidden', marginBottom: '0.4rem' }}>
            <div style={{ width: `${usedPct}%`, height: '100%', background: 'var(--primary)', borderRadius: '99px' }} />
          </div>
          <p style={{ fontSize: '0.73rem', color: 'var(--text-light)' }}>
            {fmtBytes(storageUsage?.totalBytes || 0)} of {fmtBytes(storageUsage?.limitBytes || 0)}
          </p>
        </div>
      </div>

    </aside>
  );
};

export default Sidebar;
