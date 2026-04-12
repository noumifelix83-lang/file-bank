import { useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import styles from './Landing.module.css';

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 22V8a2 2 0 012-2h8l6 6v10a2 2 0 01-2 2H8a2 2 0 01-2-2z" fill="rgba(255,107,53,0.15)" stroke="var(--orange)" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M16 6v6h6" stroke="var(--orange)" strokeWidth="1.8" fill="none"/>
        <path d="M10 17l2.5 2.5 5-5" stroke="var(--orange)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Upload & Store PDFs',
    desc: 'Drag and drop or browse to upload multiple PDFs at once. All files are stored securely on your server.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="13" cy="13" r="8" fill="rgba(255,107,53,0.1)" stroke="var(--orange)" strokeWidth="1.8"/>
        <path d="M19 19l5 5" stroke="var(--orange)" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M10 13h6M13 10v6" stroke="var(--orange)" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Smart Content Search',
    desc: 'Search inside your PDFs by filename or text content. Find any document in seconds, no matter how many files you have.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="6" width="20" height="16" rx="2" fill="rgba(230,57,70,0.1)" stroke="var(--red)" strokeWidth="1.8"/>
        <path d="M4 10h20" stroke="var(--red)" strokeWidth="1.8"/>
        <path d="M10 14h8M10 18h5" stroke="var(--red)" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'In-Browser Preview',
    desc: 'Open and read any PDF directly in your browser without downloading. Full-page viewer with zoom and navigation.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4v14M9 13l5 5 5-5" stroke="var(--orange)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5 22h18" stroke="var(--orange)" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Download on Demand',
    desc: 'Download any file instantly with one click. Files are served at full speed directly from your storage.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="10" cy="10" r="4" fill="rgba(230,57,70,0.1)" stroke="var(--red)" strokeWidth="1.8"/>
        <circle cx="20" cy="10" r="4" fill="rgba(230,57,70,0.1)" stroke="var(--red)" strokeWidth="1.8"/>
        <path d="M4 22c0-3.314 2.686-6 6-6h8c3.314 0 6 2.686 6 6" stroke="var(--red)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
      </svg>
    ),
    title: 'Team Collaboration',
    desc: 'Invite your team and collaborate on the same file library. Admins manage access and can delete any file.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="6" y="12" width="16" height="12" rx="2" fill="rgba(255,107,53,0.1)" stroke="var(--orange)" strokeWidth="1.8"/>
        <path d="M10 12V9a4 4 0 018 0v3" stroke="var(--orange)" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
        <circle cx="14" cy="18" r="2" fill="var(--orange)"/>
      </svg>
    ),
    title: 'Secure Authentication',
    desc: 'JWT-based login with encrypted passwords. Your files are only accessible to authenticated users.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Create Your Account',
    desc: 'Sign up in seconds. The first account automatically becomes admin with full control over the platform.',
    img: 'https://picsum.photos/seed/signup123/560/380',
    imgAlt: 'Create account',
  },
  {
    num: '02',
    title: 'Upload Your PDFs',
    desc: 'Drag and drop files or browse your computer. Upload multiple PDFs at once. We automatically extract text for smart search.',
    img: 'https://picsum.photos/seed/upload456/560/380',
    imgAlt: 'Upload files',
  },
  {
    num: '03',
    title: 'Access, Search & Share',
    desc: 'Find any document instantly by searching its content. Preview in-browser, download anytime, or share with your team.',
    img: 'https://picsum.photos/seed/access789/560/380',
    imgAlt: 'Access files',
  },
];

