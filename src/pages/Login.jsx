import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const validate = () => {
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (isRegister) {
        if (!name.trim()) return setError('Name is required');
        await register(name, email, password);
      } else {
        await login(email, password);
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h2>{isRegister ? 'Create Account' : 'File Hub Login'}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {isRegister ? 'Join us today!' : 'Enter your credentials to access your files'}
          </p>
        </div>
        
        {error && <div style={{ color: 'var(--danger)', fontSize: '0.8rem', textAlign: 'center' }}>{error}</div>}

        {isRegister && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Name</label>
            <input type="text" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required />
          </div>
        )}
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Email</label>
          <input type="text" placeholder="user@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>Password</label>
          <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        
        <button type="submit" style={{ marginTop: '1rem', padding: '0.75rem' }}>
          {isRegister ? 'Sign Up' : 'Sign In'}
        </button>

        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button type="button" onClick={() => setIsRegister(!isRegister)} style={{ background: 'none', color: 'var(--primary)', border: 'none', padding: 0 }}>
            {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
