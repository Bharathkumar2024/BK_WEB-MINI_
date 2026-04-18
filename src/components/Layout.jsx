import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import UploadToast from './UploadToast';

const Layout = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-container">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

      <div className="main-content">
        <Header onMenuClick={() => setSidebarOpen(prev => !prev)} />
        <div className="page-content">
          <div key={location.pathname} className="route-slide-page">
            <Outlet />
          </div>
        </div>
      </div>

      {/* Global upload feedback toast */}
      <UploadToast />
    </div>
  );
};

export default Layout;
