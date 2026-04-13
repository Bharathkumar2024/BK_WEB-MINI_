import { NavLink } from 'react-router-dom';
import { Home, Clock, Settings, Folder } from 'lucide-react';

const Sidebar = () => {
  const activeStyle = {
    backgroundColor: 'var(--hover-bg)',
    color: 'var(--primary)',
    fontWeight: 'bold',
    borderRadius: '4px',
  };

  return (
    <div className="sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', padding: '0.5rem' }}>
        <Folder size={24} color="var(--primary)" />
        <h2 style={{ fontSize: '1.25rem' }}>File Hub</h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <NavLink 
          to="/dashboard" 
          end
          style={({ isActive }) => ({ ...isActive ? activeStyle : {}, padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' })}
        >
          <Home size={20} />
          <span>Home</span>
        </NavLink>
        <NavLink 
          to="/dashboard/recent" 
          style={({ isActive }) => ({ ...isActive ? activeStyle : {}, padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' })}
        >
          <Clock size={20} />
          <span>Recent</span>
        </NavLink>
        <NavLink 
          to="/dashboard/settings" 
          style={({ isActive }) => ({ ...isActive ? activeStyle : {}, padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' })}
        >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
