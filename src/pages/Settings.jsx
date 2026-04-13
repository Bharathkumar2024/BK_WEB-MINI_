import { useAuth } from '../context/AuthContext';
import { useFiles } from '../context/FileContext';

const Settings = () => {
  const { user } = useAuth();
  const { storageUsage } = useFiles();

  const usagePercent = ((storageUsage.totalBytes / storageUsage.limitBytes) * 100).toFixed(2);

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024, dm = 2, sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  return (
    <div>
      <h2>Settings</h2>
      
      <div style={{ marginTop: '2rem', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        <section style={{ padding: '1.5rem', background: 'var(--header-bg)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <h3>Storage Usage</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
            You are currently using {formatBytes(storageUsage.totalBytes)} out of {formatBytes(storageUsage.limitBytes)} free storage limit.
          </p>
          <div style={{ width: '100%', height: '8px', background: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${Math.min(usagePercent, 100)}%`, height: '100%', background: 'var(--primary)' }}></div>
          </div>
          <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'right' }}>
            {usagePercent}% Used
          </p>
        </section>

        <section style={{ padding: '1.5rem', background: 'var(--header-bg)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <h3>Profile Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Name</label>
              <input type="text" defaultValue={user ? user.name : "Loading..."} style={{ maxWidth: '300px' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label>Email</label>
              <input type="text" defaultValue={user ? user.email : "Loading..."} style={{ maxWidth: '300px' }} readOnly />
            </div>
          </div>
          <button style={{ marginTop: '1rem' }}>Save Changes</button>
        </section>

      </div>
    </div>
  );
};

export default Settings;
