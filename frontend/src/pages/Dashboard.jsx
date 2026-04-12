import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import FileCard from '../components/FileCard';
import UploadModal from '../components/UploadModal';
import api from '../api/axios';
import styles from './Dashboard.module.css';

function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>{t.message}</div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState(null); // null = not searched
  const [showUpload, setShowUpload] = useState(false);
  const [sortBy, setSortBy] = useState('date'); // 'date' | 'name' | 'size'
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  };

  const loadFiles = useCallback(async () => {
    try {
      const { data } = await api.get('/files');
      setFiles(data);
    } catch {
      addToast('Failed to load files', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadFiles(); }, [loadFiles]);

  // Debounced search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const { data } = await api.get(`/files/search?q=${encodeURIComponent(searchQuery)}`);
        setSearchResults(data);
      } catch {
        addToast('Search failed', 'error');
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleUploaded = (count) => {
    setShowUpload(false);
    loadFiles();
    addToast(`${count} file${count !== 1 ? 's' : ''} uploaded successfully`);
  };

  const handleDeleted = (id) => {
    setFiles(prev => prev.filter(f => f.id !== id));
    if (searchResults) setSearchResults(prev => prev.filter(f => f.id !== id));
    addToast('File deleted');
  };

  const sortedFiles = (list) => {
    if (!list) return [];
    return [...list].sort((a, b) => {
      if (sortBy === 'name') return a.originalName.localeCompare(b.originalName);
      if (sortBy === 'size') return b.size - a.size;
      return new Date(b.uploadedAt) - new Date(a.uploadedAt);
    });
  };

  const displayFiles = sortedFiles(searchResults !== null ? searchResults : files);
  const isSearchMode = searchResults !== null;

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.container}>
          {/* Header */}
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>My Files</h1>
              <p className={styles.subtitle}>
                {files.length} PDF{files.length !== 1 ? 's' : ''} stored
              </p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowUpload(true)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2v9M5 5l3-3 3 3M3 13h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Upload PDF
            </button>
          </div>

          {/* Search & Sort bar */}
          <div className={styles.toolbar}>
            <div className={styles.searchWrap}>
              <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input
                className={`input ${styles.searchInput}`}
                type="text"
                placeholder="Search by filename or content..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              {searching && <span className={`spinner spinner-dark ${styles.searchSpinner}`} />}
              {searchQuery && (
                <button className={styles.clearSearch} onClick={() => setSearchQuery('')}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M11 3L3 11M3 3l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>

            <div className={styles.sortWrap}>
              <label className={styles.sortLabel}>Sort:</label>
              <select
                className={`input ${styles.sortSelect}`}
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="date">Newest</option>
                <option value="name">Name A-Z</option>
                <option value="size">Largest</option>
              </select>
            </div>
          </div>

          {/* Search results banner */}
          {isSearchMode && (
            <div className={styles.searchBanner}>
              {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for &ldquo;<strong>{searchQuery}</strong>&rdquo;
              <button className={styles.clearSearchBtn} onClick={() => setSearchQuery('')}>
                Clear search
              </button>
            </div>
          )}

          {/* File list */}
          {loading ? (
            <div className={styles.loadingState}>
              <span className="spinner spinner-dark" style={{ width: 28, height: 28 }} />
              <p>Loading files...</p>
            </div>
          ) : displayFiles.length === 0 ? (
            <div className="empty-state">
              {isSearchMode ? (
                <>
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="28" cy="28" r="20" stroke="currentColor" strokeWidth="2"/>
                    <path d="M44 44l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <h3>No results found</h3>
                  <p>Try different keywords or clear the search.</p>
                </>
              ) : (
                <>
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <path d="M16 52V16a4 4 0 014-4h18l16 16v24a4 4 0 01-4 4H20a4 4 0 01-4-4z" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M38 12v16h16" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                  <h3>No PDFs yet</h3>
                  <p>Upload your first PDF to get started.</p>
                  <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setShowUpload(true)}>
                    Upload PDF
                  </button>
                </>
              )}
            </div>
          ) : (
            <div className={styles.fileGrid}>
              {displayFiles.map(file => (
                <FileCard key={file.id} file={file} onDeleted={handleDeleted} />
              ))}
            </div>
          )}
        </div>
      </main>

      {showUpload && (
        <UploadModal onClose={() => setShowUpload(false)} onUploaded={handleUploaded} />
      )}

      <Toast toasts={toasts} />
    </div>
  );
}
