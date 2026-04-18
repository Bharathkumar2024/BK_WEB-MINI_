import { useEffect, useState } from 'react';
import { Clock, LayoutGrid, List, FileText } from 'lucide-react';
import { useFiles } from '../context/FileContext';
import ItemCard from '../components/ItemCard';

const Recent = () => {
  const { recentItems, fetchRecentItems } = useFiles();
  const [viewMode, setViewMode] = useState('list');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchRecentItems().finally(() => setLoading(false));
  }, [fetchRecentItems]);

  // Group by date
  const groups = recentItems.reduce((acc, item) => {
    const d = new Date(item.updatedAt || item.createdAt);
    const today = new Date();
    const yesterday = new Date(); yesterday.setDate(today.getDate() - 1);
    let label;
    if (d.toDateString() === today.toDateString()) label = 'Today';
    else if (d.toDateString() === yesterday.toDateString()) label = 'Yesterday';
    else label = d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    if (!acc[label]) acc[label] = [];
    acc[label].push(item);
    return acc;
  }, {});

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-title-section flex-between">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Clock size={22} color="#059669" />
          </div>
          <div>
            <h2>Recent Activity</h2>
            <p>Files and folders you recently worked with</p>
          </div>
        </div>

        {/* View toggle */}
        <div style={{ display: 'flex', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '3px', gap: '2px' }}>
          <button
            onClick={() => setViewMode('grid')}
            style={{ background: viewMode === 'grid' ? 'white' : 'transparent', border: 'none', borderRadius: '7px', padding: '6px 10px', color: viewMode === 'grid' ? '#3b6cf6' : '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', boxShadow: viewMode === 'grid' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none', transition: 'all 0.15s' }}
          >
            <LayoutGrid size={16} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            style={{ background: viewMode === 'list' ? 'white' : 'transparent', border: 'none', borderRadius: '7px', padding: '6px 10px', color: viewMode === 'list' ? '#3b6cf6' : '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', boxShadow: viewMode === 'list' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none', transition: 'all 0.15s' }}
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 0', gap: '0.75rem', color: '#9ca3af' }}>
          <div style={{ width: '20px', height: '20px', border: '2px solid #e5e7eb', borderTopColor: '#3b6cf6', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <span style={{ fontSize: '0.9rem' }}>Loading recent files…</span>
        </div>
      ) : recentItems.length === 0 ? (
        <div className="empty-state">
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <FileText size={34} color="#059669" />
          </div>
          <h3>No recent activity</h3>
          <p>Files you upload or open will appear here so you can get back to them quickly.</p>
        </div>
      ) : (
        Object.entries(groups).map(([date, items]) => (
          <div key={date} style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{date}</span>
              <div style={{ flex: 1, height: '1px', background: '#f3f4f6' }} />
              <span style={{ fontSize: '0.75rem', color: '#d1d5db', fontWeight: 500 }}>{items.length} item{items.length !== 1 ? 's' : ''}</span>
            </div>
            <div className={viewMode === 'grid' ? 'files-grid' : 'files-list'}>
              {items.map(item => <ItemCard key={item.id} item={item} viewMode={viewMode} />)}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Recent;
