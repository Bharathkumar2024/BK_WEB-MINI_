const Modal = ({ isOpen, onClose, title, children, onConfirm, confirmText = 'Confirm', confirmDanger = false, hideCancel = false }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backdropFilter: 'blur(2px)'
    }} onClick={onClose}>
      <div 
        style={{
          backgroundColor: 'var(--header-bg)',
          padding: '2rem',
          borderRadius: '8px',
          width: '400px',
          maxWidth: '90%',
          boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
          border: '1px solid var(--border-color)'
        }}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <h3 style={{ marginTop: 0, color: 'var(--text-main)', marginBottom: '1rem' }}>{title}</h3>
        <div style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>
          {children}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          {!hideCancel && (
            <button onClick={onClose} style={{ background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}>
              {onConfirm ? 'Cancel' : 'Close'}
            </button>
          )}
          {onConfirm && (
            <button onClick={onConfirm} style={confirmDanger ? { backgroundColor: 'var(--danger)' } : {}}>
              {confirmText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
