// src/pages/LandingPage.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const features = [
  {
    icon: '📝',
    title: 'Thoughtful Articles',
    desc: 'Deep dives into web development, JavaScript, CSS, and modern frontend tooling written by developers for developers.',
  },
  {
    icon: '💬',
    title: 'Join the Conversation',
    desc: 'Log in to leave comments, share your perspective, and engage with the community on every post.',
  },
  {
    icon: '🌙',
    title: 'Dark & Light Mode',
    desc: 'Easy on your eyes any time of day — switch between dark and light themes with a single click.',
  },
];

const topics = ['React', 'JavaScript', 'CSS Grid', 'Async/Await', 'Hooks', 'Vite', 'Routing', 'Context API'];

function LandingPage() {
  const { user } = useAuth();

  return (
    <main className="landing">
      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="landing__hero">
        <div className="landing__hero-glow" aria-hidden="true" />

        <div className="landing__hero-content">
          <span className="landing__badge">✍️ Developer Blog</span>

          <h1 className="landing__title">
            Ideas Worth <span className="landing__title-accent">Writing</span> About
          </h1>

          <p className="landing__subtitle">
            A curated space for web developers to explore modern JavaScript,
            React patterns, CSS tricks, and everything in between.
          </p>

          <div className="landing__cta-group">
            <Link to="/blog" className="landing__cta landing__cta--primary">
              📚 Explore the Blog
            </Link>
            {user ? (
              <span className="landing__cta landing__cta--secondary landing__cta--greeting">
                👋 Welcome back, {user.username}!
              </span>
            ) : (
              <Link to="/login" className="landing__cta landing__cta--secondary">
                🔑 Sign In
              </Link>
            )}
          </div>
        </div>

        {/* Decorative card stack */}
        <div className="landing__hero-visual" aria-hidden="true">
          <div className="hero-card hero-card--back">
            <div className="hero-card__line" />
            <div className="hero-card__line hero-card__line--short" />
            <div className="hero-card__line" />
          </div>
          <div className="hero-card hero-card--front">
            <div className="hero-card__tag">⚛️ React</div>
            <div className="hero-card__title">Getting Started with Hooks</div>
            <div className="hero-card__line" />
            <div className="hero-card__line hero-card__line--short" />
            <div className="hero-card__footer">
              <span>5 min read</span>
              <span>42 ❤️</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────── */}
      <section className="landing__features">
        <h2 className="landing__section-title">Why Read Here?</h2>
        <div className="landing__features-grid">
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <div className="feature-card__icon">{f.icon}</div>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Topics ──────────────────────────────────────────── */}
      <section className="landing__topics">
        <h2 className="landing__section-title">Topics We Cover</h2>
        <div className="landing__topics-list">
          {topics.map((t) => (
            <Link key={t} to="/blog" className="topic-pill">
              {t}
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────── */}
      {!user && (
        <section className="landing__banner">
          <div className="landing__banner-content">
            <h2 className="landing__banner-title">Ready to join the discussion?</h2>
            <p className="landing__banner-subtitle">
              Create an account (or use the demo login) to start commenting on posts.
            </p>
            <div className="landing__cta-group">
              <Link to="/login" className="landing__cta landing__cta--primary">
                🚀 Get Started
              </Link>
              <Link to="/blog" className="landing__cta landing__cta--ghost">
                Browse First
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default LandingPage;
