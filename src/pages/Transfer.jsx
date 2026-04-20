import React, { useState } from 'react';
import { Send, Smartphone, Laptop, Tablet, Globe, Share2, CheckCircle2, Clock, Shield } from 'lucide-react';

const Transfer = () => {
  const [activeTab, setActiveTab] = useState('send');
  const [isTransferring, setIsTransferring] = useState(false);
  const [progress, setProgress] = useState(0);

  const devices = [
    { name: "My Phone (iPhone 15)", type: Smartphone, status: 'Online', id: 'dev-1' },
    { name: "Living Room Tablet", type: Tablet, status: 'Offline', id: 'dev-2' },
    { name: "Work MacBook Pro", type: Laptop, status: 'Online', id: 'dev-3' },
  ];

  const handleStartTransfer = () => {
    setIsTransferring(true);
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 15;
      if (current >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsTransferring(false);
          setProgress(0);
        }, 2000);
      } else {
        setProgress(current);
      }
    }, 300);
  };

  return (
    <div className="page-wrapper">
      <div className="page-title-section">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Send size={18} color="var(--primary)" />
          </div>
          <h2>Transfer Hub</h2>
        </div>
        <p>Ultra-fast local & cloud file sharing across your ecosystem.</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('send')}
          style={{ 
            padding: '0.6rem 1.25rem', borderRadius: '99px', border: '1px solid var(--border-color)', 
            background: activeTab === 'send' ? 'var(--primary)' : 'white',
            color: activeTab === 'send' ? 'white' : 'var(--text-main)',
            fontWeight: 600, cursor: 'pointer'
          }}
        >
          Send Files
        </button>
        <button 
          onClick={() => setActiveTab('receive')}
          style={{ 
            padding: '0.6rem 1.25rem', borderRadius: '99px', border: '1px solid var(--border-color)', 
            background: activeTab === 'receive' ? 'var(--primary)' : 'white',
            color: activeTab === 'receive' ? 'white' : 'var(--text-main)',
            fontWeight: 600, cursor: 'pointer'
          }}
        >
          Receive
        </button>
      </div>

      {activeTab === 'send' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem' }}>
          {/* Device Selection */}
          <div style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.25rem' }}>Detected Devices</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {devices.map(dev => (
                <div key={dev.id} style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                  padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)',
                  background: dev.status === 'Online' ? '#fcfdfd' : '#f9fafb',
                  opacity: dev.status === 'Online' ? 1 : 0.6
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: dev.status === 'Online' ? 'var(--primary-light)' : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <dev.type size={20} color={dev.status === 'Online' ? 'var(--primary)' : 'var(--text-light)'} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{dev.name}</div>
                      <div style={{ fontSize: '0.75rem', color: dev.status === 'Online' ? '#10b981' : 'var(--text-light)', fontWeight: 500 }}>{dev.status}</div>
                    </div>
                  </div>
                  {dev.status === 'Online' && !isTransferring && (
                    <button 
                      onClick={handleStartTransfer}
                      className="quick-action-btn secondary" 
                      style={{ fontSize: '0.75rem', padding: '0.4rem 0.75rem' }}
                    >
                      Connect
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Action / Progress Card */}
          <div style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
             {!isTransferring && progress === 0 ? (
               <>
                 <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                    <Globe size={40} color="var(--primary)" />
                 </div>
                 <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Universal Share</h3>
                 <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                    Select a device to start a high-speed encrypted transfer.
                 </p>
                 <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', border: '1px dashed var(--border-color)', cursor: 'pointer' }}>
                   <Share2 size={24} color="var(--text-light)" style={{ marginBottom: '0.5rem' }} />
                   <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Drop files here to share link</div>
                 </div>
               </>
             ) : (
               <>
                 <div style={{ marginBottom: '2rem' }}>
                   {progress < 100 ? (
                     <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>{Math.floor(progress)}%</div>
                   ) : (
                    <div style={{ animation: 'scaleUp 0.3s ease-out' }}>
                       <CheckCircle2 size={64} color="#10b981" style={{ margin: '0 auto' }} />
                    </div>
                   )}
                   <div style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '0.5rem' }}>
                     {progress < 100 ? 'Transferring 12 items...' : 'Transfer Complete!'}
                   </div>
                 </div>

                 <div style={{ height: '8px', background: '#f3f4f6', borderRadius: '99px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                    <div style={{ width: `${progress}%`, height: '100%', background: progress < 100 ? 'var(--primary)' : '#10b981', transition: 'width 0.3s linear' }} />
                 </div>

                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <div style={{ padding: '0.75rem', background: '#f9fafb', borderRadius: '8px', textAlign: 'left' }}>
                       <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Speed</div>
                       <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>450 MB/s</div>
                    </div>
                    <div style={{ padding: '0.75rem', background: '#f9fafb', borderRadius: '8px', textAlign: 'left' }}>
                       <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Security</div>
                       <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#10b981' }}>P2P Solid</div>
                    </div>
                 </div>
               </>
             )}
          </div>
        </div>
      ) : (
        <div style={{ padding: '4rem', textAlign: 'center', background: 'white', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
           <div style={{ fontSize: '1rem', fontWeight: 600 }}>Ready to receive...</div>
           <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Open File Hub on another device to start.</p>
           <div style={{ 
             width: '200px', height: '200px', margin: '2rem auto', 
             border: '2px solid var(--primary-light)', borderRadius: '20px',
             display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'
           }}>
              <div style={{ 
                width: '100%', height: '100%', border: '2px solid var(--primary)', borderRadius: '20px',
                animation: 'pulse 2s infinite', position: 'absolute'
              }} />
              <Smartphone size={80} color="var(--primary)" />
           </div>
        </div>
      )}

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem' }}>
         <div style={{ flex: 1, padding: '1.25rem', background: '#f8fafc', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Clock size={24} color="#6366f1" />
            <div>
               <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>Transfer History</div>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>View logs of previous 48 hours.</div>
            </div>
         </div>
         <div style={{ flex: 1, padding: '1.25rem', background: '#f8fafc', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Shield size={24} color="#10b981" />
            <div>
               <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>Privacy Mode</div>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Hide device name from non-contacts.</div>
            </div>
         </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(0.95); opacity: 1; }
          100% { transform: scale(1.3); opacity: 0; }
        }
        @keyframes scaleUp {
          0% { transform: scale(0.5); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default Transfer;
