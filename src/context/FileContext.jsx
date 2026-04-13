import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const FileContext = createContext(null);
const API_URL = 'http://localhost:5000/api';

export const FileProvider = ({ children }) => {
  const { token, user } = useAuth();
  const [currentItems, setCurrentItems] = useState([]);
  const [currentFolder, setCurrentFolder] = useState(null); // null means root
  const [recentItems, setRecentItems] = useState([]);
  const [breadcrumbs, setBreadcrumbs] = useState([]);
  const [storageUsage, setStorageUsage] = useState({ totalBytes: 0, limitBytes: 1 });

  const fetchItems = useCallback(async (parentId) => {
    if (!token) return;
    try {
      const qs = parentId ? `?parentId=${parentId}` : '';
      const res = await fetch(`${API_URL}/files${qs}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setCurrentItems(data.map(item => ({...item, id: item._id})));
    } catch(e) { console.error('Fetch error', e); }
  }, [token]);

  const fetchBreadcrumbs = useCallback(async (parentId) => {
    if (!token || !parentId) {
      setBreadcrumbs([]);
      return;
    }
    try {
      const res = await fetch(`${API_URL}/files/breadcrumbs/${parentId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setBreadcrumbs(data);
    } catch(e) { console.error(e); }
  }, [token]);

  const fetchStorage = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${API_URL}/files/storage`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setStorageUsage(data);
    } catch(e) { console.error(e); }
  }, [token]);

  useEffect(() => {
    if (user) {
      fetchItems(currentFolder);
      fetchBreadcrumbs(currentFolder);
      fetchStorage();
    } else {
      setCurrentItems([]);
      setCurrentFolder(null);
    }
  }, [token, user, currentFolder, fetchItems, fetchBreadcrumbs, fetchStorage]);

  const navigateTo = (folderId) => {
    setCurrentFolder(folderId);
  };

  const navigateUp = () => {
    if (breadcrumbs.length > 0) {
      // the second to last is the parent. If length is 1, parent is root (null)
      if (breadcrumbs.length === 1) {
        setCurrentFolder(null);
      } else {
        setCurrentFolder(breadcrumbs[breadcrumbs.length - 2].id);
      }
    } else {
      setCurrentFolder(null);
    }
  };

  const createFolder = async (name) => {
    try {
      const res = await fetch(`${API_URL}/files/folder`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, parentId: currentFolder })
      });
      if (res.ok) fetchItems(currentFolder);
    } catch(e) { console.error(e); }
  };

  const uploadFiles = async (filesList) => {
    const formData = new FormData();
    for (let i = 0; i < filesList.length; i++) {
      formData.append('files', filesList[i]);
    }
    if (currentFolder) formData.append('parentId', currentFolder);

    try {
      const res = await fetch(`${API_URL}/files/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      if (res.ok) fetchItems(currentFolder);
    } catch(e) { console.error(e); }
  };

  const deleteItem = async (id) => {
    setCurrentItems(prev => prev.filter(item => item.id !== id));
    try {
      const res = await fetch(`${API_URL}/files/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) fetchItems(currentFolder);
      else fetchStorage();
    } catch(e) { console.error(e); fetchItems(currentFolder); }
  };

  const renameItem = async (id, newName) => {
    setCurrentItems(prev => prev.map(item => item.id === id ? { ...item, name: newName } : item));
    setBreadcrumbs(prev => prev.map(bc => bc.id === id ? { ...bc, name: newName } : bc));
    try {
      const res = await fetch(`${API_URL}/files/${id}/rename`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: newName })
      });
      if (!res.ok) fetchItems(currentFolder);
    } catch(e) { console.error(e); fetchItems(currentFolder); }
  };

  const toggleFavorite = async (id) => {
    setCurrentItems(prev => prev.map(item => item.id === id ? { ...item, favorite: !item.favorite } : item));
    try {
      const res = await fetch(`${API_URL}/files/${id}/favorite`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) fetchItems(currentFolder);
    } catch(e) { console.error(e); fetchItems(currentFolder); }
  };

  return (
    <FileContext.Provider value={{
      currentItems, currentFolder, recentItems, breadcrumbs, storageUsage,
      navigateTo, navigateUp, createFolder, uploadFiles, deleteItem,
      renameItem, toggleFavorite
    }}>
      {children}
    </FileContext.Provider>
  );
};

export const useFiles = () => useContext(FileContext);
