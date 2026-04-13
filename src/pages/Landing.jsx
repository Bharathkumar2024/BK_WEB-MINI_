import { useNavigate } from 'react-router-dom';
import { Cloud, Lock, Zap, File as FileIcon, Folder, Shield, HardDrive } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background-color)', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar Minimal */}
      <div style={{ padding: '1rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--header-bg)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Cloud size={28} color="var(--primary)" />
          <h2 style={{ color: 'var(--text-main)', margin: 0 }}>File Hub</h2>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {user ? (
            <button onClick={() => navigate('/dashboard')} style={{ padding: '0.5rem 1rem' }}>Dashboard</button>
          ) : (
            <>
              <button onClick={() => navigate('/login')} style={{ background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}>Log In</button>
              <button onClick={() => navigate('/login')}>Sign Up Free</button>
            </>
          )}
        </div>
      </div>

      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: 'var(--text-main)', maxWidth: '800px', lineHeight: '1.2' }}>
          The minimal, smart, and <span style={{ color: 'var(--primary)' }}>secure</span> cloud storage.
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '3rem', lineHeight: '1.6' }}>
          File Hub is a Google Drive alternative that respects your speed and organization. Host media, organize instantly into folders, and manage file meta-properties natively.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => navigate(user ? '/dashboard' : '/login')} 
            style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', borderRadius: '8px', boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.39)' }}
          >
            {user ? 'Go to Dashboard' : 'Get Started Now'}
          </button>
        </div>

        {/* Features Sub-section */}
        <div style={{ marginTop: '5rem', width: '100%', maxWidth: '1000px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '3rem', color: 'var(--text-main)' }}>Powerful Features, Minimal Design</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', textAlign: 'left' }}>
            
            <div style={{ background: 'var(--header-bg)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
              <Folder size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Deep Folder Structures</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>Organize your files cleanly with infinite levels of folders and reliable breadcrumb navigation.</p>
            </div>

            <div style={{ background: 'var(--header-bg)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
              <Zap size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Instant Media Previews</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>Don't waste time downloading to verify files. Just hover over media items to pop them open visually.</p>
            </div>

            <div style={{ background: 'var(--header-bg)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
              <HardDrive size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Robust File Handling</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>Complete REST architecture running MongoDB mappings meaning your bytes are parsed flawlessly and quickly.</p>
            </div>

            <div style={{ background: 'var(--header-bg)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}>
              <Shield size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Security Built-in</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>Backed securely by stateless JWT Authentication with encrypted password structures.</p>
            </div>

          </div>
        </div>
      </div>
      
      {/* Footer Minimal */}
      <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', marginTop: 'auto' }}>
        &copy; {new Date().getFullYear()} File Hub. For demonstration purposes strictly.
      </footer>
    </div>
  );
};

export default Landing;
