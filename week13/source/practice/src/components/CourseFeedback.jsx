import { useState } from 'react';
import Field from './Field.jsx';

// Video lecture challenge: a course feedback form.
//   name (required), student ID (number input, 8 digits, required), rating (radio, required),
//   topics covered well (checkboxes, optional), comments (max 300 with a live count).
//   On submit: validate, then thank the student by name.
//   Bonus: the submit button is disabled while a required field is empty.
const RATINGS = [5, 4, 3];
const TOPICS = ['HTML', 'CSS', 'JavaScript', 'Git', 'React'];
const MAX = 300;
const EMPTY = { name: '', studentId: '', rating: '', topics: [], comments: '' };

function CourseFeedback() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const missing = !form.name.trim() || !form.studentId || !form.rating; // derived, not stored

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => {
      if (type === 'checkbox') {
        return { ...prev, topics: checked ? [...prev.topics, value] : prev.topics.filter((t) => t !== value) };
      }
      return { ...prev, [name]: value };
    });
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = 'Name is required.';
    if (!/^\d{8}$/.test(form.studentId)) found.studentId = 'The student ID must be exactly 8 digits.';
    if (!form.rating) found.rating = 'Choose a rating.';
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="card" role="status">
        <h3>Thank you, {form.name.trim()}!</h3>
        <p>Your feedback was received.</p>
        <button type="button" onClick={() => { setForm(EMPTY); setSent(false); }}>Give more feedback</button>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <Field id="fb-name" name="name" label="Student name" value={form.name} onChange={handleChange} error={errors.name} autoComplete="name" />
      <Field id="fb-id" name="studentId" label="Student ID" type="number" inputMode="numeric" hint="8 digits" value={form.studentId} onChange={handleChange} error={errors.studentId} />

      <fieldset aria-describedby={errors.rating ? 'fb-rating-error' : undefined}>
        <legend>Rating</legend>
        {RATINGS.map((n) => (
          <label key={n} className="choice">
            <input type="radio" name="rating" value={n} checked={form.rating === String(n)} onChange={handleChange} />
            <span aria-hidden="true">{'⭐'.repeat(n)}</span>
            <span className="sr-only">{n} stars</span>
          </label>
        ))}
        {errors.rating && <p id="fb-rating-error" className="error">{errors.rating}</p>}
      </fieldset>

      <fieldset>
        <legend>Topics covered well (optional)</legend>
        {TOPICS.map((topic) => (
          <label key={topic} className="choice">
            <input type="checkbox" name="topics" value={topic} checked={form.topics.includes(topic)} onChange={handleChange} /> {topic}
          </label>
        ))}
      </fieldset>

      <Field id="fb-comments" name="comments" label="Comments" as="textarea" rows="3" maxLength={MAX} hint={`${form.comments.length} / ${MAX}`} value={form.comments} onChange={handleChange} />

      <button type="submit" disabled={missing}>Send feedback</button>
      {missing && <p className="hint">Fill in your name, student ID and a rating to send.</p>}
    </form>
  );
}

export default CourseFeedback;
