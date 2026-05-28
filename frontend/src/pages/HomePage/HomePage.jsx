import { Link } from 'react-router-dom';
import {
  Brain,
  PlayCircle,
  PlusCircle,
  BookOpen,
  Trophy,
  Sparkles,
  Zap,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import './HomePage.css';

export default function HomePage() {
  const { role } = useRole();
  const isStudent = role === 'student';

  const features = [
    {
      icon: <Zap size={28} />,
      title: 'Instant Quizzes',
      desc: 'Generate quizzes on-the-fly from your question bank with a single click.',
      color: 'feature--blue',
    },
    {
      icon: <Trophy size={28} />,
      title: 'Instant Grading',
      desc: 'Submit your answers and receive your score immediately — no waiting.',
      color: 'feature--purple',
    },
    {
      icon: <Sparkles size={28} />,
      title: 'Category Filters',
      desc: 'Organize questions by category and difficulty for targeted practice.',
      color: 'feature--cyan',
    },
  ];

  return (
    <div className="home">
      {/* ── Hero Section ────────────────── */}
      <section className="hero">
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />

        <div className="hero__content animate-fade-in-up">
          <div className="hero__badge">
            <Sparkles size={14} />
            <span>Powered by Spring Boot</span>
          </div>

          <h1 className="hero__title">
            Master Any Subject with{' '}
            <span className="hero__gradient-text">Interactive Quizzes</span>
          </h1>

          <p className="hero__subtitle">
            Create, share, and take quizzes effortlessly. Track your progress
            and challenge yourself with questions across multiple categories.
          </p>

          <div className="hero__actions">
            <Link to={isStudent ? '/student' : '/play'} className="btn btn--primary btn--lg">
              <PlayCircle size={20} />
              {isStudent ? 'Browse Quizzes' : 'Start a Quiz'}
              <ArrowRight size={18} />
            </Link>
            {!isStudent && (
              <Link to="/create" className="btn btn--ghost btn--lg">
                <PlusCircle size={20} />
                Create a Quiz
              </Link>
            )}
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <CheckCircle2 size={16} className="hero__stat-icon" />
              <span>Multiple Categories</span>
            </div>
            <div className="hero__stat">
              <CheckCircle2 size={16} className="hero__stat-icon" />
              <span>Instant Results</span>
            </div>
            <div className="hero__stat">
              <CheckCircle2 size={16} className="hero__stat-icon" />
              <span>RESTful API</span>
            </div>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="hero__visual animate-fade-in-up stagger-3">
          <div className="hero__card-stack">
            <div className="hero__preview-card hero__preview-card--1">
              <div className="preview-card__header">
                <Brain size={18} />
                <span>Java Basics</span>
              </div>
              <p className="preview-card__question">
                What is the default value of a boolean in Java?
              </p>
              <div className="preview-card__options">
                <div className="preview-card__option">true</div>
                <div className="preview-card__option preview-card__option--selected">false</div>
                <div className="preview-card__option">null</div>
                <div className="preview-card__option">0</div>
              </div>
            </div>
            <div className="hero__preview-card hero__preview-card--2" />
            <div className="hero__preview-card hero__preview-card--3" />
          </div>
        </div>
      </section>

      {/* ── Features Section ────────────── */}
      <section className="features">
        <div className="features__header animate-fade-in-up">
          <h2 className="features__title">Everything You Need</h2>
          <p className="features__subtitle">
            A complete quiz management system built with modern technologies
          </p>
        </div>

        <div className="features__grid">
          {features.map((f, i) => (
            <div
              key={i}
              className={`feature ${f.color} animate-fade-in-up stagger-${i + 2}`}
            >
              <div className="feature__icon">{f.icon}</div>
              <h3 className="feature__title">{f.title}</h3>
              <p className="feature__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Section ─────────────────── */}
      <section className="cta animate-fade-in-up">
        <div className="cta__glow" />
        <h2 className="cta__title">Ready to Test Your Knowledge?</h2>
        <p className="cta__subtitle">
          {isStudent
            ? 'Browse available quizzes and challenge yourself right now.'
            : 'Jump into a quiz right now or build your own custom challenge.'}
        </p>
        <div className="cta__actions">
          <Link to={isStudent ? '/student' : '/play'} className="btn btn--primary btn--lg">
            <PlayCircle size={20} />
            {isStudent ? 'Browse Quizzes' : 'Play Now'}
          </Link>
        </div>
      </section>
    </div>
  );
}
