import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../api/axios';
import styles from './PDFViewer.module.css';

export default function PDFViewer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/files/${id}`)
      .then(({ data }) => setFile(data))
      .catch(() => setError('File not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDownload = async () => {
    try {
      const response = await api.get(`/files/download/${id}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = file.originalName;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch {
      alert('Download failed');
    }
  };

  // Build the PDF URL — uses the token in the Authorization header via a blob approach
  // For the iframe we use the /api/files/view/:id endpoint
  const getPdfUrl = () => {
    const token = localStorage.getItem('token');
    return `/api/files/view/${id}?token=${token}`;
  };

  const formatSize = (bytes) => {
    if (!bytes) return '';
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className={styles.loadingPage}>
        <span className="spinner spinner-dark" style={{ width: 36, height: 36 }} />
        <p>Loading document...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorPage}>
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="30" stroke="var(--red)" strokeWidth="2" fill="none"/>
          <path d="M32 20v16M32 42v2" stroke="var(--red)" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
        <h2>{error}</h2>
        <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Back to Files</button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Top bar */}
      <div className={styles.topbar}>
        <button className={`btn btn-secondary ${styles.backBtn}`} onClick={() => navigate('/dashboard')}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </button>

        <div className={styles.fileTitle}>
          <div className={styles.pdfIcon}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 13V5a1 1 0 011-1h5l4 4v5a1 1 0 01-1 1H4a1 1 0 01-1-1z" stroke="white" strokeWidth="1.2" fill="none"/>
              <path d="M9 4v4h4" stroke="white" strokeWidth="1.2" fill="none"/>
            </svg>
          </div>
          <div className={styles.titleInfo}>
            <span className={styles.fileName}>{file?.originalName}</span>
            <span className={styles.fileMeta}>
              {formatSize(file?.size)} · {formatDate(file?.uploadedAt)} · by {file?.uploadedBy}
            </span>
          </div>
        </div>

        <button className="btn btn-primary" onClick={handleDownload}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2v9M5 8l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Download
        </button>
      </div>

      {/* PDF viewer */}
      <div className={styles.viewerWrap}>
        <iframe
          className={styles.viewer}
          src={getPdfUrl()}
          title={file?.originalName}
        />
      </div>
    </div>
  );
}
