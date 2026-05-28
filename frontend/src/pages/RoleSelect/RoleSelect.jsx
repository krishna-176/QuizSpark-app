import { useNavigate } from 'react-router-dom';
import { useRole } from '../../context/RoleContext';
import {
  GraduationCap,
  Settings,
  Brain,
  ArrowRight,
  Sparkles,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';
import './RoleSelect.css';

export default function RoleSelect() {
  const navigate = useNavigate();
  const { switchRole } = useRole();

  const handleSelect = (role) => {
    switchRole(role);
    if (role === 'student') {
      navigate('/student');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="role-page">
      <div className="role-page__glow role-page__glow--1" />
      <div className="role-page__glow role-page__glow--2" />

      <div className="role-content animate-fade-in-up">
        <div className="role-header">
          <div className="role-header__icon">
            <Brain size={36} />
          </div>
          <h1 className="role-header__title">
            Welcome to <span className="role-header__accent">QuizSpark</span>
          </h1>
          <p className="role-header__subtitle">
            How would you like to use the platform today?
          </p>
        </div>

        <div className="role-cards">
          {/* Student Card */}
          <button
            className="role-card role-card--student"
            onClick={() => handleSelect('student')}
          >
            <div className="role-card__glow" />
            <div className="role-card__icon">
              <GraduationCap size={40} />
            </div>
            <h2 className="role-card__title">I'm a Student</h2>
            <p className="role-card__desc">
              Browse available quizzes, test your knowledge, and view your scores instantly.
            </p>
            <div className="role-card__features">
              <div className="role-card__feature">
                <BookOpen size={14} />
                <span>Take Quizzes</span>
              </div>
              <div className="role-card__feature">
                <Sparkles size={14} />
                <span>Instant Results</span>
              </div>
            </div>
            <div className="role-card__action">
              <span>Continue as Student</span>
              <ArrowRight size={18} />
            </div>
          </button>

          {/* Admin Card */}
          <button
            className="role-card role-card--admin"
            onClick={() => handleSelect('admin')}
          >
            <div className="role-card__glow" />
            <div className="role-card__icon">
              <ShieldCheck size={40} />
            </div>
            <h2 className="role-card__title">I'm an Admin</h2>
            <p className="role-card__desc">
              Create quizzes, manage your question bank, and control all quiz settings.
            </p>
            <div className="role-card__features">
              <div className="role-card__feature">
                <Settings size={14} />
                <span>Full Control</span>
              </div>
              <div className="role-card__feature">
                <Sparkles size={14} />
                <span>Manage Everything</span>
              </div>
            </div>
            <div className="role-card__action">
              <span>Continue as Admin</span>
              <ArrowRight size={18} />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
