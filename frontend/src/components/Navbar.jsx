import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <button className={styles.brand} onClick={() => navigate('/dashboard')}>
          <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="url(#g)" />
            <path d="M14 34V16a2 2 0 012-2h10l8 8v12a2 2 0 01-2 2H16a2 2 0 01-2-2z" stroke="white" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
            <path d="M26 14v8h8" stroke="white" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
            <path d="M19 26h10M19 30h7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF6B35"/>
                <stop offset="1" stopColor="#E63946"/>
              </linearGradient>
            </defs>
          </svg>
          <span>FILE BANK</span>
        </button>

        <div className={styles.right}>
          <div className={styles.userInfo}>
            <div className={styles.avatar}>
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className={styles.userDetails}>
              <span className={styles.username}>{user?.username}</span>
              <span className={`badge ${user?.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                {user?.role}
              </span>
            </div>
          </div>

          <button className={`btn btn-secondary ${styles.logoutBtn}`} onClick={handleLogout}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M11 11l3-3-3-3M14 8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}
