import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFiles } from '../context/FileContext';
import { useAuth } from '../context/AuthContext';
import { ChevronRight, Menu, Search, LogOut } from 'lucide-react';

const Header = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const { breadcrumbs, navigateTo } = useFiles();
  const { logout, user } = useAuth();
  const [searchFocused, setSearchFocused] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  const getInitials = (name) =>
    (name || 'U').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const btnBase = {
    background: 'none',
    border: '1px solid var(--border-color)',
    color: 'var(--text-muted)',
    padding: '6px 8px',
    display: 'flex', alignItems: 'center',
    borderRadius: '7px', cursor: 'pointer',
    transition: 'background 0.1s',
  };

  return (
    <div className="header flex-between">

      {/* Left: hamburger + breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
        <button
          className="hamburger-btn"
          onClick={onMenuClick}
          style={{ ...btnBase, display: 'none' }}
        >
          <Menu size={18} />
        </button>

        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2px', overflow: 'hidden' }}>
          <button
            onClick={() => navigateTo(null)}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', padding: '3px 6px', fontSize: '0.83rem', fontWeight: 500, borderRadius: '5px', cursor: 'pointer' }}
          >
            Root
          </button>
          {breadcrumbs && breadcrumbs.map(bc => (
            <div key={bc.id} style={{ display: 'flex', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
              <ChevronRight size={13} color="var(--text-light)" />
              <button
                onClick={() => navigateTo(bc.id)}
                style={{ background: 'none', border: 'none', color: 'var(--text-main)', padding: '3px 6px', fontSize: '0.83rem', fontWeight: 600, borderRadius: '5px', cursor: 'pointer', maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
              >
                {bc.name}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Right: search + user */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexShrink: 0 }}>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.4rem',
          background: searchFocused ? 'white' : 'var(--hover-bg)',
          border: `1px solid ${searchFocused ? 'var(--primary)' : 'transparent'}`,
          borderRadius: '7px', padding: '0.4rem 0.75rem',
          transition: 'all 0.15s',
          width: searchFocused ? '200px' : '170px',
        }}>
          <Search size={13} color={searchFocused ? 'var(--primary)' : 'var(--text-light)'} style={{ flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search files…"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '0.83rem', color: 'var(--text-main)', width: '100%', fontFamily: 'inherit', padding: 0 }}
          />
        </div>

        {/* Divider */}
        <div style={{ width: '1px', height: '22px', background: 'var(--border-color)' }} />

        {/* Avatar + name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%',
            background: 'var(--primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: '0.72rem', fontWeight: 700, flexShrink: 0,
          }}>
            {getInitials(user?.name)}
          </div>
          {user && (
            <span style={{ fontSize: '0.83rem', fontWeight: 600, color: 'var(--text-main)' }}>
              {user.name}
            </span>
          )}
          <button
            onClick={handleLogout}
            title="Logout"
            style={btnBase}
            onMouseEnter={e => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.borderColor = '#fca5a5'; e.currentTarget.style.color = '#ef4444'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
