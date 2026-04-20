import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FileProvider } from './context/FileContext';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Login from './pages/Login';
import Recent from './pages/Recent';
import Favorites from './pages/Favorites';
import Offline from './pages/Offline';
import Media from './pages/Media';
import Trash from './pages/Trash';
import Settings from './pages/Settings';
import Insights from './pages/Insights';
import Vault from './pages/Vault';
import AIWorkspace from './pages/AIWorkspace';
import Transfer from './pages/Transfer';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  return children;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to="/dashboard" />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <FileProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route index element={<Home />} />
              <Route path="recent" element={<Recent />} />
              <Route path="favorites" element={<Favorites />} />
              <Route path="offline" element={<Offline />} />
              <Route path="media" element={<Media />} />
              <Route path="trash" element={<Trash />} />
              <Route path="settings" element={<Settings />} />
              <Route path="insights" element={<Insights />} />
              <Route path="vault" element={<Vault />} />
              <Route path="ai" element={<AIWorkspace />} />
              <Route path="transfer" element={<Transfer />} />
            </Route>
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </FileProvider>
    </AuthProvider>
  );
}

export default App;
