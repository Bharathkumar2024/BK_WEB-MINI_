import { useEffect, useState } from 'react';
import { WifiOff, LayoutGrid, List, Download } from 'lucide-react';
import { useFiles } from '../context/FileContext';
import ItemCard from '../components/ItemCard';

const Offline = () => {
  const { offlineItems, fetchOfflineItems } = useFiles();
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchOfflineItems().finally(() => setLoading(false));
  }, [fetchOfflineItems]);

  const totalSize = offlineItems.reduce((acc, i) => acc + (i.size || 0), 0);
  const fmtSize = totalSize < 1048576
    ? (totalSize / 1024).toFixed(1) + ' KB'
    : (totalSize / 1048576).toFixed(1) + ' MB';

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-title-section flex-between">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <WifiOff size={22} color="#6366f1" />
          </div>
          <div>
            <h2>Offline Storage</h2>
            <p>Files saved for access without internet</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {offlineItems.length > 0 && (
            <span style={{ background: '#eef2ff', color: '#4f46e5', border: '1px solid #c7d2fe', borderRadius: '20px', padding: '4px 12px', fontSize: '0.8rem', fontWeight: 700 }}>
              {fmtSize} saved
            </span>
          )}
          <div style={{ display: 'flex', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '3px', gap: '2px' }}>
            <button onClick={() => setViewMode('grid')} style={{ background: viewMode === 'grid' ? 'white' : 'transparent', border: 'none', borderRadius: '7px', padding: '6px 10px', color: viewMode === 'grid' ? '#3b6cf6' : '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.15s' }}>
              <LayoutGrid size={16} />
            </button>
            <button onClick={() => setViewMode('list')} style={{ background: viewMode === 'list' ? 'white' : 'transparent', border: 'none', borderRadius: '7px', padding: '6px 10px', color: viewMode === 'list' ? '#3b6cf6' : '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.15s' }}>
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Info banner */}
      {offlineItems.length > 0 && (
        <div style={{ background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: '12px', padding: '0.875rem 1.25rem', marginBottom: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#3730a3' }}>
          <Download size={16} color="#6366f1" />
          <span><strong>{offlineItems.length} file{offlineItems.length !== 1 ? 's' : ''}</strong> available offline — {fmtSize} stored in workspace.</span>
        </div>
      )}

      {!loading && offlineItems.length > 0 && (
        <div className="section-header">
          <span className="section-title">Offline Files</span>
          <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 500 }}>{offlineItems.length} item{offlineItems.length !== 1 ? 's' : ''}</span>
        </div>
      )}

      {loading ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 0', gap: '0.75rem', color: '#9ca3af' }}>
          <div style={{ width: '20px', height: '20px', border: '2px solid #e5e7eb', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <span style={{ fontSize: '0.9rem' }}>Loading offline files…</span>
        </div>
      ) : offlineItems.length === 0 ? (
        <div className="empty-state">
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <WifiOff size={34} color="#6366f1" />
          </div>
          <h3>No offline files</h3>
          <p>Open any file menu and click <strong>Save Offline</strong> to access it without internet.</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'files-grid' : 'files-list'}>
          {offlineItems.map(item => <ItemCard key={item.id} item={item} viewMode={viewMode} />)}
        </div>
      )}
    </div>
  );
};

export default Offline;
