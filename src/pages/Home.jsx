import { useState, useRef } from 'react';
import { useFiles } from '../context/FileContext';
import ItemCard from '../components/ItemCard';
import { Upload, FolderPlus, ArrowUp, LayoutGrid, List } from 'lucide-react';

const Home = () => {
  const { currentItems, currentFolder, createFolder, uploadFiles, navigateUp } = useFiles();
  const fileInputRef = useRef(null);
  const [viewMode, setViewMode] = useState('grid');

  const handleCreateFolder = () => {
    const name = prompt('Enter folder name:');
    if (name && name.trim()) {
      createFolder(name.trim());
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      uploadFiles(e.target.files);
    }
    // reset input
    e.target.value = null;
  };

  const toggleViewMode = () => {
    setViewMode((prev) => (prev === 'grid' ? 'list' : 'grid'));
  };

  return (
    <div>
      <div className="flex-between">
        <h2>Files</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={toggleViewMode} 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}
            title={`Switch to ${viewMode === 'grid' ? 'list' : 'grid'} view`}
          >
            {viewMode === 'grid' ? <List size={16} /> : <LayoutGrid size={16} />}
          </button>
          
          {currentFolder && (
            <button onClick={navigateUp} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}>
              <ArrowUp size={16} /> Return
            </button>
          )}

          <button onClick={handleCreateFolder} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-color)' }}>
            <FolderPlus size={16} /> New Folder
          </button>
          <button onClick={handleUploadClick} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Upload size={16} /> Upload Files
          </button>
          <input 
            type="file" 
            multiple 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            style={{ display: 'none' }} 
          />
        </div>
      </div>

      <div className={viewMode === 'grid' ? "files-grid" : "files-list"}>
        {currentItems.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', gridColumn: '1 / -1', textAlign: 'center', marginTop: '2rem' }}>
            This folder is empty. Create a new folder or upload files.
          </p>
        ) : (
          currentItems.map(item => (
            <ItemCard key={item.id} item={item} viewMode={viewMode} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
