import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Brain,
  Menu,
  X,
  Home,
  PlusCircle,
  PlayCircle,
  Settings,
  BookOpen,
  ArrowLeftRight,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { role, clearRole } = useRole();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Don't show navbar on role selection page
  if (!role || location.pathname === '/select-role') return null;

  const studentLinks = [
    { to: '/student', label: 'Quizzes', icon: <BookOpen size={18} /> },
  ];

  const adminLinks = [
    { to: '/', label: 'Home', icon: <Home size={18} /> },
    { to: '/play', label: 'Play Quiz', icon: <PlayCircle size={18} /> },
    { to: '/create', label: 'Create Quiz', icon: <PlusCircle size={18} /> },
    { to: '/admin', label: 'Manage', icon: <Settings size={18} /> },
  ];

  const links = role === 'student' ? studentLinks : adminLinks;

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        <Link to={role === 'student' ? '/student' : '/'} className="navbar__logo">
          <div className="navbar__logo-icon">
            <Brain size={24} />
          </div>
          <span className="navbar__logo-text">
            Quiz<span className="navbar__logo-accent">Spark</span>
          </span>
        </Link>

        <div className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`}>
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__link ${location.pathname === link.to ? 'navbar__link--active' : ''}`}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          ))}

          {/* Role indicator + switch */}
          <button className="navbar__role-btn" onClick={clearRole}>
            <ArrowLeftRight size={16} />
            <span className="navbar__role-label">
              {role === 'student' ? 'Student' : 'Admin'}
            </span>
          </button>
        </div>

        <button
          className="navbar__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}