const stats = [
  { value: '100MB', label: 'Max file size' },
  { value: '7 days', label: 'Session duration' },
  { value: '100%', label: 'Data stays on your server' },
  { value: '∞', label: 'Files you can store' },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <PublicNavbar />

      {/* ── HERO ─────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span className={styles.dot} />
            Secure · Fast · Simple
          </div>
          <h1 className={styles.heroTitle}>
            Your PDFs.<br />
            <span className={styles.heroGradient}>Stored. Searched. Shared.</span>
          </h1>
          <p className={styles.heroDesc}>
            FILE BANK is your private, team-ready platform to upload, organize, preview and search through all your PDF documents — without relying on third-party cloud services.
          </p>
          <div className={styles.heroCtas}>
            <button className="btn btn-primary" style={{ fontSize: 16, padding: '14px 32px' }} onClick={() => navigate('/login')}>
              Get Started Free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="btn btn-secondary" style={{ fontSize: 16, padding: '14px 28px' }} onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
              See How It Works
            </button>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroImgWrap}>
            <img
              src="https://picsum.photos/seed/filebank2024/640/480"
              alt="FILE BANK dashboard"
              className={styles.heroImg}
            />
            <div className={styles.heroFloatCard1}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="9" fill="#22C55E"/>
                <path d="M6 10l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>File uploaded!</span>
            </div>
            <div className={styles.heroFloatCard2}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="8" cy="8" r="6" stroke="var(--orange)" strokeWidth="1.5"/>
                <path d="M13 13l3 3" stroke="var(--orange)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>3 results found</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────── */}
      <section className={styles.statsBar}>
        <div className={styles.statsInner}>
          {stats.map((s) => (
            <div key={s.label} className={styles.statItem}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────── */}
      <section id="services" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>Our Services</span>
            <h2 className={styles.sectionTitle}>Everything you need to manage PDFs</h2>
            <p className={styles.sectionDesc}>
              FILE BANK provides a complete set of tools for document storage and management, built for individuals and teams.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((s) => (
              <div key={s.title} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{s.icon}</div>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE HIGHLIGHT (image + text rows) ── */}
      <section id="features" className={styles.featuresSection}>
        <div className={styles.container}>
          {/* Row 1 */}
          <div className={styles.featureRow}>
            <div className={styles.featureImg}>
              <img src="https://picsum.photos/seed/pdfpreview2024/580/400" alt="PDF Preview" className={styles.featurePhoto} />
              <div className={styles.featureImgBadge}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="var(--orange)" strokeWidth="1.5" fill="none"/>
                  <circle cx="8" cy="8" r="2" fill="var(--orange)"/>
                </svg>
                In-browser PDF viewer
              </div>
            </div>
            <div className={styles.featureText}>
              <span className={styles.sectionTag}>Preview</span>
              <h3 className={styles.featureTitle}>Read your PDFs without downloading</h3>
              <p className={styles.featureDesc}>
                Click any file and it opens instantly in a full-screen viewer right in your browser. No plugins needed. Works with Chrome, Firefox, Edge, and Safari.
              </p>
              <ul className={styles.featureList}>
                <li>Full-screen PDF rendering</li>
                <li>Zoom in and out</li>
                <li>Page navigation</li>
                <li>Download directly from the viewer</li>
              </ul>
            </div>
          </div>

          {/* Row 2 */}
          <div className={`${styles.featureRow} ${styles.featureRowReverse}`}>
            <div className={styles.featureText}>
              <span className={styles.sectionTag}>Search</span>
              <h3 className={styles.featureTitle}>Find anything inside your documents</h3>
              <p className={styles.featureDesc}>
                Not just filenames — FILE BANK reads and indexes the text inside every PDF you upload, so you can search for words, phrases, or topics across your entire library.
              </p>
              <ul className={styles.featureList}>
                <li>Full-text content search</li>
                <li>Filename search</li>
                <li>Instant results as you type</li>
                <li>Sort by date, name, or size</li>
              </ul>
            </div>
            <div className={styles.featureImg}>
              <img src="https://picsum.photos/seed/searchdocs2024/580/400" alt="Search documents" className={styles.featurePhoto} />
              <div className={styles.featureImgBadge}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="7" cy="7" r="5" stroke="var(--orange)" strokeWidth="1.5"/>
                  <path d="M11 11l3 3" stroke="var(--orange)" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Smart content search
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className={styles.featureRow}>
            <div className={styles.featureImg}>
              <img src="https://picsum.photos/seed/teamwork2024/580/400" alt="Team collaboration" className={styles.featurePhoto} />
              <div className={styles.featureImgBadge}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="6" cy="6" r="3" stroke="var(--orange)" strokeWidth="1.5" fill="none"/>
                  <circle cx="11" cy="6" r="3" stroke="var(--orange)" strokeWidth="1.5" fill="none"/>
                  <path d="M2 14c0-2.21 1.79-4 4-4h4c2.21 0 4 1.79 4 4" stroke="var(--orange)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                </svg>
                Multi-user access
              </div>
            </div>
            <div className={styles.featureText}>
              <span className={styles.sectionTag}>Team Access</span>
              <h3 className={styles.featureTitle}>Built for teams, perfect for personal use</h3>
              <p className={styles.featureDesc}>
                Invite colleagues to your FILE BANK. Everyone gets their own account and can upload files. Admins have full control — they can see and delete any file.
              </p>
              <ul className={styles.featureList}>
                <li>Unlimited team members</li>
                <li>Admin & user roles</li>
                <li>See who uploaded each file</li>
                <li>Role-based delete permissions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────── */}
      <section id="how-it-works" className={styles.howSection}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>How It Works</span>
            <h2 className={styles.sectionTitle}>Get started in 3 simple steps</h2>
          </div>

          <div className={styles.steps}>
            {steps.map((step, i) => (
              <div key={step.num} className={styles.step}>
                <div className={styles.stepImgWrap}>
                  <img src={step.img} alt={step.imgAlt} className={styles.stepImg} />
                  <div className={styles.stepNum}>{step.num}</div>
                </div>
                <div className={styles.stepBody}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className={styles.stepArrow}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M14 7l5 5-5 5" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────── */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaInner}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaTitle}>Ready to store your first PDF?</h2>
            <p className={styles.ctaDesc}>Create your free account in seconds. No credit card required.</p>
          </div>
          <button
            className="btn btn-primary"
            style={{ fontSize: 16, padding: '14px 36px', background: 'white', color: 'var(--orange)', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}
            onClick={() => navigate('/login')}
          >
            Create Free Account
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="var(--orange)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────── */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="12" fill="url(#fg)" />
              <path d="M14 34V16a2 2 0 012-2h10l8 8v12a2 2 0 01-2 2H16a2 2 0 01-2-2z" stroke="white" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
              <path d="M26 14v8h8" stroke="white" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
              <path d="M19 26h10M19 30h7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <defs>
                <linearGradient id="fg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FF6B35"/><stop offset="1" stopColor="#E63946"/>
                </linearGradient>
              </defs>
            </svg>
            <span>FILE BANK</span>
          </div>
          <p className={styles.footerCopy}>© {new Date().getFullYear()} FILE BANK. Secure document storage platform.</p>
          <button className="btn btn-primary" style={{ fontSize: 13, padding: '9px 20px' }} onClick={() => navigate('/login')}>
            Sign In
          </button>
        </div>
      </footer>
    </div>
  );
}
