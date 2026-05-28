import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Loader2,
  PlayCircle,
  Search,
  GraduationCap,
  Sparkles,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { getAllQuizzes } from '../../api/quizApi';
import toast from 'react-hot-toast';
import './StudentDashboard.css';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadQuizzes = async () => {
    setLoading(true);
    try {
      const data = await getAllQuizzes();
      setQuizzes(data);
    } catch (err) {
      toast.error('Failed to load quizzes');
    }
    setLoading(false);
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const filtered = quizzes.filter((q) =>
    q.title?.toLowerCase().includes(search.toLowerCase())
  );

  // Assign a gradient to each card based on index
  const cardColors = [
    'quiz-item--blue',
    'quiz-item--purple',
    'quiz-item--cyan',
    'quiz-item--emerald',
    'quiz-item--rose',
    'quiz-item--amber',
  ];

  return (
    <div className="student-page">
      {/* Header */}
      <div className="student-header animate-fade-in-up">
        <div className="student-header__left">
          <div className="student-header__icon">
            <GraduationCap size={28} />
          </div>
          <div>
            <h1 className="student-header__title">Available Quizzes</h1>
            <p className="student-header__subtitle">
              {quizzes.length} quiz{quizzes.length !== 1 ? 'zes' : ''} ready to attempt
            </p>
          </div>
        </div>
        <button className="btn btn--ghost" onClick={loadQuizzes} disabled={loading}>
          <RefreshCw size={18} className={loading ? 'spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Search */}
      <div className="student-search-wrap animate-fade-in-up stagger-1">
        <Search className="student-search__icon" size={18} />
        <input
          type="text"
          className="student-search__input"
          placeholder="Search by quiz title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Loading state / Grid */}
      {loading ? (
        <div className="student-empty animate-fade-in">
          <Loader2 size={40} className="spin" />
          <p>Loading quizzes...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="student-empty animate-fade-in">
          <BookOpen size={48} />
          <p>No quizzes found</p>
          <span className="student-empty__hint">Try adjusting your search query</span>
        </div>
      ) : (
        <div className="student-grid">
          {filtered.map((q, idx) => {
            const colorClass = cardColors[idx % cardColors.length];
            return (
              <div key={q.id} className={`quiz-item ${colorClass} animate-scale-in stagger-${(idx % 4) + 1}`}>
                <div className="quiz-item__glow" />
                <div className="quiz-item__badge">
                  <Sparkles size={12} />
                  <span>ID: #{q.id}</span>
                </div>
                <div className="quiz-item__content">
                  <h3 className="quiz-item__title">{q.title}</h3>
                </div>
                <button
                  className="quiz-item__action"
                  onClick={() => navigate(`/play?quizId=${q.id}`)}
                >
                  <span>Take Quiz</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
