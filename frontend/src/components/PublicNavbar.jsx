import { useNavigate } from 'react-router-dom';
import styles from './PublicNavbar.module.css';

export default function PublicNavbar() {
  const navigate = useNavigate();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <button className={styles.brand} onClick={() => navigate('/')}>
          <svg width="34" height="34" viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="url(#ng)" />
            <path d="M14 34V16a2 2 0 012-2h10l8 8v12a2 2 0 01-2 2H16a2 2 0 01-2-2z" stroke="white" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
            <path d="M26 14v8h8" stroke="white" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
            <path d="M19 26h10M19 30h7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <defs>
              <linearGradient id="ng" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF6B35"/><stop offset="1" stopColor="#E63946"/>
              </linearGradient>
            </defs>
          </svg>
          <span>FILE BANK</span>
        </button>

        <nav className={styles.nav}>
          <button className={styles.navLink} onClick={() => scrollTo('services')}>Services</button>
          <button className={styles.navLink} onClick={() => scrollTo('how-it-works')}>How It Works</button>
          <button className={styles.navLink} onClick={() => scrollTo('features')}>Features</button>
        </nav>

        <div className={styles.actions}>
          <button className="btn btn-secondary" onClick={() => navigate('/login')}>Sign In</button>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>Get Started Free</button>
        </div>

        <button className={styles.menuBtn} onClick={() => navigate('/login')}>
          Sign In
        </button>
      </div>
    </header>
  );
}
