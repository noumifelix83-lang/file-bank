import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import styles from './FileCard.module.css';

export default function FileCard({ file, onDeleted }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const canDelete = user?.role === 'admin' || file.uploadedBy === user?.username;

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const handleDownload = async (e) => {
    e.stopPropagation();
    try {
      const response = await api.get(`/files/download/${file.id}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = file.originalName;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Download failed');
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!confirm(`Delete "${file.originalName}"?`)) return;
    try {
      await api.delete(`/files/${file.id}`);
      onDeleted(file.id);
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className={styles.card} onClick={() => navigate(`/view/${file.id}`)}>
      <div className={styles.iconWrap}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M7 26V8a2 2 0 012-2h9l7 7v13a2 2 0 01-2 2H9a2 2 0 01-2-2z" fill="rgba(230,57,70,0.1)" stroke="var(--red)" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M18 6v7h7" stroke="var(--red)" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
          <path d="M11 18h10M11 22h7" stroke="var(--red)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <span className={styles.pdfBadge}>PDF</span>
      </div>

      <div className={styles.info}>
        <h3 className={styles.name} title={file.originalName}>{file.originalName}</h3>
        <div className={styles.meta}>
          <span>{formatSize(file.size)}</span>
          <span className={styles.dot}>·</span>
          <span>{formatDate(file.uploadedAt)}</span>
          <span className={styles.dot}>·</span>
          <span>{file.uploadedBy}</span>
        </div>
      </div>

      <div className={styles.actions} onClick={e => e.stopPropagation()}>
        <button
          className={`btn btn-ghost ${styles.actionBtn}`}
          onClick={() => navigate(`/view/${file.id}`)}
          title="Preview"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          </svg>
        </button>

        <button
          className={`btn btn-ghost ${styles.actionBtn}`}
          onClick={handleDownload}
          title="Download"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2v9M5 8l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {canDelete && (
          <button
            className={`btn btn-ghost ${styles.actionBtn} ${styles.deleteBtn}`}
            onClick={handleDelete}
            title="Delete"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4h12M6 4V2h4v2M5 4v9a1 1 0 001 1h4a1 1 0 001-1V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
