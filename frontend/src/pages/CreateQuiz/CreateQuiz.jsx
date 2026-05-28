import { useState, useEffect } from 'react';
import {
  PlusCircle,
  Loader2,
  Tag,
  Hash,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { createQuiz, getAllQuestions } from '../../api/quizApi';
import toast from 'react-hot-toast';
import './CreateQuiz.css';

export default function CreateQuiz() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [numQ, setNumQ] = useState(5);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const all = await getAllQuestions();
        const cats = [...new Set(all.map((q) => q.category).filter(Boolean))];
        setCategories(cats);
      } catch {
        /* ignore */
      }
    }
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!category.trim()) {
      toast.error('Please enter a category');
      return;
    }
    setLoading(true);
    try {
      await createQuiz(category, numQ, title.trim() || `${category} Quiz`);
      setSuccess(true);
      toast.success('Quiz created successfully! 🎉');
    } catch (err) {
      toast.error(err.message || 'Failed to create quiz');
    }
    setLoading(false);
  };

  const reset = () => {
    setCategory('');
    setNumQ(5);
    setTitle('');
    setSuccess(false);
  };

  if (success) {
    return (
      <div className="create-page">
        <div className="create-success animate-scale-in">
          <div className="create-success__icon">
            <CheckCircle2 size={56} />
          </div>
          <h2 className="create-success__title">Quiz Created!</h2>
          <p className="create-success__text">
            Your quiz has been saved and is ready to play.
          </p>
          <div className="create-success__actions">
            <button className="btn btn--primary btn--lg" onClick={reset}>
              <PlusCircle size={18} />
              Create Another
            </button>
            <a href="/play" className="btn btn--ghost btn--lg">
              <ArrowRight size={18} />
              Play a Quiz
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="create-page">
      <div className="create-card animate-fade-in-up">
        <div className="create-card__header">
          <div className="create-card__icon-wrap">
            <PlusCircle size={32} />
          </div>
          <h1 className="create-card__title">Create a New Quiz</h1>
          <p className="create-card__subtitle">
            Build a quiz from your question bank by selecting a category
          </p>
        </div>

        <form className="create-form" onSubmit={handleCreate}>
          <div className="form-group">
            <label className="form-label">
              <Tag size={16} />
              Category
            </label>
            {categories.length > 0 ? (
              <>
                <div className="category-chips">
                  {categories.map((cat) => (
                    <button
                      type="button"
                      key={cat}
                      className={`chip ${category === cat ? 'chip--active' : ''}`}
                      onClick={() => setCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <input
                  className="form-input"
                  placeholder="Or type a custom category..."
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </>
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
                Quiz Title
              </label>
              <input
                className="form-input"
                placeholder="My Java Quiz"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn--primary btn--lg btn--block"
            disabled={loading || !category.trim()}
          >
            {loading ? (
              <Loader2 size={20} className="spin" />
            ) : (
              <PlusCircle size={20} />
            )}
            {loading ? 'Creating...' : 'Create Quiz'}
          </button>
        </form>
      </div>
    </div>
  );
}
