import { useState, useRef, useEffect, useMemo } from 'react';
import { Folder, File, FileText, Image, Video, Music, MoreVertical, Star, Trash2 } from 'lucide-react';
import { useFiles } from '../context/FileContext';
import Modal from './Modal';

const ItemCard = ({ item, viewMode = 'grid' }) => {
  const { navigateTo, deleteItem, renameItem, toggleFavorite } = useFiles();
  const [showPreview, setShowPreview] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  // Modal states
  const [activeModal, setActiveModal] = useState(null); // 'rename', 'delete', 'properties'
  const [renameInput, setRenameInput] = useState(item.name);
  
  const hoverTimeout = useRef(null);
  const menuRef = useRef(null);

  const previewUrl = useMemo(() => {
    if (item.filePath && (item.mimeType?.startsWith('image/') || item.mimeType?.startsWith('video/'))) {
      const normalizedPath = item.filePath.replace(/\\/g, '/');
      return `http://localhost:5000/${normalizedPath}`;
    }
    return null;
  }, [item.filePath, item.mimeType]);

  const handleMouseEnter = () => {
    if (item.type !== 'file') return;
    const type = item.mimeType || '';
    if (type.startsWith('image/') || type.startsWith('video/')) {
        hoverTimeout.current = setTimeout(() => {
          setShowPreview(true);
        }, 2000);
    }
  };

  const handleMouseLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setShowPreview(false);
  };

  useEffect(() => {
    return () => {
      if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    if (showMenu) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  const getIcon = () => {
    if (item.type === 'folder') return <Folder size={viewMode === 'list' ? 24 : 32} color="var(--primary)" />;
    if (item.mimeType) {
      if (item.mimeType.startsWith('image/')) return <Image size={viewMode === 'list' ? 24 : 32} color="#10b981" />;
      if (item.mimeType.startsWith('video/')) return <Video size={viewMode === 'list' ? 24 : 32} color="#f59e0b" />;
      if (item.mimeType.startsWith('audio/')) return <Music size={viewMode === 'list' ? 24 : 32} color="#8b5cf6" />;
      if (item.mimeType.startsWith('text/')) return <FileText size={viewMode === 'list' ? 24 : 32} color="#64748b" />;
    }
    return <File size={viewMode === 'list' ? 24 : 32} color="#94a3b8" />;
  };

  const handleClick = (e) => {
    if (e.target.closest('.menu-container') || activeModal) return;

    if (item.type === 'folder') {
      navigateTo(item.id);
    } else {
      if (previewUrl) {
         window.open(previewUrl, '_blank');
      } else {
         setActiveModal('remote-view');
      }
    }
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', item.id);
  };

  const performAction = (action) => {
    setShowMenu(false);
    if (action === 'delete') {
      setActiveModal('delete');
    } else if (action === 'rename') {
      setRenameInput(item.name);
      setActiveModal('rename');
    } else if (action === 'favorite') {
      toggleFavorite(item.id);
    } else if (action === 'properties') {
      setActiveModal('properties');
    } else if (action === 'save') {
      if (!previewUrl && !item.filePath) {
        setActiveModal('not-supported');
        return;
      }
      const actualUrl = previewUrl || `http://localhost:5000/${item.filePath.replace(/\\/g, '/')}`;
      const a = document.createElement('a');
      a.href = actualUrl;
      a.download = item.name;
      a.target = '_blank'; // Some browsers enforce this for cross-origin downloads
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const menuItemStyle = {
    padding: '0.5rem 1rem',
    background: 'transparent',
    border: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    color: 'var(--text-main)',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const closeModal = () => setActiveModal(null);

  return (
    <>
      <div 
        className={`item-card ${viewMode === 'list' ? 'list-view' : ''}`} 
        onClick={handleClick}
        draggable="true"
        onDragStart={handleDragStart}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ position: 'relative' }}
      >
        {item.favorite && (
          <Star 
            size={14} 
            fill="#f59e0b" 
            color="#f59e0b" 
            style={{ position: 'absolute', top: '5px', left: '5px' }} 
          />
        )}

        <div 
          className="menu-container delete-btn" 
          style={{
            position: viewMode === 'list' ? 'static' : 'absolute',
            top: '5px',
            right: '5px',
            display: viewMode === 'list' ? 'flex' : 'block',
            marginLeft: viewMode === 'list' ? 'auto' : '0'
          }}
          ref={menuRef}
        >
          <button 
            onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', padding: '2px' }}
          >
            <MoreVertical size={16} />
          </button>

          {showMenu && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: '25px',
              background: 'var(--header-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 100,
              minWidth: '150px',
              padding: '0.25rem 0'
            }}>
              <button style={menuItemStyle} onClick={(e) => { e.stopPropagation(); performAction('rename'); }}>Rename</button>
              {item.type === 'file' && <button style={menuItemStyle} onClick={(e) => { e.stopPropagation(); performAction('save'); }}>Save Offline</button>}
              <button style={menuItemStyle} onClick={(e) => { e.stopPropagation(); performAction('favorite'); }}>{item.favorite ? 'Unfavorite' : 'Favorite'}</button>
              <button style={menuItemStyle} onClick={(e) => { e.stopPropagation(); performAction('properties'); }}>Properties</button>
              <button style={{...menuItemStyle, color: 'var(--danger)'}} onClick={(e) => { e.stopPropagation(); performAction('delete'); }}>Delete</button>
            </div>
          )}
        </div>

        <div className="icon-wrapper">
          {getIcon()}
        </div>
        <div className="item-details" style={{ flex: 1, display: 'flex', flexDirection: viewMode === 'list' ? 'row' : 'column', alignItems: 'center', gap: '0.5rem', width: '100%', justifyContent: viewMode === 'list' ? 'space-between' : 'center' }}>
          <span className="item-name" title={item.name} style={{ textAlign: viewMode === 'list' ? 'left' : 'center', flex: viewMode === 'list' ? 1 : 'none', wordBreak: 'break-all' }}>
            {viewMode === 'list' ? item.name : (item.name.length > 20 ? item.name.substring(0, 17) + '...' : item.name)}
          </span>
          {item.size && (
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {(item.size / 1024).toFixed(1)} KB
            </span>
          )}
        </div>

        {showPreview && previewUrl && (item.mimeType?.startsWith('image/') || item.mimeType?.startsWith('video/')) && !activeModal && !showMenu && (
          <div style={{
            position: 'absolute',
            zIndex: 50,
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '10px',
            padding: '0.5rem',
            background: 'var(--header-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            pointerEvents: 'none'
          }}>
            {item.mimeType.startsWith('image/') ? (
              <img src={previewUrl} alt="preview" style={{ maxWidth: '150px', maxHeight: '150px', objectFit: 'contain' }} />
            ) : (
              <video src={previewUrl} style={{ maxWidth: '150px', maxHeight: '150px' }} muted autoPlay loop />
            )}
          </div>
        )}
      </div>

      {/* --- Modals --- */}
      <Modal 
        isOpen={activeModal === 'delete'} 
        onClose={closeModal} 
        title="Confirm Deletion"
        onConfirm={() => { deleteItem(item.id); closeModal(); }}
        confirmText="Delete"
        confirmDanger={true}
      >
        Are you sure you want to permanently delete <strong>{item.name}</strong>?
      </Modal>

      <Modal 
        isOpen={activeModal === 'rename'} 
        onClose={closeModal} 
        title="Rename Item"
        onConfirm={() => { if(renameInput.trim()) { renameItem(item.id, renameInput.trim()); closeModal(); } }}
        confirmText="Rename"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label>New Name:</label>
          <input 
            type="text" 
            value={renameInput} 
            onChange={(e) => setRenameInput(e.target.value)} 
            autoFocus 
            style={{ width: '100%', padding: '0.5rem' }} 
          />
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === 'properties'} 
        onClose={closeModal} 
        title="Properties"
        hideCancel={true} // Only close button
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p><strong>Name:</strong> {item.name}</p>
          <p><strong>Type:</strong> {item.type === 'folder' ? 'Folder' : (item.mimeType || 'File')}</p>
          <p><strong>Created At:</strong> {new Date(item.createdAt).toLocaleString()}</p>
          {item.size && <p><strong>Size:</strong> {(item.size / 1024).toFixed(2)} KB</p>}
          <p><strong>Favorited:</strong> {item.favorite ? 'Yes' : 'No'}</p>
        </div>
      </Modal>

      <Modal isOpen={activeModal === 'remote-view'} onClose={closeModal} title="View File" hideCancel={true}>
        Viewing remote file links dynamically is currently unavailable for this type. Please use "Save Offline" instead.
      </Modal>
      <Modal isOpen={activeModal === 'not-supported'} onClose={closeModal} title="Not Supported" hideCancel={true}>
        You cannot currently save offline binary files of folders dynamically.
      </Modal>
    </>
  );
};

export default ItemCard;
