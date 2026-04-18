import { useEffect, useState } from 'react';
import { Image as ImageIcon, Video, LayoutGrid, List, Film } from 'lucide-react';
import { useFiles } from '../context/FileContext';
import ItemCard from '../components/ItemCard';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const Media = () => {
  const { photoItems, videoItems, fetchPhotoItems, fetchVideoItems } = useFiles();
  const [viewMode, setViewMode] = useState('grid');
  const [tab, setTab] = useState('photos');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchPhotoItems(), fetchVideoItems()]).finally(() => setLoading(false));
  }, [fetchPhotoItems, fetchVideoItems]);

  const activeItems = tab === 'photos' ? photoItems : videoItems;

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-title-section flex-between">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fdf2f8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Film size={22} color="#ec4899" />
          </div>
          <div>
            <h2>Media Gallery</h2>
            <p>All your photos and videos in one place</p>
          </div>
        </div>

        <div style={{ display: 'flex', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '3px', gap: '2px' }}>
          <button onClick={() => setViewMode('grid')} style={{ background: viewMode === 'grid' ? 'white' : 'transparent', border: 'none', borderRadius: '7px', padding: '6px 10px', color: viewMode === 'grid' ? '#3b6cf6' : '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.15s' }}>
            <LayoutGrid size={16} />
          </button>
          <button onClick={() => setViewMode('list')} style={{ background: viewMode === 'list' ? 'white' : 'transparent', border: 'none', borderRadius: '7px', padding: '6px 10px', color: viewMode === 'list' ? '#3b6cf6' : '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.15s' }}>
            <List size={16} />
          </button>
        </div>
      </div>

      {/* Tab picker */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.75rem', borderBottom: '2px solid #f3f4f6', paddingBottom: '0' }}>
        {[
          { key: 'photos', label: 'Photos', count: photoItems.length, Icon: ImageIcon, color: '#10b981' },
          { key: 'videos', label: 'Videos', count: videoItems.length, Icon: Video,     color: '#f59e0b' },
        ].map(({ key, label, count, Icon, color }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.7rem 1.25rem',
              background: 'none', border: 'none', cursor: 'pointer',
              fontWeight: tab === key ? 700 : 500,
              fontSize: '0.9rem',
              color: tab === key ? '#111827' : '#6b7280',
              borderBottom: `2px solid ${tab === key ? '#3b6cf6' : 'transparent'}`,
              marginBottom: '-2px',
              fontFamily: 'inherit',
              transition: 'all 0.15s',
            }}
          >
            <Icon size={17} color={tab === key ? color : '#d1d5db'} />
            {label}
            <span style={{
              background: tab === key ? '#eff3ff' : '#f9fafb',
              color: tab === key ? '#3b6cf6' : '#9ca3af',
              border: `1px solid ${tab === key ? '#c7d7ff' : '#e5e7eb'}`,
              borderRadius: '20px', padding: '1px 8px', fontSize: '0.72rem', fontWeight: 700,
            }}>
              {count}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5rem 0', gap: '0.75rem', color: '#9ca3af' }}>
          <div style={{ width: '20px', height: '20px', border: '2px solid #e5e7eb', borderTopColor: '#ec4899', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <span style={{ fontSize: '0.9rem' }}>Loading media…</span>
        </div>
      ) : activeItems.length === 0 ? (
        <div className="empty-state">
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#fdf2f8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            {tab === 'photos' ? <ImageIcon size={34} color="#ec4899" /> : <Video size={34} color="#f59e0b" />}
          </div>
          <h3>No {tab} found</h3>
          <p>Upload {tab === 'photos' ? 'image files (JPG, PNG, GIF, WebP)' : 'video files (MP4, MOV, AVI)'} to see them here.</p>
        </div>
      ) : (
        <>
          <div className="section-header">
            <span className="section-title">{tab === 'photos' ? 'Photos' : 'Videos'}</span>
            <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 500 }}>{activeItems.length} item{activeItems.length !== 1 ? 's' : ''}</span>
          </div>

          {/* Photo grid shows actual thumbnails */}
          {tab === 'photos' && viewMode === 'grid' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.875rem' }}>
              {activeItems.map(item => {
                const src = item.filePath
                  ? `${API_BASE}/${item.filePath.replace(/\\/g, '/')}`
                  : null;
                return (
                  <div
                    key={item.id}
                    onClick={() => src && window.open(src, '_blank')}
                    style={{
                      borderRadius: '12px', overflow: 'hidden', aspectRatio: '1',
                      background: '#f3f4f6', cursor: 'pointer',
                      border: '1.5px solid #e5e7eb',
                      transition: 'all 0.2s',
                      position: 'relative',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    {src ? (
                      <img
                        src={src}
                        alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        loading="lazy"
                      />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ImageIcon size={32} color="#d1d5db" />
                      </div>
                    )}
                    <div style={{
                      position: 'absolute', bottom: 0, left: 0, right: 0,
                      background: 'linear-gradient(transparent, rgba(0,0,0,0.5))',
                      padding: '1rem 0.75rem 0.5rem',
                    }}>
                      <p style={{ color: 'white', fontSize: '0.75rem', fontWeight: 600, margin: 0, textShadow: '0 1px 2px rgba(0,0,0,0.5)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.name}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'files-grid' : 'files-list'}>
              {activeItems.map(item => <ItemCard key={item.id} item={item} viewMode={viewMode} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Media;
