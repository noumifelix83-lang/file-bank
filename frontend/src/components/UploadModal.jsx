import { useState, useRef } from 'react';
import api from '../api/axios';
import styles from './UploadModal.module.css';

export default function UploadModal({ onClose, onUploaded }) {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState({});
  const [done, setDone] = useState({});
  const [errors, setErrors] = useState({});
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files).filter(f => f.type === 'application/pdf');
    setFiles(prev => [...prev, ...dropped]);
  };

  const handleFileInput = (e) => {
    const selected = Array.from(e.target.files);
    setFiles(prev => [...prev, ...selected]);
  };

  const removeFile = (idx) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const uploadAll = async () => {
    if (files.length === 0) return;
    setUploading(true);

    const newDone = {};
    const newErrors = {};

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append('pdf', file);

      try {
        await api.post('/files/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
          onUploadProgress: (e) => {
            const pct = Math.round((e.loaded * 100) / e.total);
            setProgress(prev => ({ ...prev, [i]: pct }));
          },
        });
        newDone[i] = true;
      } catch (err) {
        newErrors[i] = err.response?.data?.message || 'Upload failed';
      }
    }

    setDone(newDone);
    setErrors(newErrors);
    setUploading(false);

    const successCount = Object.keys(newDone).length;
    if (successCount > 0) {
      onUploaded(successCount);
    }
  };

  const allDone = files.length > 0 && Object.keys(done).length + Object.keys(errors).length === files.length;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>Upload PDFs</h2>
          <button className="btn btn-ghost" onClick={onClose} aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M14 4L4 14M4 4l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {/* Drop zone */}
          <div
            className={styles.dropzone}
            onDrop={handleDrop}
            onDragOver={e => e.preventDefault()}
            onClick={() => inputRef.current.click()}
          >
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="19" stroke="var(--orange)" strokeOpacity="0.3" strokeWidth="1.5"/>
              <path d="M20 27V13M14 19l6-6 6 6" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className={styles.dropText}>Drag & drop PDFs here</p>
            <p className={styles.dropHint}>or click to browse — max 100MB per file</p>
            <input ref={inputRef} type="file" accept=".pdf,application/pdf" multiple hidden onChange={handleFileInput} />
          </div>

          {/* File list */}
          {files.length > 0 && (
            <div className={styles.fileList}>
              {files.map((file, i) => (
                <div key={i} className={styles.fileItem}>
                  <div className={styles.fileIcon}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M5 17V5a2 2 0 012-2h5l4 4v10a2 2 0 01-2 2H7a2 2 0 01-2-2z" stroke="var(--red)" strokeWidth="1.5" fill="none"/>
                      <path d="M12 3v4h4" stroke="var(--red)" strokeWidth="1.5" fill="none"/>
                    </svg>
                  </div>
                  <div className={styles.fileInfo}>
                    <span className={styles.fileName}>{file.name}</span>
                    <span className={styles.fileSize}>{formatSize(file.size)}</span>
                    {progress[i] !== undefined && !done[i] && !errors[i] && (
                      <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${progress[i]}%` }} />
                      </div>
                    )}
                    {errors[i] && <span className={styles.fileError}>{errors[i]}</span>}
                  </div>
                  <div className={styles.fileStatus}>
                    {done[i] && (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <circle cx="9" cy="9" r="8" fill="#22C55E"/>
                        <path d="M5.5 9l2.5 2.5 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                    {errors[i] && (
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <circle cx="9" cy="9" r="8" fill="var(--red)"/>
                        <path d="M6 12l6-6M6 6l6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    )}
                    {!done[i] && !errors[i] && !uploading && (
                      <button className="btn btn-ghost" style={{ padding: '4px' }} onClick={() => removeFile(i)}>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M11 3L3 11M3 3l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            {allDone ? 'Close' : 'Cancel'}
          </button>
          {!allDone && (
            <button
              className="btn btn-primary"
              onClick={uploadAll}
              disabled={files.length === 0 || uploading}
            >
              {uploading ? <span className="spinner" /> : null}
              {uploading ? 'Uploading...' : `Upload ${files.length} file${files.length !== 1 ? 's' : ''}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
