import { useState } from 'react';
import Field from './Field.jsx';

// Code challenge: a 3-step registration wizard.
//   1. Personal info: name (min 2), email (regex)
//   2. Account: username (min 3, no spaces), password (min 8), confirm (must match)
//   3. Preferences: role (radio), newsletter (checkbox), read-only review
// Next stays disabled until the step is valid, Previous keeps the data, and the final
// submit logs the whole form object to the console.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLES = ['Student', 'TA', 'Instructor'];
const EMPTY = { name: '', email: '', username: '', password: '', confirm: '', role: 'Student', newsletter: false };

// Errors are worked out from the form while rendering: no extra state to keep in sync.
function validateStep(step, f) {
  const errors = {};
  if (step === 1) {
    if (f.name.trim().length < 2) errors.name = 'Name needs at least 2 characters.';
    if (!EMAIL.test(f.email)) errors.email = 'Enter a valid email address.';
  }
  if (step === 2) {
    if (f.username.length < 3) errors.username = 'Username needs at least 3 characters.';
    else if (/\s/.test(f.username)) errors.username = 'Username cannot contain spaces.';
    if (f.password.length < 8) errors.password = 'Password needs at least 8 characters.';
    if (!f.confirm || f.confirm !== f.password) errors.confirm = 'Passwords must match.';
  }
  return errors;
}

function RegistrationWizard() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(EMPTY); // one object for all three steps, so going back loses nothing
  const [touched, setTouched] = useState({});
  const [done, setDone] = useState(false);

  const errors = validateStep(step, form);
  const valid = Object.keys(errors).length === 0;

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  // props shared by every text field; an error appears only after the field has been left
  const bind = (name) => ({
    id: `reg-${name}`,
    name,
    value: form[name],
    onChange: handleChange,
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
    error: touched[name] ? errors[name] : undefined,
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!valid) return;
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    console.log(form); // the task asks for the full object (a real app would never log a password)
    setDone(true);
  }

  if (done) {
    return (
      <div className="card" role="status">
        <h3>Registration complete</h3>
        <p>Thank you, {form.name}. The full form object was written to the browser console.</p>
        <button type="button" onClick={() => { setForm(EMPTY); setTouched({}); setStep(1); setDone(false); }}>Start again</button>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <p className="step" aria-live="polite">Step {step} of 3</p>
      <progress value={step} max="3" aria-label="Registration progress" />

      {step === 1 && (
        <>
          <Field {...bind('name')} label="Name" autoComplete="name" />
          <Field {...bind('email')} label="Email" type="email" autoComplete="email" />
        </>
      )}

      {step === 2 && (
        <>
          <Field {...bind('username')} label="Username" autoComplete="off" />
          <Field {...bind('password')} label="Password" type="password" autoComplete="new-password" />
          <Field {...bind('confirm')} label="Confirm password" type="password" autoComplete="new-password" />
        </>
      )}

      {step === 3 && (
        <>
          <fieldset>
            <legend>Role</legend>
            {ROLES.map((role) => (
              <label key={role} className="choice">
                <input type="radio" name="role" value={role} checked={form.role === role} onChange={handleChange} /> {role}
              </label>
            ))}
          </fieldset>
          <label className="choice">
            <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} /> Subscribe to the newsletter
          </label>
          <h3 className="review-title">Review</h3>
          <dl className="summary">
            <dt>Name</dt><dd>{form.name}</dd>
            <dt>Email</dt><dd>{form.email}</dd>
            <dt>Username</dt><dd>{form.username}</dd>
            <dt>Password</dt><dd>{'•'.repeat(form.password.length)} (hidden)</dd>
            <dt>Role</dt><dd>{form.role}</dd>
            <dt>Newsletter</dt><dd>{form.newsletter ? 'Yes' : 'No'}</dd>
          </dl>
        </>
      )}

      <div className="buttons">
        {step > 1 && <button type="button" className="ghost" onClick={() => setStep(step - 1)}>Previous</button>}
        {/* the keys stop React reusing one button for both, which would submit on the last "Next" click */}
        {step < 3 ? (
          <button key="next" type="submit" disabled={!valid}>Next</button>
        ) : (
          <button key="submit" type="submit">Submit registration</button>
        )}
      </div>
    </form>
  );
}

export default RegistrationWizard;
