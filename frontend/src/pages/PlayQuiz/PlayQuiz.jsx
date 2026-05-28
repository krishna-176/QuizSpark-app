import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  PlayCircle,
  Loader2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  Home,
  Clock,
  Hash,
  Tag,
  Send,
  Sparkles,
  Target,
  Star,
  Medal,
  Flame,
} from 'lucide-react';
import { createQuiz, getQuizQuestions, submitQuiz, getAllQuestions } from '../../api/quizApi';
import toast from 'react-hot-toast';
import './PlayQuiz.css';

const PHASE_SETUP = 'setup';
const PHASE_PLAYING = 'playing';
const PHASE_RESULT = 'result';
const QUESTION_TIME = 30; // seconds per question

export default function PlayQuiz() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  /* ── Setup state ─────────────────── */
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [numQ, setNumQ] = useState(5);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  /* ── Playing state ───────────────── */
  const [phase, setPhase] = useState(PHASE_SETUP);
  const [quizId, setQuizId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [countdown, setCountdown] = useState(QUESTION_TIME);
  const [totalTime, setTotalTime] = useState(0);

  /* ── Result state ────────────────── */
  const [score, setScore] = useState(null);

  /* ── Auto-load quiz from URL param ── */
  useEffect(() => {
    const paramId = searchParams.get('quizId');
    if (paramId) {
      (async () => {
        setLoading(true);
        try {
          const qs = await getQuizQuestions(parseInt(paramId));
          if (qs && qs.length > 0) {
            setQuizId(parseInt(paramId));
            setQuestions(qs);
            setCurrent(0);
            setAnswers({});
            setCountdown(QUESTION_TIME);
            setTotalTime(0);
            setPhase(PHASE_PLAYING);
            toast.success('Quiz loaded! Good luck 🎉');
          } else {
            toast.error('Quiz has no questions');
          }
        } catch {
          toast.error('Failed to load quiz');
        }
        setLoading(false);
      })();
    }
  }, []);

  /* ── Fetch categories on mount ───── */
  useEffect(() => {
    async function load() {
      try {
        const all = await getAllQuestions();
        const cats = [...new Set(all.map((q) => q.category).filter(Boolean))];
        setCategories(cats);
        if (cats.length > 0) setCategory(cats[0]);
      } catch {
        /* ignore */
      }
    }
    load();
  }, []);

  /* ── Per-question countdown timer ── */
  const autoSubmitRef = useRef(false);

  useEffect(() => {
    if (phase !== PHASE_PLAYING) return;
    setCountdown(QUESTION_TIME);
    autoSubmitRef.current = false;
  }, [current, phase]);

  useEffect(() => {
    if (phase !== PHASE_PLAYING) return;
    if (countdown <= 0) {
      // Time's up for this question — auto-advance or auto-submit
      if (current < questions.length - 1) {
        setCurrent((c) => c + 1);
      } else if (!autoSubmitRef.current) {
        autoSubmitRef.current = true;
        // Trigger submit by setting a flag; handleSubmit is called below
        setPhase('auto-submit');
      }
      return;
    }
    const id = setInterval(() => {
      setCountdown((t) => t - 1);
      setTotalTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [phase, countdown, current, questions.length]);

  /* ── Handlers ────────────────────── */
  const handleStart = async () => {
    if (!category || numQ < 1) {
      toast.error('Please select a category and number of questions');
      return;
    }
    setLoading(true);
    try {
      const quizTitle = title.trim() || `${category} Quiz`;
      await createQuiz(category, numQ, quizTitle);

      /* The backend doesn't return the quiz id in the create response,
         but it auto-increments. We fetch the quiz by trying incremental IDs.
         A simpler approach: fetch by the last created quiz id.
         Since the backend does not expose a list-quizzes endpoint,
         we'll try to guess the ID. We'll start from 1 and try until we find one. */
      let id = 1;
      let found = false;
      /* Try the last 20 IDs descending to find the newest quiz */
      for (let tryId = 100; tryId >= 1; tryId--) {
        try {
          const qs = await getQuizQuestions(tryId);
          if (qs && qs.length > 0) {
            id = tryId;
            setQuestions(qs);
            found = true;
            break;
          }
        } catch {
          continue;
        }
      }

      if (!found) {
        toast.error('Could not find the created quiz');
        setLoading(false);
        return;
      }

      setQuizId(id);
      setCurrent(0);
      setAnswers({});
      setCountdown(QUESTION_TIME);
      setTotalTime(0);
      setPhase(PHASE_PLAYING);
      toast.success('Quiz started! Good luck 🎉');
    } catch (err) {
      toast.error(err.message || 'Failed to create quiz');
    }
    setLoading(false);
  };

  const selectAnswer = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleSubmit = useCallback(async () => {
    setLoading(true);
    try {
      const responses = questions.map((q) => ({
        id: q.id,
        response: answers[q.id] || '',
      }));
      const result = await submitQuiz(quizId, responses);
      setScore(result);
      setPhase(PHASE_RESULT);
    } catch (err) {
      toast.error(err.message || 'Failed to submit quiz');
    }
    setLoading(false);
  }, [questions, answers, quizId]);

  // Handle auto-submit triggered by timer expiry
  useEffect(() => {
    if (phase === 'auto-submit') {
      handleSubmit();
    }
  }, [phase, handleSubmit]);

  const reset = () => {
    setPhase(PHASE_SETUP);
    setQuizId(null);
    setQuestions([]);
    setAnswers({});
    setScore(null);
    setCountdown(QUESTION_TIME);
    setTotalTime(0);
    setCurrent(0);
  };

  const formatTime = useCallback((s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  }, []);

  /* ── Render: Setup ───────────────── */
  if (phase === PHASE_SETUP) {
    return (
      <div className="play-page">
        <div className="play-setup animate-fade-in-up">
          <div className="play-setup__header">
            <div className="play-setup__icon-wrap">
              <PlayCircle size={32} />
            </div>
            <h1 className="play-setup__title">Start a New Quiz</h1>
            <p className="play-setup__subtitle">
              Select a category and customize your challenge
            </p>
          </div>

          <div className="play-setup__form">
            <div className="form-group">
              <label className="form-label">
                <Tag size={16} />
                Category
              </label>
              {categories.length > 0 ? (
                <div className="category-chips">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`chip ${category === cat ? 'chip--active' : ''}`}
                      onClick={() => setCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  className="form-input"
                  placeholder="e.g. Java, Python, SQL..."
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <Hash size={16} />
                  Number of Questions
                </label>
                <input
                  type="number"
                  className="form-input"
                  min={1}
                  max={50}
                  value={numQ}
                  onChange={(e) => setNumQ(parseInt(e.target.value) || 1)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Sparkles size={16} />
                  Quiz Title (optional)
                </label>
                <input
                  className="form-input"
                  placeholder="My Awesome Quiz"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
            </div>

            <button
              className="btn btn--primary btn--lg btn--block"
              onClick={handleStart}
              disabled={loading || !category}
            >
              {loading ? (
                <Loader2 size={20} className="spin" />
              ) : (
                <PlayCircle size={20} />
              )}
              {loading ? 'Creating Quiz...' : 'Start Quiz'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── Render: Playing ─────────────── */
  if (phase === PHASE_PLAYING) {
    const q = questions[current];
    const options = [q.option1, q.option2, q.option3, q.option4].filter(Boolean);
    const answered = Object.keys(answers).length;
    const progress = ((current + 1) / questions.length) * 100;
    const countdownPct = (countdown / QUESTION_TIME) * 100;
    const timerUrgency = countdown <= 5 ? 'timer--critical' : countdown <= 10 ? 'timer--warning' : '';

    return (
      <div className="play-page">
        {/* Top bar */}
        <div className="quiz-topbar animate-fade-in">
          <div className="quiz-topbar__left">
            <span className="quiz-topbar__label">Question</span>
            <span className="quiz-topbar__count">
              {current + 1} / {questions.length}
            </span>
          </div>
          <div className="quiz-topbar__center">
            <div className="progress-bar">
              <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div className={`quiz-topbar__right ${timerUrgency}`}>
            <div className="countdown-ring">
              <svg viewBox="0 0 36 36" className="countdown-ring__svg">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15.5" fill="none"
                  stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                  strokeDasharray={`${countdownPct * 0.9738} 97.38`}
                  transform="rotate(-90 18 18)"
                  className="countdown-ring__progress"
                />
              </svg>
              <span className="countdown-ring__text">{countdown}</span>
            </div>
          </div>
        </div>

        {/* Question card */}
        <div className="quiz-card animate-scale-in" key={current}>
          <div className="quiz-card__number">Q{current + 1}</div>
          <h2 className="quiz-card__question">{q.questionTitle}</h2>

          <div className="quiz-card__options">
            {options.map((opt, i) => (
              <button
                key={i}
                className={`option-btn ${
                  answers[q.id] === opt ? 'option-btn--selected' : ''
                }`}
                onClick={() => selectAnswer(q.id, opt)}
              >
                <span className="option-btn__letter">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="option-btn__text">{opt}</span>
                {answers[q.id] === opt && (
                  <CheckCircle2 size={18} className="option-btn__check" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="quiz-nav animate-fade-in">
          <button
            className="btn btn--ghost"
            onClick={() => setCurrent((c) => c - 1)}
            disabled={current === 0}
          >
            <ArrowLeft size={18} />
            Previous
          </button>

          <div className="quiz-nav__dots">
            {questions.map((qItem, i) => (
              <button
                key={i}
                className={`quiz-dot ${
                  i === current ? 'quiz-dot--active' : ''
                } ${answers[qItem.id] ? 'quiz-dot--answered' : ''}`}
                onClick={() => setCurrent(i)}
                title={`Question ${i + 1}`}
              />
            ))}
          </div>

          {current < questions.length - 1 ? (
            <button
              className="btn btn--primary"
              onClick={() => setCurrent((c) => c + 1)}
            >
              Next
              <ArrowRight size={18} />
            </button>
          ) : (
            <button
              className="btn btn--success"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <Loader2 size={18} className="spin" />
              ) : (
                <Send size={18} />
              )}
              Submit Quiz
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ── Render: Result ──────────────── */
  if (phase === PHASE_RESULT) {
    const total = questions.length;
    const pct = Math.round((score / total) * 100);
    const avgTime = Math.round(totalTime / total);

    let emoji, message, colorClass;
    if (pct >= 80) {
      emoji = <Trophy size={48} />;
      message = 'Outstanding! You crushed it!';
      colorClass = 'result--gold';
    } else if (pct >= 50) {
      emoji = <Star size={48} />;
      message = 'Good job! Room to improve.';
      colorClass = 'result--silver';
    } else {
      emoji = <Flame size={48} />;
      message = "Keep practicing, you'll get there!";
      colorClass = 'result--bronze';
    }

    return (
      <div className="play-page">
        <div className={`result-card animate-scale-in ${colorClass}`}>
          <div className="result-card__confetti" />

          <div className="result-card__icon">{emoji}</div>

          <h1 className="result-card__title">{message}</h1>

          <div className="result-card__score-ring">
            <svg viewBox="0 0 120 120" className="result-ring">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
              />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${pct * 3.27} 327`}
                transform="rotate(-90 60 60)"
                className="result-ring__progress"
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--primary-400)" />
                  <stop offset="100%" stopColor="var(--accent-400)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="result-card__score-text">
              <span className="result-card__score-value">{score}</span>
              <span className="result-card__score-total">/ {total}</span>
            </div>
          </div>

          <div className="result-card__stats">
            <div className="result-stat">
              <Target size={18} />
              <span>{pct}% Accuracy</span>
            </div>
            <div className="result-stat">
              <Clock size={18} />
              <span>{formatTime(totalTime)}</span>
            </div>
            <div className="result-stat">
              <Clock size={18} />
              <span>~{avgTime}s / question</span>
            </div>
            <div className="result-stat">
              <CheckCircle2 size={18} />
              <span>{score} Correct</span>
            </div>
            <div className="result-stat">
              <XCircle size={18} />
              <span>{total - score} Wrong</span>
            </div>
          </div>

          <div className="result-card__actions">
            <button className="btn btn--primary btn--lg" onClick={reset}>
              <RotateCcw size={18} />
              Play Again
            </button>
            <button
              className="btn btn--ghost btn--lg"
              onClick={() => navigate('/')}
            >
              <Home size={18} />
              Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
