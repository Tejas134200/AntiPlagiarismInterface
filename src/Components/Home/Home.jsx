import React, { useState, useEffect, useRef } from 'react';
import { PlayCircle, User, Code2, ShieldCheck, Zap, Terminal, Trophy, BookOpen, ChevronRight } from 'lucide-react';
import './Home.css';
import Navbar from '../Navbar/Navbar';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');
  const fullText = "Coding Assessments";
  const [currentIndex, setCurrentIndex] = useState(0);
  const canvasRef = useRef(null);
  const username = localStorage.getItem('Username');

  /* ── Typing animation ── */
  useEffect(() => {
    setTypedText('');
    setCurrentIndex(0);
  }, []);

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex]);

  /* ── Matrix rain canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cols = Math.floor(canvas.width / 20);
    const drops = Array.from({ length: cols }, () => Math.random() * -50);
    const chars = '01{};=></>[]()function=>class return const let';

    let raf;
    const draw = () => {
      ctx.fillStyle = 'rgba(248,250,252,0.07)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.fillStyle = isDark ? 'rgba(37,99,235,0.18)' : 'rgba(37,99,235,0.10)';
      ctx.font = '13px monospace';

      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * 20, y * 20);
        if (y * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.4;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const stats = [
    { label: 'Problems', value: '500+', icon: <Code2 size={20} /> },
    { label: 'Accuracy', value: '99.8%', icon: <ShieldCheck size={20} /> },
    { label: 'Avg Speed', value: '<2s', icon: <Zap size={20} /> },
  ];

  const features = [
    {
      icon: <Terminal size={22} />,
      title: 'Live Code Editor',
      desc: 'Compile and run code in 10+ languages directly in your browser.',
      color: 'blue',
    },
    {
      icon: <ShieldCheck size={22} />,
      title: 'Plagiarism Guard',
      desc: 'AI-powered detection ensures every submission is genuinely yours.',
      color: 'green',
    },
    {
      icon: <Trophy size={22} />,
      title: 'Leaderboards',
      desc: 'Compete with peers and track your rank in real-time.',
      color: 'amber',
    },
    {
      icon: <BookOpen size={22} />,
      title: 'Practice Mode',
      desc: 'Sharpen skills with curated DSA problems and editorial solutions.',
      color: 'purple',
    },
  ];

  return (
    <main className="home">
      <Navbar />

      {/* Matrix canvas */}
      <canvas ref={canvasRef} className="matrix-canvas" aria-hidden="true" />

      {/* Grid overlay */}
      <div className="grid-overlay" aria-hidden="true" />

      {/* Profile chip */}
      {username && (
        <button className="profile-chip" onClick={() => navigate('/profile')}>
          <User size={15} />
          <span>Hi, {username}</span>
        </button>
      )}

      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-badge">
          <ShieldCheck size={13} />
          <span>Integrity-first platform</span>
        </div>

        <h1 className="hero-title">
          Ensuring Integrity in<br />
          <span className="hero-highlight">{typedText}</span>
        </h1>

        <p className="hero-sub">
          Welcome to the <strong>Anti-Plagiarism Interface (API)</strong> — the trusted platform for
          maintaining academic integrity in programming assignments and assessments.
        </p>

        {/* Stats row */}
        <div className="stats-row">
          {stats.map(s => (
            <div className="stat-pill" key={s.label}>
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="cta-group">
          <button className="cta-primary" onClick={() => navigate('/Instructions')}>
            <PlayCircle size={18} />
            Start Test
            <span className="cta-arrow"><ChevronRight size={16} /></span>
          </button>
          <button className="cta-secondary" onClick={() => navigate('/solve/all')}>
            <BookOpen size={18} />
            Practice Problems
          </button>
        </div>

        <p className="hint-text">
          <ShieldCheck size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          Please log in before starting your test
        </p>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="section-label">Platform Features</div>
        <h2 className="section-title">Everything you need to assess fairly</h2>
        <div className="features-grid">
          {features.map(f => (
            <div className={`feature-card feature-card--${f.color}`} key={f.title}>
              <div className="feature-icon-wrap">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              <span className="feature-link">Learn more <ChevronRight size={13} /></span>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT CARD ── */}
      <section className="about-section">
        <div className="about-card">
          <div className="about-accent" />
          <div className="about-content">
            <div className="section-label" style={{ marginBottom: '0.75rem' }}>Our Mission</div>
            <h2 className="about-title">About Our Institution</h2>
            <p className="about-text">
              We are committed to fostering an environment of academic excellence and integrity.
              Our platform helps educators maintain fair assessment practices while providing
              students with a secure and user-friendly testing environment — powered by
              cutting-edge AI and real-time analysis.
            </p>
            <button className="about-cta" onClick={() => navigate('/Help')}>
              Get Help <ChevronRight size={14} />
            </button>
          </div>
          <div className="about-visual" aria-hidden="true">
            <div className="code-block">
              <span className="cb-line"><span className="cb-kw">function</span> <span className="cb-fn">verify</span>(submission) {'{'}</span>
              <span className="cb-line cb-indent"><span className="cb-kw">const</span> result = <span className="cb-fn">analyze</span>(submission);</span>
              <span className="cb-line cb-indent"><span className="cb-kw">return</span> result.<span className="cb-prop">isOriginal</span>;</span>
              <span className="cb-line">{'}'}</span>
              <span className="cb-cursor">▋</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="site-footer">
        <div className="footer-glow" aria-hidden="true" />
        <div className="footer-container">
          <div className="footer-brand">
            <div className="footer-logo">
              <ShieldCheck size={18} />
              <span>API</span>
            </div>
            <h3>Anti-Plagiarism Interface</h3>
            <p>Ensuring fairness, integrity &amp; transparency in coding assessments.</p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li onClick={() => navigate('/Instructions')}>Start Test</li>
              <li onClick={() => navigate('/LearnPractice')}>Learn &amp; Practice</li>
              <li onClick={() => navigate('/Help')}>Help Center</li>
              <li onClick={() => navigate('/Feedback')}>Feedback</li>
            </ul>
          </div>

          <div className="footer-support">
            <h4>Support</h4>
            <p>Email: <span>support@apinterface.com</span></p>
            <p className="footer-link-text">Report Issues</p>
            <p className="footer-link-text">Privacy Policy</p>
          </div>

          <div className="footer-credits">
            <h4>Built By</h4>
            <p className="credits-name">Tejas Pokalwar</p>
            <p>Final Year CSE</p>
            <div className="tech-tags">
              <span>MERN</span><span>DSA</span><span>AI</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Anti-Plagiarism Interface. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

export default Home;
