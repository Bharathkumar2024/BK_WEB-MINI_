import { useNavigate } from 'react-router-dom';
import { useFiles } from '../context/FileContext';
import { useAuth } from '../context/AuthContext';
import { ChevronRight } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const { breadcrumbs, navigateTo } = useFiles();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="header flex-between">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <button 
          onClick={() => navigateTo(null)}
          style={{ background: 'none', color: 'var(--text-main)', padding: '0', border: 'none' }}
        >
          Root
        </button>
        {breadcrumbs && breadcrumbs.map(bc => (
          <div key={bc.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ChevronRight size={16} color="var(--text-muted)" />
            <button 
              onClick={() => navigateTo(bc.id)}
              style={{ background: 'none', color: 'var(--text-main)', padding: '0', border: 'none' }}
            >
              {bc.name}
            </button>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {user && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user.name}</span>}
        <button onClick={handleLogout} style={{ background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;
