import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Loader2, X } from 'lucide-react';
import { useFiles } from '../context/FileContext';

/**
 * Global toast that appears whenever uploadStatus changes.
 * Rendered inside Layout so it shows on all dashboard pages.
 */
const UploadToast = () => {
  const { uploadStatus, uploadMessage } = useFiles();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (uploadStatus) setVisible(true);
    else setVisible(false);
  }, [uploadStatus]);

  if (!uploadStatus && !visible) return null;

  const cfg = {
    uploading: { bg: '#1d4ed8', icon: <Loader2 size={18} className="spin" />, color: 'white' },
    success:   { bg: '#059669', icon: <CheckCircle size={18} />,              color: 'white' },
    error:     { bg: '#dc2626', icon: <XCircle size={18} />,                  color: 'white' },
  }[uploadStatus] || {};

  return (
    <>
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .spin { animation: spin 1s linear infinite; }
      `}</style>
      <div style={{
        position: 'fixed', bottom: '1.5rem', right: '1.5rem',
        zIndex: 9999,
        background: cfg.bg,
        color: cfg.color,
        borderRadius: '12px',
        padding: '0.875rem 1.25rem',
        display: 'flex', alignItems: 'center', gap: '0.75rem',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        minWidth: '260px', maxWidth: '360px',
        animation: 'slideUp 0.25s ease',
        fontSize: '0.88rem', fontWeight: 600,
      }}>
        <span style={{ flexShrink: 0 }}>{cfg.icon}</span>
        <span style={{ flex: 1 }}>{uploadMessage}</span>
        {uploadStatus !== 'uploading' && (
          <button
            onClick={() => setVisible(false)}
            style={{ background: 'rgba(255,255,255,0.2)', border: 'none', padding: '2px', borderRadius: '4px', cursor: 'pointer', color: 'inherit', display: 'flex', lineHeight: 0 }}
          >
            <X size={14} />
          </button>
        )}
      </div>
    </>
  );
};

export default UploadToast;
