import React, { useState } from 'react';
import { ShieldCheck, Lock, Unlock, Key, Fingerprint, Eye, EyeOff, AlertCircle } from 'lucide-react';

const Vault = () => {
  const [isLocked, setIsLocked] = useState(true);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [showPin, setShowPin] = useState(false);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pin === '1234') {
      setIsLocked(false);
      setError('');
    } else {
      setError('Invalid Access Token');
      setPin('');
    }
  };

  const vaultFiles = [
    { name: 'Financial_Statement_2024.pdf', size: '2.4 MB', date: '2024-03-15' },
    { name: 'Identity_Proof_Scan.jpg', size: '1.1 MB', date: '2024-01-10' },
    { name: 'Private_Project_Keys.txt', size: '4 KB', date: '2024-04-02' },
  ];

  if (isLocked) {
    return (
      <div className="page-wrapper" style={{ height: 'calc(100vh - 120px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ 
          width: '100%', maxWidth: '400px', padding: '2.5rem', 
          background: 'var(--card-bg)', border: '1px solid var(--border-color)', 
          borderRadius: '16px', textAlign: 'center', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)'
        }}>
          <div style={{ 
            width: '64px', height: '64px', borderRadius: '50%', background: 'var(--primary-light)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem'
          }}>
            <ShieldCheck size={32} color="var(--primary)" />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Quantum Vault</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Enter your secure PIN to access encrypted files.
          </p>

          <form onSubmit={handleUnlock} style={{ textAlign: 'left' }}>
            <div style={{ marginBottom: '1.5rem', position: 'relative' }}>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-light)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                Security PIN
              </label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showPin ? 'text' : 'password'}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter 4-digit PIN"
                  maxLength={4}
                  style={{ width: '100%', padding: '0.75rem 1rem', fontSize: '1.1rem', letterSpacing: '0.5rem', textAlign: 'center' }}
                  autoFocus
                />
                <button 
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', color: 'var(--text-muted)', border: 'none', padding: '5px' }}
                >
                  {showPin ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {error && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '0.5rem', color: 'var(--danger)' }}>
                  <AlertCircle size={14} />
                  <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{error}</span>
                </div>
              )}
            </div>

            <button type="submit" className="quick-action-btn primary" style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '1rem' }}>
              Decrypt Vault
            </button>
          </form>

          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
             <div style={{ fontSize: '0.7rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Fingerprint size={12} /> Biometric Enabled
             </div>
             <div style={{ fontSize: '0.7rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Key size={12} /> AES-256 Bit
             </div>
          </div>
          
          <p style={{ marginTop: '2rem', fontSize: '0.7rem', color: 'var(--text-light)' }}>
            Hint: Default PIN is <strong style={{color: 'var(--text-muted)'}}>1234</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <div className="page-title-section" style={{ margin: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Unlock size={18} color="#059669" />
            </div>
            <h2>Quantum Vault</h2>
          </div>
          <p>Secure area for your most sensitive data.</p>
        </div>
        <button 
          onClick={() => setIsLocked(true)}
          className="quick-action-btn secondary"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Lock size={16} /> Lock Vault
        </button>
      </div>

      <div style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '1rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>FILE NAME</th>
              <th style={{ padding: '1rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>SIZE</th>
              <th style={{ padding: '1rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>ADDED DATE</th>
              <th style={{ padding: '1rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textAlign: 'center' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {vaultFiles.map((file, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '6px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Lock size={16} color="var(--primary)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>{file.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Encrypted (ch-72)</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>{file.size}</td>
                <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>{file.date}</td>
                <td style={{ padding: '1rem', textAlign: 'center' }}>
                  <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}>
                    Preview
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div style={{ padding: '2rem', textAlign: 'center', background: '#fafafa' }}>
          <button className="quick-action-btn secondary" style={{ margin: '0 auto' }}>
            + Add Secure File
          </button>
        </div>
      </div>
    </div>
  );
};

export default Vault;
