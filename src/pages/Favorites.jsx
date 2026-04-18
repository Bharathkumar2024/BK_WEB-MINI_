import { useEffect, useState } from 'react';
import { Star, LayoutGrid, List } from 'lucide-react';
import { useFiles } from '../context/FileContext';
import ItemCard from '../components/ItemCard';

const Favorites = () => {
  const { favoriteItems, fetchFavoriteItems } = useFiles();
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchFavoriteItems().finally(() => setLoading(false));
  }, [fetchFavoriteItems]);

  return (
    <div className="page-wrapper">
      
      <div className="page-title-section flex-between">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Star size={22} color="#d97706" fill="#d97706" />
          </div>
          <div>
            <h2>Favorites</h2>
            <p>Files and folders you've marked as important</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {favoriteItems.length > 0 && (
            <span style={{ background: '#fffbeb', color: '#d97706', border: '1px solid #fde68a', borderRadius: '20px', padding: '4px 12px', fontSize: '0.8rem', fontWeight: 700 }}>
              {favoriteItems.length} starred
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

      
      {favoriteItems.length > 0 && (
        <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '12px', padding: '0.875rem 1.25rem', marginBottom: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#92400e' }}>
          <Star size={16} color="#d97706" fill="#d97706" />
          <span>Right-click any item and select <strong>Unfavorite</strong> to remove it from this list.</span>
        </div>
      )}


      {!loading && favoriteItems.length > 0 && (
        <div className="section-header">
          <span className="section-title">Starred Items</span>
          <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 500 }}>{favoriteItems.length} item{favoriteItems.length !== 1 ? 's' : ''}</span>
        </div>
      )}

      
      {loading ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 0', gap: '0.75rem', color: '#9ca3af' }}>
          <div style={{ width: '20px', height: '20px', border: '2px solid #e5e7eb', borderTopColor: '#d97706', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <span style={{ fontSize: '0.9rem' }}>Loading favorites…</span>
        </div>
      ) : favoriteItems.length === 0 ? (
        <div className="empty-state">
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <Star size={34} color="#d97706" />
          </div>
          <h3>No favorites yet</h3>
          <p>Open any file menu and click <strong>Favorite</strong> to pin it here for quick access.</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'files-grid' : 'files-list'}>
          {favoriteItems.map(item => <ItemCard key={item.id} item={item} viewMode={viewMode} />)}
        </div>
      )}
    </div>
  );
};

export default Favorites;
