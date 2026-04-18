import { useNavigate } from 'react-router-dom';
import { Cloud, Folder, Shield, HardDrive, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Landing.css';

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="landing-page">
      <header className="landing-nav-wrap">
        <nav className="landing-nav">
          <div className="brand-wrap">
            <Cloud size={26} className="brand-icon" />
            <h2>File Hub</h2>
          </div>
          <div className="nav-actions">
            {user ? (
              <button onClick={() => navigate('/dashboard')} className="nav-btn ghost-btn">Dashboard</button>
            ) : (
              <>
                <button onClick={() => navigate('/login')} className="nav-btn ghost-btn">Log In</button>
                <button onClick={() => navigate('/login')} className="nav-btn solid-btn">Sign Up Free</button>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="landing-main">
        <section className="hero-content">
          <h1>
            The minimal, smart, and
            <span> secure </span>
            cloud storage.
          </h1>
          <p>
            File Hub is a Google Drive alternative that respects your speed and
            organization. Host media, organize instantly into folders, and manage
            file meta-properties natively.
          </p>
          <div className="hero-actions">
            <button
              onClick={() => navigate(user ? '/dashboard' : '/login')}
              className="hero-cta"
            >
              {user ? 'Go to Dashboard' : 'Get Started Now'}
            </button>
          </div>
        </section>

        <section className="features-section">
          <h2>Powerful Features, Minimal Design</h2>

          <div className="feature-grid">
            <article className="feature-card">
              <Folder size={32} className="feature-icon" />
              <h3>Deep Folder Structures</h3>
              <p>
                Organize your files cleanly with infinite levels of folders and reliable breadcrumb navigation.
              </p>
            </article>

            <article className="feature-card">
              <Zap size={32} className="feature-icon" />
              <h3>Instant Media Previews</h3>
              <p>
                Don&apos;t waste time downloading to verify files. Hover media items and preview them instantly.
              </p>
            </article>

            <article className="feature-card">
              <HardDrive size={32} className="feature-icon" />
              <h3>Robust File Handling</h3>
              <p>
                Complete REST architecture running MongoDB mappings so your files and metadata stay consistent.
              </p>
            </article>

            <article className="feature-card">
              <Shield size={32} className="feature-icon" />
              <h3>Security Built-in</h3>
              <p>
                Backed by JWT authentication with encrypted password storage and safe API boundaries.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        &copy; {new Date().getFullYear()} File Hub. For demonstration purposes strictly.
      </footer>
    </div>
  );
};

export default Landing;
