import { useState, useRef } from 'react';
import { useFiles } from '../context/FileContext';
import ItemCard from '../components/ItemCard';
import { Upload, FolderPlus, ArrowUp, LayoutGrid, List, Files, Folder, Star, HardDrive } from 'lucide-react';

const Home = () => {
  const { currentItems, currentFolder, createFolder, uploadFiles, navigateUp, storageUsage } = useFiles();
  const fileInputRef = useRef(null);
  const [viewMode, setViewMode] = useState('grid');

  const handleCreateFolder = () => {
    const name = prompt('Folder name:');
    if (name && name.trim()) createFolder(name.trim());
  };

  const handleUploadClick = () => fileInputRef.current.click();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) uploadFiles(e.target.files);
    e.target.value = null;
  };

  const totalFiles   = currentItems.filter(i => i.type === 'file').length;
  const totalFolders = currentItems.filter(i => i.type === 'folder').length;
  const totalFavs    = currentItems.filter(i => i.favorite).length;

  const fmtBytes = (b) => {
    if (!b) return '0 B';
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
    if (b < 1073741824) return (b / 1048576).toFixed(1) + ' MB';
    return (b / 1073741824).toFixed(2) + ' GB';
  };

  const stats = [
    { label: 'Files',     value: totalFiles,                         icon: <Files    size={18} color="#3b6cf6" />, iconBg: '#eff3ff' },
    { label: 'Folders',   value: totalFolders,                       icon: <Folder   size={18} color="#f59e0b" />, iconBg: '#fffbeb' },
    { label: 'Favorites', value: totalFavs,                          icon: <Star     size={18} color="#8b5cf6" />, iconBg: '#f5f3ff' },
    { label: 'Used',      value: fmtBytes(storageUsage?.totalBytes || 0),  icon: <HardDrive size={18} color="#10b981" />, iconBg: '#ecfdf5' },
  ];

  const usedPct = storageUsage?.limitBytes
    ? Math.min(((storageUsage?.totalBytes || 0) / storageUsage.limitBytes) * 100, 100)
    : 0;

  return (
    <div className="page-wrapper">

      
      <div className="page-title-section flex-between">
        <div>
          <h2>{currentFolder ? 'Folder' : 'My Drive'}</h2>
          <p>{currentItems.length} item{currentItems.length !== 1 ? 's' : ''}</p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
       
          <div style={{ display: 'flex', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{ background: viewMode === 'grid' ? '#eff3ff' : 'white', border: 'none', padding: '6px 10px', color: viewMode === 'grid' ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              style={{ background: viewMode === 'list' ? '#eff3ff' : 'white', border: 'none', padding: '6px 10px', color: viewMode === 'list' ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', borderLeft: '1px solid var(--border-color)' }}
            >
              <List size={15} />
            </button>
          </div>

          {currentFolder && (
            <button onClick={navigateUp} className="quick-action-btn secondary">
              <ArrowUp size={14} /> Back
            </button>
          )}

          <button onClick={handleCreateFolder} className="quick-action-btn secondary">
            <FolderPlus size={14} /> New Folder
          </button>

          <button onClick={handleUploadClick} className="quick-action-btn primary">
            <Upload size={14} /> Upload
          </button>

          <input type="file" multiple ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} />
        </div>
      </div>

      {/* Stats — only on root */}
      {!currentFolder && (
        <div className="stats-row">
          {stats.map(s => (
            <div className="stat-card" key={s.label}>
              <div className="stat-icon-wrap" style={{ background: s.iconBg }}>{s.icon}</div>
              <div className="stat-info">
                <span className="stat-label">{s.label}</span>
                <span className="stat-value">{s.value}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Files */}
      <div className="section-header">
        <span className="section-title">{currentFolder ? 'Contents' : 'All Files'}</span>
      </div>

      <div className={viewMode === 'grid' ? 'files-grid' : 'files-list'}>
        {currentItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon-wrap">
              <Upload size={28} color="var(--primary)" />
            </div>
            <h3>Empty</h3>
            <p>Upload files or create a folder to get started.</p>
            <button onClick={handleUploadClick} className="quick-action-btn primary" style={{ marginTop: '0.25rem' }}>
              <Upload size={14} /> Upload Files
            </button>
          </div>
        ) : (
          currentItems.map(item => <ItemCard key={item.id} item={item} viewMode={viewMode} />)
        )}
      </div>

      {/* Storage bar — only on root when there are files */}
      {!currentFolder && (storageUsage?.totalBytes || 0) > 0 && (
        <div className="storage-bar-wrap">
          <div className="storage-bar-header">
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-main)' }}>Storage</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              {fmtBytes(storageUsage?.totalBytes || 0)} of {fmtBytes(storageUsage?.limitBytes || 0)} used ({usedPct.toFixed(1)}%)
            </span>
          </div>
          <div className="storage-bar-track">
            <div className="storage-bar-fill" style={{ width: `${usedPct}%` }} />
          </div>
        </div>
      )}

    </div>
  );
};

export default Home;
