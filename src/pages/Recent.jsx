import { useFiles } from '../context/FileContext';
import ItemCard from '../components/ItemCard';

const Recent = () => {
  const { recentItems } = useFiles();

  return (
    <div>
      <h2>Recent Activity</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Your most recently added folders and uploaded files.
      </p>

      <div className="files-grid">
        {recentItems.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', gridColumn: '1 / -1' }}>
            No recent activity.
          </p>
        ) : (
          recentItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))
        )}
      </div>
    </div>
  );
};

export default Recent;
