import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Folder, File, FileText, Image, Video, Music,
  MoreVertical, Star, RotateCcw, Trash2
} from 'lucide-react';
import { useFiles } from '../context/FileContext';
import Modal from './Modal';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const ItemCard = ({ item, viewMode = 'grid' }) => {
  const navigate = useNavigate();
  const {
    navigateTo, deleteItem, renameItem,
    toggleFavorite, toggleOfflineSaved,
    restoreItem, permanentlyDeleteItem
  } = useFiles();

  const [showPreview, setShowPreview] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [renameInput, setRenameInput] = useState(item.name);

  const hoverTimeout = useRef(null);
  const menuRef = useRef(null);

  const previewUrl = useMemo(() => {
    if (item.filePath && (item.mimeType?.startsWith('image/') || item.mimeType?.startsWith('video/'))) {
      const normalizedPath = item.filePath.replace(/\\/g, '/');
      return `${API_BASE_URL}/${normalizedPath}`;
    }
    return null;
  }, [item.filePath, item.mimeType]);

  const handleMouseEnter = () => {
    if (item.type !== 'file' || item.deleted) return;
    const type = item.mimeType || '';
    if (type.startsWith('image/') || type.startsWith('video/')) {
      hoverTimeout.current = setTimeout(() => setShowPreview(true), 1500);
    }
  };

  const handleMouseLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setShowPreview(false);
  };

  useEffect(() => {
    return () => { if (hoverTimeout.current) clearTimeout(hoverTimeout.current); };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false);
    };
    if (showMenu) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  const getIcon = () => {
    const sz = viewMode === 'list' ? 22 : 36;
    if (item.type === 'folder') return <Folder size={sz} color="var(--primary)" />;
    if (item.mimeType) {
      if (item.mimeType.startsWith('image/')) return <Image size={sz} color="#10b981" />;
      if (item.mimeType.startsWith('video/')) return <Video size={sz} color="#f59e0b" />;
      if (item.mimeType.startsWith('audio/')) return <Music size={sz} color="#8b5cf6" />;
      if (item.mimeType.startsWith('text/')) return <FileText size={sz} color="#64748b" />;
    }
    return <File size={sz} color="#94a3b8" />;
  };

  const handleCardClick = (e) => {
    if (e.target.closest('.item-menu-container') || activeModal || item.deleted) return;
    if (item.type === 'folder') {
      navigateTo(item.id);
      navigate('/dashboard');
    } else if (previewUrl) {
      window.open(previewUrl, '_blank');
    }
  };

  const performAction = (action) => {
    setShowMenu(false);
    switch (action) {
      case 'favorite':       return toggleFavorite(item.id);
      case 'save':           return toggleOfflineSaved(item.id);
      case 'restore':        return restoreItem(item.id);
      case 'rename':         setRenameInput(item.name); return setActiveModal('rename');
      case 'delete':         return setActiveModal('delete');
      case 'permanent':      return setActiveModal('permanent');
      case 'properties':     return setActiveModal('properties');
    }
  };

  const closeModal = () => setActiveModal(null);

  const menuBtnStyle = {
    padding: '0.55rem 1rem',
    background: 'transparent',
    border: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    color: 'var(--text-main)',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    fontSize: '0.9rem',
    borderRadius: '6px',
    transition: 'background 0.15s',
  };

  return (
    <>
      {/* ── Card ────────────────────────────────── */}
      <div
        className={`item-card ${viewMode === 'list' ? 'list-view' : ''} ${item.deleted ? 'item-deleted' : ''}`}
        onClick={handleCardClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          cursor: item.deleted ? 'default' : 'pointer',
          ...(viewMode === 'list' ? {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            padding: '0.875rem 1.25rem',
            minHeight: 'unset',
            gap: '1rem',
          } : {})
        }}
      >
        {/* Favorite star */}
        {!item.deleted && item.favorite && (
          <Star
            size={14} fill="#f59e0b" color="#f59e0b"
            style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 1 }}
          />
        )}

        {/* ⋮ menu */}
        <div
          className="item-menu-container"
          ref={menuRef}
          style={{ position: 'absolute', top: '6px', right: '6px', zIndex: 10 }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setShowMenu(v => !v); }}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', borderRadius: '4px', display: 'flex' }}
          >
            <MoreVertical size={18} />
          </button>

          {showMenu && (
            <div style={{
              position: 'absolute', right: 0, top: '30px',
              background: 'var(--header-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.18)',
              display: 'flex', flexDirection: 'column',
              minWidth: '175px', padding: '8px', zIndex: 999,
            }}>
              {!item.deleted ? (
                <>
                  <button style={menuBtnStyle} onClick={(e) => { e.stopPropagation(); performAction('rename'); }}>Rename</button>
                  <button style={menuBtnStyle} onClick={(e) => { e.stopPropagation(); performAction('favorite'); }}>
                    {item.favorite ? '★ Unfavorite' : '☆ Favorite'}
                  </button>
                  <button style={menuBtnStyle} onClick={(e) => { e.stopPropagation(); performAction('save'); }}>
                    {item.offlineSaved ? '↙ Remove Offline' : '↓ Save Offline'}
                  </button>
                  <button style={menuBtnStyle} onClick={(e) => { e.stopPropagation(); performAction('properties'); }}>Properties</button>
                  <div style={{ height: '1px', background: 'var(--border-color)', margin: '6px 0' }} />
                  <button style={{ ...menuBtnStyle, color: 'var(--danger)' }} onClick={(e) => { e.stopPropagation(); performAction('delete'); }}>
                    🗑 Move to Trash
                  </button>
                </>
              ) : (
                <>
                  <button style={menuBtnStyle} onClick={(e) => { e.stopPropagation(); performAction('restore'); }}>
                    <RotateCcw size={16} /> Restore
                  </button>
                  <button style={{ ...menuBtnStyle, color: 'var(--danger)' }} onClick={(e) => { e.stopPropagation(); performAction('permanent'); }}>
                    <Trash2 size={16} /> Delete Permanently
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Icon */}
        <div style={{ marginTop: viewMode === 'list' ? 0 : '0.5rem' }}>
          {getIcon()}
        </div>

        {/* Name + size */}
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="item-name" title={item.name} style={{ fontWeight: 600, fontSize: '0.84rem', lineHeight: 1.35, color: 'var(--text-main)' }}>
            {item.name.length > 20 ? item.name.substring(0, 18) + '…' : item.name}
          </p>
          {item.size != null && (
            <p style={{ fontSize: '0.7rem', color: 'var(--text-light)', marginTop: '3px', fontWeight: 500 }}>
              {item.size < 1024 ? item.size + ' B' : item.size < 1048576 ? (item.size/1024).toFixed(1) + ' KB' : (item.size/1048576).toFixed(1) + ' MB'}
            </p>
          )}
        </div>

        {/* Hover preview */}
        {showPreview && previewUrl && (
          <div style={{
            position: 'absolute', zIndex: 50, top: '100%', left: '50%',
            transform: 'translateX(-50%)', marginTop: '10px',
            padding: '4px', background: 'var(--header-bg)',
            border: '1px solid var(--border-color)', borderRadius: '8px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)', pointerEvents: 'none'
          }}>
            {item.mimeType?.startsWith('image/') ? (
              <img src={previewUrl} alt="preview" style={{ maxWidth: '160px', maxHeight: '160px', borderRadius: '6px', display: 'block' }} />
            ) : (
              <video src={previewUrl} style={{ maxWidth: '160px', maxHeight: '160px', borderRadius: '6px', display: 'block' }} muted autoPlay loop />
            )}
          </div>
        )}
      </div>

      {/* ── Modals ──────────────────────────────── */}
      <Modal isOpen={activeModal === 'delete'} onClose={closeModal} title="Move to Trash"
        onConfirm={() => { deleteItem(item.id); closeModal(); }} confirmText="Move to Trash" confirmDanger>
        Move <strong>{item.name}</strong> to Trash? You can restore it later.
      </Modal>

      <Modal isOpen={activeModal === 'permanent'} onClose={closeModal} title="Delete Permanently"
        onConfirm={() => { permanentlyDeleteItem(item.id); closeModal(); }} confirmText="Delete Forever" confirmDanger>
        This <strong>cannot be undone</strong>. Permanently delete <strong>{item.name}</strong>?
      </Modal>

      <Modal isOpen={activeModal === 'rename'} onClose={closeModal} title="Rename"
        onConfirm={() => { if (renameInput.trim()) { renameItem(item.id, renameInput.trim()); closeModal(); } }} confirmText="Rename">
        <input
          type="text" value={renameInput} autoFocus
          onChange={(e) => setRenameInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && renameInput.trim() && (renameItem(item.id, renameInput.trim()), closeModal())}
          style={{ width: '100%', padding: '0.6rem 0.8rem', border: '1px solid var(--border-color)', borderRadius: '8px', background: 'var(--hover-bg)', color: 'var(--text-main)' }}
        />
      </Modal>

      <Modal isOpen={activeModal === 'properties'} onClose={closeModal} title="File Properties" hideCancel>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <tbody>
            {[
              ['Name', item.name],
              ['Type', item.type === 'folder' ? 'Folder' : (item.mimeType || 'File')],
              ['Created', new Date(item.createdAt).toLocaleString()],
              ...(item.size != null ? [['Size', (item.size / 1024).toFixed(2) + ' KB']] : []),
              ['Favorited', item.favorite ? 'Yes ★' : 'No'],
              ['Offline', item.offlineSaved ? 'Yes' : 'No'],
            ].map(([k, v]) => (
              <tr key={k} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '0.5rem 0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{k}</td>
                <td style={{ padding: '0.5rem 0.75rem', color: 'var(--text-main)', fontWeight: 500 }}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>
    </>
  );
};

export default ItemCard;
