const BASE_URL = 'http://localhost:8080';

/* ─── Question endpoints ────────────────────── */

export async function getAllQuestions() {
  const res = await fetch(`${BASE_URL}/question/allQuestions`);
  if (!res.ok) throw new Error('Failed to fetch questions');
  return res.json();
}

export async function getQuestionsByCategory(category) {
  const res = await fetch(`${BASE_URL}/question/category/${encodeURIComponent(category)}`);
  if (!res.ok) throw new Error('Failed to fetch questions by category');
  return res.json();
}

export async function addQuestion(question) {
  const res = await fetch(`${BASE_URL}/question/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(question),
  });
  if (!res.ok) throw new Error('Failed to add question');
  return res.text();
}

export async function updateQuestion(question) {
  const res = await fetch(`${BASE_URL}/question/update`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(question),
  });
  if (!res.ok) throw new Error('Failed to update question');
  return res.text();
}

export async function deleteQuestion(id) {
  const res = await fetch(`${BASE_URL}/question/delete/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete question');
  return true;
}

/* ─── Quiz endpoints ────────────────────────── */

export async function createQuiz(category, numQ, title) {
  const params = new URLSearchParams({ category, numQ, title });
  const res = await fetch(`${BASE_URL}/quiz/create?${params}`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to create quiz');
  return res.text();
}

export async function getQuizQuestions(id) {
  const res = await fetch(`${BASE_URL}/quiz/get/${id}`);
  if (!res.ok) throw new Error('Failed to fetch quiz');
  return res.json();
}

export async function submitQuiz(id, responses) {
  const res = await fetch(`${BASE_URL}/quiz/submit/${id}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(responses),
  });
  if (!res.ok) throw new Error('Failed to submit quiz');
  return res.json();
}

export async function getAllQuizzes() {
  const res = await fetch(`${BASE_URL}/quiz/all`);
  if (!res.ok) throw new Error('Failed to fetch quizzes');
  return res.json();
}
