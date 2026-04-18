import { useEffect, useState } from 'react';
import { Trash2, AlertTriangle, LayoutGrid, List, RotateCcw, X } from 'lucide-react';
import { useFiles } from '../context/FileContext';
import ItemCard from '../components/ItemCard';

const Trash = () => {
  const { trashItems, fetchTrashItems, permanentlyDeleteItem } = useFiles();
  const [viewMode, setViewMode] = useState('list');
  const [loading, setLoading] = useState(true);
  const [clearingAll, setClearingAll] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchTrashItems().finally(() => setLoading(false));
  }, [fetchTrashItems]);

  const handleEmptyTrash = async () => {
    if (!window.confirm(`Permanently delete all ${trashItems.length} items? This cannot be undone.`)) return;
    setClearingAll(true);
    for (const item of trashItems) {
      await permanentlyDeleteItem(item.id);
    }
    setClearingAll(false);
  };

  const totalSize = trashItems.reduce((acc, i) => acc + (i.size || 0), 0);
  const fmtSize = totalSize === 0 ? '0 KB' : totalSize < 1048576
    ? (totalSize / 1024).toFixed(1) + ' KB'
    : (totalSize / 1048576).toFixed(1) + ' MB';

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-title-section flex-between">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Trash2 size={22} color="#ef4444" />
          </div>
          <div>
            <h2>Trash Bin</h2>
            <p>Deleted items — restore or delete them permanently</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {trashItems.length > 0 && (
            <button
              onClick={handleEmptyTrash}
              disabled={clearingAll}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.45rem',
                padding: '0.55rem 1rem',
                background: '#fef2f2', color: '#ef4444',
                border: '1.5px solid #fca5a5', borderRadius: '10px',
                cursor: clearingAll ? 'not-allowed' : 'pointer',
                fontSize: '0.84rem', fontWeight: 600, fontFamily: 'inherit',
                transition: 'all 0.15s',
                opacity: clearingAll ? 0.7 : 1,
              }}
              onMouseEnter={e => { if (!clearingAll) { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.color = 'white'; }}}
              onMouseLeave={e => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.color = '#ef4444'; }}
            >
              <X size={15} />
              {clearingAll ? 'Clearing…' : 'Empty Trash'}
            </button>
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

      {/* Warning banner */}
      {!loading && trashItems.length > 0 && (
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: '0.875rem',
          background: '#fff7ed', border: '1px solid #fed7aa',
          borderRadius: '12px', padding: '1rem 1.25rem', marginBottom: '1.75rem',
        }}>
          <AlertTriangle size={18} color="#ea580c" style={{ flexShrink: 0, marginTop: '1px' }} />
          <div>
            <p style={{ fontWeight: 600, color: '#9a3412', fontSize: '0.88rem', margin: '0 0 2px' }}>
              {trashItems.length} item{trashItems.length !== 1 ? 's' : ''} in trash ({fmtSize})
            </p>
            <p style={{ color: '#c2410c', fontSize: '0.82rem', margin: 0 }}>
              These items still use storage space. Restore or permanently delete them to free up space.
            </p>
          </div>
        </div>
      )}

      {!loading && trashItems.length > 0 && (
        <div className="section-header">
          <span className="section-title" style={{ '--accent': '#ef4444' }}>Deleted Items</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <RotateCcw size={13} color="#9ca3af" />
            <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 500 }}>Click ⋮ menu to restore or delete permanently</span>
          </div>
        </div>
      )}

      {loading ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 0', gap: '0.75rem', color: '#9ca3af' }}>
          <div style={{ width: '20px', height: '20px', border: '2px solid #e5e7eb', borderTopColor: '#ef4444', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <span style={{ fontSize: '0.9rem' }}>Loading trash…</span>
        </div>
      ) : trashItems.length === 0 ? (
        <div className="empty-state">
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#f9fafb', border: '2px dashed #e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <Trash2 size={34} color="#d1d5db" />
          </div>
          <h3>Trash is empty</h3>
          <p>Items you delete will appear here. You can restore them or remove them permanently.</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'files-grid' : 'files-list'}>
          {trashItems.map(item => <ItemCard key={item.id} item={item} viewMode={viewMode} />)}
        </div>
      )}
    </div>
  );
};

export default Trash;
