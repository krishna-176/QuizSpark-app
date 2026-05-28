import { useState, useEffect } from 'react';
import {
  Settings,
  PlusCircle,
  Pencil,
  Trash2,
  Loader2,
  Search,
  X,
  Save,
  ChevronDown,
  Tag,
  AlertTriangle,
} from 'lucide-react';
import {
  getAllQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
} from '../../api/quizApi';
import toast from 'react-hot-toast';
import './AdminPage.css';

const emptyForm = {
  category: '',
  difficultylevel: 'Easy',
  questionTitle: '',
  option1: '',
  option2: '',
  option3: '',
  option4: '',
  rightAnswer: '',
};

export default function AdminPage() {
  const [questions, setQuestions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');

  /* ── Modal state ─────────────────── */
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null); // null = add mode
  const [form, setForm] = useState({ ...emptyForm });
  const [submitting, setSubmitting] = useState(false);

  /* ── Delete confirm ──────────────── */
  const [deleteId, setDeleteId] = useState(null);

  /* ── Load ─────────────────────────── */
  const loadQuestions = async () => {
    setLoading(true);
    try {
      const data = await getAllQuestions();
      setQuestions(data);
    } catch (err) {
      toast.error('Failed to load questions');
    }
    setLoading(false);
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  /* ── Filter logic ────────────────── */
  useEffect(() => {
    let result = questions;
    if (catFilter !== 'All') {
      result = result.filter((q) => q.category === catFilter);
    }
    if (search.trim()) {
      const s = search.toLowerCase();
      result = result.filter(
        (q) =>
          q.questionTitle?.toLowerCase().includes(s) ||
          q.category?.toLowerCase().includes(s)
      );
    }
    setFiltered(result);
  }, [questions, catFilter, search]);

  const categories = ['All', ...new Set(questions.map((q) => q.category).filter(Boolean))];

  /* ── Modal handlers ──────────────── */
  const openAdd = () => {
    setEditing(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  };

  const openEdit = (q) => {
    setEditing(q);
    setForm({
      category: q.category || '',
      difficultylevel: q.difficultylevel || 'Easy',
      questionTitle: q.questionTitle || '',
      option1: q.option1 || '',
      option2: q.option2 || '',
      option3: q.option3 || '',
      option4: q.option4 || '',
      rightAnswer: q.rightAnswer || '',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.questionTitle.trim() || !form.rightAnswer.trim()) {
      toast.error('Question and correct answer are required');
      return;
    }
    setSubmitting(true);
    try {
      if (editing) {
        await updateQuestion({ ...form, id: editing.id });
        toast.success('Question updated!');
      } else {
        await addQuestion(form);
        toast.success('Question added!');
      }
      setShowModal(false);
      loadQuestions();
    } catch (err) {
      toast.error(err.message || 'Something went wrong');
    }
    setSubmitting(false);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteQuestion(deleteId);
      toast.success('Question deleted');
      setDeleteId(null);
      loadQuestions();
    } catch (err) {
      toast.error(err.message || 'Failed to delete');
    }
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="admin-page">
      {/* ── Header ────────────────────── */}
      <div className="admin-header animate-fade-in-up">
        <div className="admin-header__left">
          <div className="admin-header__icon">
            <Settings size={24} />
          </div>
          <div>
            <h1 className="admin-header__title">Manage Questions</h1>
            <p className="admin-header__subtitle">
              {questions.length} question{questions.length !== 1 ? 's' : ''} in
              your bank
            </p>
          </div>
        </div>
        <button className="btn btn--primary" onClick={openAdd}>
          <PlusCircle size={18} />
          Add Question
        </button>
      </div>

      {/* ── Filters ───────────────────── */}
      <div className="admin-filters animate-fade-in-up stagger-2">
        <div className="admin-search">
          <Search size={18} className="admin-search__icon" />
          <input
            className="admin-search__input"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="admin-search__clear" onClick={() => setSearch('')}>
              <X size={16} />
            </button>
          )}
        </div>

        <div className="admin-cat-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`chip ${catFilter === cat ? 'chip--active' : ''}`}
              onClick={() => setCatFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Questions List ────────────── */}
      <div className="admin-list">
        {loading ? (
          <div className="admin-empty">
            <Loader2 size={32} className="spin" />
            <p>Loading questions...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="admin-empty">
            <Search size={32} />
            <p>No questions found</p>
          </div>
        ) : (
          filtered.map((q, i) => (
            <div
              key={q.id}
              className={`admin-question animate-fade-in-up stagger-${Math.min(i + 1, 6)}`}
            >
              <div className="admin-question__body">
                <div className="admin-question__meta">
                  <span className="admin-question__cat">
                    <Tag size={12} />
                    {q.category}
                  </span>
                  {q.difficultylevel && (
                    <span className={`admin-question__diff diff--${q.difficultylevel?.toLowerCase()}`}>
                      {q.difficultylevel}
                    </span>
                  )}
                </div>
                <p className="admin-question__title">{q.questionTitle}</p>
                <div className="admin-question__options">
                  {[q.option1, q.option2, q.option3, q.option4]
                    .filter(Boolean)
                    .map((opt, j) => (
                      <span
                        key={j}
                        className={`admin-option ${
                          opt === q.rightAnswer ? 'admin-option--correct' : ''
                        }`}
                      >
                        {opt}
                      </span>
                    ))}
                </div>
              </div>
              <div className="admin-question__actions">
                <button
                  className="icon-btn icon-btn--edit"
                  onClick={() => openEdit(q)}
                  title="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  className="icon-btn icon-btn--delete"
                  onClick={() => setDeleteId(q.id)}
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ── Add/Edit Modal ────────────── */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <h2 className="modal__title">
                {editing ? 'Edit Question' : 'Add New Question'}
              </h2>
              <button
                className="modal__close"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form className="modal__form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <input
                    className="form-input"
                    placeholder="e.g. Java"
                    value={form.category}
                    onChange={(e) => updateField('category', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Difficulty</label>
                  <div className="select-wrap">
                    <select
                      className="form-input form-select"
                      value={form.difficultylevel}
                      onChange={(e) => updateField('difficultylevel', e.target.value)}
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                    <ChevronDown size={16} className="select-arrow" />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Question</label>
                <textarea
                  className="form-input form-textarea"
                  placeholder="Enter the question..."
                  value={form.questionTitle}
                  onChange={(e) => updateField('questionTitle', e.target.value)}
                  required
                  rows={3}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Option A</label>
                  <input
                    className="form-input"
                    value={form.option1}
                    onChange={(e) => updateField('option1', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Option B</label>
                  <input
                    className="form-input"
                    value={form.option2}
                    onChange={(e) => updateField('option2', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Option C</label>
                  <input
                    className="form-input"
                    value={form.option3}
                    onChange={(e) => updateField('option3', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Option D</label>
                  <input
                    className="form-input"
                    value={form.option4}
                    onChange={(e) => updateField('option4', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Correct Answer</label>
                <input
                  className="form-input form-input--success"
                  placeholder="Must match one of the options exactly"
                  value={form.rightAnswer}
                  onChange={(e) => updateField('rightAnswer', e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn--primary btn--lg btn--block"
                disabled={submitting}
              >
                {submitting ? (
                  <Loader2 size={18} className="spin" />
                ) : (
                  <Save size={18} />
                )}
                {editing ? 'Update Question' : 'Add Question'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── Delete Confirm ────────────── */}
      {deleteId !== null && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="modal modal--sm animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="delete-confirm">
              <div className="delete-confirm__icon">
                <AlertTriangle size={36} />
              </div>
              <h3 className="delete-confirm__title">Delete Question?</h3>
              <p className="delete-confirm__text">
                This action cannot be undone. The question will be permanently
                removed from the database.
              </p>
              <div className="delete-confirm__actions">
                <button
                  className="btn btn--ghost"
                  onClick={() => setDeleteId(null)}
                >
                  Cancel
                </button>
                <button className="btn btn--danger" onClick={handleDelete}>
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
