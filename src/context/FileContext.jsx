import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const FileContext = createContext(null);
const API_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api`;

const mapApiItems = (items = []) =>
  (Array.isArray(items) ? items : []).map((item) => ({ ...item, id: item._id }));

export const FileProvider = ({ children }) => {
  const { token, user } = useAuth();

  const [currentItems,  setCurrentItems]  = useState([]);
  const [currentFolder, setCurrentFolder] = useState(null);
  const [recentItems,   setRecentItems]   = useState([]);
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [offlineItems,  setOfflineItems]  = useState([]);
  const [photoItems,    setPhotoItems]    = useState([]);
  const [videoItems,    setVideoItems]    = useState([]);
  const [trashItems,    setTrashItems]    = useState([]);
  const [breadcrumbs,   setBreadcrumbs]   = useState([]);
  const [storageUsage,  setStorageUsage]  = useState({ totalBytes: 0, limitBytes: 10 * 1024 * 1024 * 1024 });
  const [refreshKey,    setRefreshKey]    = useState(0);

  // Upload state — shared across all components
  const [uploadStatus, setUploadStatus] = useState(null); // null | 'uploading' | 'success' | 'error'
  const [uploadMessage, setUploadMessage] = useState('');

  const triggerGlobalRefresh = useCallback(() => setRefreshKey(prev => prev + 1), []);

  const authHeaders = useCallback(() => ({
    'Authorization': `Bearer ${token}`
  }), [token]);

  const getJSON = useCallback(async (endpoint) => {
    const res = await fetch(`${API_URL}${endpoint}`, { headers: authHeaders() });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `Failed: ${endpoint}`);
    }
    return res.json();
  }, [authHeaders]);

  // ── Fetch helpers ──────────────────────────────────────────────
  const fetchItems = useCallback(async (parentId) => {
    if (!token) return;
    try {
      const qs = parentId ? `?parentId=${parentId}` : '';
      const data = await getJSON(`/files${qs}`);
      setCurrentItems(mapApiItems(data));
    } catch (e) { console.error('fetchItems:', e.message); }
  }, [token, getJSON]);

  const fetchRecentItems = useCallback(async () => {
    if (!token) return;
    try { setRecentItems(mapApiItems(await getJSON('/files/recent'))); }
    catch (e) { console.error('fetchRecent:', e.message); }
  }, [token, getJSON]);

  const fetchFavoriteItems = useCallback(async () => {
    if (!token) return;
    try { setFavoriteItems(mapApiItems(await getJSON('/files/favorites'))); }
    catch (e) { console.error('fetchFavorites:', e.message); }
  }, [token, getJSON]);

  const fetchOfflineItems = useCallback(async () => {
    if (!token) return;
    try { setOfflineItems(mapApiItems(await getJSON('/files/offline'))); }
    catch (e) { console.error('fetchOffline:', e.message); }
  }, [token, getJSON]);

  const fetchPhotoItems = useCallback(async () => {
    if (!token) return;
    try { setPhotoItems(mapApiItems(await getJSON('/files/media/photos'))); }
    catch (e) { console.error('fetchPhotos:', e.message); }
  }, [token, getJSON]);

  const fetchVideoItems = useCallback(async () => {
    if (!token) return;
    try { setVideoItems(mapApiItems(await getJSON('/files/media/videos'))); }
    catch (e) { console.error('fetchVideos:', e.message); }
  }, [token, getJSON]);

  const fetchTrashItems = useCallback(async () => {
    if (!token) return;
    try { setTrashItems(mapApiItems(await getJSON('/files/trash'))); }
    catch (e) { console.error('fetchTrash:', e.message); }
  }, [token, getJSON]);

  const fetchBreadcrumbs = useCallback(async (parentId) => {
    if (!token || !parentId) { setBreadcrumbs([]); return; }
    try { setBreadcrumbs(await getJSON(`/files/breadcrumbs/${parentId}`)); }
    catch (e) { console.error('fetchBreadcrumbs:', e.message); }
  }, [token, getJSON]);

  const fetchStorage = useCallback(async () => {
    if (!token) return;
    try { setStorageUsage(await getJSON('/files/storage')); }
    catch (e) { console.error('fetchStorage:', e.message); }
  }, [token, getJSON]);

  // ── Auto-refresh when user, folder, or refreshKey changes ──
  useEffect(() => {
    if (user) {
      fetchItems(currentFolder);
      fetchBreadcrumbs(currentFolder);
      fetchStorage();
      fetchRecentItems();
      fetchFavoriteItems();
      fetchOfflineItems();
      fetchPhotoItems();
      fetchVideoItems();
      fetchTrashItems();
    } else {
      setCurrentItems([]);
      setCurrentFolder(null);
      setRecentItems([]);
      setFavoriteItems([]);
      setOfflineItems([]);
      setPhotoItems([]);
      setVideoItems([]);
      setTrashItems([]);
      setBreadcrumbs([]);
    }
  }, [token, user, currentFolder, refreshKey,
    fetchItems, fetchBreadcrumbs, fetchStorage,
    fetchRecentItems, fetchFavoriteItems, fetchOfflineItems,
    fetchPhotoItems, fetchVideoItems, fetchTrashItems]);

  // ── Navigation ─────────────────────────────────────────────────
  const navigateTo = (folderId) => setCurrentFolder(folderId);

  const navigateUp = () => {
    if (breadcrumbs.length > 1) {
      setCurrentFolder(breadcrumbs[breadcrumbs.length - 2].id);
    } else {
      setCurrentFolder(null);
    }
  };

  // ── Write operations ───────────────────────────────────────────
  const createFolder = async (name) => {
    try {
      const res = await fetch(`${API_URL}/files/folder`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ name, parentId: currentFolder }),
      });
      if (!res.ok) throw new Error(await res.text());
      triggerGlobalRefresh();
    } catch (e) { console.error('createFolder:', e.message); }
  };

  const uploadFiles = async (filesList) => {
    if (!filesList || filesList.length === 0) return;
    setUploadStatus('uploading');
    setUploadMessage(`Uploading ${filesList.length} file${filesList.length > 1 ? 's' : ''}…`);

    const formData = new FormData();
    for (let i = 0; i < filesList.length; i++) {
      formData.append('files', filesList[i]);
    }
    if (currentFolder) formData.append('parentId', currentFolder);

    try {
      const res = await fetch(`${API_URL}/files/upload`, {
        method: 'POST',
        headers: authHeaders(),   // do NOT set Content-Type — browser sets multipart boundary
        body: formData,
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || 'Upload failed');
      }
      const saved = await res.json();
      setUploadStatus('success');
      setUploadMessage(`${saved.length} file${saved.length > 1 ? 's' : ''} uploaded successfully!`);
      triggerGlobalRefresh();
      setTimeout(() => setUploadStatus(null), 3000);
    } catch (e) {
      console.error('uploadFiles:', e.message);
      setUploadStatus('error');
      setUploadMessage(e.message || 'Upload failed. Try again.');
      setTimeout(() => setUploadStatus(null), 4000);
    }
  };

  const mutate = async (url, method = 'PUT', body = null) => {
    const opts = { method, headers: authHeaders() };
    if (body) { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body); }
    const res = await fetch(`${API_URL}${url}`, opts);
    if (!res.ok) throw new Error(await res.text());
    triggerGlobalRefresh();
    return res.json();
  };

  const deleteItem          = (id) => mutate(`/files/${id}`,           'DELETE').catch(console.error);
  const restoreItem         = (id) => mutate(`/files/${id}/restore`,   'PUT'   ).catch(console.error);
  const permanentlyDeleteItem = (id) => mutate(`/files/${id}/permanent`, 'DELETE').catch(console.error);
  const renameItem          = (id, name) => mutate(`/files/${id}/rename`, 'PUT', { name }).catch(console.error);
  const toggleFavorite      = (id) => mutate(`/files/${id}/favorite`,  'PUT'   ).catch(console.error);
  const toggleOfflineSaved  = (id) => mutate(`/files/${id}/offline`,   'PUT'   ).catch(console.error);

  return (
    <FileContext.Provider value={{
      currentItems, currentFolder,
      recentItems, favoriteItems, offlineItems,
      photoItems, videoItems, trashItems,
      breadcrumbs, storageUsage,
      uploadStatus, uploadMessage,
      navigateTo, navigateUp,
      createFolder, uploadFiles,
      deleteItem, renameItem,
      toggleFavorite, toggleOfflineSaved,
      restoreItem, permanentlyDeleteItem,
      fetchRecentItems, fetchFavoriteItems,
      fetchOfflineItems, fetchPhotoItems,
      fetchVideoItems, fetchTrashItems,
    }}>
      {children}
    </FileContext.Provider>
  );
};

export const useFiles = () => useContext(FileContext);
